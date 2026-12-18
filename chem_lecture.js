/* chem_lecture.js — 講義モード（スライド式）と分子の描画
 * chem.html の本体スクリプトより「前」に読む。本体のグローバル（FACT, state, CHAPTERS, MOD など）は
 * 呼ばれたときに参照するので、読み込み順は問題ない。
 * スライドの形式は CHEM_SPEC.md §10 を参照。
 */
const LEC_KEY = 'kyote_chem_lec_v1';
let LECP = (() => { try { return JSON.parse(localStorage.getItem(LEC_KEY) || '{}') || {}; } catch (e) { return {}; } })();
const saveLecP = () => { try { localStorage.setItem(LEC_KEY, JSON.stringify(LECP)); } catch (e) {} };
let LEC = { ch: null, i: 0, qs: {} };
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
  const labeled = i => m.a[i][0] !== 'C';
  let g = '';
  m.b.forEach(([i, j, o, side]) => {
    let [x1, y1] = P(i), [x2, y2] = P(j);
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len, nx = -uy, ny = ux;
    if (labeled(i)) { x1 += ux * 9; y1 += uy * 9; }
    if (labeled(j)) { x2 -= ux * 9; y2 -= uy * 9; }
    const ln = (a, b, c, d) => `<line x1="${a.toFixed(1)}" y1="${b.toFixed(1)}" x2="${c.toFixed(1)}" y2="${d.toFixed(1)}"/>`;
    const off = (d, k = 1) => ln(x1 + nx * d, y1 + ny * d, x2 + nx * d, y2 + ny * d);
    if (o === 1) g += ln(x1, y1, x2, y2);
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

/* ───────── スライドの部品 ───────── */
const node = n => `<div class="fn">${n.smi ? `<div class="molbox">${molSVG(n.smi)}</div>` : ''}<div class="fname">${rich(n.name)}</div>${n.sub ? `<div class="fsub">${rich(n.sub)}</div>` : ''}</div>`;
const arrow = a => `<div class="far"><div class="fal">${rich(a.ar)}</div>${a.sub ? `<div class="fsub">${rich(a.sub)}</div>` : ''}<div class="fline"></div></div>`;
const noteH = s => s.note ? `<div class="lnote">${rich(s.note)}</div>` : '';
function micelleSVG() {
  let s = '', n = 18;
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2, c = Math.cos(a), d = Math.sin(a);
    const x1 = 160 + c * 118, y1 = 140 + d * 118, x2 = 160 + c * 62, y2 = 140 + d * 62;
    s += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="mtail"/><circle cx="${(160 + c * 126).toFixed(1)}" cy="${(140 + d * 126).toFixed(1)}" r="8" class="mhead"/>`;
  }
  return `<svg class="mic" viewBox="0 0 320 296" width="320" height="296" role="img" aria-label="ミセルの模式図">
    <circle cx="160" cy="140" r="56" class="moil"/>${s}
    <text x="160" y="144" text-anchor="middle" class="mtx">油汚れ</text>
    <text x="160" y="290" text-anchor="middle" class="mtx2">● 親水基（頭・外側）　— 疎水基（しっぽ・内側）</text></svg>`;
}
const SR = {
  lead: s => `<p class="ltext">${rich(s.text)}</p>${(s.mols || []).length ? `<div class="mgal">${s.mols.map(m => `<div class="mcard"><div class="molbox">${molSVG(m.smi)}</div><div class="fname">${rich(m.name)}</div>${m.note ? `<div class="fsub">${rich(m.note)}</div>` : ''}</div>`).join('')}</div>` : ''}`,
  chips: s => `<div class="chipsrow">${s.items.map(c => `<div class="bigchip"><div class="bc">${esc(c.big)}</div><div class="bs">${esc(c.small)}</div></div>`).join('')}</div>`,
  point: s => `<ul class="lbul">${s.bullets.map(b => `<li>${rich(b)}</li>`).join('')}</ul>`,
  flow: s => s.rows.map(r => `<div class="frow">${r.map(x => x.ar ? arrow(x) : node(x)).join('')}</div>`).join(''),
  fork: s => `<div class="fork"><div class="froot">${node(s.root)}</div><div class="fbrs">${s.forks.map(f => `<div class="fbr"><div class="fbar"><div class="fal">${rich(f.ar)}</div><div class="fline"></div></div>${node(f)}</div>`).join('')}</div></div>`,
  table: s => `<div class="tscroll"><table class="ltab"><thead><tr>${s.head.map(h => `<th>${rich(h)}</th>`).join('')}</tr></thead><tbody>${s.rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' class="t0"' : ''} data-l="${esc(s.head[i])}">${rich(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`,
  compare: s => `<div class="cmp">${s.cols.map(c => `<div class="cmpc"><div class="cmpt">${rich(c.title)}</div>${c.smi ? `<div class="molbox">${molSVG(c.smi)}</div>` : ''}<ul class="lbul sm">${c.items.map(b => `<li>${rich(b)}</li>`).join('')}</ul></div>`).join('')}</div>`,
  ladder: s => `<div class="ladder"><div class="lside"><span>${esc(s.top)}</span><i></i><span>${esc(s.bottom)}</span></div><div class="lsteps">${s.items.map((x, i) => `<div class="lstep" style="--a:${Math.max(6, 34 - i * 9)}%"><div class="lsn">${i + 1}</div>${x.smi ? `<div class="molbox sm">${molSVG(x.smi)}</div>` : ''}<div><div class="fname">${rich(x.name)}</div>${x.sub ? `<div class="fsub">${rich(x.sub)}</div>` : ''}</div></div>`).join('')}</div></div>`,
  layers: s => `<div class="reag">🧪 ${rich(s.reagent)} を加えて振る</div><div class="lay up"><div class="layt">${esc(s.upper.title)}（上）</div><div class="pills">${s.upper.items.map(x => `<span class="pill">${rich(x)}</span>`).join('')}</div></div><div class="lay dn"><div class="layt">${esc(s.lower.title)}（下）</div><div class="pills">${s.lower.items.map(x => `<span class="pill hot">${rich(x)}</span>`).join('')}</div></div>`,
  micelle: () => `<div class="micbox">${micelleSVG()}</div>`
};

/* 講義の章ごとのスライド列。手作りがなければ chapters から自動で作る */
function autoSlides(ch) {
  const facts = FACTS.filter(f => f.ch === ch.id && !f.path && !f.ox);
  const out = [{ k: 'lead', h: ch.title, text: ch.summary }];
  (ch.sections || []).forEach(sec => {
    const sentences = sec.body.split('。').map(x => x.trim()).filter(Boolean).map(x => x + '。');
    out.push({ k: 'point', h: sec.heading, bullets: sentences, yt: sec.yt });
  });
  if (facts.length) out.push({ k: 'quiz', ids: facts.slice(0, 5).map(f => f.id) });
  return out;
}
const lecSlides = ch => ((window.CHEM_LEC || {})[ch.id]) || autoSlides(ch);
const hasHand = ch => !!(window.CHEM_LEC || {})[ch.id];

/* ───────── 進み具合・苦手判定 ───────── */
function lecSeen(ch) { return (LECP[ch.id] || {}).seen || 0; }
function weakScore(ch) {
  const ids = FACTS.filter(f => f.ch === ch.id && !f.path && !f.ox).map(f => f.id);
  if (!ids.length) return 0;
  const w = ids.filter(id => has('wrongQuizIds', id)).length, s = ids.filter(id => has('suspectIds', id)).length;
  const st = state.stats['c:' + ch.id] || { ok: 0, ng: 0 };
  return (w * 2 + s + st.ng * 0.5) / ids.length;
}
function weakestChapter() {
  const scored = CHAPTERS.map(c => ({ c, sc: weakScore(c) })).sort((a, b) => b.sc - a.sc);
  if (scored.length && scored[0].sc > 0) return scored[0].c;
  return CHAPTERS.find(c => lecSeen(c) < lecSlides(c).length) || CHAPTERS[0];
}

/* ───────── 講義タブ ───────── */
function openLecture(chId, i) {
  LEC = { ch: chId, i: i || 0, qs: {} };
  if (view !== 'lec') go('lec'); else renderLecture();
}
function renderLecture() {
  const el = document.getElementById('v-lec');
  if (LEC.ch && CHAPTERS.some(c => c.id === LEC.ch)) renderPlayer(el); else { LEC.ch = null; renderLecList(el); }
}
function renderLecList(el) {
  const rec = weakestChapter();
  const card = (c, n) => {
    const slides = lecSlides(c), seen = Math.min(lecSeen(c), slides.length), w = weakScore(c);
    const pct = Math.round(seen / slides.length * 100);
    return `<button class="lcard" data-ch="${c.id}"><div class="lnum">${n}</div><div class="lbody">
      <div class="ltitle">${esc(c.shortTitle.replace(/^\d+\./, ''))}</div>
      <div class="lsum">${esc(c.summary)}</div>
      <div class="ltags">${hasHand(c) ? '<span class="tg hand">図解つき</span>' : '<span class="tg">要点</span>'}${w > 0.35 ? '<span class="tg weak">苦手ぎみ</span>' : ''}<span class="tg">${slides.length}枚</span></div>
      <div class="lprog"><div style="width:${pct}%"></div></div></div></button>`;
  };
  el.innerHTML = `
    <div class="card hero">
      <div class="eyebrow">いまのおすすめ</div>
      <h2>${esc(rec.title)}</h2>
      <p class="muted">${weakScore(rec) > 0 ? '間違いが多めの章。講義でインプットし直そう。' : '次に見る章。1枚ずつ、図を見ながら進めよう。'}</p>
      <button class="btn primary" id="lecRec">▶ この章の講義をはじめる</button>
    </div>
    <h3 class="sechead">${esc(MOD.title)} の講義</h3>
    <div class="lgrid">${CHAPTERS.map((c, i) => card(c, i + 1)).join('')}</div>`;
  el.querySelector('#lecRec').onclick = () => openLecture(rec.id, 0);
  el.querySelectorAll('[data-ch]').forEach(b => b.onclick = () => openLecture(b.dataset.ch, Math.min(lecSeen(CHAPTERS.find(c => c.id === b.dataset.ch)), 0)));
}
function lecMark(ch, i, total) {
  const p = LECP[ch.id] || (LECP[ch.id] = { seen: 0 });
  p.seen = Math.max(p.seen || 0, i + 1);
  if (i >= total - 1) p.done = true;
  saveLecP();
}
function renderPlayer(el) {
  const ch = CHAPTERS.find(c => c.id === LEC.ch), slides = lecSlides(ch);
  LEC.i = Math.max(0, Math.min(LEC.i, slides.length - 1));
  const s = slides[LEC.i], last = LEC.i === slides.length - 1;
  lecMark(ch, LEC.i, slides.length);
  let body;
  if (s.k === 'quiz') body = quizSlide(s);
  else body = `<h2 class="sh">${rich(s.h)}</h2><div class="sbody k-${s.k}">${(SR[s.k] || (() => ''))(s)}</div>${noteH(s)}${s.yt ? `<div class="lyt">${ytA(s.yt)}</div>` : ''}`;
  el.innerHTML = `
    <div class="ptop"><button class="btn ghost" id="lecBack">← 章一覧</button><div class="ptitle">${esc(ch.shortTitle)}</div><div class="pcount">${LEC.i + 1} / ${slides.length}</div></div>
    <div class="dots">${slides.map((_, i) => `<i class="${i === LEC.i ? 'on' : i < LEC.i ? 'past' : ''}" data-i="${i}"></i>`).join('')}</div>
    <div class="slide" id="slide">${body}</div>
    <div class="actionbar"><div class="grid2">
      <button class="btn" id="lecPrev" ${LEC.i === 0 ? 'disabled' : ''}>◀ 前へ</button>
      ${last ? `<button class="btn primary" id="lecEnd">この章を演習する ▶</button>` : `<button class="btn primary" id="lecNext">次へ ▶</button>`}
    </div></div>`;
  el.querySelector('#lecBack').onclick = () => { LEC.ch = null; renderLecture(); window.scrollTo(0, 0); };
  el.querySelector('#lecPrev').onclick = () => lecStep(-1);
  const nx = el.querySelector('#lecNext'); if (nx) nx.onclick = () => lecStep(1);
  const en = el.querySelector('#lecEnd'); if (en) en.onclick = () => { go('home'); startSession('card', ch.id); };
  el.querySelectorAll('.dots i').forEach(d => d.onclick = () => { LEC.i = +d.dataset.i; renderLecture(); window.scrollTo(0, 0); });
  bindQuiz(el, s);
  const sl = el.querySelector('#slide');
  let x0 = null, y0 = 0;
  sl.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  sl.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) lecStep(dx < 0 ? 1 : -1);
  }, { passive: true });
}
function lecStep(d) {
  const ch = CHAPTERS.find(c => c.id === LEC.ch), n = lecSlides(ch).length;
  const ni = LEC.i + d;
  if (ni < 0 || ni >= n) return;
  LEC.i = ni; renderLecture(); window.scrollTo(0, 0);
}
document.addEventListener('keydown', e => {
  if (typeof view === 'undefined' || view !== 'lec' || !LEC.ch) return;
  if (e.key === 'ArrowRight') lecStep(1); else if (e.key === 'ArrowLeft') lecStep(-1);
});

/* ───────── 確認クイズ（章末）。既存の fact を使い、結果は演習と同じ記録に入れる ───────── */
function quizSlide(s) {
  const Q = LEC.qs[s.ids.join()] || (LEC.qs[s.ids.join()] = { idx: 0, ok: 0, ans: null, ch: {} });
  if (Q.idx >= s.ids.length) {
    const rate = Q.ok / s.ids.length;
    return `<h2 class="sh">確認クイズ　結果</h2><div class="qres"><div class="bigscore">${Q.ok} / ${s.ids.length}</div><p class="ltext">${rate === 1 ? '全問正解。この章は力がついとる。' : rate >= 0.6 ? 'もう少し。間違えた問題は演習の「間違えた問題だけ」で出てくる。' : 'この章はまだ怪しい。前のスライドに戻って、図をもう一度見てみよう。'}</p></div>`;
  }
  const f = FACT[s.ids[Q.idx]];
  if (!Q.ch[f.id]) Q.ch[f.id] = buildChoices(f);
  const cs = Q.ch[f.id];
  return `<h2 class="sh">確認クイズ <span class="muted">${Q.idx + 1} / ${s.ids.length}</span></h2>
    <div class="qbox">${esc(f.q)}</div>
    <div class="choices">${cs.map((c, i) => `<button class="choice ${Q.ans === null ? '' : c === f.a ? 'ok' : (i === Q.ans ? 'ng' : '')}" data-ci="${i}" ${Q.ans !== null ? 'disabled' : ''}>${esc(c)}</button>`).join('')}</div>
    ${Q.ans !== null ? `<div class="ansbox"><div class="verdict ${cs[Q.ans] === f.a ? 'ok' : 'ng'}">${cs[Q.ans] === f.a ? '⭕ 正解' : '❌ 不正解'}</div><div class="a">${esc(f.a)}</div>${factDetail(f)}<button class="btn primary block" id="qNext" style="margin-top:10px">${Q.idx + 1 >= s.ids.length ? '結果を見る' : '次の問題 ▶'}</button></div>` : ''}`;
}
function bindQuiz(el, s) {
  if (s.k !== 'quiz') return;
  const Q = LEC.qs[s.ids.join()];
  const f = FACT[s.ids[Q.idx]];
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
