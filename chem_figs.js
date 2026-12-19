/* chem_figs.js — 講義用の図（SVG）。window.CHEM_FIGS[name](opts) が SVG 文字列を返す。
 * 講義データでは { k: 'fig', name: 'heat', cap: '説明' } のように使う。色は CSS 変数（テーマに追従）。スタイルは chem.html の .fig ○○。
 * 立体の概念図（結晶格子など）は斜投影。実験装置は模式図（寸法は正確ではない）。
 */
(function () {
  const F = (window.CHEM_FIGS = {});
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const n1 = v => (Math.round(v * 10) / 10).toString();
  const svg = (w, h, inner, label) => `<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label || '図')}"><defs><marker id="fgar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="fh"/></marker></defs>${inner}</svg>`;
  const tx = (x, y, s, c, a) => `<text x="${n1(x)}" y="${n1(y)}" class="${c || 'ft'}"${a ? ` text-anchor="${a}"` : ''}>${esc(s)}</text>`;
  const ln = (x1, y1, x2, y2, c, ex) => `<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}" class="${c || 'ax'}"${ex || ''}/>`;
  const arrow = (x1, y1, x2, y2, c) => ln(x1, y1, x2, y2, c || 'fl', ' marker-end="url(#fgar)"');
  const pth = (d, c) => `<path d="${d}" class="${c}"/>`;
  const dot = (x, y, r, c) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" class="${c || 'pt'}"/>`;
  const rect = (x, y, w, h, c, r) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" class="${c}"${r ? ` rx="${r}"` : ''}/>`;
  const poly = (pts, c) => `<polyline points="${pts.map(p => n1(p[0]) + ',' + n1(p[1])).join(' ')}" class="${c}"/>`;
  // 点列をなめらかな曲線にする（Catmull-Rom → Bezier）
  const smooth = pts => {
    let d = `M${n1(pts[0][0])},${n1(pts[0][1])}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += ` C${n1(p1[0] + (p2[0] - p0[0]) / 6)},${n1(p1[1] + (p2[1] - p0[1]) / 6)} ${n1(p2[0] - (p3[0] - p1[0]) / 6)},${n1(p2[1] - (p3[1] - p1[1]) / 6)} ${n1(p2[0])},${n1(p2[1])}`;
    }
    return d;
  };
  const axes = (x0, y0, x1, y1, xl, yl) => arrow(x0, y0, x1, y0, 'ax') + arrow(x0, y0, x0, y1, 'ax') + tx(x1 - 2, y0 + 20, xl, 'fm', 'end') + tx(x0 + 6, y1 + 4, yl, 'fm');

  /* ───────── グラフ ───────── */
  F.heat = () => svg(380, 230,
    axes(50, 195, 360, 20, '加えた熱量', '温度') +
    ln(50, 150, 145, 150, 'gl') + ln(50, 100, 235, 100, 'gl') + tx(44, 154, '融点', 'fm', 'end') + tx(44, 104, '沸点', 'fm', 'end') +
    poly([[55, 185], [100, 150], [150, 150], [195, 100], [275, 100], [335, 45]], 'cv') +
    tx(66, 140, '固体', 'ft') + tx(112, 168, '融解', 'fm') + tx(112, 180, '固＋液', 'fm') + tx(160, 130, '液体', 'ft') + tx(212, 92, '沸騰', 'fm') + tx(212, 118, '液＋気', 'fm') + tx(298, 62, '気体', 'ft'), '加熱曲線');

  F.vapor = o => {
    o = o || {}; const nm = o.names || ['エタノール', '水'];
    const X0 = 50, Y0 = 195, W = 290, H = 165;
    const yv = (t, k) => Y0 - (Math.pow(t, 2.1) * (k === 0 ? 250 : 165) + 6);
    const cur = k => { const p = []; for (let i = 0; i <= 24; i++) { const t = i / 24; p.push([X0 + t * W, yv(t, k)]); } return poly(p, k === 0 ? 'cv' : 'cv2'); };
    const yl = 110; const cross = k => { let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (yv(m, k) > yl) lo = m; else hi = m; } return X0 + lo * W; };
    const xa = cross(0), xb = cross(1);
    return svg(380, 235, axes(X0, Y0, 360, 20, '温度', '蒸気圧') + ln(X0, yl, 350, yl, 'gl') + tx(X0 - 4, yl + 4, '外圧', 'fm', 'end') +
      cur(0) + cur(1) + ln(xa, yl, xa, Y0, 'gl') + ln(xb, yl, xb, Y0, 'gl') + dot(xa, yl, 5) + dot(xb, yl, 5, 'pt2') +
      tx(xa - 14, Y0 + 16, '沸点', 'fm', 'middle') + tx(xb + 14, Y0 + 16, '沸点', 'fm', 'middle') + tx(xa - 50, 52, nm[0], 'ft c1', 'end') + tx(xb + 40, 120, nm[1], 'ft c2', 'start'), '蒸気圧曲線');
  };

  F.titr = () => {
    const X0 = 50, X1 = 340, Y0 = 190, YT = 14, px = f => X0 + f * (X1 - X0), py = ph => Y0 - ph / 14 * (Y0 - YT);
    const S = [[0, 1], [0.3, 1.4], [0.45, 1.9], [0.49, 2.8], [0.5, 7], [0.51, 11.3], [0.55, 11.9], [0.8, 12.3], [1, 12.5]];
    const W = [[0, 2.9], [0.03, 3.8], [0.25, 4.8], [0.45, 5.8], [0.49, 6.9], [0.5, 8.8], [0.51, 10.6], [0.55, 11.8], [1, 12.5]];
    return svg(380, 240, axes(X0, Y0, 362, 14, '滴下量', 'pH') +
      rect(X0, py(4.4), X1 - X0, py(3.1) - py(4.4), 'bandA') + rect(X0, py(9.8), X1 - X0, py(8) - py(9.8), 'bandB') +
      tx(X1 + 4, py(3.75) + 4, 'MO', 'fm') + tx(X1 + 4, py(8.9) + 4, 'PP', 'fm') +
      ln(X0, py(7), X1, py(7), 'gl') + tx(X0 - 4, py(7) + 4, '7', 'fm', 'end') + ln(px(0.5), py(0), px(0.5), Y0, 'gl') + tx(px(0.5), Y0 + 16, '中和点', 'fm', 'middle') +
      pth(smooth(S.map(p => [px(p[0]), py(p[1])])), 'cv') + pth(smooth(W.map(p => [px(p[0]), py(p[1])])), 'cv2') +
      tx(px(0.56), py(1.6), '強酸＋強塩基', 'ft c1') + tx(px(0.04), py(6.6), '弱酸＋強塩基', 'ft c2'), '中和滴定曲線');
  };

  F.solub = () => {
    const X0 = 50, Y0 = 195;
    const cur = (f, c) => { const p = []; for (let i = 0; i <= 12; i++) { const t = i / 12; p.push([X0 + t * 290, Y0 - f(t)]); } return poly(p, c); };
    return svg(380, 235, axes(X0, Y0, 360, 20, '温度[℃]', '溶解度[g/100 g水]') +
      cur(t => 15 + 150 * Math.pow(t, 2.2), 'cv') + cur(t => 38 + 8 * t, 'cv2') + cur(t => 60 - 48 * t, 'cv3') +
      tx(300, 38, '硝酸カリウム', 'ft c1', 'end') + tx(330, 122, '塩化ナトリウム', 'ft c2', 'end') + tx(60, 112, '気体（高温ほど小さい）', 'ft c3', 'start'), '溶解度曲線');
  };

  F.energy = o => {
    o = o || {}; const endo = o.endo;
    const yR = endo ? 150 : 110, yP = endo ? 110 : 150;
    const hump = (peak, c) => pth(`M60,${yR} L110,${yR} C150,${yR} 150,${peak} 200,${peak} C250,${peak} 250,${yP} 290,${yP} L340,${yP}`, c);
    return svg(380, 230, axes(40, 200, 360, 14, '反応の進み方', 'エネルギー') +
      ln(60, yR, 120, yR, 'gl') + ln(290, yP, 340, yP, 'gl') +
      hump(40, 'cv') + hump(78, 'cv3') +
      tx(66, yR - 6, '反応物', 'ft') + tx(300, yP + (endo ? -6 : 16), '生成物', 'ft') +
      arrow(200, yR, 200, 42, 'fl') + tx(188, 86, 'Ea', 'ft c1', 'end') +
      arrow(236, yR, 236, 80, 'fl2') + tx(244, 112, 'Ea′', 'ft c3') +
      arrow(322, yR + 2, 322, yP - 2, 'fl') + tx(318, (yR + yP) / 2 + 4, 'ΔH', 'ft', 'end') +
      tx(238, 38, '触媒なし', 'fm') + tx(256, 72, '触媒あり', 'fm c3s'), '活性化エネルギー');
  };

  F.hess = () => svg(440, 230,
    ln(30, 32, 200, 32, 'lv') + ln(30, 92, 200, 92, 'lv') + ln(30, 200, 200, 200, 'lv') +
    tx(32, 24, 'C(黒鉛) ＋ 2H₂ ＋ 2O₂', 'ft') + tx(32, 84, 'CH₄ ＋ 2O₂', 'ft') + tx(32, 192, 'CO₂ ＋ 2H₂O（液）', 'ft') +
    arrow(215, 34, 215, 90, 'fl') + tx(224, 58, 'ΔH₁（求める）', 'ft c1') + tx(224, 74, '＝ −75 kJ', 'fm') +
    arrow(215, 94, 215, 198, 'fl') + tx(224, 140, '燃焼', 'fm') + tx(224, 156, 'ΔH ＝ −891 kJ', 'ft') +
    arrow(410, 34, 410, 198, 'fl2') + tx(402, 108, '−394', 'fm', 'end') + tx(402, 124, '＋2×(−286)', 'fm', 'end') + tx(402, 140, '＝ −966 kJ', 'ft', 'end') +
    tx(220, 224, '図の長さは目安。始めと終わりが同じなら ΔH の合計は同じ', 'fm sm', 'middle'), 'ヘスの法則のエンタルピー図');

  F.eq = () => svg(380, 220, axes(50, 190, 360, 16, '時間', '濃度') +
    pth('M55,40 C90,100 120,125 175,135 L340,138', 'cv2') + pth('M55,186 C90,150 120,142 175,138 L340,136', 'cv') +
    ln(175, 30, 175, 190, 'gl') + tx(180, 40, '平衡に達する', 'fm') + tx(250, 128, '反応物', 'ft c2') + tx(250, 160, '生成物', 'ft c1') +
    '', '平衡への到達');

  F.phscale = () => {
    const X0 = 25, W = 330, x = ph => X0 + ph / 14 * W; let seg = '';
    for (let i = 0; i < 14; i++) seg += `<rect x="${n1(x(i))}" y="60" width="${n1(W / 14 + 0.6)}" height="30" fill="hsl(${Math.round(8 + i / 13 * 262)},38%,${i < 7 ? 62 : 58}%)"/>`;
    const eg = [[1.5, '胃液', 'u1'], [2.4, 'レモン', 'd1'], [5.6, '雨水', 'u1'], [7, '純水', 'd1'], [7.4, '血液', 'u2'], [8.1, '海水', 'd2'], [10.5, '石けん水', 'u1'], [11.5, 'アンモニア水', 'd1']];
    let m = ''; eg.forEach(e => { const u = e[2][0] === 'u', lv = +e[2][1], yy = u ? 56 - lv * 16 : 82 + lv * 16 + 6; m += ln(x(e[0]), u ? yy + 4 : 90, x(e[0]), u ? 60 : yy - 12, 'ax') + tx(x(e[0]), yy, e[1], 'fm', 'middle'); });
    let t = ''; for (let i = 0; i <= 14; i += 2) t += `<text x="${n1(x(i))}" y="79" class="ft ph" text-anchor="middle">${i}</text>`;
    return svg(380, 190, seg + m + t + tx(x(0), 158, '← 酸性（強）', 'ft', 'start') + tx(x(7), 158, '中性', 'ft', 'middle') + tx(x(14), 158, '塩基性（強）→', 'ft', 'end') + tx(x(7), 178, '[H⁺] が 10 倍になるごとに pH は 1 小さくなる', 'fm', 'middle'), 'pH の目盛り');
  };

  /* ───────── 周期表（第1〜4周期） ───────── */
  F.ptable = o => {
    o = o || {};
    const rows = [
      { 1: 'H', 18: 'He' },
      { 1: 'Li', 2: 'Be', 13: 'B', 14: 'C', 15: 'N', 16: 'O', 17: 'F', 18: 'Ne' },
      { 1: 'Na', 2: 'Mg', 13: 'Al', 14: 'Si', 15: 'P', 16: 'S', 17: 'Cl', 18: 'Ar' },
      { 1: 'K', 2: 'Ca', 3: 'Sc', 4: 'Ti', 5: 'V', 6: 'Cr', 7: 'Mn', 8: 'Fe', 9: 'Co', 10: 'Ni', 11: 'Cu', 12: 'Zn', 13: 'Ga', 14: 'Ge', 15: 'As', 16: 'Se', 17: 'Br', 18: 'Kr' }
    ];
    const cls = (g, sym) => sym === 'H' ? 'pe0' : g === 1 ? 'pe1' : g === 2 ? 'pe2' : g >= 3 && g <= 12 ? 'pe3' : g === 17 ? 'pe7' : g === 18 ? 'pe8' : 'pe4';
    const S = 19, X0 = 10, Y0 = 26; let g = '';
    rows.forEach((r, i) => Object.keys(r).forEach(k => { const x = X0 + (k - 1) * S, y = Y0 + i * S; g += `<rect x="${x}" y="${y}" width="${S - 1.5}" height="${S - 1.5}" rx="3" class="pe ${cls(+k, r[k])}"/>${tx(x + (S - 1.5) / 2, y + 10.5, r[k], 'pt-s', 'middle')}`; }));
    for (let k = 1; k <= 18; k++) g += tx(X0 + (k - 1) * S + 8.5, 20, k, 'fm sm', 'middle');
    const leg = [['pe1', '1族 アルカリ金属'], ['pe2', '2族'], ['pe3', '3〜12族 遷移元素'], ['pe7', '17族 ハロゲン'], ['pe8', '18族 貴ガス']];
    leg.forEach((l, i) => g += `<rect x="${X0 + (i % 3) * 112}" y="${118 + Math.floor(i / 3) * 18}" width="11" height="11" rx="2" class="pe ${l[0]}"/>` + tx(X0 + (i % 3) * 112 + 16, 128 + Math.floor(i / 3) * 18, l[1], 'fm sm'));
    if (o.trend) g += arrow(300, 100, 330, 30, 'fl') + tx(314, 112, '電気陰性度・', 'fm sm', 'middle') + tx(314, 123, 'イオン化E 大', 'fm sm', 'middle');
    return svg(356, 160, g, '周期表（第1〜4周期）');
  };

  /* ───────── 結晶格子（斜投影） ───────── */
  const FCC = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1], [.5, .5, 0], [.5, .5, 1], [.5, 0, .5], [.5, 1, .5], [0, .5, .5], [1, .5, .5]];
  const CORN = FCC.slice(0, 8), EDGE = [[.5, 0, 0], [.5, 1, 0], [.5, 0, 1], [.5, 1, 1], [0, .5, 0], [1, .5, 0], [0, .5, 1], [1, .5, 1], [0, 0, .5], [1, 0, .5], [0, 1, .5], [1, 1, .5]];
  const TET = [[.25, .25, .25], [.75, .75, .25], [.75, .25, .75], [.25, .75, .75]], TET8 = TET.concat([[.75, .25, .25], [.25, .75, .25], [.25, .25, .75], [.75, .75, .75]]);
  const LAT = {
    sc: { name: '単純立方格子', at: CORN.map(p => [p, 'a', .13]), leg: [['a', '原子']], note: '原子 1 個／配位数 6' },
    bcc: { name: '体心立方格子', at: CORN.map(p => [p, 'a', .12]).concat([[[.5, .5, .5], 'b', .14]]), leg: [['a', '頂点（1/8 ずつ）'], ['b', '中心（1個）']], note: '原子 2 個／配位数 8' },
    fcc: { name: '面心立方格子', at: CORN.map(p => [p, 'a', .1]).concat(FCC.slice(8).map(p => [p, 'b', .1])), leg: [['a', '頂点（1/8 ずつ）'], ['b', '面の中心（1/2 ずつ）']], note: '原子 4 個／配位数 12' },
    nacl: { name: '塩化ナトリウム型', at: FCC.map(p => [p, 'a', .12]).concat(EDGE.map(p => [p, 'b', .07])).concat([[[.5, .5, .5], 'b', .07]]), leg: [['a', 'Cl⁻'], ['b', 'Na⁺']], note: 'Na⁺ 4 個・Cl⁻ 4 個／配位数 6' },
    cscl: { name: '塩化セシウム型', at: CORN.map(p => [p, 'a', .1]).concat([[[.5, .5, .5], 'b', .15]]), leg: [['a', 'Cl⁻'], ['b', 'Cs⁺']], note: 'Cs⁺ 1 個・Cl⁻ 1 個／配位数 8' },
    zns: { name: '閃亜鉛鉱型（ZnS）', at: FCC.map(p => [p, 'a', .1]).concat(TET.map(p => [p, 'b', .08])), leg: [['a', 'S²⁻'], ['b', 'Zn²⁺']], note: 'Zn²⁺ 4 個・S²⁻ 4 個／配位数 4' },
    fluorite: { name: '蛍石型（CaF₂）', at: FCC.map(p => [p, 'b', .12]).concat(TET8.map(p => [p, 'a', .07])), leg: [['b', 'Ca²⁺'], ['a', 'F⁻']], note: 'Ca²⁺ 4 個・F⁻ 8 個' },
    diamond: { name: 'ダイヤモンド型', at: FCC.map(p => [p, 'a', .09]).concat(TET.map(p => [p, 'b', .09])), leg: [['a', '格子点の C'], ['b', '内部の C']], note: 'C 8 個／配位数 4' }
  };
  F.lattice = o => {
    const L = LAT[o.kind]; const S = 104, ox = 34, oy = 150, kx = 0.5, ky = 0.3;
    const P = p => [ox + S * (p[0] + kx * p[2]), oy - S * (p[1] + ky * p[2])];
    let g = '';
    const edges = [[[0, 0, 0], [1, 0, 0]], [[0, 1, 0], [1, 1, 0]], [[0, 0, 0], [0, 1, 0]], [[1, 0, 0], [1, 1, 0]], [[0, 0, 1], [1, 0, 1]], [[0, 1, 1], [1, 1, 1]], [[0, 0, 1], [0, 1, 1]], [[1, 0, 1], [1, 1, 1]], [[0, 0, 0], [0, 0, 1]], [[1, 0, 0], [1, 0, 1]], [[0, 1, 0], [0, 1, 1]], [[1, 1, 0], [1, 1, 1]]];
    edges.forEach(e => { const a = P(e[0]), b = P(e[1]); const back = e[0][2] === 1 && e[1][2] === 1 || (e[0][2] !== e[1][2] && (e[0][0] === 0 && e[0][1] === 0)); g += ln(a[0], a[1], b[0], b[1], 'cube' + (back ? ' bk' : '')); });
    const at = L.at.slice().sort((a, b) => b[0][2] - a[0][2]);
    at.forEach(a => { const p = P(a[0]); g += `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="${n1(a[2] * S * 0.9)}" class="lat ${a[1] === 'a' ? 'la' : 'lb'}"/>`; });
    let lg = ''; L.leg.forEach((l, i) => lg += `<circle cx="226" cy="${60 + i * 22}" r="7" class="lat ${l[0] === 'a' ? 'la' : 'lb'}"/>` + tx(240, 65 + i * 22, l[1], 'ft sm'));
    return svg(360, 200, g + tx(226, 30, L.name, 'ft') + lg + tx(226, 60 + L.leg.length * 22 + 10, L.note.split('／')[0], 'fm') + (L.note.indexOf('／') > 0 ? tx(226, 60 + L.leg.length * 22 + 26, L.note.split('／')[1], 'fm') : ''), L.name);
  };
  // 原子が接している方向（断面図）
  F.fccface = () => {
    const x0 = 60, y0 = 46, a = 130, r = a * Math.SQRT2 / 4;
    let g = rect(x0, y0, a, a, 'cube');
    g += ln(x0, y0 + a, x0 + a, y0, 'diag');
    [[0, 0], [a, 0], [0, a], [a, a], [a / 2, a / 2]].forEach(p => g += `<circle cx="${x0 + p[0]}" cy="${y0 + p[1]}" r="${n1(r)}" class="lat la o50"/>`);
    g += tx(x0 + a / 2 - 22, y0 + a / 2 - 14, '√2 a ＝ 4r', 'ft c1') + tx(x0 + a / 2, y0 + a + r + 18, 'a', 'ft', 'middle') + tx(285, 60, '面心立方格子', 'ft') + tx(285, 82, '原子は「面の対角線」で接する', 'fm') + tx(285, 98, '（辺の上では接しない）', 'fm');
    return svg(520, 250, g, '面心立方格子の断面');
  };
  F.bccdiag = () => {
    const x0 = 70, y0 = 44, a = 100, h = a * Math.SQRT2, r = a * Math.sqrt(3) / 4;
    let g = rect(x0, y0, a, h, 'cube') + ln(x0, y0 + h, x0 + a, y0, 'diag');
    [[0, 0], [a, 0], [0, h], [a, h], [a / 2, h / 2]].forEach(p => g += `<circle cx="${x0 + p[0]}" cy="${y0 + p[1]}" r="${n1(r)}" class="lat la o50"/>`);
    g += tx(x0 + a / 2 + 8, y0 + h / 2 - 8, '√3 a ＝ 4r', 'ft c1') + tx(x0 + a / 2, y0 + h + r + 14, 'a', 'ft', 'middle') + tx(x0 - 12, y0 + h / 2, '√2 a', 'ft', 'end') + tx(285, 60, '体心立方格子', 'ft') + tx(285, 82, '原子は「体対角線」で接する', 'fm') + tx(285, 98, '（断面は a × √2a の長方形）', 'fm');
    return svg(520, 260, g, '体心立方格子の断面');
  };

  /* ───────── 実験装置（模式図） ───────── */
  const flask = (cx, cy, w, h, liq, c) => { // 丸底フラスコ風：首＋球
    const r = w / 2, nk = w * 0.16; const top = cy - h / 2;
    const body = `M${cx - nk},${top} L${cx - nk},${top + h * 0.28} A${r},${r} 0 1 0 ${cx + nk},${top + h * 0.28} L${cx + nk},${top} Z`;
    return `<path d="${body}" class="glass"/>` + (liq ? `<path d="M${cx - r + 4},${cy + 6} A${r - 4},${r - 4} 0 0 0 ${cx + r - 4},${cy + 6} Z" class="liq ${c || ''}"/>` : '');
  };
  const burner = (x, y) => rect(x - 7, y, 14, 26, 'metal', 2) + `<path d="M${x},${y - 20} C${x + 10},${y - 8} ${x + 8},${y - 2} ${x},${y} C${x - 8},${y - 2} ${x - 10},${y - 8} ${x},${y - 20}Z" class="flame"/>`;
  const tube = pts => poly(pts, 'tubeln');
  const jar = (x, y, w, h, up, gas) => `<path d="M${x},${y} L${x},${y + h} L${x + w},${y + h} L${x + w},${y}" class="glass" ${up ? '' : ''}/>` + (gas ? rect(x + 2, y + 2, w - 4, h - 4, 'gasf ' + gas) : '');

  F.collect = () => {
    const col = (x, title, sub) => tx(x, 192, title, 'ft', 'middle') + tx(x, 208, sub, 'fm sm', 'middle');
    // 上方置換：びんを逆さに、管は上から
    let g = '';
    g += `<path d="M30,50 L30,150 L110,150 L110,50" class="glass" transform="translate(0,0)"/>` + `<path d="M30,50 L110,50" class="glass"/>` + rect(32, 52, 76, 96, 'gasf g1') + tube([[70, 190], [70, 62]]) + arrow(70, 120, 70, 90, 'fl2');
    g += col(70, '上方置換', '軽い・水に溶ける');
    g += `<path d="M150,50 L150,150 L230,150 L230,50" class="glass"/>` + rect(152, 54, 76, 94, 'gasf g2') + tube([[100 + 90, 30], [190, 138]]) + tube([[190, 138], [190, 138]]) + arrow(190, 76, 190, 110, 'fl2');
    g += col(190, '下方置換', '重い・水に溶ける');
    g += rect(250, 120, 120, 56, 'water', 4) + `<path d="M285,48 L285,150 L355,150 L355,48 Z" class="glass"/>` + rect(287, 100, 66, 48, 'water2') + rect(287, 52, 66, 48, 'gasf g3') + tube([[250 + 40, 176 - 8], [320, 140]]);
    g += tube([[270, 176], [320, 176], [320, 128]]);
    g += col(310, '水上置換', '水に溶けにくい');
    g += tx(70, 222, 'NH₃', 'fm sm', 'middle') + tx(190, 222, 'Cl₂・CO₂・SO₂', 'fm sm', 'middle') + tx(310, 222, 'H₂・O₂・NO', 'fm sm', 'middle');
    return svg(380, 232, g, '気体の捕集法');
  };

  F.gasgen = o => {
    const m = o.mode;
    if (m === 'solid') { // NH3 など：固体を加熱（試験管の口を少し下げる）
      return svg(380, 220,
        `<g transform="rotate(10 120 100)">${rect(40, 80, 150, 40, 'glass', 18)}${rect(46, 88, 60, 24, 'solid', 8)}<rect x="188" y="92" width="14" height="16" class="stop"/></g>` +
        burner(70, 150) + tube([[198, 112], [250, 120], [250, 40]]) + `<path d="M235,40 L235,150 L305,150 L305,40" class="glass"/>` + rect(237, 44, 66, 104, 'gasf g1') +
        tx(105, 62, 'NH₄Cl ＋ Ca(OH)₂', 'ft') + tx(30, 192, '試験管の口を少し下げる', 'ft sm', 'start') + tx(30, 208, '（生じた水が加熱部に流れて割れるのを防ぐ）', 'fm sm', 'start') + tx(270, 30, '上方置換', 'ft', 'middle'), '固体の加熱による気体発生');
    }
    if (m === 'cold') { // 液体＋固体（加熱なし）：ふたまた・滴下ろうと
      return svg(380, 230,
        flask(100, 130, 100, 130, true, 'l1') + tx(100, 170, '固体', 'ft', 'middle') + rect(94, 30, 12, 20, 'glass') +
        `<path d="M78,30 L122,30 L106,56 L94,56 Z" class="glass"/>` + tx(150, 40, '滴下ろうと（液体）', 'fm') + rect(98, 56, 4, 40, 'tubeln') +
        tube([[116, 80], [160, 80], [160, 172], [255, 172], [255, 150]]) + rect(190, 120, 130, 62, 'water', 4) + `<path d="M220,60 L220,160 L290,160 L290,60" class="glass"/>` + rect(222, 120, 66, 38, 'water2') + rect(222, 64, 66, 56, 'gasf g3') +
        tx(255, 205, '水上置換', 'ft', 'middle') + tx(20, 224, '例：Zn＋希硫酸（H₂）／石灰石＋塩酸（CO₂）／H₂O₂＋MnO₂（O₂）', 'fm sm', 'start'), '加熱しない気体発生');
    }
    // heatliquid: MnO2 + 濃HCl → Cl2、洗気びん2つ、下方置換
    return svg(400, 240,
      flask(60, 126, 84, 108, true, 'l2') + burner(60, 196) + rect(54, 20, 12, 30, 'glass') + `<path d="M40,20 L80,20 L66,44 L54,44 Z" class="glass"/>` + tx(10, 14, '濃塩酸', 'fm sm', 'start') + tx(22, 130, 'MnO₂', 'ft sm', 'start') +
      tube([[76, 50], [110, 50], [110, 150]]) + rect(96, 120, 44, 60, 'glass', 4) + rect(98, 140, 40, 38, 'water2') + tube([[118, 150], [118, 140]]) + tx(118, 196, '水', 'fm', 'middle') + tx(118, 210, 'HCl を除く', 'fm sm', 'middle') +
      tube([[140, 135], [170, 135], [170, 150]]) + rect(156, 120, 44, 60, 'glass', 4) + rect(158, 140, 40, 38, 'acid') + tx(178, 196, '濃硫酸', 'fm', 'middle') + tx(178, 210, '水蒸気を除く', 'fm sm', 'middle') +
      tube([[200, 135], [240, 135], [240, 190], [330, 190], [330, 110]]) + `<path d="M300,60 L300,170 L370,170 L370,60" class="glass"/>` + rect(302, 100, 66, 68, 'gasf g2') + tx(335, 50, '下方置換', 'ft', 'middle') + tx(335, 205, 'Cl₂（黄緑色）', 'fm', 'middle') + tx(335, 222, '加熱が必要', 'fm sm', 'middle'), 'Cl2 の発生装置');
  };

  F.distill = () => svg(420, 230,
    flask(70, 130, 96, 120, true, 'l1') + burner(70, 200) + `<path d="M64,20 L64,76" class="tubeln"/>` + rect(60, 18, 10, 60, 'therm') + dot(65, 77, 4, 'bulb') + tx(80, 36, '温度計', 'fm sm', 'start') + tx(80, 50, '（球は枝の付け根）', 'fm sm', 'start') +
    tube([[86, 82], [150, 82], [330, 112]]) + `<path d="M150,64 L330,94 L330,132 L150,102 Z" class="glass"/>` + tube([[330, 112], [330, 112]]) +
    arrow(190, 134, 190, 112, 'fl2') + tx(196, 150, '冷却水（入）', 'fm sm', 'start') + arrow(260, 74, 260, 58, 'fl2') + tx(190, 52, '冷却水（出）', 'fm sm', 'start') +
    tube([[330, 110], [360, 118], [360, 150]]) + `<path d="M335,160 L335,200 L385,200 L385,160" class="glass"/>` + rect(337, 182, 46, 16, 'liq l1') + tx(360, 218, '留出液', 'fm sm', 'middle') + tx(26, 226, '沸騰石を入れ、液量はフラスコの 1/2 以下。冷却水は下から上へ', 'fm sm', 'start'), '蒸留装置');

  F.filter = () => svg(360, 220,
    rect(150, 20, 6, 120, 'rod', 2) + `<path d="M100,80 L220,80 L170,150 L150,150 Z" class="glass"/>` + `<path d="M108,84 L212,84 L162,146 L158,146 Z" class="paperf"/>` +
    `<path d="M100,150 L100,205 L230,205 L230,150" class="glass"/>` + rect(102, 180, 126, 23, 'liq l1') + ln(158, 150, 158, 180, 'tubeln') + arrow(158, 152, 158, 176, 'fl2') +
    tx(232, 90, 'ガラス棒を伝わらせて', 'fm sm', 'start') + tx(232, 104, '液を注ぐ', 'fm sm', 'start') + tx(240, 160, '足の先を', 'fm sm', 'start') + tx(240, 174, '内壁につける', 'fm sm', 'start'), 'ろ過');

  F.daniell = () => {
    const cell = (x, title, ion, col, el) => `<path d="M${x},70 L${x},190 L${x + 110},190 L${x + 110},70" class="glass"/>` + rect(x + 2, 100, 106, 88, 'liq ' + col) + rect(x + 47, 48, 16, 100, 'metal', 2) + tx(x + 55, 42, el, 'ft', 'middle') + tx(x + 55, 210, title, 'fm', 'middle');
    return svg(400, 235, cell(40, 'ZnSO₄ 水溶液', '', 'l0', 'Zn') + cell(250, 'CuSO₄ 水溶液', '', 'l3', 'Cu') +
      poly([[95, 48], [95, 24], [305, 24], [305, 48]], 'wire') + rect(170, 14, 60, 20, 'meter', 4) + tx(200, 29, 'V  1.1', 'ft sm', 'middle') +
      arrow(120, 20, 168, 20, 'fl2') + tx(140, 14, 'e⁻', 'fm sm', 'middle') +
      `<path d="M150,70 L150,118 L250,118 L250,70" class="bridge"/>` + tx(200, 140, '素焼き板（塩橋）', 'fm sm', 'middle') +
      tx(95, 76, '負極（酸化）', 'ft c1', 'middle') + tx(305, 76, '正極（還元）', 'ft c2', 'middle') +
      tx(45, 228, 'Zn → Zn²⁺ ＋ 2e⁻', 'ft sm', 'start') + tx(255, 228, 'Cu²⁺ ＋ 2e⁻ → Cu', 'ft sm', 'start'), 'ダニエル電池');
  };

  F.elec = o => {
    o = o || {};
    return svg(400, 240,
      `<path d="M120,80 L120,200 L280,200 L280,80" class="glass"/>` + rect(122, 110, 156, 88, 'liq l3') +
      rect(150, 56, 14, 110, 'metal', 2) + rect(236, 56, 14, 110, 'metal', 2) + tx(157, 180, '陰極', 'ft c2', 'middle') + tx(243, 180, '陽極', 'ft c1', 'middle') +
      poly([[157, 56], [157, 30], [175, 30]], 'wire') + poly([[243, 56], [243, 30], [225, 30]], 'wire') + rect(175, 16, 22, 28, 'meter', 3) + rect(203, 16, 22, 28, 'meter', 3) + tx(186, 34, '−', 'ft', 'middle') + tx(214, 34, '＋', 'ft', 'middle') +
      tx(200, 12, '電源', 'fm sm', 'middle') +
      tx(20, 110, '陰極：還元', 'ft c2', 'start') + tx(20, 128, o.c || 'Cu²⁺ ＋ 2e⁻ → Cu', 'fm', 'start') + tx(380, 110, '陽極：酸化', 'ft c1', 'end') + tx(380, 128, o.a || '2H₂O → O₂ ＋ 4H⁺ ＋ 4e⁻', 'fm', 'end') +
      tx(200, 222, o.sol || 'CuSO₄ 水溶液（白金電極）', 'fm', 'middle') + arrow(190, 100, 157, 100, 'fl2'), '電気分解');
  };

  /* ───────── 立体：ハース投影（α・β-グルコース） ───────── */
  F.haworth = () => {
    const ring = (ox, ab) => {
      const O = [ox + 82, 64], C1 = [ox + 124, 88], C2 = [ox + 104, 122], C3 = [ox + 44, 122], C4 = [ox + 24, 88], C5 = [ox + 44, 62];
      const sub = (p, up, t, anchor) => ln(p[0], p[1], p[0], p[1] + (up ? -22 : 22), 'ax') + tx(p[0] + (anchor || 0), p[1] + (up ? -27 : 36), t, 'ft sm', 'middle');
      let g = poly([O, C1, C2, C3, C4, C5, O], 'ring') + ln(C2[0], C2[1], C3[0], C3[1], 'ringb');
      g += tx(O[0], O[1] - 6, 'O', 'ft sm', 'middle') + sub(C1, ab === 'b', 'OH') + sub(C2, false, 'OH') + sub(C3, true, 'OH') + sub(C4, false, 'OH') + sub(C5, true, 'CH₂OH', -6);
      g += tx(C1[0] + 12, C1[1] + 6, '1', 'fm sm') + tx(C5[0] - 12, C5[1] + 2, '5', 'fm sm', 'end') + tx(C4[0] - 12, C4[1] + 6, '4', 'fm sm', 'end') + tx(C2[0] - 8, C2[1] - 8, '2', 'fm sm', 'end') + tx(C3[0] + 8, C3[1] - 8, '3', 'fm sm');
      return g;
    };
    return svg(420, 200, ring(10, 'a') + ring(220, 'b') + tx(92, 188, 'α-グルコース（1位の OH が下）', 'ft sm', 'middle') + tx(302, 188, 'β-グルコース（1位の OH が上）', 'ft sm', 'middle'), 'α・β-グルコースのハース投影');
  };

  /* ───────── 有機用の図 ───────── */
  F.sepfunnel = () => svg(440, 250,
    `<path d="M150,60 L250,60 L215,150 L215,185 L185,185 L185,150 Z" class="glass"/>` + rect(190, 185, 20, 16, 'metal', 2) +
    `<path d="M158,84 L242,84 L214,150 L186,150 Z" class="liq l1"/>` + `<path d="M186,150 L214,150 L215,185 L185,185 Z" class="liq l1"/>` +
    `<path d="M153,72 L247,72 L242,84 L158,84 Z" class="acid"/>` + rect(190, 40, 20, 20, 'stop', 3) +
    ln(154, 84, 246, 84, 'gl') +
    tx(262, 76, '上層：エーテル層', 'ft sm', 'start') + tx(262, 92, '（密度が小さい・有機物）', 'fm sm', 'start') +
    tx(262, 130, '下層：水層', 'ft sm', 'start') + tx(262, 146, '（密度が大きい・塩など）', 'fm sm', 'start') +
    tx(120, 36, 'ふた（栓）', 'fm sm', 'end') + arrow(124, 38, 188, 48, 'fl2') + tx(150, 214, 'コック', 'fm sm', 'end') + arrow(154, 212, 186, 194, 'fl2') +
    tx(220, 238, '振って混ぜ、静置して2層に分けてから下層を先に出す', 'fm sm', 'middle'), '分液漏斗');

  F.benzene = () => {
    const hex = (cx, cy, r, kek, ring) => {
      const P = [0, 1, 2, 3, 4, 5].map(k => [cx + r * Math.cos(Math.PI / 6 + k * Math.PI / 3 * -1 + Math.PI / 3), cy - r * Math.sin(Math.PI / 6 + k * Math.PI / 3 * -1 + Math.PI / 3)]);
      let g = poly(P.concat([P[0]]), 'ring');
      if (kek !== undefined) for (let k = 0; k < 6; k += 2) { const a = P[(k + kek) % 6], b = P[(k + kek + 1) % 6]; const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, ux = (cx - mx), uy = (cy - my), l = Math.hypot(ux, uy); g += ln(a[0] + ux / l * 7, a[1] + uy / l * 7, b[0] + ux / l * 7, b[1] + uy / l * 7, 'ax'); }
      if (ring) g += `<circle cx="${cx}" cy="${cy}" r="${r * 0.58}" class="ring" fill="none"/>`;
      return g;
    };
    return svg(420, 190, hex(70, 80, 42, 0) + tx(125, 86, '⟷', 'ft', 'middle') + hex(180, 80, 42, 1) + tx(235, 86, '＝', 'ft', 'middle') + hex(320, 80, 42, undefined, true) +
      tx(125, 150, '二重結合の位置が違う2つの式', 'fm sm', 'middle') + tx(125, 166, '（実際にはどちらでもない）', 'fm sm', 'middle') + tx(320, 150, '6本の C−C が全部同じ長さ', 'fm sm', 'middle') + tx(320, 166, '（単結合と二重結合の中間）', 'fm sm', 'middle'), 'ベンゼンの共鳴');
  };

  /* ───────── 理論：溶解平衡・溶解度積（概念図） ───────── */
  // ビーカー内の溶解平衡。mode: sat（飽和・動的平衡）/ unsat（未飽和）/ over（過飽和→析出）/ common（共通イオン効果）
  F.kspeq = o => {
    o = o || {}; const m = o.mode || o.kind || 'sat';
    const ions = {
      sat: [[110, 140, 0], [170, 120, 1], [225, 150, 0], [150, 100, 1], [246, 118, 1], [200, 128, 0]],
      unsat: [[120, 120, 0], [180, 100, 1], [240, 140, 0], [150, 150, 1]],
      over: [[100, 105, 0], [135, 125, 1], [175, 100, 0], [205, 130, 1], [240, 108, 0], [248, 140, 1], [120, 150, 1], [160, 150, 0], [220, 95, 1], [190, 150, 0]],
      common: [[105, 112, 0], [155, 105, 1], [215, 118, 0], [238, 140, 1], [130, 140, 1], [185, 130, 1], [250, 108, 1], [110, 90, 1], [200, 92, 1], [165, 148, 1]]
    }[m] || [];
    const solid = m !== 'unsat';
    let g = rect(70, 56, 200, 176, 'glass', 8) + rect(72, 80, 196, 150, 'water') + tx(170, 74, '水溶液', 'fm', 'middle');
    if (solid) {
      for (let r = 0; r < 2; r++) for (let c = 0; c < 8; c++) g += dot(88 + c * 21, 218 - r * 21, 9, 'lat ' + ((r + c) % 2 ? 'lb' : 'la'));
      g += tx(70, 250, '底の固体：AgCl', 'fm sm', 'start');
    }
    ions.forEach(([x, y, k]) => { g += dot(x, y - (solid ? 0 : 0), k ? 9 : 6.5, 'lat ' + (k ? 'lb' : 'la')); });
    // 右側：溶解と析出の矢印（長さが速さのイメージ）
    let side = '';
    if (solid) {
      const upL = m === 'sat' ? 34 : 24, dnL = m === 'sat' ? 34 : 42;
      side += arrow(305, 228, 305, 228 - upL, 'fl2') + tx(305, 246, '溶解', 'ft c1', 'middle');
      side += arrow(362, 196, 362, 196 + dnL, 'fl') + tx(362, 246, '析出', 'ft', 'middle');
    }
    const cap = { sat: ['溶解 ＝ 析出', '止まっていない動的平衡', '[Ag⁺][Cl⁻] ＝ Ksp'], unsat: ['固体なし', 'まだ溶ける余裕あり', '[Ag⁺][Cl⁻] ＜ Ksp'], over: ['イオンが多すぎ', '余った分が固体になる', '[Ag⁺][Cl⁻] ＞ Ksp'], common: ['Cl⁻ を足した', '析出が優勢 → 溶解度↓', '平衡は左へ'] }[m] || ['', '', ''];
    side += tx(290, 62, cap[0], 'ft', 'start') + tx(290, 82, cap[1], 'fm sm', 'start') + tx(290, 100, cap[2], 'ft c1', 'start');
    const leg = dot(300, 124, 6.5, 'lat la') + tx(312, 128, 'Ag⁺', 'fm', 'start') + dot(352, 124, 9, 'lat lb') + tx(364, 128, 'Cl⁻', 'fm', 'start');
    return svg(430, 256, g + side + leg, '溶解平衡の模式図');
  };

  // Ksp が大きい／小さい（同じビーカー2つ）
  F.kspsize = () => {
    const bk = (x0, nIon, nSolid, lab) => {
      let g = rect(x0, 50, 150, 150, 'glass', 8) + rect(x0 + 2, 74, 146, 124, 'water');
      for (let r = 0; r < 2; r++) for (let c = 0; c < nSolid; c++) g += dot(x0 + 22 + c * 17, 188 - r * 17, 7.5, 'lat ' + ((r + c) % 2 ? 'lb' : 'la'));
      const P = [[18, 100, 0], [48, 118, 1], [78, 98, 0], [108, 120, 1], [130, 100, 0], [30, 140, 1], [62, 148, 0], [95, 142, 1], [125, 150, 0], [45, 90, 1], [112, 92, 1], [75, 126, 0]];
      for (let i = 0; i < nIon; i++) { const [dx, dy, k] = P[i]; g += dot(x0 + dx, dy, k ? 7.5 : 5.5, 'lat ' + (k ? 'lb' : 'la')); }
      return g + tx(x0 + 75, 40, lab, 'ft', 'middle');
    };
    return svg(420, 240, bk(20, 12, 3, 'Ksp が大きい') + bk(250, 2, 8, 'Ksp が小さい') + tx(95, 222, 'よく溶ける・溶けたイオンが多い', 'fm sm', 'middle') + tx(325, 222, '溶けにくい・固体がほぼ残る', 'fm sm', 'middle'), 'Ksp の大小');
  };

  // [Ag⁺]–[Cl⁻] 平面。[Ag⁺][Cl⁻]＝Ksp の曲線。mode: base / common（共通イオン効果）/ two（AgBr と AgCl）
  F.kspgraph = o => {
    o = o || {}; const m = o.mode || o.kind || 'base';
    const X0 = 56, Y0 = 200, W = 290, H = 170;
    const px = u => X0 + u * W, py = v => Y0 - v * H;      // u,v は 0〜1 に正規化
    const hyp = (k, c) => { const p = []; for (let i = 0; i <= 40; i++) { const u = 0.07 + i * 0.0233; const v = k / u; if (v <= 1.02) p.push([px(u), py(v)]); } return poly(p, c); };
    const K1 = 0.16, K2 = 0.05;
    let g = axes(X0, Y0, 360, 18, '[Cl⁻]', '[Ag⁺]');
    if (m === 'two') {
      g += hyp(K1, 'cv') + hyp(K2, 'cv2') + tx(352, py(K1 / 0.97) - 8, 'AgCl', 'ft c1', 'end') + tx(64, 193, 'AgBr（Ksp 小）', 'ft c2', 'start');
      const u = 0.4; g += ln(px(u), Y0, px(u), 24, 'gl') + tx(px(u), 16, '[X⁻] 一定', 'fm sm', 'middle');
      g += arrow(px(u), py(0.04), px(u), py(K2 / u) + 4, 'fl2') + dot(px(u), py(K2 / u), 6, 'pt2') + dot(px(u), py(K1 / u), 6, 'pt') + tx(px(u) + 10, py(K2 / u) - 6, '先に沈む', 'ft c2', 'start') + tx(px(u) + 10, py(K1 / u) - 6, '後で沈む', 'ft c1', 'start');
    } else {
      g += hyp(K1, 'cv') + tx(344, py(K1 / 0.97) + 4, 'Ksp', 'ft c1', 'end').replace('x="344"', 'x="352"');
      g += tx(352, 34, '沈殿する側', 'ft', 'end') + tx(352, 52, '[Ag⁺][Cl⁻] ＞ Ksp', 'fm sm', 'end') + tx(64, 160, '溶けている側', 'ft', 'start') + tx(64, 178, '＜ Ksp', 'fm sm', 'start');
      if (m === 'common') {
        const u0 = 0.28, v0 = K1 / u0, u1 = 0.66, v1 = K1 / u1;
        g += dot(px(u0), py(v0), 6, 'pt2') + arrow(px(u0) + 8, py(v0), px(u1) - 8, py(v0), 'fl') + tx((px(u0) + px(u1)) / 2, py(v0) - 8, 'Cl⁻ を足す', 'fm sm', 'middle') + dot(px(u1), py(v1), 6, 'pt2') + arrow(px(u1), py(v0) + 8, px(u1), py(v1) - 8, 'fl2') + tx(px(u1) + 8, (py(v0) + py(v1)) / 2, '[Ag⁺] が下がる', 'fm sm', 'start');
      } else {
        const u0 = 0.5, v0 = 0.78; g += dot(px(u0), py(v0), 6, 'pt2') + tx(px(u0) + 10, py(v0) + 4, '濃度の積が Ksp 超え', 'fm sm', 'start') + arrow(px(u0), py(v0) + 8, px(u0), py(K1 / u0) - 6, 'fl') + tx(px(u0) + 8, (py(v0) + py(K1 / u0)) / 2 + 8, '余りは固体に', 'fm sm', 'start');
      }
    }
    return svg(380, 245, g, '溶解度積のグラフ');
  };

  // 同体積を混ぜると濃度は 1/2（先生のノートの「ビーカー＋ビーカー＝大きなビーカー」のイメージ）
  F.kspmix = () => {
    const bk = (x0, w, h, ions, lab, lab2) => {
      let g = rect(x0, 200 - h, w, h, 'glass', 6) + rect(x0 + 2, 214 - h + 0, w - 4, h - 16, 'water');
      ions.forEach(([dx, dy, k]) => { g += dot(x0 + dx, 200 - h + dy, k ? 6.5 : 5, 'lat ' + (k ? 'lb' : 'la')); });
      return g + tx(x0 + w / 2, 226, lab, 'ft', 'middle') + tx(x0 + w / 2, 242, lab2, 'fm sm', 'middle');
    };
    const A = [[16, 40, 0], [40, 56, 0], [24, 74, 0], [48, 90, 0]];
    const B = [[18, 44, 1], [44, 60, 1], [24, 78, 1], [50, 94, 1]];
    const C = [[16, 40, 0], [44, 44, 1], [72, 38, 0], [100, 50, 1], [28, 78, 1], [58, 84, 0], [88, 92, 1], [112, 80, 0]];
    return svg(430, 256, bk(20, 76, 110, A, 'Ag⁺ 水溶液', '濃度 c') + tx(112, 150, '＋', 'ft', 'middle') + bk(126, 76, 110, B, 'Cl⁻ 水溶液', '濃度 c') + tx(226, 150, '＝', 'ft', 'middle') + bk(240, 150, 110, C, '混ぜた後', '体積2倍 → 各 c/2'), '混合で濃度が半分');
  };

  /* ───────── 理論：概念図（粒子のイメージ） ───────── */
  // 重ならないように粒子を散らす（シード固定：毎回同じ絵になる）
  const scatter = (x, y, w, h, n, r, seed) => {
    let a = seed || 7; const rnd = () => (a = (a * 16807) % 2147483647) / 2147483647; const pts = [];
    for (let t = 0; t < 4000 && pts.length < n; t++) {
      const px = x + r + rnd() * (w - 2 * r), py = y + r + rnd() * (h - 2 * r);
      if (pts.every(q => Math.hypot(q[0] - px, q[1] - py) > 2 * r + 3)) pts.push([px, py]);
    }
    return pts;
  };
  const balls = (pts, r, c) => pts.map(q => dot(q[0], q[1], r, c)).join('');
  const cyl = (x, top, w, bot) => `<path d="M${x},${top - 12} L${x},${bot} L${x + w},${bot} L${x + w},${top - 12}" class="glass"/>` + rect(x + 2, top - 10, w - 4, 10, 'metal', 2) + ln(x + w / 2, top - 10, x + w / 2, top - 36, 'ax');

  // ルシャトリエ：ピストンで圧縮 → 粒子数が減る向きへ
  F.piston = () => {
    const bot = 190, W = 118;
    const one = (x, top, nb, ns, seed) => {
      const area = [x + 4, top, W - 8, bot - top - 4];
      const all = scatter(area[0], area[1], area[2], area[3], nb + ns, 8, seed);
      return cyl(x, top, W, bot) + balls(all.slice(0, nb), 8, 'lat o50') + balls(all.slice(nb), 5, 'lat la');
    };
    return svg(430, 262,
      one(8, 70, 2, 6, 11) + one(156, 120, 2, 6, 5) + one(304, 120, 4, 2, 3) +
      arrow(215, 100, 215, 118, 'fl2') + arrow(363, 100, 363, 116, 'fl2') +
      tx(67, 212, '① もとの平衡', 'ft', 'middle') + tx(215, 212, '② 圧縮した瞬間', 'ft', 'middle') + tx(363, 212, '③ 新しい平衡', 'ft', 'middle') +
      tx(215, 228, '粒子の数は同じ。', 'fm sm', 'middle') + tx(215, 241, '体積が半分で「ぎゅうぎゅう」', 'fm sm', 'middle') +
      tx(363, 228, '粒子の数が減る向きへ', 'fm sm', 'middle') + tx(363, 241, '2NO₂ → N₂O₄ が進む', 'fm sm', 'middle') +
      balls([[26, 252]], 6, 'lat o50') + tx(36, 256, '＝ N₂O₄', 'fm sm') + balls([[110, 252]], 4.5, 'lat la') + tx(119, 256, '＝ NO₂', 'fm sm'), 'ピストンで圧縮したときの平衡移動');
  };

  // 緩衝液：酸も塩基も受けとめる
  F.buffer = () => {
    const pts = scatter(166, 120, 98, 74, 9, 6.5, 9);
    return svg(430, 262,
      `<path d="M150,80 L150,205 L280,205 L280,80" class="glass"/>` + rect(152, 110, 126, 93, 'water') +
      balls(pts.slice(0, 5), 7, 'lat o50') + balls(pts.slice(5), 6, 'lat lb') + tx(215, 98, '緩衝液', 'ft', 'middle') + tx(215, 225, 'CH₃COOH と CH₃COO⁻ が両方たっぷり', 'fm sm', 'middle') +
      arrow(80, 60, 150, 112, 'fl2') + balls([[70, 56]], 5, 'lat la') + tx(60, 40, '酸 H⁺ を足す', 'ft c2', 'middle') +
      tx(75, 140, 'CH₃COO⁻ が', 'fm sm', 'middle') + tx(75, 153, 'H⁺ を受けとる', 'fm sm', 'middle') + tx(75, 170, 'H⁺＋CH₃COO⁻', 'ft sm c1', 'middle') + tx(75, 184, '→ CH₃COOH', 'ft sm c1', 'middle') +
      arrow(350, 60, 280, 112, 'fl2') + tx(360, 40, '塩基 OH⁻ を足す', 'ft c2', 'middle') +
      tx(355, 140, 'CH₃COOH が', 'fm sm', 'middle') + tx(355, 153, 'OH⁻ を受けとる', 'fm sm', 'middle') + tx(355, 170, 'OH⁻＋CH₃COOH', 'ft sm c1', 'middle') + tx(355, 184, '→ CH₃COO⁻＋H₂O', 'ft sm c1', 'middle') +
      tx(215, 248, '足された H⁺ も OH⁻ も、すぐ別の形に変わって pH はほとんど動かない', 'fm sm', 'middle'), '緩衝液のはたらき');
  };

  // 浸透圧：水だけが膜を通って濃い側へ
  F.osmosis = () => {
    const panel = (x, yl, yr, title, arrows) => {
      const L = 70, R = 190;
      let g = `<path d="M${x},50 L${x},200 L${x + 190},200 L${x + 190},50" class="glass"/>`;
      g += rect(x + 2, yl, 93, 198 - yl, 'water2') + rect(x + 98, yr, 90, 198 - yr, 'water');
      g += rect(x + 93, 50, 4, 150, 'paperf') + balls(scatter(x + 100, yr + 4, 86, 196 - yr - 6, 7, 5.5, 4), 5.5, 'lat la');
      if (arrows) g += arrow(x + 58, 150, x + 118, 150, 'fl2') + arrow(x + 120, 178, x + 60, 178, 'fl');
      return g + tx(x + 95, 38, title, 'ft', 'middle');
    };
    return svg(430, 262,
      panel(10, 105, 105, '① 混ぜた直後', true) + panel(232, 128, 85, '② 平衡', false) +
      tx(60, 222, '純水', 'fm sm', 'middle') + tx(150, 222, '溶液', 'fm sm', 'middle') + tx(282, 222, '純水', 'fm sm', 'middle') + tx(372, 222, '溶液', 'fm sm', 'middle') +
      tx(14, 146, '水が入る(多)', 'fm sm', 'start') + tx(14, 196, '出る(少)', 'fm sm', 'start') +
      ln(404, 85, 404, 128, 'ax') + tx(396, 110, 'h', 'ft', 'end') + ln(226, 128, 420, 128, 'gl') + ln(226, 85, 420, 85, 'gl') +
      tx(215, 244, '半透膜は水だけ通す。溶質は通れず、水が濃い側へ流れ込む', 'fm sm', 'middle') + tx(215, 257, '高くなった水柱の重さ ≒ 浸透圧 Π（Π ＝ cRT）', 'fm sm', 'middle'), '浸透圧');
  };

  // 電池と電気分解：同じ「酸化・還元」でも向きが逆
  F.cellcmp = () => {
    const unit = (x, title, left, right, dev, arL, arR) => {
      let g = tx(x + 107, 16, title, 'ft', 'middle');
      g += `<path d="M${x + 20},95 L${x + 20},205 L${x + 195},205 L${x + 195},95" class="glass"/>` + rect(x + 22, 120, 171, 83, 'liq l3');
      g += rect(x + 50, 62, 12, 112, 'metal', 2) + rect(x + 153, 62, 12, 112, 'metal', 2);
      g += poly([[x + 56, 62], [x + 56, 40], [x + 78, 40]], 'wire') + poly([[x + 159, 62], [x + 159, 40], [x + 137, 40]], 'wire');
      g += rect(x + 78, 26, 59, 28, 'meter', 4) + tx(x + 107, 45, dev, 'ft sm', 'middle');
      g += arrow(x + 56, arL[0], x + 56, arL[1], 'fl2') + arrow(x + 159, arR[0], x + 159, arR[1], 'fl2') + tx(x + 44, 56, 'e⁻', 'fm sm', 'end') + tx(x + 172, 56, 'e⁻', 'fm sm');
      g += tx(x + 56, 192, left[0], 'ft c1', 'middle') + tx(x + 56, 222, left[1], 'fm sm', 'middle') + tx(x + 159, 192, right[0], 'ft c2', 'middle') + tx(x + 159, 222, right[1], 'fm sm', 'middle');
      return g;
    };
    return svg(430, 276,
      unit(0, '電池：自然に流れる', ['負極', '酸化'], ['正極', '還元'], '負荷', [60, 44], [44, 60]) +
      unit(218, '電気分解：電気で起こす', ['陰極', '還元'], ['陽極', '酸化'], '電源', [44, 60], [60, 44]) +
      tx(215, 250, '電子を出す側 ＝ 酸化される電極、電子を受ける側 ＝ 還元される電極', 'fm sm', 'middle') +
      tx(215, 266, '電池は「負極＝酸化」、電気分解は「陽極＝酸化」（電源の＋につながる）', 'ft sm', 'middle'), '電池と電気分解の比較');
  };

  // 気体分子運動：温度と体積と圧力
  F.gasbox = () => {
    const box = (x, w, n, len, seed) => {
      let g = rect(x, 40, w, 120, 'glass', 4); const pts = scatter(x + 4, 44, w - 8, 112, n, 6, seed);
      pts.forEach((q, i) => { const a = (i * 2.4 + seed) % 6.28; const ex = Math.min(x + w - 4, Math.max(x + 4, q[0] + Math.cos(a) * len)), ey = Math.min(156, Math.max(44, q[1] + Math.sin(a) * len)); g += dot(q[0], q[1], 5, 'lat la') + arrow(q[0], q[1], ex, ey, 'fl'); });
      return g;
    };
    return svg(430, 232,
      box(8, 120, 6, 16, 3) + box(150, 120, 6, 30, 3) + box(300, 70, 6, 14, 3) +
      tx(68, 28, '① 基準', 'ft', 'middle') + tx(210, 28, '② 温度を上げる', 'ft', 'middle') + tx(335, 28, '③ 体積を半分に', 'ft', 'middle') +
      tx(68, 180, '壁に当たる回数と強さ', 'fm sm', 'middle') + tx(68, 194, '＝ 圧力', 'fm sm', 'middle') +
      tx(210, 180, '速い → 強く頻繁に', 'fm sm', 'middle') + tx(210, 194, '圧力 ↑（V一定）', 'ft sm c2', 'middle') +
      tx(365, 180, '密度2倍', 'fm sm', 'middle') + tx(365, 194, '圧力2倍(PV一定)', 'ft sm c2', 'middle') +
      tx(215, 222, '矢印の長さ ＝ 速さ。PV ＝ nRT は「粒子が壁を叩く強さと回数」の式', 'fm sm', 'middle'), '気体分子運動');
  };

  // 活性化エネルギーを超える分子の割合（温度・触媒）
  F.maxwell = () => {
    const X0 = 50, Y0 = 195, f = (e, k) => Math.sqrt(e) * Math.exp(-e / k);
    const pk = (k) => f(k / 2, k), sc = (k) => 120 / pk(1.0);
    const pts = k => { const a = []; for (let i = 0; i <= 60; i++) { const e = i / 60 * 5.2; a.push([X0 + e / 5.2 * 290, Y0 - f(e, k) / Math.pow(k, 1.5) * 230]); } return a; };
    const Ea = 2.4, xE = X0 + Ea / 5.2 * 290;
    const area = (k, cl) => { const a = pts(k).filter(p => p[0] >= xE); return `<path d="M${n1(xE)},${Y0} L${a.map(p => n1(p[0]) + ',' + n1(p[1])).join(' L')} L${n1(a[a.length - 1][0])},${Y0} Z" class="${cl}"/>`; };
    return svg(400, 262, axes(X0, Y0, 360, 16, '分子の運動エネルギー', '分子の数') +
      area(1.5, 'bandB') + area(0.8, 'bandA') + pth(smooth(pts(0.8)), 'cv') + pth(smooth(pts(1.5)), 'cv2') +
      ln(xE, Y0, xE, 60, 'diag') + tx(xE, Y0 + 36, '活性化エネルギー Ea', 'ft sm c2', 'middle') +
      tx(118, 78, '低温', 'ft c1') + tx(225, 138, '高温', 'ft c2') + tx(xE + 8, 130, '反応できる分子', 'fm sm') + tx(xE + 8, 143, '(Ea より右)', 'fm sm') +
      tx(200, 254, '温度↑：右の裾が一気に増える。触媒：Ea の線そのものが左へ動く', 'fm sm', 'middle'), '反応できる分子の割合');
  };

  // コロイド：同じ電荷で反発 → 電解質で凝析
  F.colloid = () => {
    const big = (x, y) => dot(x, y, 17, 'lat o50') + tx(x, y + 5, '−', 'ft', 'middle');
    const A = [[50, 90], [130, 70], [70, 160], [150, 150]];
    const B = [[290, 105], [326, 105], [308, 135], [344, 135]];
    let g = A.map(q => big(q[0], q[1])).join('') + tx(100, 28, '① 分散している', 'ft', 'middle') + tx(100, 200, 'どれも − に帯電', 'fm sm', 'middle') + tx(100, 214, '→ 反発して沈まない', 'fm sm', 'middle');
    g += arrow(190, 115, 230, 115, 'fl2') + tx(210, 100, '電解質', 'fm sm', 'middle');
    g += B.map(q => big(q[0], q[1])).join('') + B.flatMap(q => [[q[0] - 22, q[1] - 14], [q[0] + 22, q[1] + 14]]).map(q => dot(q[0], q[1], 4, 'lat la')).join('');
    g += tx(315, 28, '② 凝析（沈殿）', 'ft', 'middle') + tx(315, 200, '＋イオンが − を打ち消し', 'fm sm', 'middle') + tx(315, 214, '→ くっついて沈む', 'fm sm', 'middle');
    g += tx(215, 242, '効くのは反対符号で価数の大きいイオン（− のコロイドなら Al³⁺ ＞ Ca²⁺ ＞ Na⁺）', 'fm sm', 'middle');
    return svg(430, 256, g, 'コロイドの凝析');
  };

  // ヘンリーの法則
  F.henry = () => {
    const bk = (x, ng, nd, seed, lab) => {
      let g = `<path d="M${x},40 L${x},190 L${x + 150},190 L${x + 150},40" class="glass"/>` + rect(x + 2, 120, 146, 68, 'water');
      g += balls(scatter(x + 4, 46, 142, 70, ng, 5, seed), 5, 'lat o50') + balls(scatter(x + 4, 124, 142, 60, nd, 5, seed + 5), 5, 'lat o50');
      return g + tx(x + 75, 30, lab, 'ft', 'middle') + tx(x + 75, 208, nd + ' 個溶けている', 'fm sm', 'middle');
    };
    return svg(430, 250, bk(20, 3, 2, 3, '気体の圧力 P') + bk(250, 6, 4, 3, '気体の圧力 2P') + arrow(185, 110, 238, 110, 'fl2') + tx(212, 98, '×2', 'ft', 'middle') +
      tx(215, 236, '溶ける量 ∝ 圧力（物質量で。体積で比べると変わらない）。温度が高いと逆に溶けにくい', 'fm sm', 'middle'), 'ヘンリーの法則');
  };

  // 強酸と弱酸の電離のイメージ
  F.ionize = () => {
    const bk = (x, ni, nm, lab, sub, seed) => {
      let g = `<path d="M${x},50 L${x},200 L${x + 170},200 L${x + 170},50" class="glass"/>` + rect(x + 2, 80, 166, 118, 'water');
      const pts = scatter(x + 6, 84, 158, 110, ni * 2 + nm, 6.5, seed);
      pts.slice(0, ni).forEach(q => { g += dot(q[0], q[1], 4.5, 'lat la'); });
      pts.slice(ni, ni * 2).forEach(q => { g += dot(q[0], q[1], 6.5, 'lat lb'); });
      pts.slice(ni * 2).forEach(q => { g += dot(q[0], q[1], 7, 'lat o50'); });
      return g + tx(x + 85, 38, lab, 'ft', 'middle') + tx(x + 85, 218, sub, 'fm sm', 'middle');
    };
    return svg(430, 262, bk(20, 6, 0, '強酸（HCl）', '全部ばらばら（電離度 ≒ 1）', 5) + bk(240, 1, 5, '弱酸（CH₃COOH）', '分子のまま多い（電離度 小）', 7) +
      balls([[40, 236]], 4.5, 'lat la') + tx(50, 240, '＝ H⁺', 'fm sm') + balls([[110, 236]], 6.5, 'lat lb') + tx(120, 240, '＝ 陰イオン', 'fm sm') + balls([[210, 236]], 7, 'lat o50') + tx(221, 240, '＝ 電離していない酸', 'fm sm') +
      tx(215, 258, '同じ濃度でも [H⁺] が違う → pH が違う', 'ft sm', 'middle'), '強酸と弱酸の電離');
  };

  /* ───────── 理論1・無機：概念図 ───────── */
  const ring_e = (cx, cy, rs, counts, skip) => {
    let g = '';
    rs.forEach((r, i) => { g += `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="${r}" class="gl"/>`; const n = counts[i]; for (let k = 0; k < n; k++) { const a = (k / (i === 2 && n < 8 ? 8 : n) ) * 6.2832 + 0.4; if (skip && skip[0] === i && skip[1] === k) continue; g += dot(cx + r * Math.cos(a), cy + r * Math.sin(a), 3, 'pt2'); } });
    return g;
  };
  // Na と Cl：電子1個の受け渡し → イオン結合
  F.ionform = () => {
    const rs = [13, 25, 37];
    let g = '';
    g += ring_e(60, 62, rs, [2, 8, 1]) + tx(60, 66, '11+', 'ft sm', 'middle') + tx(60, 112, 'Na', 'ft', 'middle');
    g += ring_e(190, 62, rs, [2, 8, 7]) + tx(190, 66, '17+', 'ft sm', 'middle') + tx(190, 112, 'Cl', 'ft', 'middle');
    g += arrow(104, 62, 148, 62, 'fl2') + tx(126, 52, 'e⁻', 'ft sm c2', 'middle');
    g += arrow(125, 120, 125, 140, 'fl');
    g += ring_e(60, 188, rs, [2, 8, 0]) + tx(60, 192, '11+', 'ft sm', 'middle') + tx(60, 236, 'Na⁺', 'ft c1', 'middle') + tx(30, 150, '＋', 'ft c1', 'middle');
    g += ring_e(190, 188, rs, [2, 8, 8]) + tx(190, 192, '17+', 'ft sm', 'middle') + tx(190, 236, 'Cl⁻', 'ft c1', 'middle') + tx(220, 150, '－', 'ft c1', 'middle');
    g += arrow(103, 188, 148, 188, 'fl2') + tx(126, 178, '引き合う', 'fm sm', 'middle');
    g += tx(260, 56, '電子の数が', 'ft sm') + tx(260, 72, '安定な配置（8個）に', 'ft sm') + tx(260, 88, 'なるように動く', 'ft sm');
    g += tx(260, 130, 'Na：最外殻 1個 → 捨てる', 'fm sm') + tx(260, 146, 'Cl：最外殻 7個 → 1個もらう', 'fm sm');
    g += tx(260, 188, 'Na⁺ は Ne 型、Cl⁻ は Ar 型', 'fm sm') + tx(260, 204, '＋と－の静電気力 ＝ イオン結合', 'ft sm c2');
    return svg(430, 258, g, 'ナトリウムと塩素の電子の受け渡し');
  };

  // 水素結合
  F.hbond = () => {
    const w = (x, y, a1, a2) => {
      const h = a => [x + 24 * Math.cos(a * Math.PI / 180), y + 24 * Math.sin(a * Math.PI / 180)];
      const h1 = h(a1), h2 = h(a2);
      return { g: ln(x, y, h1[0], h1[1], 'fl') + ln(x, y, h2[0], h2[1], 'fl') + dot(x, y, 12, 'lat la') + dot(h1[0], h1[1], 7, 'lat lb') + dot(h2[0], h2[1], 7, 'lat lb') + tx(x, y + 4, 'O', 'ph', 'middle'), h1, h2, o: [x, y] };
    };
    const A = w(50, 70, 40, 140), B = w(105, 112, -30, 75), C = w(160, 80, -35, 60), D = w(222, 48, 20, 100);
    const hb = (p, q) => ln(p[0], p[1], q[0], q[1], 'diag');
    return svg(430, 200, A.g + B.g + C.g + D.g + hb(A.h1, B.o) + hb(B.h1, C.o) + hb(C.h1, D.o) +
      tx(272, 58, 'O は電子を強く引く（δ−）', 'fm sm') + tx(272, 76, 'H はやや＋（δ＋）', 'fm sm') + tx(272, 106, '点線 ＝ 水素結合', 'ft sm c2') + tx(272, 124, 'H が隣の O に引かれる', 'fm sm') +
      tx(272, 148, '切るのに余分な熱が必要', 'fm sm') + tx(272, 164, '→ H₂O・HF・NH₃ は沸点が高い', 'ft sm') +
      tx(30, 190, '（N・O・F に結合した H だけが、隣の N・O・F と水素結合する）', 'fm sm'), '水素結合');
  };

  // 結晶の4種類
  F.crystal4 = () => {
    const x0 = i => 8 + 107 * i;
    let g = '';
    { const x = x0(0); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) g += dot(x + 20 + c * 30, 50 + r * 30, (r + c) % 2 ? 8 : 10.5, (r + c) % 2 ? 'lat la' : 'lat lb'); }
    { const x = x0(1); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { if (c < 2) g += ln(x + 20 + c * 30, 50 + r * 30, x + 50 + c * 30, 50 + r * 30, 'fl'); if (r < 2) g += ln(x + 20 + c * 30, 50 + r * 30, x + 20 + c * 30, 80 + r * 30, 'fl'); } for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) g += dot(x + 20 + c * 30, 50 + r * 30, 6.5, 'lat lb'); }
    { const x = x0(2); for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) { const cx = x + 26 + c * 46, cy = 50 + r * 30; g += ln(cx - 6, cy, cx + 6, cy, 'fl') + dot(cx - 7, cy, 6, 'lat o50') + dot(cx + 7, cy, 6, 'lat o50'); } }
    { const x = x0(3); const e = scatter(x + 8, 34, 84, 92, 14, 3, 5); g += balls(e, 2.6, 'pt'); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) g += dot(x + 20 + c * 30, 50 + r * 30, 8.5, 'lat la') + tx(x + 20 + c * 30, 53 + r * 30, '＋', 'ph', 'middle'); }
    const T = [['イオン結晶', 'NaCl', '硬いがもろい', '融けると電気を通す'], ['共有結合の結晶', 'ダイヤ・SiO₂', '非常に硬い', '融点が極めて高い'], ['分子結晶', 'I₂・ドライアイス', 'やわらかい', '融点が低い・昇華'], ['金属結晶', 'Cu・Fe', '電気をよく通す', '展性・延性']];
    T.forEach((t, i) => { const cx = x0(i) + 50; g += tx(cx, 148, t[0], 'ft sm', 'middle') + tx(cx, 164, t[1], 'fm sm', 'middle') + tx(cx, 180, t[2], 'fm sm', 'middle') + tx(cx, 194, t[3], 'fm sm', 'middle'); });
    return svg(430, 206, g, '結晶の4種類');
  };

  // 結合の極性と分子の極性
  F.polarity = () => {
    const at = (x, y, r, c, t) => dot(x, y, r, c) + tx(x, y + 4, t, 'ph', 'middle');
    return svg(430, 200,
      ln(65, 85, 135, 85, 'fl') + at(60, 85, 13, 'lat la', 'O') + at(140, 85, 10, 'lat lb', 'C') + ln(145, 85, 215, 85, 'fl') + at(220, 85, 13, 'lat la', 'O') +
      arrow(135, 62, 100, 62, 'fl2') + arrow(145, 62, 180, 62, 'fl2') +
      tx(140, 30, 'CO₂：直線', 'ft', 'middle') + tx(140, 120, '引く力が左右で打ち消し合う', 'fm sm', 'middle') + tx(140, 138, '→ 無極性分子', 'ft sm c1', 'middle') +
      ln(330, 52, 296, 98, 'fl') + ln(330, 52, 364, 98, 'fl') + at(330, 52, 13, 'lat la', 'O') + at(293, 102, 9, 'lat lb', 'H') + at(367, 102, 9, 'lat lb', 'H') +
      arrow(300, 90, 322, 62, 'fl2') + arrow(360, 90, 338, 62, 'fl2') + arrow(330, 128, 330, 88, 'fl') +
      tx(330, 30, 'H₂O：折れ線', 'ft', 'middle') + tx(330, 150, '引く力が O 側に偏る', 'fm sm', 'middle') + tx(330, 168, '→ 極性分子', 'ft sm c2', 'middle') +
      tx(215, 192, '結合に極性があっても、形が対称なら分子全体では打ち消される', 'fm sm', 'middle'), '分子の極性');
  };

  // 過不足のある反応
  F.limiting = () => {
    const h2 = (x, y) => dot(x - 4.5, y, 4.5, 'lat la') + dot(x + 4.5, y, 4.5, 'lat la');
    const o2 = (x, y) => dot(x - 7, y, 7, 'lat lb') + dot(x + 7, y, 7, 'lat lb');
    const h2o = (x, y) => dot(x, y, 7, 'lat lb') + dot(x - 8, y + 9, 4.5, 'lat la') + dot(x + 8, y + 9, 4.5, 'lat la');
    let g = rect(10, 40, 180, 130, 'glass', 6) + rect(240, 40, 180, 130, 'glass', 6) + arrow(196, 105, 236, 105, 'fl2');
    [[35, 66], [85, 66], [135, 66], [35, 100], [85, 100], [135, 100]].forEach(q => g += h2(q[0], q[1]));
    [[45, 142], [100, 142]].forEach(q => g += o2(q[0], q[1]));
    [[270, 66], [320, 66], [270, 100], [320, 100]].forEach(q => g += h2o(q[0], q[1]));
    [[300, 148], [350, 148]].forEach(q => g += h2(q[0], q[1]));
    return svg(430, 232, g + tx(100, 30, '反応前：H₂ 6個、O₂ 2個', 'ft sm', 'middle') + tx(330, 30, '反応後：H₂O 4個 ＋ H₂ 余り2個', 'ft sm', 'middle') +
      tx(215, 192, '2H₂ ＋ O₂ → 2H₂O：O₂ 2個で H₂ は 4個しか使えない', 'fm sm', 'middle') + tx(215, 210, '先になくなる O₂ が基準。余った H₂ は反応しない', 'ft sm c2', 'middle') +
      balls([[380, 100]], 0, 'pt') + '', '過不足のある反応');
  };

  // 滴定器具：共洗いが必要なもの・いらないもの
  F.titrapp = () => {
    const lab = (x, n, st, c) => tx(x, 200, n, 'ft sm', 'middle') + tx(x, 216, st, 'ft sm ' + c, 'middle');
    let g = '';
    g += ln(50, 20, 50, 62, 'tubeln') + `<ellipse cx="50" cy="90" rx="17" ry="26" class="glass"/>` + ln(50, 116, 50, 160, 'tubeln') + rect(36, 80, 28, 36, 'water2');
    g += rect(148, 24, 14, 126, 'glass', 3) + rect(150, 60, 10, 88, 'water2') + rect(146, 150, 18, 8, 'metal', 2) + ln(155, 158, 155, 172, 'tubeln') + dot(155, 180, 2.5, 'pt');
    g += `<path d="M252,70 L252,100 L224,160 L290,160 L262,100 L262,70" class="glass"/>` + `<path d="M232,140 L282,140 L290,160 L224,160 Z" class="water2"/>`;
    g += rect(352, 36, 10, 46, 'glass', 2) + `<circle cx="357" cy="122" r="36" class="glass"/>` + `<path d="M326,128 A36,36 0 0 0 388,128 Z" class="water2"/>` + ln(346, 56, 368, 56, 'ax');
    return svg(430, 226, g + lab(50, 'ホールピペット', '共洗い 必要', 'c2') + lab(155, 'ビュレット', '共洗い 必要', 'c2') + lab(257, 'コニカルビーカー', '水でぬれたままOK', 'c3') + lab(357, 'メスフラスコ', '水でぬれたままOK', 'c3') +
      tx(215, 14, '中身の物質量が結果に直結するか？で決まる', 'fm sm', 'middle'), '滴定の器具');
  };

  // 酸化還元：電子の受け渡し
  F.redoxe = () => {
    const at = (x, y, r, c, t) => dot(x, y, r, c) + tx(x, y + 4, t, 'ph', 'middle');
    return svg(430, 232,
      at(60, 66, 17, 'lat la', 'Zn') + at(190, 66, 17, 'lat lb', 'Cu²⁺') + dot(100, 58, 3.5, 'pt2') + dot(112, 74, 3.5, 'pt2') + arrow(88, 66, 160, 66, 'fl2') + tx(124, 48, '電子 2個', 'ft sm c2', 'middle') +
      arrow(60, 90, 60, 128, 'fl') + arrow(190, 90, 190, 128, 'fl') +
      at(60, 156, 17, 'lat la', 'Zn²⁺') + at(190, 156, 17, 'lat lb', 'Cu') +
      tx(60, 196, '酸化された', 'ft sm c1', 'middle') + tx(60, 212, '＝ 還元剤', 'fm sm', 'middle') + tx(190, 196, '還元された', 'ft sm c2', 'middle') + tx(190, 212, '＝ 酸化剤', 'fm sm', 'middle') +
      tx(250, 56, '電子を失う ＝ 酸化', 'ft sm') + tx(250, 74, '電子を受け取る ＝ 還元', 'ft sm') + tx(250, 108, '出た電子の数と', 'fm sm') + tx(250, 124, '受け取る電子の数は', 'fm sm') + tx(250, 140, '必ず同じ', 'ft sm c2') + tx(250, 170, '酸化と還元は', 'fm sm') + tx(250, 186, '必ずセットで起こる', 'fm sm'), '酸化還元は電子の受け渡し');
  };

  // 鉄の腐食（水滴の下の電池）
  F.corr = () => svg(430, 232,
    rect(30, 140, 370, 24, 'metal', 3) + `<path d="M100,140 Q215,24 330,140 Z" class="water"/>` +
    arrow(125, 50, 125, 112, 'fl') + arrow(305, 50, 305, 112, 'fl') + tx(125, 40, 'O₂', 'ft sm', 'middle') + tx(305, 40, 'O₂', 'ft sm', 'middle') +
    tx(215, 108, '中央：酸素が届きにくい', 'fm sm', 'middle') + tx(215, 124, 'Fe → Fe²⁺ ＋ 2e⁻（酸化）', 'ft sm c1', 'middle') +
    arrow(190, 156, 130, 156, 'fl2') + arrow(240, 156, 300, 156, 'fl2') + tx(215, 184, 'e⁻ が鉄の中を縁へ流れる', 'fm sm', 'middle') +
    tx(115, 206, '縁：酸素が多い', 'fm sm', 'middle') + tx(115, 222, 'O₂＋2H₂O＋4e⁻→4OH⁻（還元）', 'ft sm c2', 'middle') + tx(318, 206, 'Fe²⁺ と OH⁻ が出会って', 'fm sm', 'middle') + tx(318, 222, 'さび（Fe₂O₃・nH₂O）になる', 'fm sm', 'middle'), '鉄の腐食');

  // 検量線と連続変化法
  F.calib = () => {
    const X0 = 50, Y0 = 190;
    return svg(400, 235, axes(X0, Y0, 360, 16, '濃度', '吸光度') + ln(X0, Y0, 330, 40, 'cv') +
      [[0.2, 0.22], [0.4, 0.38], [0.6, 0.63], [0.8, 0.79]].map(p => dot(X0 + p[0] * 290 + 20, Y0 - p[1] * 150 - 3, 5, 'pt')).join('') +
      ln(X0, 100, 235, 100, 'gl') + ln(235, 100, 235, Y0, 'gl') + dot(235, 100, 5, 'pt2') + tx(X0 - 4, 104, '測定値', 'fm sm', 'end') + tx(235, Y0 + 16, '未知の濃度', 'ft sm c2', 'middle') +
      tx(200, 228, '原点を通る直線 ＝ 吸光度は濃度に比例。測定値から横へ → 下へ読む', 'fm sm', 'middle'), '検量線');
  };
  F.job = () => {
    const X0 = 50, Y0 = 190;
    return svg(400, 240, axes(X0, Y0, 360, 16, '混ぜる割合（A の体積 ／ 全体積）', '反応量（沈殿・発熱）') +
      poly([[X0, Y0], [X0 + 145, 50]], 'cv') + poly([[X0 + 290, Y0], [X0 + 145, 50]], 'cv2') +
      ln(X0 + 145, 50, X0 + 145, Y0, 'gl') + dot(X0 + 145, 50, 5, 'pt2') + tx(X0 + 150, Y0 - 8, 'ちょうど反応', 'ft sm c2', 'start') +
      tx(X0 + 40, 100, 'B が余る', 'fm sm') + tx(X0 + 200, 100, 'A が余る', 'fm sm') + tx(X0 + 158, 44, '折れ曲がり点', 'ft sm', 'start') +
      tx(200, 232, '折れ曲がりの位置の比 ＝ 反応する物質量の比（係数比）', 'fm sm', 'middle'), '連続変化法');
  };

  // アンモニアの噴水
  F.fountain = () => svg(430, 252,
    `<circle cx="200" cy="82" r="52" class="glass"/>` + balls(scatter(160, 52, 80, 60, 7, 5, 9), 5, 'lat o50') + ln(200, 134, 200, 214, 'tubeln') +
    rect(188, 130, 24, 10, 'metal', 2) + `<path d="M120,190 L120,236 L280,236 L280,190" class="glass"/>` + rect(122, 205, 156, 29, 'water2') +
    ln(200, 214, 200, 150, 'tubeln') + arrow(200, 205, 200, 150, 'fl2') + dot(200, 112, 3, 'pt2') + dot(190, 100, 3, 'pt2') + dot(210, 100, 3, 'pt2') +
    rect(260, 40, 12, 30, 'glass', 2) + `<circle cx="266" cy="30" r="10" class="glass"/>` + ln(266, 70, 266, 90, 'tubeln') + ln(266, 90, 240, 100, 'tubeln') +
    tx(290, 34, 'スポイトの水', 'fm sm') + tx(290, 50, 'を数滴', 'fm sm') + tx(30, 76, 'NH₃ で満たす', 'ft sm') + tx(30, 92, '（上方置換）', 'fm sm') +
    tx(30, 214, 'フェノール', 'fm sm') + tx(30, 228, 'フタレイン水溶液', 'fm sm') + tx(286, 160, 'NH₃ が水に溶ける', 'ft sm c2') + tx(286, 176, '→ 中が減圧', 'fm sm') + tx(286, 192, '→ 水が噴き上がる', 'fm sm') +
    tx(286, 214, '噴水は赤色（塩基性）', 'ft sm c2') + tx(286, 230, 'NH₃＋H₂O ⇌ NH₄⁺＋OH⁻', 'fm sm'), 'アンモニアの噴水実験');

  // 試験管の色見本（o.items = [{t, s, c}]）
  F.tubes = o => {
    const it = o.items || [], n = it.length, step = 430 / n; let g = '';
    it.forEach((q, i) => {
      const x = step * (i + 0.5);
      g += `<path d="M${n1(x - 13)},30 L${n1(x - 13)},118 Q${n1(x)},140 ${n1(x + 13)},118 L${n1(x + 13)},30" class="glass"/>` + `<path d="M${n1(x - 11)},62 L${n1(x - 11)},118 Q${n1(x)},137 ${n1(x + 11)},118 L${n1(x + 11)},62 Z" ${q.l ? `style="fill:${q.l};stroke:none;fill-opacity:.85"` : 'class="water2"'}/>`;
      if (q.c) g += `<path d="M${n1(x - 11)},104 L${n1(x - 11)},118 Q${n1(x)},137 ${n1(x + 11)},118 L${n1(x + 11)},104 Q${n1(x)},96 ${n1(x - 11)},104 Z" style="fill:${q.c};stroke:var(--text);stroke-width:.8"/>`;
      g += tx(x, 162, q.t, 'ft sm', 'middle') + tx(x, 178, q.s, 'fm sm', 'middle');
    });
    return svg(430, 192, g, o.label || '沈殿の色');
  };

  /* ───────── 有機・高分子：概念図 ───────── */
  const wedge = (x1, y1, x2, y2) => { const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L * 4.5, ny = dx / L * 4.5; return `<polygon points="${n1(x1)},${n1(y1)} ${n1(x2 + nx)},${n1(y2 + ny)} ${n1(x2 - nx)},${n1(y2 - ny)}" class="fh"/>`; };
  const dash = (x1, y1, x2, y2) => ln(x1, y1, x2, y2, 'fl', ' stroke-dasharray="3 3"');
  const atom = (x, y, t, c) => dot(x, y, 9, c || 'lat lb') + tx(x, y + 4, t, 'ph', 'middle');

  F.cshape = () => {
    const H = (x, y) => atom(x, y, 'H', 'lat la');
    const c1 = 72, c2 = 215, c3 = 358;
    let g = ln(c1, 95, c1, 52, 'fl') + ln(c1, 95, c1 - 34, 120, 'fl') + wedge(c1, 95, c1 + 36, 124) + dash(c1, 95, c1 + 40, 68) + atom(c1, 95, 'C') + H(c1, 46) + H(c1 - 38, 123) + H(c1 + 40, 128) + H(c1 + 44, 64);
    g += ln(c2 - 20, 92, c2 + 20, 92, 'fl') + ln(c2 - 20, 99, c2 + 20, 99, 'fl') + ln(c2 - 20, 95, c2 - 42, 74, 'fl') + ln(c2 - 20, 95, c2 - 42, 116, 'fl') + ln(c2 + 20, 95, c2 + 42, 74, 'fl') + ln(c2 + 20, 95, c2 + 42, 116, 'fl') + atom(c2 - 20, 95, 'C') + atom(c2 + 20, 95, 'C') + H(c2 - 46, 70) + H(c2 - 46, 120) + H(c2 + 46, 70) + H(c2 + 46, 120);
    g += ln(c3 - 62, 95, c3 + 62, 95, 'fl') + ln(c3 - 22, 91, c3 + 22, 91, 'fl') + ln(c3 - 22, 99, c3 + 22, 99, 'fl') + H(c3 - 62, 95) + atom(c3 - 22, 95, 'C') + atom(c3 + 22, 95, 'C') + H(c3 + 62, 95);
    return svg(430, 220, g + tx(c1, 24, 'メタン CH₄', 'ft', 'middle') + tx(c2, 24, 'エチレン C₂H₄', 'ft', 'middle') + tx(c3, 24, 'アセチレン C₂H₂', 'ft', 'middle') +
      tx(c1, 160, '正四面体 109.5°', 'ft sm', 'middle') + tx(c1, 176, '単結合のC（sp³）', 'fm sm', 'middle') + tx(c2, 160, '平面 120°', 'ft sm', 'middle') + tx(c2, 176, '6原子が同一平面（sp²）', 'fm sm', 'middle') + tx(c3, 160, '直線 180°', 'ft sm', 'middle') + tx(c3, 176, '4原子が一直線（sp）', 'fm sm', 'middle') +
      tx(215, 208, '三角形＝紙面の手前、点線＝紙面の奥に伸びる結合', 'fm sm', 'middle'), '分子の形');
  };

  F.mirror = () => {
    const mol = (cx, sgn) => ln(cx, 100, cx, 56, 'fl') + ln(cx, 100, cx + sgn * -36, 100, 'fl') + wedge(cx, 100, cx + sgn * 32, 134) + dash(cx, 100, cx + sgn * 40, 76) + atom(cx, 100, 'C*', 'lat la') +
      tx(cx, 46, 'COOH', 'ft sm', 'middle') + tx(cx + sgn * -52, 104, 'H', 'ft sm', 'middle') + tx(cx + sgn * 44, 150, 'OH', 'ft sm', 'middle') + tx(cx + sgn * 56, 76, 'CH₃', 'ft sm', 'middle');
    return svg(430, 220, ln(215, 24, 215, 170, 'diag') + mol(120, 1) + mol(310, -1) + tx(215, 186, '鏡', 'ft sm c2', 'middle') +
      tx(120, 14, '乳酸（ある形）', 'ft', 'middle') + tx(310, 14, '鏡に映した形', 'ft', 'middle') +
      tx(215, 206, 'C* に結合する4つの基がすべて違う → 鏡像は重ならない（鏡像異性体）', 'fm sm', 'middle'), '鏡像異性体');
  };

  // 重合の3タイプ
  F.polymerize = () => {
    const link = (a, b, c) => ln(a[0], a[1], b[0], b[1], c || 'fl');
    let g = '';
    // 付加
    for (let i = 0; i < 3; i++) { const y = 52 + i * 0; }
    [[22, 50], [62, 50], [102, 50]].forEach(q => { g += ln(q[0], q[1] - 2, q[0] + 22, q[1] - 2, 'fl') + ln(q[0], q[1] + 2, q[0] + 22, q[1] + 2, 'fl') + dot(q[0], q[1], 6, 'lat lb') + dot(q[0] + 22, q[1], 6, 'lat lb'); });
    g += arrow(150, 50, 190, 50, 'fl2'); for (let i = 0; i < 6; i++) g += (i ? ln(215 + (i - 1) * 24, 50, 215 + i * 24, 50, 'fl') : '') + dot(215 + i * 24, 50, 6, 'lat lb');
    g += tx(10, 22, '付加重合', 'ft', 'start') + tx(150, 22, '二重結合が開いてつながる（何も出ない）', 'fm sm', 'start');
    // 縮合
    const row2 = 125;
    [[22, 'la'], [50, 'lb'], [90, 'la'], [118, 'lb']].forEach(([x, c]) => g += dot(x, row2, 6, 'lat ' + c));
    g += ln(22, row2, 50, row2, 'fl') + ln(90, row2, 118, row2, 'fl');
    g += arrow(150, row2, 190, row2, 'fl2'); for (let i = 0; i < 6; i++) g += (i ? ln(215 + (i - 1) * 24, row2, 215 + i * 24, row2, 'fl') : '') + dot(215 + i * 24, row2, 6, 'lat ' + (i % 2 ? 'lb' : 'la'));
    [[240, row2 + 26], [288, row2 + 26], [336, row2 + 26]].forEach(q => g += dot(q[0], q[1], 4, 'lat o50') + tx(q[0] + 8, q[1] + 4, 'H₂O', 'fm sm'));
    g += tx(10, 97, '縮合重合', 'ft', 'start') + tx(150, 97, 'つながるとき小さな分子（H₂O など）がとれる', 'fm sm', 'start');
    // 開環
    const row3 = 220;
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.2832; g += dot(52 + 22 * Math.cos(a), row3 + 22 * Math.sin(a), 5, 'lat lb'); }
    g += arrow(100, row3, 190, row3, 'fl2'); for (let i = 0; i < 6; i++) g += (i ? ln(215 + (i - 1) * 24, row3, 215 + i * 24, row3, 'fl') : '') + dot(215 + i * 24, row3, 6, 'lat lb');
    g += tx(10, 186, '開環重合', 'ft', 'start') + tx(150, 186, '環が開いてつながる（例：ナイロン6、ε-カプロラクタム）', 'fm sm', 'start');
    return svg(430, 262, g, '重合の3タイプ');
  };

  // 高分子の結晶部分と非結晶部分
  F.polyregion = () => {
    let g = rect(20, 30, 90, 120, 'bandA') + rect(300, 30, 100, 120, 'bandA');
    for (let i = 0; i < 7; i++) {
      const y = 42 + i * 16, w = (i % 2 ? 7 : -7), pts = [[20, y], [110, y], [150, y + w], [190, y - w * 1.2], [230, y + w * 0.8], [270, y - w], [300, y], [400, y]];
      g += pth(smooth(pts), 'cv' + (i % 3 === 0 ? '2' : ''));
    }
    return svg(430, 206, g + tx(65, 168, '結晶部分', 'ft sm', 'middle') + tx(65, 184, '規則正しく並ぶ', 'fm sm', 'middle') + tx(205, 168, '非結晶部分', 'ft sm', 'middle') + tx(205, 184, 'からまっている', 'fm sm', 'middle') + tx(350, 168, '結晶部分', 'ft sm', 'middle') + tx(350, 184, '規則正しく並ぶ', 'fm sm', 'middle') +
      tx(215, 20, '1本の鎖が、結晶部分と非結晶部分をいったりきたりする', 'fm sm', 'middle') + tx(215, 202, '', 'fm'), '高分子の結晶部分と非結晶部分');
  };

  // デンプンとセルロース
  F.polysac = () => {
    let g = '';
    const bead = (x, y) => dot(x, y, 5, 'lat lb');
    // アミロース（らせん）
    const cx1 = 72; for (let k = 0; k < 5; k++) { const y = 50 + k * 21; g += `<path d="M${cx1 - 26},${y} A26,8 0 0 1 ${cx1 + 26},${y}" class="gl"/>` + `<path d="M${cx1 - 26},${y} A26,8 0 0 0 ${cx1 + 26},${y}" class="cv"/>`; if (k < 4) g += ln(cx1 + 26, y, cx1 - 26, y + 21, 'cv'); for (let m = 0; m < 3; m++) g += bead(cx1 - 20 + m * 20, y + 7 + (m === 1 ? 1.5 : -0.5)); }
    // アミロペクチン（枝分かれ）
    const cx2 = 215; g += ln(cx2, 40, cx2, 134, 'cv'); for (let y = 40; y <= 134; y += 14) g += bead(cx2, y);
    [[68, 1], [96, -1], [120, 1]].forEach(([y, d]) => { g += ln(cx2, y, cx2 + d * 44, y, 'cv2'); for (let k = 1; k <= 3; k++) g += bead(cx2 + d * k * 14, y); });
    // セルロース（直鎖が束に）
    const cx3 = 358; [-30, 0, 30].forEach(dx => { g += ln(cx3 + dx, 40, cx3 + dx, 134, 'cv3'); for (let y = 40; y <= 134; y += 14) g += bead(cx3 + dx, y); });
    for (let y = 47; y <= 130; y += 28) g += ln(cx3 - 30, y, cx3 + 30, y, 'diag');
    return svg(430, 232, g + tx(72, 22, 'アミロース', 'ft', 'middle') + tx(215, 22, 'アミロペクチン', 'ft', 'middle') + tx(358, 22, 'セルロース', 'ft', 'middle') +
      tx(72, 162, 'α-1,4 結合・らせん', 'fm sm', 'middle') + tx(72, 178, 'ヨウ素デンプン反応：濃青', 'ft sm c1', 'middle') +
      tx(215, 162, '＋ α-1,6 結合の枝', 'fm sm', 'middle') + tx(215, 178, 'ヨウ素：赤紫', 'ft sm c1', 'middle') +
      tx(358, 162, 'β-1,4 結合・直線', 'fm sm', 'middle') + tx(358, 178, '束が水素結合で丈夫', 'ft sm c1', 'middle') +
      tx(215, 216, '結合のつなぎ方（α と β）と、枝分かれの有無で、形も性質も変わる', 'fm sm', 'middle'), 'デンプンとセルロース');
  };

  // タンパク質の階層構造
  F.prostruct = () => {
    let g = '';
    const xs = [55, 160, 270, 375];
    // 一次
    for (let i = 0; i < 6; i++) g += (i ? ln(30 + (i - 1) * 11, 90, 30 + i * 11, 90, 'fl') : '') + dot(30 + i * 11, 90, 4.5, 'lat ' + ['la', 'lb', 'o50'][i % 3]);
    // 二次：らせん＋ひだ
    const hl = []; for (let t = 0; t <= 9.4; t += 0.3) hl.push([135 + t * 4.5, 90 + 14 * Math.sin(t)]); g += pth(smooth(hl), 'cv');
    // 三次
    g += pth(smooth([[245, 70], [275, 62], [295, 80], [285, 105], [258, 112], [246, 92], [262, 82], [276, 96], [266, 100]]), 'cv2') + tx(262, 123, 'S–S', 'ft sm c2', 'middle');
    // 四次
    [[350, 78], [388, 78], [369, 108]].forEach(q => { g += `<circle cx="${q[0]}" cy="${q[1]}" r="17" class="lat o50"/>` + tx(q[0], q[1] + 4, '', 'ph', 'middle'); });
    const T = [['一次構造', 'アミノ酸の順序', 'ペプチド結合'], ['二次構造', 'らせん・ひだ', '水素結合'], ['三次構造', '全体の折りたたみ', 'S–S 結合など'], ['四次構造', '複数の集まり', '（ヘモグロビン）']];
    T.forEach((t, i) => { g += tx(xs[i] + (i === 0 ? 0 : 0), 28, t[0], 'ft', 'middle') + tx(xs[i], 156, t[1], 'fm sm', 'middle') + tx(xs[i], 172, t[2], 'ft sm c2', 'middle'); });
    return svg(430, 196, g, 'タンパク質の階層構造');
  };

  // DNA 二重らせん（ハシゴ形）
  F.dna = () => {
    let g = ln(120, 20, 120, 190, 'cv') + ln(240, 20, 240, 190, 'cv2');
    const rows = [['A', 'T', 2], ['G', 'C', 3], ['T', 'A', 2], ['C', 'G', 3]];
    rows.forEach((r, i) => {
      const y = 38 + i * 42; g += dot(120, y, 6, 'lat lb') + dot(240, y, 6, 'lat la') + ln(120, y, 140, y, 'fl') + ln(240, y, 220, y, 'fl') + tx(147, y + 5, r[0], 'ft', 'middle') + tx(213, y + 5, r[1], 'ft', 'middle');
      for (let k = 0; k < r[2]; k++) g += ln(158, y - (r[2] - 1) * 3 + k * 6, 200, y - (r[2] - 1) * 3 + k * 6, 'diag');
    });
    return svg(430, 206, g + tx(120, 12, '糖－リン酸の鎖', 'fm sm', 'middle') + tx(240, 12, '糖－リン酸の鎖', 'fm sm', 'middle') +
      tx(272, 60, '点線 ＝ 水素結合', 'ft sm c2') + tx(272, 84, 'A－T：2本', 'ft sm') + tx(272, 102, 'G－C：3本', 'ft sm') + tx(272, 130, '決まった相手とだけ組む', 'fm sm') + tx(272, 146, '（相補的）→ A＝T、G＝C の', 'fm sm') + tx(272, 162, '個数が等しくなる', 'fm sm'), 'DNA の塩基対');
  };

  // 架橋（加硫・熱硬化性）
  F.crosslink = () => {
    const chain = (x0, y, w) => { const p = []; for (let i = 0; i <= 8; i++) p.push([x0 + i * w / 8, y + (i % 2 ? 5 : -5)]); return pth(smooth(p), 'cv'); };
    let g = '';
    [50, 82, 114, 146].forEach(y => { g += chain(15, y, 170) + chain(245, y, 170); });
    [[290, 50, 82], [335, 82, 114], [380, 114, 146], [315, 114, 146], [365, 50, 82]].forEach(([x, a, b]) => g += ln(x, a + 4, x, b - 4, 'fl2') + dot(x, (a + b) / 2, 5, 'pt2'));
    return svg(430, 226, g + tx(100, 24, '鎖が独立（ゆるい）', 'ft', 'middle') + tx(330, 24, '鎖どうしが橋でつながる', 'ft', 'middle') + arrow(190, 98, 238, 98, 'fl2') +
      tx(100, 186, '生ゴム／熱可塑性樹脂', 'fm sm', 'middle') + tx(100, 202, '鎖がすべる → 軟らかい・熱で溶ける', 'fm sm', 'middle') +
      tx(330, 186, '加硫ゴム（S 原子の橋）', 'ft sm c2', 'middle') + tx(330, 202, '熱硬化性樹脂（網目構造）', 'ft sm c2', 'middle') + tx(330, 216, '鎖がすべれない → 弾性・硬い', 'fm sm', 'middle'), '架橋構造');
  };

  // イオン交換樹脂
  F.ionex = () => {
    let g = `<circle cx="215" cy="100" r="62" class="glass"/>`;
    for (let i = 0; i < 8; i++) { const a = i / 8 * 6.2832 + .2; g += tx(215 + 44 * Math.cos(a), 104 + 44 * Math.sin(a), '−', 'ft c1', 'middle') + dot(215 + 58 * Math.cos(a) , 100 + 58 * Math.sin(a), 0, 'pt'); }
    g += dot(60, 70, 8, 'lat lb') + tx(60, 74, 'Na⁺', 'ph', 'middle') + arrow(76, 78, 160, 98, 'fl2') + dot(370, 70, 5.5, 'lat la') + tx(386, 74, 'H⁺', 'fm sm') + arrow(250, 96, 358, 72, 'fl2');
    g += tx(215, 104, '樹脂（−SO₃⁻）', 'fm sm', 'middle') + tx(215, 120, '（−SO₃⁻ H⁺）', 'fm sm', 'middle');
    return svg(430, 232, g + tx(215, 28, '陽イオン交換樹脂', 'ft', 'middle') + tx(60, 100, '水溶液中の', 'fm sm', 'middle') + tx(60, 114, '陽イオンが入り', 'fm sm', 'middle') +
      tx(215, 190, 'R−SO₃H ＋ Na⁺ → R−SO₃Na ＋ H⁺', 'ft sm c2', 'middle') + tx(215, 208, '樹脂が持っていた H⁺ と、溶液の陽イオンが入れ替わる', 'fm sm', 'middle') + tx(215, 224, '（陰イオン交換樹脂は OH⁻ と入れ替わる）', 'fm sm', 'middle'), 'イオン交換樹脂');
  };

  /* ───────── 追加ラウンド2：図ゼロの講義を埋める ───────── */
  // 同位体：陽子の数は同じ、中性子の数がちがう
  F.isotope = () => {
    const nuc = (cx, cy, p, n) => { const pts = scatter(cx - 14, cy - 14, 28, 28, p + n, 5.2, 4 + p * 3 + n); return pts.slice(0, p).map(q => dot(q[0], q[1], 5.2, 'lat la')).join('') + pts.slice(p).map(q => dot(q[0], q[1], 5.2, 'lat o50')).join(''); };
    const one = (cx, p, n, name, sub) => `<circle cx="${cx}" cy="86" r="48" class="gl"/>` + dot(cx + 48 * Math.cos(0.9), 86 + 48 * Math.sin(0.9), 3.5, 'pt2') + nuc(cx, 86, p, n) + tx(cx, 28, name, 'ft', 'middle') + tx(cx, 156, '陽子 ' + p + '・中性子 ' + n, 'fm sm', 'middle') + tx(cx, 172, sub, 'ft sm c2', 'middle');
    return svg(430, 214, one(75, 1, 0, '水素 ¹H', '質量数 1') + one(215, 1, 1, '重水素 ²H', '質量数 2') + one(355, 1, 2, '三重水素 ³H', '質量数 3') +
      tx(215, 202, '陽子（赤）の数＝電子の数が同じ → 化学的性質はほぼ同じ。中性子（灰）だけがちがう', 'fm sm', 'middle'), '同位体');
  };

  // 周期表の傾向（模式）
  F.trend = () => {
    const cw = 17, X0 = 40, Y0 = 36; let g = '';
    const has = (r, c) => r === 0 ? (c === 0 || c === 17) : r < 3 ? (c < 2 || c > 11) : true;
    for (let r = 0; r < 7; r++) for (let c = 0; c < 18; c++) if (has(r, c)) g += rect(X0 + c * cw, Y0 + r * cw, cw - 1.5, cw - 1.5, (c >= 2 && c <= 11 && r > 2) ? 'pe' : 'pe3', 2);
    g += arrow(X0 + 170, Y0 + 100, X0 + 292, Y0 - 4, 'fl2') + arrow(X0 + 136, Y0 - 4, X0 + 14, Y0 + 100, 'fl');
    g += tx(X0 + 296, Y0 + 10, '大きい', 'ft sm c2') + tx(X0 + 296, Y0 + 26, '・イオン化エネルギー', 'fm sm') + tx(X0 + 296, Y0 + 42, '・電気陰性度', 'fm sm') + tx(X0 + 296, Y0 + 58, '（貴ガスを除く）', 'fm sm');
    g += tx(X0 - 4, Y0 + 130, '大きい：原子半径', 'ft sm c1', 'start') + tx(X0 - 4, Y0 + 146, '（左下ほど電子殻が多く大きい）', 'fm sm', 'start');
    return svg(430, 214, g + tx(X0 + 150, 24, '1族　　　　　　　　　　　　　　　　　18族', 'fm sm', 'middle'), '周期表の傾向');
  };

  // 洗気びん（順番が大事）
  F.washbottle = o => {
    const bot = (x, lab, sub) => `<path d="M${x - 40},60 L${x - 40},170 L${x + 40},170 L${x + 40},60" class="glass"/>` + rect(x - 38, 108, 76, 60, 'liq l3') + ln(x - 16, 36, x - 16, 150, 'tubeln') + ln(x + 16, 36, x + 16, 82, 'tubeln') +
      balls([[x - 16, 144], [x - 8, 128], [x - 22, 118], [x - 10, 112]], 3, 'lat o50') + tx(x, 192, lab, 'ft sm', 'middle') + tx(x, 208, sub, 'fm sm', 'middle');
    const a = o.a || ['水', 'HCl を溶かして除く'], b = o.b || ['濃硫酸', '水蒸気を除く'];
    return svg(430, 232, ln(30, 36, 114, 36, 'tubeln') + bot(150, a[0], a[1]) + ln(166, 36, 244, 36, 'tubeln') + ln(244, 36, 244, 36, 'tubeln') + bot(280, b[0], b[1]) + ln(296, 36, 370, 36, 'tubeln') +
      arrow(34, 26, 80, 26, 'fl2') + arrow(318, 26, 366, 26, 'fl2') + tx(22, 20, '気体', 'fm sm') + tx(370, 20, '乾いた気体', 'fm sm', 'end') +
      tx(215, 226, o.note || '先に水（水蒸気が増える）→ 次に濃硫酸（乾かす）。逆にすると水蒸気が混ざる', 'ft sm c2', 'middle'), '洗気びんの順番');
  };

  // 硫黄の同素体と加熱
  F.sulfur = () => {
    const ring = (cx, cy, r, n) => { let g = ''; const pts = []; for (let i = 0; i < n; i++) { const a = i / n * 6.2832; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } pts.forEach((p, i) => { const q = pts[(i + 1) % n]; g += ln(p[0], p[1], q[0], q[1], 'fl'); }); return g + pts.map(p => dot(p[0], p[1], 5, 'lat la')).join(''); };
    let g = ring(60, 90, 28, 8) + tx(60, 40, '斜方硫黄', 'ft', 'middle') + tx(60, 142, 'S₈ の環', 'fm sm', 'middle') + tx(60, 158, '常温で安定', 'fm sm', 'middle');
    g += ring(180, 90, 28, 8) + tx(180, 40, '単斜硫黄', 'ft', 'middle') + tx(180, 142, 'S₈ の環', 'fm sm', 'middle') + tx(180, 158, '針状・95℃以上で安定', 'fm sm', 'middle');
    const ch = []; for (let i = 0; i < 10; i++) ch.push([310 + i * 11 - 55 + 0, 90 + (i % 2 ? 9 : -9)]);
    g += poly(ch, 'cv') + ch.map(p => dot(p[0], p[1], 4, 'lat la')).join('') + tx(310, 40, 'ゴム状硫黄', 'ft', 'middle') + tx(310, 142, '鎖状に切れてつながる', 'fm sm', 'middle') + tx(310, 158, '溶かして水に急冷', 'fm sm', 'middle');
    g += arrow(100, 90, 140, 90, 'fl2') + arrow(222, 90, 246, 90, 'fl2') + tx(120, 80, '加熱', 'fm sm', 'middle');
    return svg(430, 196, g + tx(215, 186, '3つとも硫黄だけでできた「同素体」。どれも燃えると SO₂（青い炎）', 'fm sm', 'middle'), '硫黄の同素体');
  };

  // 炭素の同素体
  F.allotrope = () => {
    const hex = (cx, cy, r, c) => `<polygon points="${[0, 1, 2, 3, 4, 5].map(i => n1(cx + r * Math.cos(i * 1.0472 + 0.5236)) + ',' + n1(cy + r * Math.sin(i * 1.0472 + 0.5236))).join(' ')}" class="${c || 'ring'}"/>`;
    let g = '';
    // ダイヤモンド：4本ずつ
    const C = [95, 96]; g += [[0, -34], [-32, 20], [32, 20], [0, 6]].map(d => ln(C[0], C[1], C[0] + d[0], C[1] + d[1], 'fl')).join('');
    [[0, -34], [-32, 20], [32, 20]].forEach(d => { [[-16, -14], [16, -14], [0, 22]].forEach(e => { g += ln(C[0] + d[0], C[1] + d[1], C[0] + d[0] + e[0] * 0.9, C[1] + d[1] + e[1] * 0.9, 'fl'); g += dot(C[0] + d[0] + e[0] * 0.9, C[1] + d[1] + e[1] * 0.9, 4, 'lat lb'); }); g += dot(C[0] + d[0], C[1] + d[1], 5, 'lat lb'); });
    g += dot(C[0], C[1], 6, 'lat la');
    // 黒鉛：2層
    [[0, 0], [0, 48]].forEach(([dx, dy]) => { g += `<g transform="translate(${215 + dx},${66 + dy})">` + hex(-12, 0, 12) + hex(12, 0, 12) + hex(0, 21, 12) + hex(-24, 21, 12) + hex(24, 21, 12) + `</g>`; });
    g += ln(203, 90, 203, 114, 'gl') + ln(227, 90, 227, 114, 'gl');
    // フラーレン
    g += `<circle cx="345" cy="96" r="46" class="ring"/>` + hex(345, 96, 14) + [0, 1, 2, 3, 4, 5].map(i => hex(345 + 28 * Math.cos(i * 1.0472), 96 + 28 * Math.sin(i * 1.0472), 11, 'ring')).join('');
    return svg(430, 224, g + tx(95, 34, 'ダイヤモンド', 'ft', 'middle') + tx(215, 34, '黒鉛', 'ft', 'middle') + tx(345, 34, 'フラーレン C₆₀', 'ft', 'middle') +
      tx(95, 168, '正四面体の立体網目', 'fm sm', 'middle') + tx(95, 184, '極めて硬い・絶縁', 'ft sm', 'middle') + tx(215, 168, '六角形の層が重なる', 'fm sm', 'middle') + tx(215, 184, '層がすべる・導電', 'ft sm', 'middle') + tx(345, 168, '60個の炭素が球状', 'fm sm', 'middle') + tx(345, 184, '分子結晶', 'ft sm', 'middle') +
      tx(215, 214, '黒鉛は、炭素の4本の手のうち3本だけを結合に使い、余った電子が動く', 'fm sm', 'middle'), '炭素の同素体');
  };

  // 電離度と濃度：薄めるほど電離する
  F.alphac = () => {
    const X0 = 50, Y0 = 190, W = 290, H = 150, a = c => Math.min(1, Math.sqrt(0.002 / c));
    const pts = []; for (let i = 0; i <= 40; i++) { const c = 0.002 + (i / 40) * (i / 40) * 0.998; pts.push([X0 + (i / 40) * W, Y0 - a(c) * H]); }
    const y05 = Y0 - 0.05 * H;
    return svg(400, 252, axes(X0, Y0, 360, 16, '濃度 C', '電離度 α') +
      ln(X0, Y0 - H, X0 + W, Y0 - H, 'cv3') + tx(X0 + W + 6, Y0 - H + 4, '強酸：α＝1', 'ft sm c3', 'start') +
      pth(smooth(pts), 'cv2') + tx(X0 + 120, Y0 - 78, '弱酸：薄いほど α が大きい', 'ft sm c2', 'start') +
      ln(X0, y05, X0 + W, y05, 'gl') + tx(X0 + W + 6, y05 + 4, 'α＝0.05', 'fm sm', 'start') + tx(X0 + W - 8, y05 - 24, '近似OK（α ≦ 0.05 より下）', 'fm sm', 'end') +
      tx(X0 + 2, Y0 + 18, '薄い：空いている', 'fm sm', 'start') + tx(X0 + W - 40, Y0 + 38, '濃い：混んでいて戻りやすい', 'fm sm', 'end') +
      tx(200, 246, '水が多い（薄い）ほど、分子はばらばらになりやすい（α ∝ 1/√C）', 'fm sm', 'middle'), '電離度と濃度');
  };

  // 弱酸の滴定曲線に3つの目印
  F.weaktitr = () => {
    const X0 = 50, X1 = 340, Y0 = 190, YT = 14, px = f => X0 + f * (X1 - X0), py = ph => Y0 - ph / 14 * (Y0 - YT);
    const W = [[0, 2.9], [0.03, 3.8], [0.25, 4.8], [0.45, 5.8], [0.49, 6.9], [0.5, 8.8], [0.51, 10.6], [0.55, 11.8], [1, 12.5]];
    return svg(400, 252, axes(X0, Y0, 362, 14, '加えた塩基の量', 'pH') +
      rect(px(0.08), py(6.2), px(0.42) - px(0.08), py(3.4) - py(6.2), 'bandA') +
      ln(X0, py(7), X1, py(7), 'gl') + tx(X0 - 4, py(7) + 4, '7', 'fm', 'end') + ln(px(0.5), py(0), px(0.5), Y0, 'gl') +
      pth(smooth(W.map(p => [px(p[0]), py(p[1])])), 'cv2') +
      dot(px(0), py(2.9), 5) + dot(px(0.25), py(4.8), 5, 'pt2') + dot(px(0.5), py(8.8), 5) +
      tx(px(0) + 8, py(2.9) + 26, '①開始：弱酸だけ', 'ft sm', 'start') + tx(px(0.25) + 6, py(4.8) + 20, '②半分中和：酸と塩が同量', 'ft sm c2', 'start') + tx(px(0.25) + 6, py(4.8) + 35, 'pH ＝ pKa（緩衝作用が大きい）', 'fm sm', 'start') +
      tx(px(0.5) - 8, py(8.8) - 8, '③中和点：塩基性', 'ft sm', 'end') +
      tx(200, 246, '② の帯が緩衝液の領域：塩基を足しても pH があまり動かない', 'fm sm', 'middle'), '弱酸の滴定曲線');
  };

  // 分別沈殿：KI を加えていくときの4つの場面（先生の板書の再現）
  F.fractional = () => {
    const bk = (x, nA, nP, hA, hP, t1, t2, t3) => {
      let g = `<path d="M${x},40 L${x},160 L${x + 86},160 L${x + 86},40" class="glass"/>` + rect(x + 2, 66, 82, 92, 'water');
      if (hP) g += rect(x + 2, 158 - hA - hP, 82, hP, 'water', 0).replace('class="water"', 'style="fill:#e0b020;stroke:none"');
      if (hA) g += rect(x + 2, 158 - hA, 82, hA, 'water', 0).replace('class="water"', 'style="fill:#efe08a;stroke:none"');
      const pts = scatter(x + 6, 70, 74, 84 - hA - hP, nA + nP, 5, x + 3);
      g += balls(pts.slice(0, nA), 4.5, 'lat la') + balls(pts.slice(nA), 6, 'lat lb');
      return g + tx(x + 43, 184, t1, 'ft sm', 'middle') + tx(x + 43, 200, t2, 'fm sm', 'middle') + tx(x + 43, 215, t3, 'fm sm', 'middle');
    };
    return svg(430, 280,
      bk(6, 4, 4, 0, 0, '① 混合液', 'Ag⁺ 0.10', 'Pb²⁺ 0.10') + bk(112, 4, 4, 4, 0, '② AgI が出始め', '[I⁻]＝2.1×10⁻¹³', '') +
      bk(218, 1, 4, 12, 0, '③ さらに KI', 'AgI が増える', 'Ag⁺ は減る一方') + bk(324, 1, 3, 12, 4, '④ PbI₂ も出始め', '[I⁻]＝3.0×10⁻⁴', '[Ag⁺]＝7.0×10⁻¹¹') +
      arrow(94, 100, 108, 100, 'fl2') + arrow(200, 100, 214, 100, 'fl2') + arrow(306, 100, 320, 100, 'fl2') +
      tx(215, 20, 'KI を少しずつ加える（I⁻ が増えていく）', 'ft sm', 'middle') +
      tx(215, 238, '先に AgI（淡黄）、あとで PbI₂（黄）が沈む', 'ft sm', 'middle') +
      tx(215, 254, '「出始め」の瞬間の濃度は、もとの 0.10 のまま計算する', 'fm sm', 'middle') +
      tx(215, 270, '小さい粒 ＝ Ag⁺、大きい粒 ＝ Pb²⁺。数値は先生の例題の値', 'fm sm', 'middle'), '分別沈殿の4場面');
  };
})();
