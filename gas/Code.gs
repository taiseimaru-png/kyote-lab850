/**
 * kyote-lab850 GAS 完全版（同期パッチ適用済み）
 * 既存コード＋「知識進捗」シート6列目（拡張データJSON）で srs / stats / touched を同期
 * ※コード.gs の中身を丸ごとこれに置き換えて、「新バージョン」でデプロイ
 */
const SHEET_LOGS = '演習ログ';
const SHEET_TARGETS = '目標時間設定';
const SHEET_NOTES = 'ミス問題メモ';
const SHEET_APP_SETTINGS = 'アプリ設定';
const SHEET_KNOWLEDGE = '知識進捗';

function getOrCreateSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let logSheet = ss.getSheetByName(SHEET_LOGS);
  if (!logSheet) {
    logSheet = ss.insertSheet(SHEET_LOGS);
    logSheet.appendRow([
      '記録ID', '実施日時', '年度', '回・区分', '科目', '制限時間(分)',
      '合計実測(秒)', '時間内得点', '時間外得点', '合計得点', '満点',
      '大問別詳細JSON', 'メモ', '失点設問JSON'
    ]);
  } else {
    if (logSheet.getMaxColumns() < 14) {
      logSheet.insertColumnsAfter(logSheet.getMaxColumns(), 14 - logSheet.getMaxColumns());
    }
    if (logSheet.getLastRow() >= 1 && !logSheet.getRange(1, 14).getValue()) {
      logSheet.getRange(1, 14).setValue('失点設問JSON');
    }
  }

  let targetSheet = ss.getSheetByName(SHEET_TARGETS);
  if (!targetSheet) {
    targetSheet = ss.insertSheet(SHEET_TARGETS);
    targetSheet.appendRow(['科目', '目標時間JSON', '解く順番JSON']);
  } else {
    if (targetSheet.getMaxColumns() < 3) {
      targetSheet.insertColumnsAfter(targetSheet.getMaxColumns(), 3 - targetSheet.getMaxColumns());
    }
    if (targetSheet.getLastRow() >= 1 && !targetSheet.getRange(1, 3).getValue()) {
      targetSheet.getRange(1, 3).setValue('解く順番JSON');
    }
  }

  let noteSheet = ss.getSheetByName(SHEET_NOTES);
  if (!noteSheet) {
    noteSheet = ss.insertSheet(SHEET_NOTES);
    noteSheet.appendRow(['メモID', '作成日時', '年度', '科目', '設問', 'ミス原因タグ', 'メモ内容']);
  }

  let appSettingSheet = ss.getSheetByName(SHEET_APP_SETTINGS);
  if (!appSettingSheet) {
    appSettingSheet = ss.insertSheet(SHEET_APP_SETTINGS);
    appSettingSheet.appendRow(['キー', '値JSON', '更新日時']);
  }

  // 【同期パッチ】知識進捗シートに6列目「拡張データJSON」を追加
  let knowledgeSheet = ss.getSheetByName(SHEET_KNOWLEDGE);
  if (!knowledgeSheet) {
    knowledgeSheet = ss.insertSheet(SHEET_KNOWLEDGE);
    knowledgeSheet.appendRow(['科目キー', '覚えたID_JSON', '怪しいID_JSON', '誤答クイズID_JSON', '更新日時', '拡張データJSON']);
  } else {
    if (knowledgeSheet.getMaxColumns() < 6) {
      knowledgeSheet.insertColumnsAfter(knowledgeSheet.getMaxColumns(), 6 - knowledgeSheet.getMaxColumns());
    }
    if (knowledgeSheet.getLastRow() >= 1 && !knowledgeSheet.getRange(1, 6).getValue()) {
      knowledgeSheet.getRange(1, 6).setValue('拡張データJSON');
    }
  }

  return { logSheet, targetSheet, noteSheet, appSettingSheet, knowledgeSheet };
}

function safeJsonParse(str, fallback) {
  if (!str) return fallback;
  try {
    return JSON.parse(String(str));
  } catch (e) {
    return fallback;
  }
}

function formatCellDate(val) {
  if (val instanceof Date) {
    return Utilities.formatDate(val, 'Asia/Tokyo', 'yyyy-MM-dd HH:mm');
  }
  return String(val || '');
}

/** 【同期パッチ】保存済み拡張データ(old)と受信データ(inc)をマージ。srs=atが新しい方 / stats=ok・ng最大 / touched=最大 */
function mergeExtras_(old, inc) {
  old = old || {}; inc = inc || {};
  const out = { srs: {}, stats: {}, touched: {}, clientUpdatedAt: 0 };

  [old.srs, inc.srs].forEach(function (src) {
    if (!src || typeof src !== 'object') return;
    Object.keys(src).forEach(function (id) {
      const v = src[id];
      if (!v || typeof v !== 'object') return;
      const cur = out.srs[id];
      if (!cur || (Number(v.at) || 0) > (Number(cur.at) || 0)) out.srs[id] = v;
    });
  });

  [old.stats, inc.stats].forEach(function (src) {
    if (!src || typeof src !== 'object') return;
    Object.keys(src).forEach(function (k) {
      const v = src[k];
      if (!v || typeof v !== 'object') return;
      const cur = out.stats[k] || (out.stats[k] = { ok: 0, ng: 0 });
      cur.ok = Math.max(cur.ok, Number(v.ok) || 0);
      cur.ng = Math.max(cur.ng, Number(v.ng) || 0);
    });
  });

  [old.touched, inc.touched].forEach(function (src) {
    if (!src || typeof src !== 'object') return;
    Object.keys(src).forEach(function (k) {
      out.touched[k] = Math.max(out.touched[k] || 0, Number(src[k]) || 0);
    });
  });

  out.clientUpdatedAt = Math.max(Number(old.clientUpdatedAt) || 0, Number(inc.updatedAt) || 0);
  return out;
}

function upsertKnowledgeProgress(knowledgeSheet, subjectKey, payload) {
  const key = String(subjectKey || '').trim();
  if (!key) return;
  const nowStr = Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyy-MM-dd HH:mm:ss');
  const learned = Array.isArray(payload.learnedIds) ? payload.learnedIds.map(String) : [];
  const suspect = Array.isArray(payload.suspectIds) ? payload.suspectIds.map(String) : [];
  const wrongQuiz = Array.isArray(payload.wrongQuizIds) ? payload.wrongQuizIds.map(String) : [];
  // 新クライアントだけが srs / stats / touched を送る（旧クライアントなら6列目は触らない）
  const hasExtras = !!(payload && (payload.srs || payload.stats || payload.touched));

  const last = knowledgeSheet.getLastRow();
  if (last >= 2) {
    const keys = knowledgeSheet.getRange(2, 1, last - 1, 1).getValues();
    for (let i = 0; i < keys.length; i++) {
      if (String(keys[i][0]) === key) {
        const r = i + 2;
        knowledgeSheet.getRange(r, 1, 1, 5).setValues([[
          key, JSON.stringify(learned), JSON.stringify(suspect), JSON.stringify(wrongQuiz), nowStr
        ]]);
        if (hasExtras) {
          const oldExtras = safeJsonParse(knowledgeSheet.getRange(r, 6).getValue(), {});
          knowledgeSheet.getRange(r, 6).setValue(JSON.stringify(mergeExtras_(oldExtras, payload)));
        }
        return;
      }
    }
  }
  const extrasJson = hasExtras ? JSON.stringify(mergeExtras_({}, payload)) : '';
  knowledgeSheet.appendRow([
    key, JSON.stringify(learned), JSON.stringify(suspect), JSON.stringify(wrongQuiz), nowStr, extrasJson
  ]);
}

function doGet(e) {
  const { logSheet, targetSheet, noteSheet, appSettingSheet, knowledgeSheet } = getOrCreateSheets();

  // 1. 演習ログ読込
  const logs = [];
  const logLast = logSheet.getLastRow();
  if (logLast >= 2) {
    const numCols = Math.max(14, logSheet.getLastColumn());
    const rows = logSheet.getRange(2, 1, logLast - 1, numCols).getValues();
    rows.forEach(r => {
      if (!r[0] && !r[4]) return;
      logs.push({
        id: String(r[0] || ''),
        date: formatCellDate(r[1]),
        year: String(r[2] || ''),
        examType: String(r[3] || '本試'),
        subject: String(r[4] || ''),
        timeLimitMin: Number(r[5]) || 0,
        totalElapsedSec: Number(r[6]) || 0,
        inTimeScore: Number(r[7]) || 0,
        overTimeScore: Number(r[8]) || 0,
        totalScore: Number(r[9]) || 0,
        maxScore: Number(r[10]) || 100,
        sections: safeJsonParse(r[11], []),
        memo: String(r[12] || ''),
        missedQuestions: safeJsonParse(r[13], [])
      });
    });
  }

  // 2. 目標時間設定＆解く順番読込
  const targets = {};
  const orders = {};
  const tLast = targetSheet.getLastRow();
  if (tLast >= 2) {
    const tRows = targetSheet.getRange(2, 1, tLast - 1, 3).getValues();
    tRows.forEach(r => {
      if (!r[0]) return;
      const sub = String(r[0]);
      const parsedMin = safeJsonParse(r[1], null);
      if (Array.isArray(parsedMin)) targets[sub] = parsedMin;
      const parsedOrder = safeJsonParse(r[2], null);
      if (Array.isArray(parsedOrder)) orders[sub] = parsedOrder;
    });
  }

  // 3. ミス問題メモ読込
  const notes = [];
  const nLast = noteSheet.getLastRow();
  if (nLast >= 2) {
    const nRows = noteSheet.getRange(2, 1, nLast - 1, 7).getValues();
    nRows.forEach(r => {
      if (!r[0]) return;
      notes.push({
        id: String(r[0]),
        date: formatCellDate(r[1]),
        year: String(r[2] || ''),
        sub: String(r[3] || ''),
        q: String(r[4] || ''),
        tag: String(r[5] || ''),
        body: String(r[6] || '')
      });
    });
    notes.reverse(); // 新しい順
  }

  // 4. アプリ設定読込（2026年目標配点・攻略リンクなど）
  let goal2026 = null;
  const sLast = appSettingSheet.getLastRow();
  if (sLast >= 2) {
    const sRows = appSettingSheet.getRange(2, 1, sLast - 1, 2).getValues();
    sRows.forEach(r => {
      if (String(r[0]) === 'goal2026') {
        const parsed = safeJsonParse(r[1], null);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          goal2026 = parsed;
        }
      }
    });
  }

  // 5. 基礎知識進捗読込（【同期パッチ】6列目の srs / stats / touched も返す）
  const knowledgeProgress = {};
  const kLast = knowledgeSheet.getLastRow();
  if (kLast >= 2) {
    const kRows = knowledgeSheet.getRange(2, 1, kLast - 1, 6).getValues();
    kRows.forEach(r => {
      if (!r[0]) return;
      const k = String(r[0]).trim();
      const ex = safeJsonParse(r[5], {});
      knowledgeProgress[k] = {
        learnedIds: safeJsonParse(r[1], []),
        suspectIds: safeJsonParse(r[2], []),
        wrongQuizIds: safeJsonParse(r[3], []),
        updatedAt: formatCellDate(r[4]),
        srs: ex.srs || {},
        stats: ex.stats || {},
        touched: ex.touched || {}
      };
    });
  }

  return ContentService
    .createTextOutput(JSON.stringify({
      status: 'ok',
      logs,
      targets,
      orders,
      notes,
      goal2026,
      knowledgeProgress
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

function upsertNote(noteSheet, note) {
  if (!note || !note.id) return;
  const id = String(note.id);
  const nowStr = note.date || Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyy-MM-dd HH:mm');
  const rowData = [
    id,
    nowStr,
    String(note.year || ''),
    String(note.sub || ''),
    String(note.q || ''),
    String(note.tag || ''),
    String(note.body || '')
  ];

  const last = noteSheet.getLastRow();
  if (last >= 2) {
    const ids = noteSheet.getRange(2, 1, last - 1, 1).getValues();
    for (let i = 0; i < ids.length; i++) {
      if (String(ids[i][0]) === id) {
        noteSheet.getRange(i + 2, 1, 1, 7).setValues([rowData]);
        return;
      }
    }
  }
  noteSheet.appendRow(rowData);
}

function upsertAppSetting(sheet, key, valueObj) {
  const nowStr = Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyy-MM-dd HH:mm:ss');
  const valJson = JSON.stringify(valueObj);
  const last = sheet.getLastRow();
  if (last >= 2) {
    const keys = sheet.getRange(2, 1, last - 1, 1).getValues();
    for (let i = 0; i < keys.length; i++) {
      if (String(keys[i][0]) === key) {
        sheet.getRange(i + 2, 1, 1, 3).setValues([[key, valJson, nowStr]]);
        return;
      }
    }
  }
  sheet.appendRow([key, valJson, nowStr]);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const body = JSON.parse(e.postData.contents);
    const action = body.action;
    const { logSheet, targetSheet, noteSheet, appSettingSheet, knowledgeSheet } = getOrCreateSheets();

    if (action === 'saveLog') {
      const d = body.data || {};
      const id = 'LOG_' + Date.now();
      const nowStr = Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyy-MM-dd HH:mm');
      logSheet.appendRow([
        id,
        nowStr,
        String(d.year || ''),
        String(d.examType || '本試'),
        String(d.subject || ''),
        Number(d.timeLimitMin) || 0,
        Number(d.totalElapsedSec) || 0,
        Number(d.inTimeScore) || 0,
        Number(d.overTimeScore) || 0,
        Number(d.totalScore) || 0,
        Number(d.maxScore) || 100,
        JSON.stringify(d.sections || []),
        String(d.memo || ''),
        JSON.stringify(d.missedQuestions || [])
      ]);
      return ContentService.createTextOutput(JSON.stringify({ status: 'ok', id }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    if (action === 'saveTarget') {
      const sub = String(body.subject || '');
      if (!sub) {
        return ContentService.createTextOutput(JSON.stringify({ status: 'error', message: 'Missing subject' }))
          .setMimeType(ContentService.MimeType.JSON);
      }
      const hasMins = Array.isArray(body.targetMinutes);
      const hasOrder = Array.isArray(body.sectionOrder);
      const minsJson = hasMins ? JSON.stringify(body.targetMinutes) : '';
      const orderJson = hasOrder ? JSON.stringify(body.sectionOrder) : '';
      const last = targetSheet.getLastRow();
      let updated = false;
      if (last >= 2) {
        const subs = targetSheet.getRange(2, 1, last - 1, 1).getValues();
        for (let i = 0; i < subs.length; i++) {
          if (String(subs[i][0]) === sub) {
            if (hasMins) targetSheet.getRange(i + 2, 2).setValue(minsJson);
            if (hasOrder) targetSheet.getRange(i + 2, 3).setValue(orderJson);
            updated = true;
            break;
          }
        }
      }
      if (!updated) {
        targetSheet.appendRow([sub, minsJson, orderJson]);
      }
      return ContentService.createTextOutput(JSON.stringify({ status: 'ok' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    if (action === 'saveGoal') {
      const goal = body.goal2026;
      if (!goal || typeof goal !== 'object' || Array.isArray(goal)) {
        return ContentService.createTextOutput(JSON.stringify({ status: 'error', message: 'Invalid goal2026' }))
          .setMimeType(ContentService.MimeType.JSON);
      }
      upsertAppSetting(appSettingSheet, 'goal2026', goal);
      return ContentService.createTextOutput(JSON.stringify({ status: 'ok' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    if (action === 'saveKnowledge') {
      const subjectKey = String(body.subjectKey || body.subject || '').trim();
      if (!subjectKey) {
        return ContentService.createTextOutput(JSON.stringify({ status: 'error', message: 'Missing subjectKey' }))
          .setMimeType(ContentService.MimeType.JSON);
      }
      upsertKnowledgeProgress(knowledgeSheet, subjectKey, body.progress || body);
      return ContentService.createTextOutput(JSON.stringify({ status: 'ok' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    if (action === 'saveNote') {
      upsertNote(noteSheet, body.note);
      return ContentService.createTextOutput(JSON.stringify({ status: 'ok' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    if (action === 'syncNotes') {
      const list = Array.isArray(body.notes) ? body.notes : [];
      list.forEach(n => upsertNote(noteSheet, n));
      return ContentService.createTextOutput(JSON.stringify({ status: 'ok', count: list.length }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    if (action === 'deleteNote') {
      const targetId = String(body.id || '');
      const last = noteSheet.getLastRow();
      if (last >= 2 && targetId) {
        const ids = noteSheet.getRange(2, 1, last - 1, 1).getValues();
        for (let i = ids.length - 1; i >= 0; i--) {
          if (String(ids[i][0]) === targetId) {
            noteSheet.deleteRow(i + 2);
            break;
          }
        }
      }
      return ContentService.createTextOutput(JSON.stringify({ status: 'ok' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    return ContentService.createTextOutput(JSON.stringify({ status: 'error', message: 'Unknown action' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: 'error', message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
