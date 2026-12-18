/* chem_lecture.js — 講義モード（スライド式）と分子の描画
 * chem.html の本体スクリプトより「前」に読む。本体のグローバル（FACT, state, CHAPTERS, MOD, commit など）は
 * 呼ばれたときに参照するので、読み込み順は問題ない。形式は CHEM_SPEC.md §10。
 */
const LEC_KEY = 'kyote_chem_lec_v1';
let LECP = (() => { try { return JSON.parse(localStorage.getItem(LEC_KEY) || '{}') || {}; } catch (e) { return {}; } })();
const saveLecP = (sync) => { try { localStorage.setItem(LEC_KEY, JSON.stringify(LECP)); } catch (e) {} if (sync && typeof commit === 'function') commit(); };
let LEC = { id: null, i: 0, qs: {}, toc: false };
const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');

/* ───────── 分子の描画（骨格式） ───────── */
const ATOM_COL = { O: '#b8564a', N: '#4b6fa8', S: '#a98a2e', Cl: '#3f8a5a', Br: '#8a5a3a', F: '#3f8a5a', I: '#7a4a8a', P: '#a8702e' };
const SUBS = '₀₁₂₃₄₅₆₇₈₉';
const sub = n => String(n).split('').map(d => SUBS[+d]).join('');
function molSVG(smi) {
  const m = (window.CHEM_MOLS || {})[smi];
  if (!m) return '';
  const K = 19, PAD = 16;
  const xs = m.a.map(a => a[1]), ys = m.a.map(a => a[2]);
  const minx = Math.min(...xs), miny = Math.min(...ys);
  const W = (Math.max(...xs) - minx) * K + PAD * 2, H = (Math.max(...ys) - miny) * K + PAD * 2;
  const P = i => [(m.a[i][1] - minx) * K + PAD, (m.a[i][2] - miny) * K + PAD];
  const labeled = i => m.a[i][0] !== 'C' || m.a.length === 1;
  let g = '';
  m.b.forEach(([i, j, o, side, st]) => {
    let [x1, y1] = P(i), [x2, y2] = P(j);
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len, nx = -uy, ny = ux;
    if (labeled(i)) { x1 += ux * 9; y1 += uy * 9; }
    if (labeled(j)) { x2 -= ux * 9; y2 -= uy * 9; }
    const ln = (a, b, c, d) => `<line x1="${a.toFixed(1)}" y1="${b.toFixed(1)}" x2="${c.toFixed(1)}" y2="${d.toFixed(1)}"/>`;
    const off = d => ln(x1 + nx * d, y1 + ny * d, x2 + nx * d, y2 + ny * d);
    if (st === 1) { const w = 4.4; g += `<polygon class="wg" points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x2 + nx * w).toFixed(1)},${(y2 + ny * w).toFixed(1)} ${(x2 - nx * w).toFixed(1)},${(y2 - ny * w).toFixed(1)}"/>`; }
    else if (st === 2) { const N = 6; for (let k = 1; k <= N; k++) { const t = k / (N + 1), w = 0.8 + 4.2 * t, cx = x1 + dx * t * (1 - 0.0), cy = y1 + dy * t; g += ln(cx - nx * w, cy - ny * w, cx + nx * w, cy + ny * w); } }
    else if (o === 1) g += ln(x1, y1, x2, y2);
    else if (o === 3) g += off(-3.6) + ln(x1, y1, x2, y2) + off(3.6);
    else if (side === 0) g += off(-2.6) + off(2.6);
    else {
      g += ln(x1, y1, x2, y2);
      const d = side * 4.6, sh = len * 0.14;
      g += ln(x1 + nx * d + ux * sh, y1 + ny * d + uy * sh, x2 + nx * d - ux * sh, y2 + ny * d - uy * sh);
    }
  });
  let t = '';
  m.a.forEach((a, i) => {
    if (!labeled(i)) return;
    const [x, y] = P(i);
    const col = ATOM_COL[a[0]] || 'currentColor';
    const h = a[4] > 0 ? 'H' + (a[4] > 1 ? sub(a[4]) : '') : '';
    const chg = a[3] ? (Math.abs(a[3]) > 1 ? Math.abs(a[3]) : '') + (a[3] > 0 ? '⁺' : '⁻') : '';
    t += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" class="mbg"/><text x="${x.toFixed(1)}" y="${y.toFixed(1)}" fill="${col}">${esc(a[0] + h + chg)}</text>`;
  });
  return `<svg class="mol" viewBox="0 0 ${W.toFixed(0)} ${H.toFixed(0)}" width="${W.toFixed(0)}" height="${H.toFixed(0)}" role="img" aria-label="構造式"><g class="mb">${g}</g><g class="ml">${t}</g></svg>`;
}

/* ───────── ブロックの部品 ───────── */
const node = n => `<div class="fn">${n.smi ? `<div class="molbox">${molSVG(n.smi)}</div>` : ''}<div class="fname">${rich(n.name)}</div>${n.sub ? `<div class="fsub">${rich(n.sub)}</div>` : ''}</div>`;
const arrow = a => `<div class="far"><div class="fal">${rich(a.ar)}</div>${a.sub ? `<div class="fsub">${rich(a.sub)}</div>` : ''}<div class="fline"></div></div>`;
function micelleSVG() {
  let s = '', n = 18;
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2, c = Math.cos(a), d = Math.sin(a);
    s += `<line x1="${(160 + c * 118).toFixed(1)}" y1="${(140 + d * 118).toFixed(1)}" x2="${(160 + c * 62).toFixed(1)}" y2="${(140 + d * 62).toFixed(1)}" class="mtail"/><circle cx="${(160 + c * 126).toFixed(1)}" cy="${(140 + d * 126).toFixed(1)}" r="8" class="mhead"/>`;
  }
  return `<svg class="mic" viewBox="0 0 320 296" width="320" height="296" role="img" aria-label="ミセルの模式図">
    <circle cx="160" cy="140" r="56" class="moil"/>${s}
    <text x="160" y="144" text-anchor="middle" class="mtx">油汚れ</text>
    <text x="160" y="290" text-anchor="middle" class="mtx2">● 親水基（頭・外側）　— 疎水基（しっぽ・内側）</text></svg>`;
}
const SR = {
  lead: s => `${s.text ? `<p class="ltext">${rich(s.text)}</p>` : ''}${(s.mols || []).length ? `<div class="mgal">${s.mols.map(m => `<div class="mcard"><div class="molbox">${molSVG(m.smi)}</div><div class="fname">${rich(m.name)}</div>${m.note ? `<div class="fsub">${rich(m.note)}</div>` : ''}</div>`).join('')}</div>` : ''}`,
  chips: s => `<div class="chipsrow">${s.items.map(c => `<div class="bigchip"><div class="bc">${esc(c.big)}</div><div class="bs">${esc(c.small)}</div></div>`).join('')}</div>`,
  point: s => `<ul class="lbul">${s.bullets.map(b => `<li>${rich(b)}</li>`).join('')}</ul>`,
  flow: s => s.rows.map(r => `<div class="frow">${r.map(x => x.ar ? arrow(x) : node(x)).join('')}</div>`).join(''),
  fork: s => `<div class="fork"><div class="froot">${node(s.root)}</div><div class="fbrs">${s.forks.map(f => `<div class="fbr"><div class="fbar"><div class="fal">${rich(f.ar)}</div><div class="fline"></div></div>${node(f)}</div>`).join('')}</div></div>`,
  table: s => `<div class="tscroll"><table class="ltab"><thead><tr>${s.head.map(h => `<th>${rich(h)}</th>`).join('')}</tr></thead><tbody>${s.rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' class="t0"' : ''} data-l="${esc(s.head[i])}">${rich(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`,
  compare: s => `<div class="cmp">${s.cols.map(c => `<div class="cmpc"><div class="cmpt">${rich(c.title)}</div>${c.smi ? `<div class="molbox">${molSVG(c.smi)}</div>` : ''}<ul class="lbul sm">${c.items.map(b => `<li>${rich(b)}</li>`).join('')}</ul></div>`).join('')}</div>`,
  ladder: s => `<div class="ladder"><div class="lside"><span>${esc(s.top)}</span><i></i><span>${esc(s.bottom)}</span></div><div class="lsteps">${s.items.map((x, i) => `<div class="lstep" style="--a:${Math.max(6, 34 - i * 9)}%"><div class="lsn">${i + 1}</div>${x.smi ? `<div class="molbox sm">${molSVG(x.smi)}</div>` : ''}<div><div class="fname" style="text-align:left">${rich(x.name)}</div>${x.sub ? `<div class="fsub" style="text-align:left">${rich(x.sub)}</div>` : ''}</div></div>`).join('')}</div></div>`,
  layers: s => `<div class="reag">🧪 ${rich(s.reagent)} を加えて振る</div><div class="lay up"><div class="layt">${esc(s.upper.title)}（上）</div><div class="pills">${s.upper.items.map(x => `<span class="pill">${rich(x)}</span>`).join('')}</div></div><div class="lay dn"><div class="layt">${esc(s.lower.title)}（下）</div><div class="pills">${s.lower.items.map(x => `<span class="pill hot">${rich(x)}</span>`).join('')}</div></div>`,
  micelle: () => `<div class="micbox">${micelleSVG()}</div>`,
  why: s => `<div class="whyb"><div class="bh">💡 なぜ？</div><div>${rich(s.text)}</div></div>`,
  trap: s => `<div class="trapb"><div class="bh">⚠️ 共テのひっかけ</div>${s.items.map(x => `<div class="trow"><div class="tng"><span class="tmk">✕</span>${rich(x.ng)}</div><div class="tok"><span class="tmk">○</span>${rich(x.ok)}</div></div>`).join('')}</div>`,
  steps: s => `<ol class="stp">${s.items.map(x => `<li>${rich(x)}</li>`).join('')}</ol>`,
  calc: s => `<div class="calc">${s.lines.map(x => `<div>${rich(x)}</div>`).join('')}</div>`,
  fig: s => `<figure class="figbox">${(window.CHEM_FIGS && window.CHEM_FIGS[s.name]) ? window.CHEM_FIGS[s.name](s) : ''}${s.cap ? `<figcaption>${rich(s.cap)}</figcaption>` : ''}</figure>`,
  kv: s => `<dl class="kv">${s.items.map(x => `<dt>${rich(x.t)}</dt><dd>${rich(x.d)}</dd>`).join('')}</dl>`
};
const FULL = new Set(['flow', 'fork', 'table', 'lead', 'compare', 'fig']);

/* ───────── 講義の章リスト（手作り CHEM_LECS[unit] → なければ chapters から自動） ───────── */
function autoSlides(ch) {
  const facts = FACTS.filter(f => f.ch === ch.id && !f.path && !f.ox);
  const out = [{ h: ch.title, blocks: [{ k: 'lead', text: ch.summary }] }];
  (ch.sections || []).forEach(sec => {
    const sentences = sec.body.split('。').map(x => x.trim()).filter(Boolean).map(x => x + '。');
    out.push({ h: sec.heading, yt: sec.yt, blocks: [{ k: 'point', bullets: sentences }] });
  });
  if (facts.length) out.push({ k: 'quiz', ids: facts.slice(0, 5).map(f => f.id) });
  return out;
}
function lecList() {
  const hand = (window.CHEM_LECS || {})[U];
  if (hand && hand.length) return hand.map((l, i) => ({ ...l, no: i + 1, hand: true }));
  return CHAPTERS.map((c, i) => ({ id: c.id, no: i + 1, title: c.title.replace(/^第\d+章：/, ''), part: '', rel: c.id, yt: c.yt, slides: autoSlides(c), hand: false }));
}
const lecById = id => lecList().find(l => l.id === id);
function lecSeen(l) { return (LECP[l.id] || {}).seen || 0; }
function weakScore(ch) {
  const id = ch.rel || ch.id;
  const ids = FACTS.filter(f => f.ch === id && !f.path && !f.ox).map(f => f.id);
  if (!ids.length) return 0;
  const w = ids.filter(x => has('wrongQuizIds', x)).length, s = ids.filter(x => has('suspectIds', x)).length;
  const st = state.stats['c:' + id] || { ok: 0, ng: 0 };
  return (w * 2 + s + st.ng * 0.5) / ids.length;
}
/* ホーム用：苦手な「問題の章」。講義側は lecFor() で対応する講義を探す */
function weakestChapter() {
  const scored = CHAPTERS.map(c => ({ c, sc: weakScore(c) })).sort((a, b) => b.sc - a.sc);
  if (scored.length && scored[0].sc > 0) return scored[0].c;
  return CHAPTERS[0];
}
function lecFor(chId) {
  const ls = lecList();
  return ls.find(l => l.rel === chId && lecSeen(l) < l.slides.length) || ls.find(l => l.rel === chId) || ls[0];
}

/* ───────── 講義タブ ───────── */
function openLecture(id, i) {
  let l = lecById(id);
  if (!l) l = lecFor(id); /* 問題の章 ID が来たとき */
  LEC = { id: l.id, i: i || 0, qs: {}, toc: false };
  if (view !== 'lec') go('lec'); else { renderLecture(); window.scrollTo(0, 0); }
}
function renderLecture() {
  const el = document.getElementById('v-lec');
  if (LEC.id && lecById(LEC.id)) renderPlayer(el); else { LEC.id = null; renderLecList(el); }
}
function renderLecList(el) {
  const ls = lecList();
  const wk = weakestChapter();
  const rec = weakScore(wk) > 0 ? lecFor(wk.id) : (ls.find(l => lecSeen(l) < l.slides.length) || ls[0]);
  const parts = [...new Set(ls.map(l => l.part || ''))];
  const card = l => {
    const n = l.slides.length, seen = Math.min(lecSeen(l), n), pct = Math.round(seen / n * 100), w = weakScore(l);
    return `<button class="lcard" data-l="${l.id}"><div class="lnum">${l.no}</div><div class="lbody">
      <div class="ltitle">${esc(l.title)}</div>
      <div class="lsum">${l.slides.filter(s => s.h).map(s => esc(s.h.replace(/：.*/, ''))).slice(0, 6).join(' ／ ')}</div>
      <div class="ltags">${l.hand ? '<span class="tg hand">図解</span>' : '<span class="tg">要点</span>'}${w > 0.35 ? '<span class="tg weak">苦手ぎみ</span>' : ''}<span class="tg">${n}枚</span>${pct >= 100 ? '<span class="tg done">✓ 完了</span>' : seen ? `<span class="tg">${pct}%</span>` : ''}</div>
      <div class="lprog"><div style="width:${pct}%"></div></div></div></button>`;
  };
  const resume = lecSeen(rec) > 0 && lecSeen(rec) < rec.slides.length;
  el.innerHTML = `
    <div class="card hero">
      <div class="eyebrow">${weakScore(rec) > 0 ? '苦手から' : 'つづきから'}</div>
      <h2>${rec.no}. ${esc(rec.title)}</h2>
      <p class="muted small">${MOD.video ? esc(MOD.video.title) : ''}</p>
      <div class="grid2" style="margin-top:8px"><button class="btn primary" id="lecRec">▶ ${resume ? `${lecSeen(rec)}枚目から再開` : 'はじめる'}</button>${rec.yt ? ytA(rec.yt) : '<span></span>'}</div>
    </div>
    <div class="jumpbar">${ls.map(l => `<button data-j="${l.id}">${l.no}</button>`).join('')}</div>
    ${parts.map(p => `<h3 class="sechead">${esc(p || MOD.title + ' の講義')}</h3><div class="lgrid">${ls.filter(l => (l.part || '') === p).map(card).join('')}</div>`).join('')}`;
  el.querySelector('#lecRec').onclick = () => openLecture(rec.id, resume ? lecSeen(rec) - 1 : 0);
  el.querySelectorAll('[data-l]').forEach(b => b.onclick = () => openLecture(b.dataset.l, 0));
  el.querySelectorAll('[data-j]').forEach(b => b.onclick = () => openLecture(b.dataset.j, 0));
}
function lecMark(l, i) {
  const p = LECP[l.id] || (LECP[l.id] = { seen: 0 });
  const before = p.seen || 0;
  p.seen = Math.max(before, i + 1);
  if (p.seen !== before) saveLecP(p.seen >= l.slides.length || p.seen % 4 === 0);
}
function slideHTML(s) {
  if (s.k === 'quiz') return quizSlide(s);
  const blocks = s.blocks || [s];
  const half = blocks.filter(b => !FULL.has(b.k));
  const lastHalf = half.length % 2 ? half[half.length - 1] : null;
  const inner = blocks.map(b => `<div class="blk k-${b.k}${FULL.has(b.k) || b === lastHalf ? ' full' : ''}">${(SR[b.k] || (() => ''))(b)}</div>`).join('');
  return `<h2 class="sh">${rich(s.h || '')}</h2><div class="sbody">${inner}</div>${s.note ? `<div class="lnote">${rich(s.note)}</div>` : ''}${s.yt ? `<div class="lyt">${ytA(s.yt)}</div>` : ''}`;
}
function tocHTML(cur) {
  return `<div class="toc" id="toc"><div class="tocin">
    <div class="toch"><b>目次（${esc(MOD.title)}）</b><button class="btn ghost" id="tocX">✕ 閉じる</button></div>
    ${lecList().map(l => `<details ${l.id === cur.id ? 'open' : ''}><summary><span class="tn">${l.no}</span>${esc(l.title)}<span class="muted small">　${Math.min(lecSeen(l), l.slides.length)}/${l.slides.length}</span></summary>
      <div class="tocs">${l.slides.map((s, i) => `<button data-tl="${l.id}" data-ti="${i}" class="${l.id === cur.id && i === LEC.i ? 'on' : ''}">${i + 1}. ${esc(s.k === 'quiz' ? '確認クイズ' : s.h)}</button>`).join('')}</div></details>`).join('')}
  </div></div>`;
}
function renderPlayer(el) {
  const ls = lecList(), l = lecById(LEC.id), slides = l.slides, idx = ls.findIndex(x => x.id === l.id);
  LEC.i = Math.max(0, Math.min(LEC.i, slides.length - 1));
  const s = slides[LEC.i], last = LEC.i === slides.length - 1, next = ls[idx + 1], prev = ls[idx - 1];
  lecMark(l, LEC.i);
  el.innerHTML = `
    <div class="ptop"><button class="btn ghost" id="lecBack">← 一覧</button><button class="btn ghost" id="tocBtn">☰ 目次</button><div class="ptitle">${l.no}. ${esc(l.title)}</div><div class="pcount">${LEC.i + 1} / ${slides.length}</div></div>
    <div class="dots">${slides.map((_, i) => `<i class="${i === LEC.i ? 'on' : i < LEC.i ? 'past' : ''}" data-i="${i}"></i>`).join('')}</div>
    <div class="slide" id="slide">${slideHTML(s)}</div>
    ${last ? `<div class="chend card"><div class="eyebrow">この章はここまで</div><div class="grid2" style="margin-top:6px"><button class="btn" id="lecDrill">🎯 この章を演習</button>${next ? `<button class="btn primary" id="lecNextCh">次の章：${esc(next.title)} ▶</button>` : '<button class="btn primary" id="lecBack2">講義一覧へ</button>'}</div></div>` : ''}
    <div class="actionbar"><div class="grid2">
      <button class="btn" id="lecPrev" ${LEC.i === 0 && !prev ? 'disabled' : ''}>◀ ${LEC.i === 0 && prev ? '前の章' : '前へ'}</button>
      <button class="btn primary" id="lecNext" ${last && !next ? 'disabled' : ''}>${last && next ? '次の章' : '次へ'} ▶</button>
    </div></div>
    ${LEC.toc ? tocHTML(l) : ''}`;
  const $ = q => el.querySelector(q);
  $('#lecBack').onclick = () => { LEC.id = null; renderLecture(); window.scrollTo(0, 0); };
  $('#tocBtn').onclick = () => { LEC.toc = true; renderLecture(); };
  $('#lecPrev').onclick = () => lecStep(-1);
  $('#lecNext').onclick = () => lecStep(1);
  if ($('#lecDrill')) $('#lecDrill').onclick = () => { go('home'); startSession('card', l.rel || l.id); };
  if ($('#lecNextCh')) $('#lecNextCh').onclick = () => openLecture(next.id, 0);
  if ($('#lecBack2')) $('#lecBack2').onclick = () => { LEC.id = null; renderLecture(); };
  el.querySelectorAll('.dots i').forEach(d => d.onclick = () => { LEC.i = +d.dataset.i; renderLecture(); window.scrollTo(0, 0); });
  if (LEC.toc) {
    $('#tocX').onclick = () => { LEC.toc = false; renderLecture(); };
    $('#toc').onclick = e => { if (e.target.id === 'toc') { LEC.toc = false; renderLecture(); } };
    el.querySelectorAll('[data-tl]').forEach(b => b.onclick = () => { LEC = { id: b.dataset.tl, i: +b.dataset.ti, qs: {}, toc: false }; renderLecture(); window.scrollTo(0, 0); });
    const on = el.querySelector('.tocs .on'); if (on) on.scrollIntoView({ block: 'center' });
  }
  bindQuiz(el, s);
  const sl = $('#slide');
  let x0 = null, y0 = 0;
  sl.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  sl.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) lecStep(dx < 0 ? 1 : -1);
  }, { passive: true });
}
/* 章の端では、となりの章へそのまま進む */
function lecStep(d) {
  const ls = lecList(), idx = ls.findIndex(x => x.id === LEC.id), l = ls[idx];
  const ni = LEC.i + d;
  if (ni >= l.slides.length) { if (!ls[idx + 1]) return; LEC = { id: ls[idx + 1].id, i: 0, qs: {}, toc: false }; }
  else if (ni < 0) { if (!ls[idx - 1]) return; LEC = { id: ls[idx - 1].id, i: ls[idx - 1].slides.length - 1, qs: {}, toc: false }; }
  else LEC.i = ni;
  renderLecture(); window.scrollTo(0, 0);
}
document.addEventListener('keydown', e => {
  if (typeof view === 'undefined' || view !== 'lec' || !LEC.id) return;
  if (e.key === 'ArrowRight') lecStep(1); else if (e.key === 'ArrowLeft') lecStep(-1);
  else if (e.key === 'Escape' && LEC.toc) { LEC.toc = false; renderLecture(); }
});

/* ───────── 確認クイズ（章末）。既存の fact を使い、結果は演習と同じ記録に入れる ───────── */
function quizSlide(s) {
  const ids = s.ids.filter(id => FACT[id]);
  const Q = LEC.qs[ids.join()] || (LEC.qs[ids.join()] = { idx: 0, ok: 0, ans: null, ch: {} });
  if (Q.idx >= ids.length) {
    const rate = Q.ok / ids.length;
    return `<h2 class="sh">確認クイズ　結果</h2><div class="qres"><div class="bigscore">${Q.ok} / ${ids.length}</div><p class="ltext">${rate === 1 ? '全問正解。この章は力がついとる。' : rate >= 0.6 ? 'もう少し。間違えた問題は演習の「間違えた問題だけ」で出てくる。' : 'この章はまだ怪しい。目次から戻って、図をもう一度見てみよう。'}</p></div>`;
  }
  const f = FACT[ids[Q.idx]];
  if (!Q.ch[f.id]) Q.ch[f.id] = buildChoices(f);
  const cs = Q.ch[f.id];
  return `<h2 class="sh">確認クイズ <span class="muted">${Q.idx + 1} / ${ids.length}</span></h2>
    <div class="qbox">${esc(f.q)}</div>
    <div class="choices">${cs.map((c, i) => `<button class="choice ${Q.ans === null ? '' : c === f.a ? 'ok' : (i === Q.ans ? 'ng' : '')}" data-ci="${i}" ${Q.ans !== null ? 'disabled' : ''}>${esc(c)}</button>`).join('')}</div>
    ${Q.ans !== null ? `<div class="ansbox"><div class="verdict ${cs[Q.ans] === f.a ? 'ok' : 'ng'}">${cs[Q.ans] === f.a ? '⭕ 正解' : '❌ 不正解'}</div><div class="a">${esc(f.a)}</div>${factDetail(f)}<button class="btn primary block" id="qNext" style="margin-top:10px">${Q.idx + 1 >= ids.length ? '結果を見る' : '次の問題 ▶'}</button></div>` : ''}`;
}
function bindQuiz(el, s) {
  if (s.k !== 'quiz') return;
  const ids = s.ids.filter(id => FACT[id]);
  const Q = LEC.qs[ids.join()];
  if (Q.idx >= ids.length) return;
  const f = FACT[ids[Q.idx]];
  el.querySelectorAll('[data-ci]').forEach(b => b.onclick = () => {
    if (Q.ans !== null) return;
    Q.ans = +b.dataset.ci;
    const ok = Q.ch[f.id][Q.ans] === f.a;
    if (ok) Q.ok++;
    srsRecord(f.id, ok);
    if (ok) { delFrom('wrongQuizIds', f.id); state.quizWins++; } else { addTo('wrongQuizIds', f.id); delFrom('learnedIds', f.id); }
    commit(); renderLecture();
  });
  const nx = el.querySelector('#qNext');
  if (nx) nx.onclick = () => { Q.idx++; Q.ans = null; renderLecture(); window.scrollTo(0, 0); };
}

/* ───────── 端末間同期（GAS）：既存の saveKnowledge の形のまま、別キーに「復習・成績・講義の進み」を載せる ─────────
 * subjectKey = SUBJECT_KEY + '_meta'、progress.learnedIds に「番号|文字列」の断片として入れる（サーバー側の変更は不要）。 */
const META_CHUNK = 8000;
function metaPack() {
  const day = ms => Math.round(ms / DAY_MS * 10000) / 10000;
  const srs = {}; for (const [id, v] of Object.entries(state.srs)) srs[id] = [v.step || 0, day(v.due)];
  const touched = {}; for (const [id, v] of Object.entries(state.touched)) touched[id] = day(v);
  const json = JSON.stringify({ v: 1, t: Date.now(), srs, touched, stats: state.stats, qw: state.quizWins, lec: LECP });
  const enc = encodeURIComponent(json), out = [];
  for (let i = 0; i * META_CHUNK < enc.length; i++) out.push(i + '|' + enc.slice(i * META_CHUNK, (i + 1) * META_CHUNK));
  return out;
}
function metaUnpack(arr) {
  if (!Array.isArray(arr) || !arr.length) return null;
  try {
    const parts = arr.map(String).map(s => [Number(s.slice(0, s.indexOf('|'))), s.slice(s.indexOf('|') + 1)]).sort((a, b) => a[0] - b[0]);
    return JSON.parse(decodeURIComponent(parts.map(p => p[1]).join('')));
  } catch (e) { return null; }
}
/* 合体：同じ問題は「最後にさわった方」の復習予定を採用。成績・講義は大きい方 */
function metaMerge(r) {
  if (!r || r.v !== 1) return false;
  const ms = d => d * DAY_MS;
  const rt = id => (r.touched && r.touched[id] != null) ? ms(r.touched[id]) : 0;
  const lt = id => state.touched[id] || 0;
  const ids = new Set([...Object.keys(r.srs || {}), ...Object.keys(state.srs)]);
  for (const id of ids) {
    if (rt(id) > lt(id) + 60000) { const v = (r.srs || {})[id]; if (v) state.srs[id] = { step: v[0], due: ms(v[1]) }; else delete state.srs[id]; }
  }
  for (const [id, d] of Object.entries(r.touched || {})) state.touched[id] = Math.max(state.touched[id] || 0, ms(d));
  for (const [k, v] of Object.entries(r.stats || {})) {
    const c = state.stats[k] || (state.stats[k] = {});
    for (const [f, n] of Object.entries(v || {})) if (typeof n === 'number') c[f] = Math.max(c[f] || 0, n);
  }
  state.quizWins = Math.max(state.quizWins || 0, r.qw || 0);
  for (const [id, p] of Object.entries(r.lec || {})) {
    const c = LECP[id] || (LECP[id] = { seen: 0 });
    c.seen = Math.max(c.seen || 0, p.seen || 0);
    if (p.done) c.done = true;
  }
  saveLecP(false);
  return true;
}
