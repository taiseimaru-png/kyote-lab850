/**
 * kyote-lab850 「情報I」同期パッチ（srs / stats / touched / updatedAt 対応）
 *
 * ※既存GASコード未確認のため、「既存の saveKnowledge 処理の保存直前」に差し込む形で書いてある。
 *   既存コードを貼ってもらえれば、実コードに合わせた完全版に直せる。
 *
 * 後方互換:
 *  - 旧クライアント（srs等を送らない）→ 既存の learnedIds / suspectIds / wrongQuizIds だけ従来通り保存
 *  - 旧GAS（このパッチ未適用）→ 新クライアントの追加フィールドは無視されるだけで動作は変わらない
 */

/** 保存済み progress（old）と受信 progress（inc）をマージして返す。 */
function mergeKnowledgeProgress_(old, inc) {
  old = old || {};
  inc = inc || {};
  var out = {};
  // 既存3フィールド: 従来どおり受信値で上書き（受信に無ければ既存を維持）
  ['learnedIds', 'suspectIds', 'wrongQuizIds'].forEach(function (k) {
    out[k] = Array.isArray(inc[k]) ? inc[k] : (old[k] || []);
  });

  // srs: 問題IDごとに at が新しい方を採用
  var srs = {};
  [old.srs, inc.srs].forEach(function (src) {
    if (!src || typeof src !== 'object') return;
    Object.keys(src).forEach(function (id) {
      var v = src[id];
      if (!v || typeof v !== 'object') return;
      var cur = srs[id];
      if (!cur || (Number(v.at) || 0) > (Number(cur.at) || 0)) srs[id] = v;
    });
  });
  out.srs = srs;

  // stats: キーごとに ok / ng それぞれ最大値
  var stats = {};
  [old.stats, inc.stats].forEach(function (src) {
    if (!src || typeof src !== 'object') return;
    Object.keys(src).forEach(function (k) {
      var v = src[k];
      if (!v || typeof v !== 'object') return;
      var cur = stats[k] || (stats[k] = { ok: 0, ng: 0 });
      cur.ok = Math.max(cur.ok, Number(v.ok) || 0);
      cur.ng = Math.max(cur.ng, Number(v.ng) || 0);
    });
  });
  out.stats = stats;

  // touched: 章ごとに最大の時刻
  var touched = {};
  [old.touched, inc.touched].forEach(function (src) {
    if (!src || typeof src !== 'object') return;
    Object.keys(src).forEach(function (k) {
      touched[k] = Math.max(touched[k] || 0, Number(src[k]) || 0);
    });
  });
  out.touched = touched;

  out.updatedAt = Math.max(Number(old.updatedAt) || 0, Number(inc.updatedAt) || 0) || Date.now();
  return out;
}

/*
 * 使い方（既存の doPost 内、action === 'saveKnowledge' の分岐）:
 *
 *   // 変更前（イメージ）
 *   //   store[subjectKey] = body.progress;
 *   // 変更後
 *   //   store[subjectKey] = mergeKnowledgeProgress_(store[subjectKey], body.progress);
 *
 * doGet は knowledgeProgress[subjectKey] にそのまま保存オブジェクトを返していれば変更不要
 * （追加フィールドも一緒に返り、クライアント側がマージする）。
 */
