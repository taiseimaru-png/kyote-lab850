/* INFO-I LAB v3 // 外付けミニ実験エンジン（大問1〜4 基礎力強化＋全10種カタログ） */
(function () {
  'use strict';

  function injectStyle() {
    if (document.getElementById('info-v3-widget-css')) return;
    const st = document.createElement('style');
    st.id = 'info-v3-widget-css';
    st.textContent = `
      .v3-tabs { display:flex; gap:6px; flex-wrap:wrap; margin-bottom:10px; }
      .v3-seg { background:#0f172a; color:#94a3b8; border:1px solid rgba(148,163,184,0.32); border-radius:8px; padding:6px 11px; font-size:0.77rem; font-weight:800; cursor:pointer; min-height:34px; }
      .v3-seg.active { background:var(--accent,#00e5ff); color:#030712; border-color:var(--accent,#00e5ff); }
      .v3-bit-btn { min-width:74px; padding:8px 12px; border-radius:9px; border:1.5px solid rgba(148,163,184,0.4); background:#0f172a; color:#cbd5e1; font-family:var(--mono); font-size:0.9rem; font-weight:900; cursor:pointer; transition:all 0.14s; }
      .v3-bit-btn.is-1 { background:rgba(0,229,255,0.2); border-color:#00e5ff; color:#67e8f9; box-shadow:0 0 12px rgba(0,229,255,0.28); }
      .v3-svg-box { background:#071122; border:1px solid rgba(56,189,248,0.28); border-radius:10px; padding:8px; margin:8px 0; overflow-x:auto; }
      .v3-svg-box svg { width:100%; height:auto; display:block; max-width:680px; margin:0 auto; }
      .v3-note { margin-top:8px; padding:8px 11px; border-radius:8px; background:rgba(255,176,32,0.12); border-left:3px solid #ffb020; font-size:0.8rem; color:#fde68a; }
      .v3-arr-row { display:flex; gap:5px; flex-wrap:wrap; margin:8px 0; }
      .v3-cell { min-width:42px; padding:5px 4px; border-radius:8px; border:1px solid rgba(148,163,184,0.3); background:#0f172a; text-align:center; font-family:var(--mono); transition:all 0.16s; }
      .v3-cell .idx { display:block; font-size:0.64rem; color:#64748b; }
      .v3-cell .val { display:block; font-size:0.88rem; font-weight:800; color:#e2e8f0; }
      .v3-cell.in-range { border-color:rgba(192,132,252,0.65); background:rgba(192,132,252,0.12); }
      .v3-cell.is-cur { border-color:#00e5ff; background:rgba(0,229,255,0.24); transform:translateY(-2px); }
      .v3-cell.is-swap { border-color:#ffb020; background:rgba(255,176,32,0.24); }
      .v3-cell.is-hit { border-color:#00e699; background:rgba(0,230,153,0.26); color:#d1fae5; }
      .v3-cell.is-done { border-color:rgba(0,230,153,0.55); background:rgba(0,230,153,0.14); }
      .v3-cell.is-dim { opacity:0.32; }
      .v3-pkt-row { display:flex; gap:6px; flex-wrap:wrap; margin:8px 0; }
      .v3-pkt { padding:6px 10px; border-radius:8px; font-family:var(--mono); font-size:0.78rem; font-weight:800; border:1px solid rgba(0,229,255,0.45); background:rgba(0,229,255,0.14); color:#e0f2fe; }
      .v3-pkt.lost { border-color:#ff4d6d; background:rgba(255,77,109,0.2); color:#fda4af; text-decoration:line-through; }
      .v3-pkt.ok { border-color:#00e699; background:rgba(0,230,153,0.2); color:#a7f3d0; }
      .v3-stat-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(108px,1fr)); gap:6px; margin-top:8px; }
      .v3-stat-chip { background:#020617; border:1px solid rgba(148,163,184,0.25); border-radius:8px; padding:6px 8px; font-family:var(--mono); font-size:0.74rem; }
      .v3-stat-chip b { display:block; font-size:0.9rem; color:#fff; }
      table.lec-tbl tr.v3-tr-hit td { background:rgba(0,229,255,0.22); color:#fff; font-weight:800; }
    `;
    document.head.appendChild(st);
  }

  /* 全10種ミニ実験カタログ（既存6種＋v3新規4種） */
  const CATALOG = [
    { id: 'twos_comp', unit: 'q1', title: '8bit 2の補数変換マシン', desc: '反転＋1と負の数表現', chId: 'q1-03', isV3: false },
    { id: 'mask_canvas', unit: 'q1', title: '4×4 ビットマスク合成盤', desc: '(B AND M) OR S を触って確認', chId: 'q1-06', isV3: false },
    { id: 'logic_gate', unit: 'q1', title: '論理回路＆半加算器ラボ', desc: 'AND/OR/NOT/XORと桁上がりC・和S', chId: 'q1-06', isV3: true },
    { id: 'crypto_route', unit: 'q1', title: '暗号・署名・HTTPS鍵ルート', desc: '公開鍵・秘密鍵の使い分け', chId: 'q1-08', isV3: false },
    { id: 'net_packet', unit: 'q2', title: 'DNS〜HTTPパケット＆TCP/UDP', desc: 'IP/MAC書換とパケット欠損対決', chId: 'q1-02', isV3: true },
    { id: 'avail_calc', unit: 'q2', title: '稼働率 直列vs並列スライダー', desc: 'p×q と 1-(1-p)(1-q)', chId: 'q2-02', isV3: false },
    { id: 'trace_stepper', unit: 'q3', title: 'トレース表 1行ステップ実行', desc: '変数と配列合計の推移を追跡', chId: 'q3-01', isV3: false },
    { id: 'algo_viz', unit: 'q3', title: '探索＆ソート可視化ラボ', desc: '線形vs二分探索／選択＆バブル', chId: 'q3-03', isV3: true },
    { id: 'scatter_outlier', unit: 'q4', title: '相関係数rと外れ値シミュレータ', desc: '1点の外れ値でrが暴れる体験', chId: 'q4-03', isV3: false },
    { id: 'boxplot_hist', unit: 'q4', title: '箱ひげ図↔ヒストグラム連動', desc: '4分布・二峰性・四分位数の対応', chId: 'q4-03', isV3: true }
  ];

  /* =========================================================
     1. 大問1：論理回路＆半加算器ラボ (logic_gate)
     ========================================================= */
  function mountLogicGate(el, sfx) {
    let mode = 'half'; // 'basic' | 'half'
    let a = 1, b = 1;

    function render() {
      const cAnd = a & b;
      const cOr = a | b;
      const cNot = a ? 0 : 1;
      const cXor = a ^ b;
      const onC = '#00e5ff', offC = '#334155', outC = '#00e699';
      const colA = a ? onC : offC, colB = b ? onC : offC;

      const svgHalf = `
        <svg viewBox="0 0 600 200" xmlns="http://www.w3.org/2000/svg">
          <text x="16" y="22" fill="#8ea3be" font-size="12" font-family="monospace">HALF ADDER (2進1桁の足し算: A + B)</text>
          <!-- 入力A配線 -->
          <line x1="70" y1="62" x2="210" y2="62" stroke="${colA}" stroke-width="4"/>
          <line x1="130" y1="62" x2="130" y2="142" stroke="${colA}" stroke-width="4"/>
          <line x1="130" y1="142" x2="210" y2="142" stroke="${colA}" stroke-width="4"/>
          <circle cx="130" cy="62" r="5" fill="${colA}"/>
          <!-- 入力B配線 -->
          <line x1="70" y1="166" x2="210" y2="166" stroke="${colB}" stroke-width="4"/>
          <line x1="165" y1="166" x2="165" y2="86" stroke="${colB}" stroke-width="4"/>
          <line x1="165" y1="86" x2="210" y2="86" stroke="${colB}" stroke-width="4"/>
          <circle cx="165" cy="166" r="5" fill="${colB}"/>
          <!-- 入力ラベル -->
          <rect x="18" y="46" width="52" height="32" rx="7" fill="#0f172a" stroke="${colA}" stroke-width="2"/>
          <text x="44" y="67" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="monospace">A=${a}</text>
          <rect x="18" y="150" width="52" height="32" rx="7" fill="#0f172a" stroke="${colB}" stroke-width="2"/>
          <text x="44" y="171" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="monospace">B=${b}</text>
          <!-- XORゲート (S) -->
          <rect x="210" y="46" width="120" height="56" rx="12" fill="#0f172a" stroke="${cXor ? outC : '#475569'}" stroke-width="2.5"/>
          <text x="270" y="71" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="monospace">XOR</text>
          <text x="270" y="90" text-anchor="middle" fill="#94a3b8" font-size="11">異なれば1</text>
          <!-- ANDゲート (C) -->
          <rect x="210" y="126" width="120" height="56" rx="12" fill="#0f172a" stroke="${cAnd ? '#ffb020' : '#475569'}" stroke-width="2.5"/>
          <text x="270" y="151" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="monospace">AND</text>
          <text x="270" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">両方1なら1</text>
          <!-- 出力配線 -->
          <line x1="330" y1="74" x2="435" y2="74" stroke="${cXor ? outC : offC}" stroke-width="4"/>
          <line x1="330" y1="154" x2="435" y2="154" stroke="${cAnd ? '#ffb020' : offC}" stroke-width="4"/>
          <!-- 出力ボックス -->
          <rect x="435" y="48" width="145" height="50" rx="10" fill="${cXor ? 'rgba(0,230,153,0.18)' : '#0f172a'}" stroke="${cXor ? outC : '#475569'}" stroke-width="2"/>
          <text x="507" y="70" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="bold">和 S (1の位)</text>
          <text x="507" y="89" text-anchor="middle" fill="${cXor ? outC : '#94a3b8'}" font-size="16" font-weight="bold" font-family="monospace">S = ${cXor}</text>
          <rect x="435" y="128" width="145" height="50" rx="10" fill="${cAnd ? 'rgba(255,176,32,0.18)' : '#0f172a'}" stroke="${cAnd ? '#ffb020' : '#475569'}" stroke-width="2"/>
          <text x="507" y="150" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="bold">桁上がり C (2の位)</text>
          <text x="507" y="169" text-anchor="middle" fill="${cAnd ? '#ffb020' : '#94a3b8'}" font-size="16" font-weight="bold" font-family="monospace">C = ${cAnd}</text>
        </svg>`;

      const svgBasic = `
        <svg viewBox="0 0 600 175" xmlns="http://www.w3.org/2000/svg">
          <text x="16" y="20" fill="#8ea3be" font-size="12" font-family="monospace">BASIC LOGIC GATES (入力 A=${a}, B=${b})</text>
          ${[
            { name: 'AND', sub: 'AかつB', val: cAnd, x: 18, c: '#00e5ff' },
            { name: 'OR', sub: 'AまたはB', val: cOr, x: 162, c: '#00e699' },
            { name: 'XOR', sub: '排他的論理和', val: cXor, x: 306, c: '#c084fc' },
            { name: 'NOT(A)', sub: 'Aを反転', val: cNot, x: 450, c: '#ffb020' }
          ].map(g => `
            <rect x="${g.x}" y="38" width="130" height="118" rx="12" fill="${g.val ? 'rgba(0,229,255,0.12)' : '#0f172a'}" stroke="${g.val ? g.c : '#334155'}" stroke-width="2.5"/>
            <text x="${g.x + 65}" y="66" text-anchor="middle" fill="#fff" font-size="15" font-weight="bold" font-family="monospace">${g.name}</text>
            <text x="${g.x + 65}" y="86" text-anchor="middle" fill="#94a3b8" font-size="11">${g.sub}</text>
            <circle cx="${g.x + 65}" cy="122" r="21" fill="${g.val ? g.c : '#1e293b'}"/>
            <text x="${g.x + 65}" y="128" text-anchor="middle" fill="${g.val ? '#030712' : '#94a3b8'}" font-size="18" font-weight="bold" font-family="monospace">${g.val}</text>
          `).join('')}
        </svg>`;

      const rows = [[0,0],[0,1],[1,0],[1,1]];
      const tableHtml = mode === 'half'
        ? `<table class="lec-tbl"><thead><tr><th>A</th><th>B</th><th>2進の和 (CS)</th><th>桁上がり C (AND)</th><th>和 S (XOR)</th></tr></thead><tbody>
            ${rows.map(([ra, rb]) => `<tr class="${(ra===a && rb===b)?'v3-tr-hit':''}"><td>${ra}</td><td>${rb}</td><td>${ra&rb}${ra^rb} (10進:${ra+rb})</td><td>${ra&rb}</td><td>${ra^rb}</td></tr>`).join('')}
          </tbody></table>`
        : `<table class="lec-tbl"><thead><tr><th>A</th><th>B</th><th>AND</th><th>OR</th><th>XOR</th><th>NOT(A)</th></tr></thead><tbody>
            ${rows.map(([ra, rb]) => `<tr class="${(ra===a && rb===b)?'v3-tr-hit':''}"><td>${ra}</td><td>${rb}</td><td>${ra&rb}</td><td>${ra|rb}</td><td>${ra^rb}</td><td>${ra?0:1}</td></tr>`).join('')}
          </tbody></table>`;

      el.innerHTML = `<div class="lab-box">
        <div class="lab-head">// 論理回路＆半加算器 ライブ点灯ラボ（大問1基礎）</div>
        <div class="v3-tabs">
          <button type="button" class="v3-seg ${mode==='half'?'active':''}" data-mode="half">⚡ 半加算器（AND＋XOR）</button>
          <button type="button" class="v3-seg ${mode==='basic'?'active':''}" data-mode="basic">🔌 基本4ゲート比較</button>
        </div>
        <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap; margin-bottom:8px;">
          <button type="button" class="v3-bit-btn ${a?'is-1':''}" data-toggle="a">入力 A : ${a}</button>
          <button type="button" class="v3-bit-btn ${b?'is-1':''}" data-toggle="b">入力 B : ${b}</button>
          <span class="badge b-good" style="font-size:0.82rem;">2進計算: ${a} + ${b} = ${cAnd}${cXor}（10進: ${a + b}）</span>
        </div>
        <div class="v3-svg-box">${mode === 'half' ? svgHalf : svgBasic}</div>
        <div class="tbl-wrap">${tableHtml}</div>
        <div class="v3-note">💡 共テ急所：半加算器は「<b>桁上がりC＝AND</b>」「<b>1の位の和S＝XOR</b>」。1＋1＝10（C=1, S=0）の行が狙われやすいで！</div>
      </div>`;

      el.querySelectorAll('[data-mode]').forEach(btn => btn.addEventListener('click', () => {
        mode = btn.getAttribute('data-mode'); sfx('blip'); render();
      }));
      el.querySelectorAll('[data-toggle]').forEach(btn => btn.addEventListener('click', () => {
        if (btn.getAttribute('data-toggle') === 'a') a = a ? 0 : 1; else b = b ? 0 : 1;
        sfx('blip'); render();
      }));
    }
    render();
  }

  /* =========================================================
     2. 大問2（＆大問1ネット）：DNS〜HTTPパケット＆TCP/UDPラボ (net_packet)
     ========================================================= */
  function mountNetPacket(el, sfx) {
    let tab = 'route'; // 'route' | 'tcpudp'
    let step = 0;
    let pkt2Lost = true;
    let proto = 'tcp'; // 'tcp' | 'udp'

    const STEPS = [
      {
        tag: 'STEP 1 // DNS 名前解決', layer: 'アプリケーション層',
        title: 'ドメイン名 → IPアドレスへ変換',
        desc: 'PCが「kyote.jp のIP教えて！」とDNSサーバへ問い合わせ、宛先IP（203.0.113.50）を取得する。',
        srcIp: '192.168.1.10', dstIp: '203.0.113.50', srcMac: 'AA:11 (PC)', dstMac: 'BB:22 (ルータ)',
        activeNode: 1, keyTip: 'DNSがないとURLからサーバの住所（IP）が分からず接続できへん！'
      },
      {
        tag: 'STEP 2 // TCP 3ウェイハンドシェイク', layer: 'トランスポート層',
        title: 'SYN → SYN/ACK → ACK で接続確立',
        desc: 'いきなりデータを送らず、まず通信相手が応答できるか3往復の挨拶でコネクションを確立する。',
        srcIp: '192.168.1.10', dstIp: '203.0.113.50', srcMac: 'AA:11 (PC)', dstMac: 'BB:22 (ルータ)',
        activeNode: 2, keyTip: 'ポート番号（HTTPSなら443）で、PC内のどのアプリ宛てかを識別する。'
      },
      {
        tag: 'STEP 3 // パケット分割（ヘッダ付与）', layer: 'トランスポート / ネット層',
        title: 'データを小分けにして番号・IPを貼る',
        desc: '回線を1人で占有せんようにデータを複数パケットに分割し、順序番号・送信元/宛先IPを付ける。',
        srcIp: '192.168.1.10', dstIp: '203.0.113.50', srcMac: 'AA:11 (PC)', dstMac: 'BB:22 (ルータ)',
        activeNode: 0, keyTip: 'パケット交換方式のおかげで、複数人が同じ回線を効率よく共有できる！'
      },
      {
        tag: 'STEP 4 // ルータ通過（経路制御・ルーティング）', layer: 'インターネット / リンク層',
        title: 'IPはそのまま、MACアドレスだけ次区間へ書き換え！',
        desc: 'ルータは宛先IPを見て次の転送先を決定。そのとき送信元/宛先MACアドレスだけを次の機器用に書き換える。',
        srcIp: '192.168.1.10 (不変!)', dstIp: '203.0.113.50 (不変!)', srcMac: 'CC:33 (ルータ出口)', dstMac: 'DD:44 (Webサーバ)',
        activeNode: 2, keyTip: '超頻出：ルータを越えても「IPアドレスは原則不変」「MACアドレスは区間ごとに書き換わる」！'
      },
      {
        tag: 'STEP 5 // 受信側で順序整列＆Web表示', layer: 'トランスポート / アプリ層',
        title: 'バラバラに届いたパケットを番号順に復元',
        desc: '別ルートで順序が入れ替わって届いても、TCPがシーケンス番号順に並べ直し、欠損があれば再送要求する。',
        srcIp: '192.168.1.10', dstIp: '203.0.113.50', srcMac: 'CC:33 (ルータ出口)', dstMac: 'DD:44 (Webサーバ)',
        activeNode: 3, keyTip: 'Webページやメールは正確さ優先でTCP、音声通話や生配信は低遅延優先でUDPを使う。'
      }
    ];

    function render() {
      if (tab === 'route') {
        const s = STEPS[step];
        const nodes = [
          { x: 25, label: '自分のPC', sub: '192.168.1.10' },
          { x: 175, label: 'DNSサーバ', sub: '名前解決' },
          { x: 325, label: 'ルータ', sub: '経路制御' },
          { x: 475, label: 'Webサーバ', sub: '203.0.113.50' }
        ];
        const svg = `<svg viewBox="0 0 610 115" xmlns="http://www.w3.org/2000/svg">
          <line x1="90" y1="54" x2="530" y2="54" stroke="#334155" stroke-width="3" stroke-dasharray="6 4"/>
          ${nodes.map((n, i) => {
            const act = i === s.activeNode;
            const c = act ? '#00e699' : '#38bdf8';
            return `<rect x="${n.x}" y="22" width="110" height="64" rx="10" fill="${act ? 'rgba(0,230,153,0.18)' : '#0f172a'}" stroke="${c}" stroke-width="${act ? 3 : 1.5}"/>
              <text x="${n.x + 55}" y="49" text-anchor="middle" fill="#fff" font-size="12" font-weight="bold">${n.label}</text>
              <text x="${n.x + 55}" y="69" text-anchor="middle" fill="${act ? '#6ee7b7' : '#94a3b8'}" font-size="10" font-family="monospace">${n.sub}</text>`;
          }).join('')}
        </svg>`;

        el.innerHTML = `<div class="lab-box">
          <div class="lab-head">// DNS〜HTTP パケット通信 ＆ TCP/UDP 体験ラボ</div>
          <div class="v3-tabs">
            <button type="button" class="v3-seg active" data-tab="route">🌐 Web通信 5ステップ経路</button>
            <button type="button" class="v3-seg" data-tab="tcpudp">📦 TCP vs UDP パケット欠損対決</button>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center; margin-bottom:8px;">
            <button type="button" class="ghost" data-step="-1" ${step===0?'disabled':''}>← 前</button>
            <span class="badge b-info">${s.tag}</span>
            <span class="badge b-muted">${s.layer}</span>
            <button type="button" class="primary" data-step="1" ${step===STEPS.length-1?'disabled':''}>次ステップ →</button>
            <button type="button" class="ghost" data-step="reset">↺ 最初</button>
          </div>
          <div class="v3-svg-box">${svg}</div>
          <div class="route-box" style="margin-top:6px;">
            <div style="font-weight:800; color:#fff; margin-bottom:4px;">${s.title}</div>
            <div style="font-size:0.83rem; color:#cbd5e1; margin-bottom:8px;">${s.desc}</div>
            <div class="v3-stat-grid">
              <div class="v3-stat-chip">送信元IP (論理)<b>${s.srcIp}</b></div>
              <div class="v3-stat-chip">宛先IP (論理)<b>${s.dstIp}</b></div>
              <div class="v3-stat-chip" style="border-color:${step>=3?'#ffb020':'rgba(148,163,184,0.25)'};">送信元MAC (物理)<b style="color:${step>=3?'#fcd34d':'#fff'};">${s.srcMac}</b></div>
              <div class="v3-stat-chip" style="border-color:${step>=3?'#ffb020':'rgba(148,163,184,0.25)'};">宛先MAC (物理)<b style="color:${step>=3?'#fcd34d':'#fff'};">${s.dstMac}</b></div>
            </div>
          </div>
          <div class="v3-note">💡 ${s.keyTip}</div>
        </div>`;
      } else {
        const isTcp = proto === 'tcp';
        const arrival = isTcp
          ? (pkt2Lost
              ? `<div class="v3-pkt-row"><span class="v3-pkt ok">#1 到着</span><span class="v3-pkt lost">#2 欠損→再送要求!</span><span class="v3-pkt ok">#3 待機</span><span class="v3-pkt ok">#2 再送着!</span><span class="v3-pkt ok">#4 到着</span></div>
                 <div style="font-size:0.84rem; color:#6ee7b7; font-weight:700;">結果：【#1 → #2 → #3 → #4】欠けゼロで完全復元！（ただし再送待ちで遅延あり）</div>`
              : `<div class="v3-pkt-row"><span class="v3-pkt ok">#1</span><span class="v3-pkt ok">#2</span><span class="v3-pkt ok">#3</span><span class="v3-pkt ok">#4</span></div>
                 <div style="font-size:0.84rem; color:#6ee7b7; font-weight:700;">結果：すべて順番通り＆確認応答(ACK)付きで安全に到着！</div>`)
          : (pkt2Lost
              ? `<div class="v3-pkt-row"><span class="v3-pkt ok">#1 再生</span><span class="v3-pkt lost">#2 欠損(無視!)</span><span class="v3-pkt ok">#3 即再生</span><span class="v3-pkt ok">#4 即再生</span></div>
                 <div style="font-size:0.84rem; color:#fcd34d; font-weight:700;">結果：一瞬音がプツッと飛ぶが、待たずにリアルタイム続行！（通話・配信・オンラインゲーム向き）</div>`
              : `<div class="v3-pkt-row"><span class="v3-pkt ok">#1</span><span class="v3-pkt ok">#2</span><span class="v3-pkt ok">#3</span><span class="v3-pkt ok">#4</span></div>
                 <div style="font-size:0.84rem; color:#6ee7b7; font-weight:700;">結果：確認応答なし・超低遅延でそのまま届いた！</div>`);

        el.innerHTML = `<div class="lab-box">
          <div class="lab-head">// DNS〜HTTP パケット通信 ＆ TCP/UDP 体験ラボ</div>
          <div class="v3-tabs">
            <button type="button" class="v3-seg" data-tab="route">🌐 Web通信 5ステップ経路</button>
            <button type="button" class="v3-seg active" data-tab="tcpudp">📦 TCP vs UDP パケット欠損対決</button>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
            <button type="button" class="mini ${isTcp?'on-green':''}" data-proto="tcp">🛡️ TCP（正確性・再送あり）</button>
            <button type="button" class="mini ${!isTcp?'on-amber':''}" data-proto="udp">⚡ UDP（低遅延・再送なし）</button>
            <button type="button" class="mini" data-loss="toggle">${pkt2Lost ? '💥 回線障害：#2欠損 ON' : '✨ 回線正常：欠損 OFF'}</button>
          </div>
          <div class="route-box" style="margin-top:0;">
            <div style="font-size:0.78rem; color:#94a3b8; font-family:var(--mono); margin-bottom:4px;">送信側：[#1][#2][#3][#4] → ネットワーク経路 → 受信側</div>
            ${arrival}
          </div>
          <div class="v3-note">💡 共テ急所：TCP＝「コネクション型・順序制御・再送制御（Web/メール）」、UDP＝「コネクションレス・高速低遅延（通話/動画配信/DNSクエリ）」。</div>
        </div>`;
      }

      el.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => {
        tab = b.getAttribute('data-tab'); sfx('blip'); render();
      }));
      el.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => {
        const v = b.getAttribute('data-step');
        if (v === 'reset') step = 0; else step = Math.max(0, Math.min(STEPS.length - 1, step + Number(v)));
        sfx('blip'); render();
      }));
      el.querySelectorAll('[data-proto]').forEach(b => b.addEventListener('click', () => {
        proto = b.getAttribute('data-proto'); sfx('blip'); render();
      }));
      const lossBtn = el.querySelector('[data-loss]');
      if (lossBtn) lossBtn.addEventListener('click', () => { pkt2Lost = !pkt2Lost; sfx('blip'); render(); });
    }
    render();
  }

  /* =========================================================
     3. 大問3：探索＆ソート可視化ラボ (algo_viz)
     ========================================================= */
  function mountAlgoViz(el, sfx) {
    let tab = 'search'; // 'search' | 'sort'
    let baseIdx = 0; // 0 or 1
    const ARR = [3, 8, 12, 17, 23, 31, 42, 55, 68, 79, 91];
    let target = 79;
    let sStep = 0;

    let sortType = 'selection'; // 'selection' | 'bubble'
    let sortStepIdx = 0;

    function buildSearchHistory(val) {
      const lin = [];
      for (let i = 0; i < ARR.length; i++) {
        const hit = ARR[i] === val;
        lin.push({ i, cmp: i + 1, done: hit || i === ARR.length - 1, hit });
        if (hit) break;
      }
      const bin = [];
      let l = 0, r = ARR.length - 1, cmp = 0;
      while (l <= r) {
        const m = Math.floor((l + r) / 2);
        cmp++;
        const hit = ARR[m] === val;
        const msg = hit
          ? `中央[${m + baseIdx}]=${ARR[m]} で一致！終了`
          : (ARR[m] < val
              ? `中央[${m + baseIdx}]=${ARR[m]} ＜ ${val} → 左端を 中央+1 (${m + 1 + baseIdx}) へ`
              : `中央[${m + baseIdx}]=${ARR[m]} ＞ ${val} → 右端を 中央-1 (${m - 1 + baseIdx}) へ`);
        bin.push({ l, r, m, cmp, hit, done: hit, msg });
        if (hit) break;
        if (ARR[m] < val) l = m + 1; else r = m - 1;
      }
      if (!bin.length || !bin[bin.length - 1].hit) {
        bin.push({ l, r, m: -1, cmp, hit: false, done: true, msg: `左端(${l + baseIdx}) ＞ 右端(${r + baseIdx}) → 見つからず終了！` });
      }
      return { lin, bin };
    }

    function buildSortHistory(kind) {
      const a = [42, 17, 68, 8, 31];
      const hist = [{ arr: [...a], hi: [], sw: [], fixed: [], cmp: 0, swCnt: 0, msg: '初期状態：まだ整列されていない' }];
      let cmp = 0, swCnt = 0;
      const n = a.length;
      if (kind === 'selection') {
        for (let i = 0; i < n - 1; i++) {
          let minIdx = i;
          for (let j = i + 1; j < n; j++) {
            cmp++;
            const upd = a[j] < a[minIdx];
            if (upd) minIdx = j;
            hist.push({
              arr: [...a], hi: [minIdx, j], sw: [], fixed: Array.from({ length: i }, (_, k) => k),
              cmp, swCnt, msg: `比較: 最小候補(${a[minIdx]}) vs [${j + baseIdx}]=${a[j]}${upd ? ' → 最小更新!' : ''}`
            });
          }
          if (minIdx !== i) {
            [a[i], a[minIdx]] = [a[minIdx], a[i]];
            swCnt++;
            hist.push({
              arr: [...a], hi: [], sw: [i, minIdx], fixed: Array.from({ length: i + 1 }, (_, k) => k),
              cmp, swCnt, msg: `交換: 最小値を左端[${i + baseIdx}]と入れ替えて確定！`
            });
          } else {
            hist.push({
              arr: [...a], hi: [], sw: [], fixed: Array.from({ length: i + 1 }, (_, k) => k),
              cmp, swCnt, msg: `そのまま左端[${i + baseIdx}]が確定！`
            });
          }
        }
      } else {
        for (let i = 0; i < n - 1; i++) {
          for (let j = 0; j < n - 1 - i; j++) {
            cmp++;
            const fixed = Array.from({ length: i }, (_, k) => n - 1 - k);
            if (a[j] > a[j + 1]) {
              [a[j], a[j + 1]] = [a[j + 1], a[j]];
              swCnt++;
              hist.push({
                arr: [...a], hi: [], sw: [j, j + 1], fixed, cmp, swCnt,
                msg: `隣比較 [${j + baseIdx}]＞[${j + 1 + baseIdx}] → 交換して大きい方を右へ！`
              });
            } else {
              hist.push({
                arr: [...a], hi: [j, j + 1], sw: [], fixed, cmp, swCnt,
                msg: `隣比較 [${j + baseIdx}]≦[${j + 1 + baseIdx}] → そのまま`
              });
            }
          }
        }
      }
      hist.push({ arr: [...a], hi: [], sw: [], fixed: [0,1,2,3,4], cmp, swCnt, msg: `🎉 整列完了！（比較 ${cmp}回 / 交換 ${swCnt}回）` });
      return hist;
    }

    function render() {
      if (tab === 'search') {
        const { lin, bin } = buildSearchHistory(target);
        const maxS = Math.max(lin.length, bin.length) - 1;
        sStep = Math.min(sStep, maxS);
        const curL = lin[Math.min(sStep, lin.length - 1)];
        const curB = bin[Math.min(sStep, bin.length - 1)];

        const drawLin = ARR.map((v, i) => {
          let cls = 'v3-cell';
          if (i === curL.i) cls += curL.hit ? ' is-hit' : ' is-cur';
          else if (i < curL.i) cls += ' is-dim';
          return `<div class="${cls}"><span class="idx">[${i + baseIdx}]</span><span class="val">${v}</span></div>`;
        }).join('');

        const drawBin = ARR.map((v, i) => {
          let cls = 'v3-cell';
          if (i === curB.m) cls += curB.hit ? ' is-hit' : ' is-cur';
          else if (i >= curB.l && i <= curB.r) cls += ' in-range';
          else cls += ' is-dim';
          return `<div class="${cls}"><span class="idx">[${i + baseIdx}]</span><span class="val">${v}</span></div>`;
        }).join('');

        el.innerHTML = `<div class="lab-box">
          <div class="lab-head">// 探索＆ソート 可視化ラボ（大問3アルゴリズム基礎）</div>
          <div class="v3-tabs">
            <button type="button" class="v3-seg active" data-tab="search">🔍 線形 vs 二分探索 対決</button>
            <button type="button" class="v3-seg" data-tab="sort">↕️ 選択 vs バブルソート</button>
            <button type="button" class="mini" style="margin-left:auto;" data-base="toggle">添字：${baseIdx}始まり</button>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center; margin-bottom:10px;">
            <span style="font-size:0.78rem; color:#94a3b8;">探す値：</span>
            ${[12, 42, 79, 50].map(v => `<button type="button" class="mini ${target===v?'on-green':''}" data-target="${v}">${v}${v===50?'(なし)':''}</button>`).join('')}
            <button type="button" class="primary" data-sstep="1" ${sStep>=maxS?'disabled':''}>▶ 1ステップ</button>
            <button type="button" class="ghost" data-sstep="0">↺ 最初</button>
          </div>
          <div class="route-box" style="margin-top:0;">
            <div style="display:flex; justify-content:space-between; font-size:0.8rem; font-weight:800;">
              <span>① 線形探索（左から順番）</span>
              <span class="badge b-warn">比較 ${curL.cmp}回 ${curL.hit ? '✓発見' : (curL.done ? '✕なし' : '')}</span>
            </div>
            <div class="v3-arr-row">${drawLin}</div>
          </div>
          <div class="route-box">
            <div style="display:flex; justify-content:space-between; font-size:0.8rem; font-weight:800;">
              <span>② 二分探索（整列済み・毎回半分）</span>
              <span class="badge b-good">比較 ${curB.cmp}回 ${curB.hit ? '✓発見' : (curB.done ? '✕なし' : '')}</span>
            </div>
            <div class="v3-arr-row">${drawBin}</div>
            <div style="font-family:var(--mono); font-size:0.77rem; color:#c084fc; margin-top:4px;">${curB.msg}</div>
          </div>
          <div class="v3-note">💡 共テ急所：二分探索は「<b>整列済み必須</b>」。中央が外れたら中央自身も外して <b>左＝中央+1 / 右＝中央-1</b> に更新せな無限ループになるで！</div>
        </div>`;
      } else {
        const hist = buildSortHistory(sortType);
        sortStepIdx = Math.min(sortStepIdx, hist.length - 1);
        const cur = hist[sortStepIdx];

        const cells = cur.arr.map((v, i) => {
          let cls = 'v3-cell';
          if (cur.sw.includes(i)) cls += ' is-swap';
          else if (cur.hi.includes(i)) cls += ' is-cur';
          else if (cur.fixed.includes(i)) cls += ' is-done';
          return `<div class="${cls}" style="min-width:54px;"><span class="idx">[${i + baseIdx}]</span><span class="val">${v}</span></div>`;
        }).join('');

        el.innerHTML = `<div class="lab-box">
          <div class="lab-head">// 探索＆ソート 可視化ラボ（大問3アルゴリズム基礎）</div>
          <div class="v3-tabs">
            <button type="button" class="v3-seg" data-tab="search">🔍 線形 vs 二分探索 対決</button>
            <button type="button" class="v3-seg active" data-tab="sort">↕️ 選択 vs バブルソート</button>
            <button type="button" class="mini" style="margin-left:auto;" data-base="toggle">添字：${baseIdx}始まり</button>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center; margin-bottom:10px;">
            <button type="button" class="mini ${sortType==='selection'?'on-green':''}" data-stype="selection">選択ソート（最小を左へ）</button>
            <button type="button" class="mini ${sortType==='bubble'?'on-amber':''}" data-stype="bubble">バブルソート（最大を右へ）</button>
            <button type="button" class="primary" data-ostep="1" ${sortStepIdx>=hist.length-1?'disabled':''}>▶ 1ステップ</button>
            <button type="button" class="ghost" data-ostep="end">⏭ 完了</button>
            <button type="button" class="ghost" data-ostep="0">↺ 最初</button>
          </div>
          <div class="route-box" style="margin-top:0;">
            <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
              <span class="badge b-info">STEP ${sortStepIdx}/${hist.length - 1}</span>
              <span class="badge b-warn">比較: ${cur.cmp}回</span>
              <span class="badge b-good">交換: ${cur.swCnt}回</span>
            </div>
            <div class="v3-arr-row">${cells}</div>
            <div style="font-family:var(--mono); font-size:0.78rem; color:#e2e8f0; margin-top:6px;">${cur.msg}</div>
          </div>
          <div class="v3-note">💡 共テ急所：データ数n=5なら、選択もバブルも比較回数は同じく <b>n(n-1)/2 = 10回</b>。ただし<b>交換回数</b>は選択ソートの方が少ない！</div>
        </div>`;
      }

      el.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => { tab = b.getAttribute('data-tab'); sfx('blip'); render(); }));
      const baseBtn = el.querySelector('[data-base]');
      if (baseBtn) baseBtn.addEventListener('click', () => { baseIdx = baseIdx === 0 ? 1 : 0; sfx('blip'); render(); });
      el.querySelectorAll('[data-target]').forEach(b => b.addEventListener('click', () => { target = Number(b.getAttribute('data-target')); sStep = 0; sfx('blip'); render(); }));
      el.querySelectorAll('[data-sstep]').forEach(b => b.addEventListener('click', () => { sStep = b.getAttribute('data-sstep') === '0' ? 0 : sStep + 1; sfx('blip'); render(); }));
      el.querySelectorAll('[data-stype]').forEach(b => b.addEventListener('click', () => { sortType = b.getAttribute('data-stype'); sortStepIdx = 0; sfx('blip'); render(); }));
      el.querySelectorAll('[data-ostep]').forEach(b => b.addEventListener('click', () => {
        const v = b.getAttribute('data-ostep');
        if (v === '0') sortStepIdx = 0;
        else if (v === 'end') sortStepIdx = 999;
        else sortStepIdx++;
        sfx('blip'); render();
      }));
    }
    render();
  }

  /* =========================================================
     4. 大問4：箱ひげ図↔ヒストグラム連動ラボ (boxplot_hist)
     ========================================================= */
  function mountBoxplotHist(el, sfx) {
    let preset = 'right'; // 'sym' | 'right' | 'left' | 'bimodal'
    let addOut = false;

    const DATA = {
      sym: {
        name: '左右対称（正規分布型）',
        vals: [15,22,26,31,34,37,41,43,45,47,48,50,50,51,52,53,55,57,59,63,66,69,74,78,85],
        note: '左右対称なら「平均値 ≒ 中央値 ≒ 最頻値」。箱もひげも左右ほぼ均等になる！'
      },
      right: {
        name: '右裾長（年収・待ち時間型）',
        vals: [12,14,15,17,18,19,21,22,23,24,25,26,28,30,32,35,38,42,47,53,61,68,75,84,92],
        note: '右に長い裾があると平均が右へ引っ張られ「最頻値 ＜ 中央値 ＜ 平均値（赤い◆）」になる！'
      },
      left: {
        name: '左裾長（高得点テスト型）',
        vals: [10,18,27,36,44,52,58,63,68,71,74,76,78,79,81,82,83,84,85,86,87,88,89,91,94],
        note: '左に裾が長いと低い値に平均が引っ張られ「平均値（赤い◆）＜ 中央値 ＜ 最頻値」になる！'
      },
      bimodal: {
        name: '二峰性（山が2つ！）',
        vals: [14,16,18,19,21,22,23,24,25,27,29,48,52,71,73,75,76,77,78,79,81,82,84,86,88],
        note: '超頻出の罠：ヒストグラムは山が2つ（真ん中がスカスカ）なのに、箱ひげ図だけ見ても「山の数」は全く分からない！'
      }
    };

    function median(sorted) {
      const n = sorted.length;
      return n % 2 === 1 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
    }

    function calcStats(raw) {
      const s = [...raw].sort((a, b) => a - b);
      const n = s.length;
      const q2 = median(s);
      const half = Math.floor(n / 2);
      const lower = s.slice(0, half);
      const upper = s.slice(n % 2 === 0 ? half : half + 1);
      const q1 = median(lower);
      const q3 = median(upper);
      const mean = s.reduce((a, b) => a + b, 0) / n;
      return { min: s[0], q1, q2, q3, max: s[n - 1], iqr: q3 - q1, mean, n, s };
    }

    function render() {
      const p = DATA[preset];
      const vals = addOut ? [...p.vals, 99] : [...p.vals];
      const st = calcStats(vals);

      // 10点刻みヒストグラム (0-10 .. 90-100)
      const bins = Array(10).fill(0);
      vals.forEach(v => { const b = Math.min(9, Math.floor(v / 10)); bins[b]++; });
      const maxBin = Math.max(...bins, 1);

      const xOf = v => 40 + (v / 100) * 520;
      const bars = bins.map((cnt, i) => {
        const h = (cnt / maxBin) * 86;
        const x = 40 + i * 52;
        return `<rect x="${x + 2}" y="${108 - h}" width="48" height="${h}" rx="3" fill="rgba(255,176,32,0.55)" stroke="#ffb020" stroke-width="1"/>
          ${cnt > 0 ? `<text x="${x + 26}" y="${104 - h}" text-anchor="middle" fill="#fde68a" font-size="10" font-family="monospace">${cnt}</text>` : ''}`;
      }).join('');

      const ticks = [0, 20, 40, 60, 80, 100].map(t => `
        <line x1="${xOf(t)}" y1="18" x2="${xOf(t)}" y2="195" stroke="rgba(148,163,184,0.16)" stroke-dasharray="3 3"/>
        <text x="${xOf(t)}" y="210" text-anchor="middle" fill="#94a3b8" font-size="11" font-family="monospace">${t}</text>
      `).join('');

      const svg = `<svg viewBox="0 0 600 220" xmlns="http://www.w3.org/2000/svg">
        ${ticks}
        <text x="42" y="14" fill="#ffb020" font-size="11" font-weight="bold">▲ ヒストグラム（各階級の人数）</text>
        ${bars}
        <line x1="40" y1="108" x2="560" y2="108" stroke="#64748b" stroke-width="1.5"/>
        <text x="42" y="132" fill="#00e5ff" font-size="11" font-weight="bold">▼ 箱ひげ図（4区間にデータ約25%ずつ / 赤◆＝平均値）</text>
        <!-- ひげ -->
        <line x1="${xOf(st.min)}" y1="162" x2="${xOf(st.q1)}" y2="162" stroke="#00e5ff" stroke-width="2.5"/>
        <line x1="${xOf(st.q3)}" y1="162" x2="${xOf(st.max)}" y2="162" stroke="#00e5ff" stroke-width="2.5"/>
        <line x1="${xOf(st.min)}" y1="149" x2="${xOf(st.min)}" y2="175" stroke="#00e5ff" stroke-width="2.5"/>
        <line x1="${xOf(st.max)}" y1="149" x2="${xOf(st.max)}" y2="175" stroke="#00e5ff" stroke-width="2.5"/>
        <!-- 箱 (Q1〜Q3) -->
        <rect x="${xOf(st.q1)}" y="144" width="${Math.max(2, xOf(st.q3) - xOf(st.q1))}" height="36" rx="4" fill="rgba(0,229,255,0.22)" stroke="#00e5ff" stroke-width="2.5"/>
        <!-- 中央値 Q2 -->
        <line x1="${xOf(st.q2)}" y1="144" x2="${xOf(st.q2)}" y2="180" stroke="#00e699" stroke-width="3.5"/>
        <!-- 平均値 (赤菱形) -->
        <polygon points="${xOf(st.mean)},153 ${xOf(st.mean)+7},162 ${xOf(st.mean)},171 ${xOf(st.mean)-7},162" fill="#ff4d6d" stroke="#fff" stroke-width="1"/>
      </svg>`;

      el.innerHTML = `<div class="lab-box">
        <div class="lab-head">// 箱ひげ図 ↔ ヒストグラム 同一軸連動ラボ（大問4基礎）</div>
        <div class="v3-tabs">
          <button type="button" class="v3-seg ${preset==='sym'?'active':''}" data-pre="sym">左右対称</button>
          <button type="button" class="v3-seg ${preset==='right'?'active':''}" data-pre="right">右裾長</button>
          <button type="button" class="v3-seg ${preset==='left'?'active':''}" data-pre="left">左裾長</button>
          <button type="button" class="v3-seg ${preset==='bimodal'?'active':''}" data-pre="bimodal">二峰性(罠!)</button>
          <button type="button" class="mini ${addOut?'on-amber':''}" data-out="toggle">${addOut ? '💥 高外れ値(99) ON' : '＋ 外れ値(99)を追加'}</button>
        </div>
        <div class="v3-svg-box">${svg}</div>
        <div class="v3-stat-grid">
          <div class="v3-stat-chip">最小 / 最大<b>${st.min} / ${st.max}</b></div>
          <div class="v3-stat-chip">Q1 / Q3<b>${st.q1} / ${st.q3}</b></div>
          <div class="v3-stat-chip" style="border-color:#00e699;">中央値(Q2)<b style="color:#6ee7b7;">${st.q2}</b></div>
          <div class="v3-stat-chip" style="border-color:#ff4d6d;">平均値(◆)<b style="color:#fda4af;">${st.mean.toFixed(1)}</b></div>
          <div class="v3-stat-chip">四分位範囲(IQR)<b>${st.iqr.toFixed(1)}</b></div>
        </div>
        <div class="v3-note">💡 ${p.note}</div>
      </div>`;

      el.querySelectorAll('[data-pre]').forEach(b => b.addEventListener('click', () => {
        preset = b.getAttribute('data-pre'); sfx('blip'); render();
      }));
      const outBtn = el.querySelector('[data-out]');
      if (outBtn) outBtn.addEventListener('click', () => { addOut = !addOut; sfx('blip'); render(); });
    }
    render();
  }

  /* 公開API */
  window.INFO_WIDGETS_V3 = {
    CATALOG,
    has(type) {
      return ['logic_gate', 'net_packet', 'algo_viz', 'boxplot_hist'].includes(type);
    },
    mount(type, mountEl, helpers) {
      if (!mountEl) return false;
      injectStyle();
      const sfx = (helpers && typeof helpers.playSfx === 'function') ? helpers.playSfx : function () {};
      if (type === 'logic_gate') { mountLogicGate(mountEl, sfx); return true; }
      if (type === 'net_packet') { mountNetPacket(mountEl, sfx); return true; }
      if (type === 'algo_viz') { mountAlgoViz(mountEl, sfx); return true; }
      if (type === 'boxplot_hist') { mountBoxplotHist(mountEl, sfx); return true; }
      return false;
    }
  };
})();
