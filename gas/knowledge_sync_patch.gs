/**
 * kyote-lab850 「情報I」同期パッチ（srs / stats / touched 対応）
 * 既存GAS（演習ログ／目標時間／ミス問題メモ／アプリ設定／知識進捗）に合わせた版。
 *
 * 方針:
 *  - 「知識進捗」シートに6列目「拡張データJSON」を追加（既存5列は一切変更しない）
 *  - 旧クライアント（srs等を送らない）→ 6列目は触らず、従来どおり動く
 *  - 旧GAS + 新クライアント → 追加フィールドは無視されるだけ
 *
 * 適用手順（3か所を差し替え）:
 *  1) getOrCreateSheets() の knowledgeSheet 部分を、下の【1】に差し替え
 *  2) upsertKnowledgeProgress() を、下の【2】に丸ごと差し替え（mergeExtras_ も一緒に貼る）
 *  3) doGet() の「5. 基礎知識進捗読込」ブロックを、下の【3】に差し替え
 *  → デプロイ「新バージョン」で更新（URLは変わらない）
 */

/* ===== 【1】getOrCreateSheets() 内の knowledgeSheet 部分 ===== */
/*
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
*/

/* ===== 【2】マージ関数 + upsertKnowledgeProgress（置き換え） ===== */

/** 保存済み拡張データ(old)と受信データ(inc)をマージ。srs=atが新しい方 / stats=ok・ng最大 / touched=最大 */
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
  // 新クライアントだけが srs / stats / touched を送る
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

/* ===== 【3】doGet() 内「5. 基礎知識進捗読込」（置き換え） ===== */
/*
  // 5. 基礎知識進捗読込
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
*/
