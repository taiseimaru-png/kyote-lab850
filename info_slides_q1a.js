window.INFO_SLIDES = window.INFO_SLIDES || {};

/* ===== 第1章：コンピュータの仕組み（5枚） ===== */
window.INFO_SLIDES['q1-01'] = [
  {
    tag: 'SLIDE 1/6 // 仕組みの全体像',
    title: '五大装置とCPU：データの流れと命令の流れ',
    svg: `<svg viewBox="0 0 600 210" xmlns="http://www.w3.org/2000/svg">
      <rect x="18" y="75" width="100" height="54" rx="8" fill="#0f2942" stroke="#38bdf8" stroke-width="2"/>
      <text x="68" y="100" fill="#e0f2fe" font-size="14" font-weight="bold" text-anchor="middle">入力装置</text>
      <text x="68" y="118" fill="#94a3b8" font-size="10" text-anchor="middle">キーボード・センサ</text>
      <rect x="175" y="20" width="150" height="58" rx="8" fill="#0f2942" stroke="#00e699" stroke-width="2"/>
      <text x="250" y="45" fill="#6ee7b7" font-size="14" font-weight="bold" text-anchor="middle">主記憶装置(RAM)</text>
      <text x="250" y="64" fill="#94a3b8" font-size="10" text-anchor="middle">プログラム＋データを置く</text>
      <rect x="160" y="115" width="280" height="78" rx="10" fill="rgba(192,132,252,0.1)" stroke="#c084fc" stroke-width="2" stroke-dasharray="5,4"/>
      <text x="300" y="133" fill="#c084fc" font-size="11" font-weight="bold" text-anchor="middle">CPU（中央処理装置）</text>
      <rect x="175" y="142" width="115" height="40" rx="6" fill="#1e1b4b" stroke="#c084fc"/>
      <text x="232" y="166" fill="#f3e8ff" font-size="13" font-weight="bold" text-anchor="middle">演算装置</text>
      <rect x="310" y="142" width="115" height="40" rx="6" fill="#1e1b4b" stroke="#ffb020"/>
      <text x="367" y="166" fill="#fde68a" font-size="13" font-weight="bold" text-anchor="middle">制御装置</text>
      <rect x="480" y="75" width="102" height="54" rx="8" fill="#0f2942" stroke="#38bdf8" stroke-width="2"/>
      <text x="531" y="100" fill="#e0f2fe" font-size="14" font-weight="bold" text-anchor="middle">出力装置</text>
      <text x="531" y="118" fill="#94a3b8" font-size="10" text-anchor="middle">画面・スピーカー</text>
      <path d="M118 95 L175 55" stroke="#38bdf8" stroke-width="2" fill="none"/>
      <path d="M325 55 L480 95" stroke="#38bdf8" stroke-width="2" fill="none"/>
      <path d="M232 78 L232 142" stroke="#00e699" stroke-width="2"/>
      <path d="M310 162 L290 162" stroke="#ffb020" stroke-width="2"/>
      <path d="M367 142 L310 78" stroke="#ffb020" stroke-width="2" stroke-dasharray="4,3"/>
    </svg>`,
    points: ['<b>CPU＝演算装置（計算・比較）＋制御装置（命令解読・指示）</b>', '入力された値も計算結果もいったん<b>主記憶装置(RAM)</b>に置かれる', 'タッチパネルは入力装置と出力装置を1台で兼ねる'],
    note: 'アプリはOSを通してハードを操作し、個別機器はドライバが動かす！'
  },
  {
    tag: 'SLIDE 2/6 // 2026本試 正答率28%',
    title: '主記憶(RAM) vs 補助記憶(SSD/HDD) の決定的な違い',
    svg: `<svg viewBox="0 0 600 185" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="18" width="265" height="150" rx="10" fill="#0c2438" stroke="#00e5ff" stroke-width="2"/>
      <text x="152" y="44" fill="#00e5ff" font-size="15" font-weight="bold" text-anchor="middle">主記憶装置（作業机 / RAM）</text>
      <text x="36" y="74" fill="#f1f5f9" font-size="13">・読み書き：<tspan fill="#6ee7b7" font-weight="bold">超高速</tspan></text>
      <text x="36" y="100" fill="#f1f5f9" font-size="13">・電源OFF：<tspan fill="#ff4d6d" font-weight="bold">消える（揮発性）</tspan></text>
      <text x="36" y="126" fill="#f1f5f9" font-size="13">・用途：実行中の作業場所</text>
      <text x="36" y="152" fill="#94a3b8" font-size="11">※メモリ8GB → 同時起動の快適さ</text>
      <rect x="315" y="18" width="265" height="150" rx="10" fill="#171e2e" stroke="#ffb020" stroke-width="2"/>
      <text x="447" y="44" fill="#ffb020" font-size="15" font-weight="bold" text-anchor="middle">補助記憶装置（本棚 / SSD・HDD）</text>
      <text x="331" y="74" fill="#f1f5f9" font-size="13">・読み書き：<tspan fill="#fca5a5" font-weight="bold">遅い</tspan>（SSD＞HDD）</text>
      <text x="331" y="100" fill="#f1f5f9" font-size="13">・電源OFF：<tspan fill="#6ee7b7" font-weight="bold">残る（不揮発性）</tspan></text>
      <text x="331" y="126" fill="#f1f5f9" font-size="13">・用途：長期保存・アプリ保管</text>
      <text x="331" y="152" fill="#94a3b8" font-size="11">※USBメモリも「不揮発性の補助記憶」</text>
    </svg>`,
    points: ['アプリ起動時は<b>補助記憶 → 主記憶へロード</b>してからCPUが実行する', '未保存文書が電源断で消えるのは、まだ主記憶(RAM)上にあるから'],
    note: '「CPUが補助記憶から直接命令を実行する」は共テ定番の誤文！'
  },
  {
    tag: 'SLIDE 3/6 // 記憶階層ピラミッド',
    title: 'なぜ記憶装置を4段階に分けるのか？（速さ vs 容量）',
    svg: `<svg viewBox="0 0 600 190" xmlns="http://www.w3.org/2000/svg">
      <polygon points="300,14 235,52 365,52" fill="#7c3aed" stroke="#c084fc"/>
      <text x="300" y="42" fill="#fff" font-size="12" font-weight="bold" text-anchor="middle">レジスタ (CPU内)</text>
      <polygon points="232,56 368,56 410,94 190,94" fill="#0369a1" stroke="#38bdf8"/>
      <text x="300" y="80" fill="#fff" font-size="13" font-weight="bold" text-anchor="middle">キャッシュメモリ（よく使う写し）</text>
      <polygon points="186,98 414,98 456,136 144,136" fill="#047857" stroke="#00e699"/>
      <text x="300" y="122" fill="#fff" font-size="13" font-weight="bold" text-anchor="middle">主記憶装置（RAM）</text>
      <polygon points="140,140 460,140 505,178 95,178" fill="#334155" stroke="#94a3b8"/>
      <text x="300" y="164" fill="#f8fafc" font-size="13" font-weight="bold" text-anchor="middle">補助記憶装置（SSD / HDD）</text>
      <text x="54" y="45" fill="#00e5ff" font-size="12" font-weight="bold">▲ 速い・高価</text>
      <text x="54" y="165" fill="#ffb020" font-size="12" font-weight="bold">▼ 大容量・安価</text>
    </svg>`,
    points: ['CPUはまず最速の<b>キャッシュメモリ</b>を探し、無ければ主記憶から読み込む', '主記憶が不足すると遅い補助記憶と入れ替えが発生し、動作が重くなる'],
    note: 'ROMは読み出し専用＆不揮発性（起動時の基本プログラムを保持）。'
  },
  {
    tag: 'SLIDE 4/6 // 命令実行サイクル',
    title: 'プログラム内蔵方式（ノイマン型）とクロック周波数',
    svg: `<svg viewBox="0 0 600 155" xmlns="http://www.w3.org/2000/svg">
      <rect x="24" y="42" width="155" height="68" rx="10" fill="#0f2942" stroke="#00e5ff" stroke-width="2"/>
      <text x="101" y="70" fill="#00e5ff" font-size="14" font-weight="bold" text-anchor="middle">① 取り出し</text>
      <text x="101" y="92" fill="#cbd5e1" font-size="11" text-anchor="middle">PC(番地)の命令を読む</text>
      <text x="200" y="82" fill="#00e5ff" font-size="22" font-weight="bold">→</text>
      <rect x="225" y="42" width="155" height="68" rx="10" fill="#1e1b4b" stroke="#c084fc" stroke-width="2"/>
      <text x="302" y="70" fill="#c084fc" font-size="14" font-weight="bold" text-anchor="middle">② 解読</text>
      <text x="302" y="92" fill="#cbd5e1" font-size="11" text-anchor="middle">制御装置が意味を解く</text>
      <text x="401" y="82" fill="#c084fc" font-size="22" font-weight="bold">→</text>
      <rect x="426" y="42" width="150" height="68" rx="10" fill="#064e3b" stroke="#00e699" stroke-width="2"/>
      <text x="501" y="70" fill="#6ee7b7" font-size="14" font-weight="bold" text-anchor="middle">③ 実行</text>
      <text x="501" y="92" fill="#cbd5e1" font-size="11" text-anchor="middle">演算装置が計算・書込</text>
    </svg>`,
    points: ['命令もデータも同じ主記憶(RAM)に置く方式＝<b>プログラム内蔵方式</b>', 'CPUが直接実行できるのは2進数の<b>機械語</b>', '3GHz＝1秒間に30億回のクロック（合図）'],
    note: '「クロック周波数が2倍なら処理時間は必ず半分」は言い過ぎ（コア数やキャッシュも影響）！'
  },
  {
    tag: 'SLIDE 5/6 // 共テ実戦チェック',
    title: '第1章の鉄板ひっかけ3選',
    points: ['❌ 「主記憶装置は電源を切ってもデータが残り、長期保存に使う」→ <b>逆！それは補助記憶</b>', '❌ 「クロック周波数が2倍になれば、どんな処理も必ず半分の時間で終わる」→ <b>言い過ぎ！</b>', '⭕ 「プログラムを主記憶に読み込んで実行するため、プログラムを変えれば別の働きをする」→ <b>正解！</b>'],
    note: '迷ったら「作業机(RAM)と本棚(SSD)」の図を頭に浮かべよう！'
  }
];

/* ===== 第2章：ネットワーク・メール・通信時間（5枚） ===== */
window.INFO_SLIDES['q1-02'] = [
  {
    tag: 'SLIDE 1/6 // 機器とパケット交換',
    title: 'ルータ・スイッチ・AP と パケット交換の仕組み',
    svg: `<svg viewBox="0 0 600 175" xmlns="http://www.w3.org/2000/svg">
      <rect x="18" y="30" width="110" height="46" rx="8" fill="#0f2942" stroke="#38bdf8"/>
      <text x="73" y="57" fill="#e0f2fe" font-size="12" font-weight="bold" text-anchor="middle">スマホ(Wi-Fi)</text>
      <rect x="18" y="100" width="110" height="46" rx="8" fill="#0f2942" stroke="#38bdf8"/>
      <text x="73" y="127" fill="#e0f2fe" font-size="12" font-weight="bold" text-anchor="middle">PC(有線)</text>
      <rect x="175" y="30" width="115" height="46" rx="8" fill="#1e293b" stroke="#00e699"/>
      <text x="232" y="57" fill="#6ee7b7" font-size="12" font-weight="bold" text-anchor="middle">AP(無線電波)</text>
      <rect x="175" y="100" width="115" height="46" rx="8" fill="#1e293b" stroke="#00e699"/>
      <text x="232" y="127" fill="#6ee7b7" font-size="12" font-weight="bold" text-anchor="middle">スイッチ(LAN)</text>
      <rect x="345" y="64" width="110" height="52" rx="8" fill="#312e81" stroke="#c084fc" stroke-width="2"/>
      <text x="400" y="88" fill="#f3e8ff" font-size="13" font-weight="bold" text-anchor="middle">ルータ</text>
      <text x="400" y="106" fill="#cbd5e1" font-size="10" text-anchor="middle">経路選択(NAT)</text>
      <rect x="490" y="64" width="94" height="52" rx="8" fill="#0c2438" stroke="#ffb020"/>
      <text x="537" y="94" fill="#fde68a" font-size="12" font-weight="bold" text-anchor="middle">インターネット</text>
      <path d="M128 53 L175 53 M128 123 L175 123 M290 53 L345 84 M290 123 L345 96 M455 90 L490 90" stroke="#38bdf8" stroke-width="2"/>
    </svg>`,
    points: ['<b>パケット交換</b>：小分け＋ヘッダ（宛先IP・番号）で送信 → 回線効率◎・障害に強い', 'ただし混雑で遅れたり、別経路を通って<b>到着順が入れ替わる</b>ことがある（TCPが並べ替え＆再送）'],
    note: '「パケットは必ず送った順に届く」は誤り！'
  },
  {
    tag: 'SLIDE 2/6 // TCP/IP 4階層とアドレス',
    title: 'IPアドレス（住所）・ポート番号（部屋）・MAC（機器固有）',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg">
      <rect x="30" y="14" width="540" height="34" rx="6" fill="#0c2438" stroke="#00e5ff"/>
      <text x="48" y="36" fill="#00e5ff" font-size="13" font-weight="bold">④ アプリケーション層</text>
      <text x="230" y="36" fill="#e2e8f0" font-size="12">HTTP / HTTPS(443) / SMTP(25) / POP / IMAP / DNS</text>
      <rect x="30" y="54" width="540" height="34" rx="6" fill="#064e3b" stroke="#00e699"/>
      <text x="48" y="76" fill="#6ee7b7" font-size="13" font-weight="bold">③ トランスポート層</text>
      <text x="230" y="76" fill="#e2e8f0" font-size="12">TCP(確実・再送) / UDP(高速・通話) ・ ポート番号</text>
      <rect x="30" y="94" width="540" height="34" rx="6" fill="#2e1065" stroke="#c084fc"/>
      <text x="48" y="116" fill="#d8b4fe" font-size="13" font-weight="bold">② インターネット層</text>
      <text x="230" y="116" fill="#e2e8f0" font-size="12">IP（IPv4:32bit＝約43億個 → IPv6:128bit＝2^128個）</text>
      <rect x="30" y="134" width="540" height="34" rx="6" fill="#1e293b" stroke="#ffb020"/>
      <text x="48" y="156" fill="#fde68a" font-size="13" font-weight="bold">① ネットワークIF層</text>
      <text x="230" y="156" fill="#e2e8f0" font-size="12">Ethernet / Wi-Fi ・ MACアドレス（同一LAN内）</text>
    </svg>`,
    points: ['送信側は<b>上から順にヘッダを付け</b>、受信側は<b>下から順に外す</b>', 'LAN内のプライベートIPはルータの<b>NAT</b>でグローバルIPへ変換して外へ出る', '<b>DHCP</b>がIPアドレスを自動割当、<b>DNS</b>がドメイン名→IPを名前解決'],
    note: 'IPv6の個数はIPv4の「4倍」ではなく「2^32を4回掛けた数（2^128）」！'
  },
  {
    tag: 'SLIDE 3/6 // 2026本試 正答率10%の核心！',
    title: 'メール宛先エラー：誰が何を知っているかで100%解ける',
    svg: `<svg viewBox="0 0 600 185" xmlns="http://www.w3.org/2000/svg">
      <rect x="18" y="25" width="115" height="50" rx="8" fill="#0f2942" stroke="#38bdf8"/>
      <text x="75" y="54" fill="#fff" font-size="12" font-weight="bold" text-anchor="middle">送信者</text>
      <rect x="185" y="25" width="145" height="50" rx="8" fill="#3b0764" stroke="#c084fc" stroke-width="2"/>
      <text x="257" y="48" fill="#f3e8ff" font-size="12" font-weight="bold" text-anchor="middle">送信側サーバ</text>
      <text x="257" y="65" fill="#cbd5e1" font-size="10" text-anchor="middle">DNSで@後ろを検索</text>
      <rect x="385" y="25" width="145" height="50" rx="8" fill="#064e3b" stroke="#00e699" stroke-width="2"/>
      <text x="457" y="48" fill="#d1fae5" font-size="12" font-weight="bold" text-anchor="middle">受信側サーバ</text>
      <text x="457" y="65" fill="#cbd5e1" font-size="10" text-anchor="middle">@前のユーザを確認</text>
      <path d="M133 50 L185 50 M330 50 L385 50" stroke="#38bdf8" stroke-width="2"/>
      <rect x="20" y="102" width="175" height="66" rx="8" fill="rgba(255,77,109,0.14)" stroke="#ff4d6d"/>
      <text x="107" y="124" fill="#fda4af" font-size="12" font-weight="bold" text-anchor="middle">① @後ろ(ドメイン)不在</text>
      <text x="107" y="148" fill="#fff" font-size="12" text-anchor="middle">→ 送信側サーバがエラー</text>
      <rect x="212" y="102" width="175" height="66" rx="8" fill="rgba(255,176,32,0.14)" stroke="#ffb020"/>
      <text x="299" y="124" fill="#fde68a" font-size="12" font-weight="bold" text-anchor="middle">② @前(ユーザー名)不在</text>
      <text x="299" y="148" fill="#fff" font-size="12" text-anchor="middle">→ 受信側サーバがエラー</text>
      <rect x="404" y="102" width="176" height="66" rx="8" fill="rgba(56,189,248,0.14)" stroke="#38bdf8"/>
      <text x="492" y="124" fill="#7dd3fc" font-size="12" font-weight="bold" text-anchor="middle">③ 実在する別人の宛先</text>
      <text x="492" y="148" fill="#fff" font-size="12" text-anchor="middle">→ エラーなしで誤送信！</text>
    </svg>`,
    points: ['送信＝<b>SMTP</b>、受信＝<b>POP</b>（端末へDL）または<b>IMAP</b>（サーバ上管理・複数端末同期◎）', '一斉送信で互いのアドレスを隠すには<b>BCC</b>を使う（ToとCCは全員に見える）'],
    note: '受信者のスマホ電源が切れていても、受信側サーバのメールボックスには届く！'
  },
  {
    tag: 'SLIDE 4/6 // 計算の鉄則',
    title: '通信時間計算：Byte→bitの「×8」と伝送効率',
    svg: `<svg viewBox="0 0 600 140" xmlns="http://www.w3.org/2000/svg">
      <rect x="22" y="22" width="175" height="92" rx="10" fill="#0c2438" stroke="#00e5ff" stroke-width="2"/>
      <text x="109" y="48" fill="#00e5ff" font-size="12" font-weight="bold" text-anchor="middle">① データ量を bit に！</text>
      <text x="109" y="76" fill="#fff" font-size="16" font-weight="bold" text-anchor="middle">60 MB × 8</text>
      <text x="109" y="100" fill="#6ee7b7" font-size="14" font-weight="bold" text-anchor="middle">= 480 Mbit</text>
      <text x="215" y="75" fill="#fff" font-size="22" font-weight="bold">÷</text>
      <rect x="242" y="22" width="190" height="92" rx="10" fill="#1e1b4b" stroke="#ffb020" stroke-width="2"/>
      <text x="337" y="48" fill="#fde68a" font-size="12" font-weight="bold" text-anchor="middle">② 実効速度（効率を掛ける）</text>
      <text x="337" y="76" fill="#fff" font-size="16" font-weight="bold" text-anchor="middle">100 Mbps × 0.8</text>
      <text x="337" y="100" fill="#fde68a" font-size="14" font-weight="bold" text-anchor="middle">= 80 Mbps</text>
      <text x="448" y="75" fill="#fff" font-size="22" font-weight="bold">=</text>
      <rect x="475" y="34" width="105" height="68" rx="10" fill="#064e3b" stroke="#00e699" stroke-width="2"/>
      <text x="527" y="76" fill="#6ee7b7" font-size="22" font-weight="bold" text-anchor="middle">6 秒</text>
    </svg>`,
    points: ['<b>大文字B＝Byte、小文字b＝bit</b>（1 Byte ＝ 8 bit）', '伝送効率は速度を下げるので、時間は効率100%時（4.8秒）より必ず長くなる！'],
    note: '圧縮で「元の40%の大きさ」になったら通信時間も0.4倍！'
  },
  {
    tag: 'SLIDE 5/6 // サブネット＆無線LAN',
    title: 'ホスト部の台数計算と無線LANの守備範囲',
    points: ['<b>最大接続台数</b>＝2^(ホスト部のビット数) − 2（全0のネットワーク自体と全1の一斉送信を引く）', '例：サブネット255.255.255.0（先頭24bitがネット部）→ ホスト8bit → 256 − 2 ＝ <b>254台</b>', '無線LANの暗号化（WPA2/WPA3）が守るのは<b>端末〜アクセスポイント間の電波だけ</b>（その先はHTTPSで守る）'],
    note: 'WEPは短時間で解読されるため使用NG！'
  }
];

/* ===== 第3章：2進・16進・2の補数・誤差（5枚） ===== */
window.INFO_SLIDES['q1-03'] = [
  {
    tag: 'SLIDE 1/6 // ビットと重み',
    title: '2進数の重み列は試験開始直後に余白へ書け！',
    svg: `<svg viewBox="0 0 600 135" xmlns="http://www.w3.org/2000/svg">
      ${[128,64,32,16,8,4,2,1].map((w,i)=>`
        <rect x="${20+i*70}" y="18" width="64" height="40" rx="6" fill="#0c2438" stroke="#38bdf8"/>
        <text x="${52+i*70}" y="43" fill="#7dd3fc" font-size="14" font-weight="bold" text-anchor="middle">${w}</text>
        <rect x="${20+i*70}" y="66" width="64" height="44" rx="6" fill="${[0,0,1,0,0,1,1,0][i]?'#064e3b':'#0f172a'}" stroke="${[0,0,1,0,0,1,1,0][i]?'#00e699':'#334155'}"/>
        <text x="${52+i*70}" y="94" fill="${[0,0,1,0,0,1,1,0][i]?'#6ee7b7':'#64748b'}" font-size="18" font-weight="bold" text-anchor="middle">${[0,0,1,0,0,1,1,0][i]}</text>
      `).join('')}
    </svg>`,
    points: ['1が立っている重みを足すだけ：<b>32 + 4 + 2 ＝ 38</b>', '右端に0を1つ付けると値は<b>2倍</b>（左端に0を付けても変わらない）', 'M通りを区別する最小ビット数：<b>2^n ≧ M</b>（例：600個→2^9=512不足、2^10=1024なので<b>10bit</b>）'],
    note: '8bit符号なし整数は 0〜255（256通り）。0も1通りに数えるのを忘れるな！'
  },
  {
    tag: 'SLIDE 2/6 // 16進数と4桁区切り',
    title: '2進 ↔ 16進は必ず「右から4桁」ずつ区切る！',
    svg: `<svg viewBox="0 0 600 145" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="20" width="220" height="46" rx="8" fill="#0c2438" stroke="#00e5ff" stroke-width="2"/>
      <text x="150" y="49" fill="#fff" font-size="20" font-weight="bold" text-anchor="middle" letter-spacing="4">1 0 1 1</text>
      <rect x="340" y="20" width="220" height="46" rx="8" fill="#2e1065" stroke="#c084fc" stroke-width="2"/>
      <text x="450" y="49" fill="#fff" font-size="20" font-weight="bold" text-anchor="middle" letter-spacing="4">0 1 1 0</text>
      <text x="150" y="92" fill="#00e5ff" font-size="14" font-weight="bold" text-anchor="middle">8 + 2 + 1 = 11 → B</text>
      <text x="450" y="92" fill="#d8b4fe" font-size="14" font-weight="bold" text-anchor="middle">4 + 2 = 6 → 6</text>
      <text x="300" y="130" fill="#6ee7b7" font-size="18" font-weight="bold" text-anchor="middle">答え：16進数で B6（10進：11×16 + 6 = 182）</text>
    </svg>`,
    points: ['6桁など4の倍数でないときは<b>左に0を補う</b>（例：111010 → 0011 / 1010 → 3A）', '2026年からはマークシートでも A〜F をそのまま塗る形式が出題！'],
    note: '16進数は人間が読み書きしやすい表現。内部の計算速度や容量は変わらない！'
  },
  {
    tag: 'SLIDE 3/6 // 2026本試 正答率28%',
    title: '16進図案（クロスステッチ）は必ず「図に書き戻す」',
    points: ['1行4マスを2進4桁（刺す＝1、刺さない＝0）→ 16進1文字で表す', '<b>左右反転</b>：各行の2進4桁を逆順（例：1000(8) → 0001(1)）', '<b>上下反転</b>：16進4文字の並びを逆順（例：8C8F → F8C8）', '上位層でも57%、全体28%まで落ちた原因は「頭の中だけで反転させた」こと！'],
    note: '1文字ずつ2進4桁に戻してマス目に描けば100%正解できる！'
  },
  {
    tag: 'SLIDE 4/6 // 負の数：2の補数',
    title: '2の補数＝「全ビット反転 ＋ 1」（下のミニ実験で体感！）',
    svg: `<svg viewBox="0 0 600 140" xmlns="http://www.w3.org/2000/svg">
      <text x="25" y="34" fill="#94a3b8" font-size="13">① +3 (4bit)</text>
      <text x="165" y="34" fill="#fff" font-size="16" font-weight="bold" letter-spacing="4">0 0 1 1</text>
      <text x="25" y="72" fill="#38bdf8" font-size="13">② 全反転</text>
      <text x="165" y="72" fill="#7dd3fc" font-size="16" font-weight="bold" letter-spacing="4">1 1 0 0</text>
      <text x="25" y="110" fill="#ffb020" font-size="13">③ ＋1 (-3)</text>
      <text x="165" y="110" fill="#fde68a" font-size="16" font-weight="bold" letter-spacing="4">1 1 0 1</text>
      <rect x="310" y="24" width="265" height="92" rx="8" fill="#064e3b" stroke="#00e699"/>
      <text x="442" y="52" fill="#6ee7b7" font-size="13" font-weight="bold" text-anchor="middle">検算：(+3) + (-3)</text>
      <text x="442" y="78" fill="#fff" font-size="14" text-anchor="middle">0011 + 1101 = (1)0000</text>
      <text x="442" y="102" fill="#cbd5e1" font-size="11" text-anchor="middle">溢れた5桁目を捨てて 0000 (=0)！</text>
    </svg>`,
    points: ['8bitの2の補数で表せる範囲は <b>-128 〜 +127</b>（左端1が負の数）', '範囲を超えて左端が消える現象＝<b>桁あふれ（オーバーフロー）</b>'],
    note: '下の「2の補数ステップ変換マシン」でスライダーを動かして確かめよう！'
  },
  {
    tag: 'SLIDE 5/6 // 小数と丸め誤差',
    title: 'なぜ 0.1 を10回足してもピッタリ 1 にならないのか？',
    points: ['2進数の小数点以下の重みは <b>0.5 (1/2), 0.25 (1/4), 0.125 (1/8)...</b>', '0.5 や 0.625 (=0.5+0.125) は正確に表せるが、<b>10進の 0.1 は無限小数</b>になる', '有限桁で打ち切るため必ず<b>丸め誤差</b>が生じる（ビット数を増やしても0にはならない！）'],
    note: 'プログラムで小数同士を「==」で比較すると丸め誤差で一致しないことがある！'
  }
];

/* ===== 第4章：デジタル化（文字・音・画像）（5枚） ===== */
window.INFO_SLIDES['q1-04'] = [
  {
    tag: 'SLIDE 1/6 // 文字コード',
    title: '文字コードと文字化けの正体',
    points: ['<b>ASCII</b>：7bit（128種）で英数字・記号。"0"=48, "A"=65, "a"=97（通常1Byteで保存）', '<b>Shift_JIS</b>：日本語の漢字を2Byteで表現 ／ <b>Unicode(UTF-8)</b>：世界中の文字を統一（半角英数1B・日本語多くは3B）', '<b>文字化け</b>はファイル破損ではなく、書き手と読み手の<b>文字コード不一致</b>が原因', '空白・改行・句読点もデータ量が増えるが、<b>画面の文字サイズ変更</b>ではデータ量は変わらない！'],
    note: '1文字何Byteかは問題文の約束に従って掛け算するだけ！'
  },
  {
    tag: 'SLIDE 2/6 // 音の3ステップ',
    title: '音のデジタル化：標本化 → 量子化 → 符号化',
    svg: `<svg viewBox="0 0 600 155" xmlns="http://www.w3.org/2000/svg">
      <rect x="18" y="30" width="168" height="96" rx="9" fill="#0c2438" stroke="#00e5ff" stroke-width="2"/>
      <text x="102" y="56" fill="#00e5ff" font-size="14" font-weight="bold" text-anchor="middle">① 標本化</text>
      <text x="102" y="80" fill="#e2e8f0" font-size="11" text-anchor="middle">時間(横軸)を区切る</text>
      <text x="102" y="102" fill="#7dd3fc" font-size="11" text-anchor="middle">単位：Hz (回/秒)</text>
      <text x="196" y="84" fill="#fff" font-size="20">→</text>
      <rect x="218" y="30" width="168" height="96" rx="9" fill="#2e1065" stroke="#c084fc" stroke-width="2"/>
      <text x="302" y="56" fill="#d8b4fe" font-size="14" font-weight="bold" text-anchor="middle">② 量子化</text>
      <text x="302" y="80" fill="#e2e8f0" font-size="11" text-anchor="middle">高さ(縦軸)を段階に丸める</text>
      <text x="302" y="102" fill="#e9d5ff" font-size="11" text-anchor="middle">単位：bit (2^n段階)</text>
      <text x="396" y="84" fill="#fff" font-size="20">→</text>
      <rect x="418" y="30" width="164" height="96" rx="9" fill="#064e3b" stroke="#00e699" stroke-width="2"/>
      <text x="500" y="56" fill="#6ee7b7" font-size="14" font-weight="bold" text-anchor="middle">③ 符号化</text>
      <text x="500" y="80" fill="#e2e8f0" font-size="11" text-anchor="middle">段階番号を2進数にする</text>
      <text x="500" y="102" fill="#a7f3d0" font-size="11" text-anchor="middle">例：5 → 101</text>
    </svg>`,
    points: ['<b>標本化定理</b>：元の最高周波数の<b>2倍より高い</b>周波数で標本化すれば再現可能（CDは44,100Hz）', '丸め方（四捨五入か切り捨てか）は問題文の指定に必ず従う！'],
    note: '量子化bitを8bit→9bitにしても段階は2倍、データ量は9/8倍！'
  },
  {
    tag: 'SLIDE 3/6 // 音のデータ量公式',
    title: '音のデータ量：4つ掛けて8で割る！',
    svg: `<svg viewBox="0 0 600 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="18" y="22" width="564" height="74" rx="10" fill="#0c2438" stroke="#00e5ff" stroke-width="2"/>
      <text x="300" y="54" fill="#fff" font-size="16" font-weight="bold" text-anchor="middle">標本化周波数(Hz) × 量子化(bit) × ch数 × 秒数 ÷ 8 ＝ Byte</text>
      <text x="300" y="80" fill="#fde68a" font-size="12" text-anchor="middle">例：8,000Hz × 8bit × 1(モノラル) × 10秒 ÷ 8 ＝ 80,000 Byte ＝ 80 KB</text>
    </svg>`,
    points: ['ステレオ（左右2ch）の<b>×2忘れ</b>、bit→Byteの<b>÷8忘れ</b>が2大ミス', '「何倍になるか」は変わった項目の倍率だけ掛ければ秒速で解ける！'],
    note: '1KB＝1000Byte か 1024Byte かは問題文を必ず確認！'
  },
  {
    tag: 'SLIDE 4/6 // 画像：RGB vs CMY・ラスタ vs ベクタ',
    title: '画像のデジタル化と色表現の対比',
    svg: `<svg viewBox="0 0 600 155" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="18" width="265" height="120" rx="10" fill="#0f172a" stroke="#00e5ff"/>
      <text x="152" y="42" fill="#00e5ff" font-size="14" font-weight="bold" text-anchor="middle">光の三原色 RGB（画面）</text>
      <text x="36" y="70" fill="#f1f5f9" font-size="12">・混ぜるほど明るい（加法混色）</text>
      <text x="36" y="94" fill="#f1f5f9" font-size="12">・赤＋緑＝黄、3色最大＝白(#FFFFFF)</text>
      <text x="36" y="118" fill="#7dd3fc" font-size="12">・各8bit × 3 ＝ 24bit（フルカラー）</text>
      <rect x="315" y="18" width="265" height="120" rx="10" fill="#0f172a" stroke="#ffb020"/>
      <text x="447" y="42" fill="#ffb020" font-size="14" font-weight="bold" text-anchor="middle">色の三原色 CMY（印刷インク）</text>
      <text x="331" y="70" fill="#f1f5f9" font-size="12">・混ぜるほど暗い（減法混色）</text>
      <text x="331" y="94" fill="#f1f5f9" font-size="12">・実務では黒(K)を加えてCMYK</text>
      <text x="331" y="118" fill="#fde68a" font-size="12">・RGB同値＝灰色（大きいほど明）</text>
    </svg>`,
    points: ['<b>ラスタ形式</b>（画素の集まり）：写真向き、拡大でギザギザ', '<b>ベクタ形式</b>（座標・数式）：ロゴ・図形向き、拡大しても滑らか'],
    note: '画像データ量＝横画素×縦画素×色深度(bit)÷8。24bitなら画素数×3Byte！'
  },
  {
    tag: 'SLIDE 5/6 // 動画とFPS',
    title: '動画のデータ量とフレームレート（FPS）',
    points: ['<b>FPS</b>＝1秒間に表示する静止画（フレーム）の枚数', '30FPS → 60FPS にすると動きは滑らかになり、データ量は<b>2倍</b>（再生時間や画素数は変わらない）', '非圧縮動画は数GBと巨大になるため、通常はMPEG等で非可逆圧縮して保存する'],
    note: '画素数が同じまま面積だけ広げると「解像度(dpi/ppi)」が下がり荒く見える！'
  }
];

/* ===== 第5章：圧縮と誤り検出（5枚） ===== */
window.INFO_SLIDES['q1-05'] = [
  {
    tag: 'SLIDE 1/6 // 可逆 vs 非可逆',
    title: '圧縮の2種類：元に戻るか戻らないか',
    svg: `<svg viewBox="0 0 600 150" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="18" width="265" height="114" rx="10" fill="#064e3b" stroke="#00e699" stroke-width="2"/>
      <text x="152" y="44" fill="#6ee7b7" font-size="14" font-weight="bold" text-anchor="middle">可逆圧縮（完全復元）</text>
      <text x="36" y="72" fill="#fff" font-size="12">・1bitも違わず元に戻る</text>
      <text x="36" y="94" fill="#fff" font-size="12">・用途：文書・表・プログラム</text>
      <text x="36" y="116" fill="#a7f3d0" font-size="12">・代表：ZIP / PNG / GIF(256色迄)</text>
      <rect x="315" y="18" width="265" height="114" rx="10" fill="#3b0764" stroke="#c084fc" stroke-width="2"/>
      <text x="447" y="44" fill="#d8b4fe" font-size="14" font-weight="bold" text-anchor="middle">非可逆圧縮（不可逆削減）</text>
      <text x="331" y="72" fill="#fff" font-size="12">・気づきにくい情報を捨てて高圧縮</text>
      <text x="331" y="94" fill="#fff" font-size="12">・用途：写真・音楽・動画</text>
      <text x="331" y="116" fill="#e9d5ff" font-size="12">・代表：JPEG / MP3 / MPEG</text>
    </svg>`,
    points: ['<b>GIFの罠</b>：圧縮自体は可逆だが、使える色が<b>256色まで</b>なのでフルカラー写真を保存すると色が減る！', '圧縮率＝(圧縮後 ÷ 圧縮前)×100（値が小さいほどよく縮んだ）'],
    note: '文書や名簿の表を非可逆圧縮すると1文字変わって大惨事になるので必ず可逆！'
  },
  {
    tag: 'SLIDE 2/6 // ランレングス圧縮',
    title: 'ランレングス圧縮：逆に増えるパターンに注意！',
    points: ['同じ値が連続する部分を「値＋個数」にする：<b>AAAABBB → A4B3</b>（7文字→4文字）', 'しかし連続がない <b>ABCD → A1B1C1D1</b> は4文字→8文字へ<b>肥大化</b>！', '白黒画像で「先頭は必ず白から数える」約束のとき、黒スタート（11100...）なら先頭に<b>白0個（0, 3, 2...）</b>を書く！'],
    note: '「可逆圧縮ならどんなデータでも必ず小さくなる」は誤り！'
  },
  {
    tag: 'SLIDE 3/6 // ハフマン符号化',
    title: 'ハフマン符号化：頻出文字ほど短く＆一意に読める',
    svg: `<svg viewBox="0 0 600 155" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="20" width="260" height="116" rx="9" fill="#0c2438" stroke="#00e5ff"/>
      <text x="150" y="44" fill="#00e5ff" font-size="13" font-weight="bold" text-anchor="middle">例：出現回数と符号長</text>
      <text x="38" y="68" fill="#fff" font-size="12">A (60回) → 0   (1bit) : 60bit</text>
      <text x="38" y="88" fill="#fff" font-size="12">B (25回) → 10  (2bit) : 50bit</text>
      <text x="38" y="108" fill="#fff" font-size="12">C (10回) → 110 (3bit) : 30bit</text>
      <text x="38" y="126" fill="#fff" font-size="12">D ( 5回) → 111 (3bit) : 15bit</text>
      <rect x="310" y="20" width="270" height="116" rx="9" fill="#064e3b" stroke="#00e699"/>
      <text x="445" y="48" fill="#6ee7b7" font-size="14" font-weight="bold" text-anchor="middle">合計＝155 bit（200→155）</text>
      <text x="328" y="78" fill="#e2e8f0" font-size="12">・どの符号も他符号の先頭になら</text>
      <text x="328" y="96" fill="#e2e8f0" font-size="12"> ないため区切り記号なしで読める</text>
      <text x="328" y="120" fill="#fde68a" font-size="12">・式：Σ(出現回数 × 符号長)</text>
    </svg>`,
    points: ['もし A=0, C=01 のように先頭が被ると「01」が C か AB か読めなくなる', '木を作るときは<b>出現回数が最小の2つ</b>を順に組にしていく'],
    note: '同じ回数の組み方によって符号の形は変わっても、合計ビット数は必ず同じ！'
  },
  {
    tag: 'SLIDE 4/6 // パリティチェック',
    title: 'パリティチェックで「できること」と「できないこと」',
    points: ['データ末尾に1bit足して、全体の1の個数を偶数（偶数パリティ）または奇数に揃える', '⭕ <b>できる</b>：1ビット（奇数個）の反転誤りを「検出」すること', '❌ <b>できない①</b>：どのビットが誤ったか特定して「訂正」すること（水平垂直パリティなら1bit訂正可）', '❌ <b>できない②</b>：2ビット（偶数個）同時に反転した誤りの検出（1の個数が偶数のまま見逃す！）'],
    note: '「誤りが検出されなければデータは正しい」は言い過ぎで誤り！'
  },
  {
    tag: 'SLIDE 5/6 // チェックディジット',
    title: 'チェックディジット（JANコード等）：隣接入替をなぜ防げる？',
    points: ['単純に各桁を足すだけだと、隣り合う数字を入れ替えても合計が変わらず気づけない', '左から重み <b>1, 3, 1, 3...</b> を交互に掛けて足し、1の位を10から引くことで隣接入替も検知！', 'ただし入れ替えた2数字の<b>差が5</b>（例：1と6）だと合計の差が10になり、1の位が変わらず見逃す'],
    note: '2025年本試で出題！問題文の重み計算ルールを具体例で1回なぞれば確実。'
  }
];

/* ===== q1-01：本番ではこう問われる（追加スライド） ===== */
window.INFO_SLIDES['q1-01'].push({
  tag: 'SLIDE 6/6 // 本番ではこう問われる',
  title: "【本番ではこう問われる】プログラム実行の流れ：補助記憶 → 主記憶 → CPU",
  svg: `<svg viewBox="0 0 600 306" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="306" rx="12" fill="#071122"/>
      <rect x="14" y="10" width="572" height="68" rx="8" fill="#0f1d36" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="28" y="28" fill="#38bdf8" font-size="10" font-weight="bold">🎯 出題パターン</text>
      <text x="28" y="47" fill="#f1f5f9" font-size="12" font-weight="bold">プログラムを実行するときのデータの流れとして、</text>
      <text x="28" y="65" fill="#f1f5f9" font-size="12" font-weight="bold">正しいものはどれ？（SSD・RAM・CPUの関係）</text>
      <rect x="14" y="88" width="572" height="40" rx="7" fill="#0f2942" stroke="#38bdf8" stroke-width="1.5"/>
      <circle cx="34" cy="108" r="11" fill="#38bdf8"/>
      <text x="34" y="113" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">1</text>
      <text x="56" y="105" fill="#f1f5f9" font-size="11" font-weight="bold">①プログラムは補助記憶(SSD/HDD)に保存されている</text>
      <text x="56" y="120" fill="#94a3b8" font-size="10">　　（電源を切っても消えない＝不揮発）</text>
      <rect x="14" y="134" width="572" height="40" rx="7" fill="#0f2942" stroke="#00e699" stroke-width="1.5"/>
      <circle cx="34" cy="154" r="11" fill="#00e699"/>
      <text x="34" y="159" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">2</text>
      <text x="56" y="151" fill="#f1f5f9" font-size="11" font-weight="bold">②実行するとき、主記憶(RAM)へ読み込む（ロード）</text>
      <text x="56" y="166" fill="#94a3b8" font-size="10">　　（CPUに対して補助記憶は遅いため）</text>
      <rect x="14" y="180" width="572" height="40" rx="7" fill="#0f2942" stroke="#ffb020" stroke-width="1.5"/>
      <circle cx="34" cy="200" r="11" fill="#ffb020"/>
      <text x="34" y="205" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">3</text>
      <text x="56" y="197" fill="#f1f5f9" font-size="11" font-weight="bold">③CPUが主記憶から命令を取り出して実行</text>
      <text x="56" y="212" fill="#94a3b8" font-size="10">　　（制御装置が指示 → 演算装置が計算）</text>
      <rect x="14" y="228" width="572" height="32" rx="7" fill="#062e24" stroke="#00e699" stroke-width="1.5"/>
      <text x="300" y="249" fill="#6ee7b7" font-size="12" font-weight="bold" text-anchor="middle">答え：補助記憶 → 主記憶 → CPU の順に流れる</text>
      <rect x="14" y="266" width="572" height="30" rx="7" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.5"/>
      <text x="300" y="286" fill="#ff8da1" font-size="11" font-weight="bold" text-anchor="middle">罠：「補助記憶の方が高速」「USBメモリは主記憶」はどちらも誤り</text>
    </svg>`,
  points: ["出題は<b>「どの装置がどの役割か」を文章の正誤で選ばせる</b>形が定番","選択肢の主語（主記憶／補助記憶）と<b>速さ・揮発性</b>が入れ替わっていないかを見る","CPU＝演算装置＋制御装置。<b>主記憶は揮発性、補助記憶は不揮発性</b>"],
  note: "迷ったら「実行中のプログラムとデータは主記憶に載る」に戻る！"
});

/* ===== q1-02：本番ではこう問われる（追加スライド） ===== */
window.INFO_SLIDES['q1-02'].push({
  tag: 'SLIDE 6/6 // 本番ではこう問われる',
  title: "【本番ではこう問われる】通信時間：×8 と 実効速度を順に処理",
  svg: `<svg viewBox="0 0 600 306" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="306" rx="12" fill="#071122"/>
      <rect x="14" y="10" width="572" height="68" rx="8" fill="#0f1d36" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="28" y="28" fill="#38bdf8" font-size="10" font-weight="bold">🎯 出題パターン</text>
      <text x="28" y="47" fill="#f1f5f9" font-size="12" font-weight="bold">80MBのファイルを、回線速度100Mbpsで実効速度がその</text>
      <text x="28" y="65" fill="#f1f5f9" font-size="12" font-weight="bold">80%の回線で送る。転送にかかる時間は？</text>
      <rect x="14" y="88" width="572" height="40" rx="7" fill="#0f2942" stroke="#38bdf8" stroke-width="1.5"/>
      <circle cx="34" cy="108" r="11" fill="#38bdf8"/>
      <text x="34" y="113" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">1</text>
      <text x="56" y="105" fill="#f1f5f9" font-size="11" font-weight="bold">①単位をそろえる：80MB × 8 ＝ 640Mbit</text>
      <text x="56" y="120" fill="#94a3b8" font-size="10">　　（1Byte＝8bit。ここで×8を忘れる人が最多）</text>
      <rect x="14" y="134" width="572" height="40" rx="7" fill="#0f2942" stroke="#00e699" stroke-width="1.5"/>
      <circle cx="34" cy="154" r="11" fill="#00e699"/>
      <text x="34" y="159" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">2</text>
      <text x="56" y="151" fill="#f1f5f9" font-size="11" font-weight="bold">②実効速度：100Mbps × 0.8 ＝ 80Mbps</text>
      <text x="56" y="166" fill="#94a3b8" font-size="10">　　（回線が出せる速さの80%しか使えない）</text>
      <rect x="14" y="180" width="572" height="40" rx="7" fill="#0f2942" stroke="#ffb020" stroke-width="1.5"/>
      <circle cx="34" cy="200" r="11" fill="#ffb020"/>
      <text x="34" y="205" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">3</text>
      <text x="56" y="197" fill="#f1f5f9" font-size="11" font-weight="bold">③時間 ＝ データ量 ÷ 速度 ＝ 640 ÷ 80</text>
      <text x="56" y="212" fill="#94a3b8" font-size="10">　　＝ 8秒</text>
      <rect x="14" y="228" width="572" height="32" rx="7" fill="#062e24" stroke="#00e699" stroke-width="1.5"/>
      <text x="300" y="249" fill="#6ee7b7" font-size="12" font-weight="bold" text-anchor="middle">答え：8秒</text>
      <rect x="14" y="266" width="572" height="30" rx="7" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.5"/>
      <text x="300" y="286" fill="#ff8da1" font-size="11" font-weight="bold" text-anchor="middle">罠：×8忘れ → 1秒／効率を掛け忘れ → 6.4秒（640÷100）</text>
    </svg>`,
  points: ["通信時間は<b>「データ量(bit) ÷ 実効速度(bps)」</b>の1本勝負","<b>MB(Byte)とMbps(bit)</b>は単位が別物。まずbitに揃える","「実効速度は〇%」とあれば<b>先に速度へ掛けて</b>から割る"],
  note: "MB・Mbit・Mbps の M は同じ100万倍。MB → Mbit は「×8」だけ！"
});

/* ===== q1-03：本番ではこう問われる（追加スライド） ===== */
window.INFO_SLIDES['q1-03'].push({
  tag: 'SLIDE 6/6 // 本番ではこう問われる',
  title: "【本番ではこう問われる】2進 → 10進 → 16進の三点検算",
  svg: `<svg viewBox="0 0 600 306" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="306" rx="12" fill="#071122"/>
      <rect x="14" y="10" width="572" height="68" rx="8" fill="#0f1d36" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="28" y="28" fill="#38bdf8" font-size="10" font-weight="bold">🎯 出題パターン</text>
      <text x="28" y="47" fill="#f1f5f9" font-size="12" font-weight="bold">2進数 10110110 を10進数で表すと？</text>
      <text x="28" y="65" fill="#f1f5f9" font-size="12" font-weight="bold">（検算に16進数を使ってよい）</text>
      <rect x="14" y="88" width="572" height="40" rx="7" fill="#0f2942" stroke="#38bdf8" stroke-width="1.5"/>
      <circle cx="34" cy="108" r="11" fill="#38bdf8"/>
      <text x="34" y="113" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">1</text>
      <text x="56" y="105" fill="#f1f5f9" font-size="11" font-weight="bold">①重みを書く： 128 64 32 16 8 4 2 1</text>
      <text x="56" y="120" fill="#94a3b8" font-size="10">　　（試験開始直後に余白へ書く！）</text>
      <rect x="14" y="134" width="572" height="40" rx="7" fill="#0f2942" stroke="#00e699" stroke-width="1.5"/>
      <circle cx="34" cy="154" r="11" fill="#00e699"/>
      <text x="34" y="159" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">2</text>
      <text x="56" y="151" fill="#f1f5f9" font-size="11" font-weight="bold">②1のビットの重みだけ足す</text>
      <text x="56" y="166" fill="#94a3b8" font-size="10">　　128 ＋ 32 ＋ 16 ＋ 4 ＋ 2 ＝ 182</text>
      <rect x="14" y="180" width="572" height="40" rx="7" fill="#0f2942" stroke="#ffb020" stroke-width="1.5"/>
      <circle cx="34" cy="200" r="11" fill="#ffb020"/>
      <text x="34" y="205" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">3</text>
      <text x="56" y="197" fill="#f1f5f9" font-size="11" font-weight="bold">③検算：右から4桁ずつ 1011｜0110 ＝ 16進 B6</text>
      <text x="56" y="212" fill="#94a3b8" font-size="10">　　B6 ＝ 11×16 ＋ 6 ＝ 182 で一致</text>
      <rect x="14" y="228" width="572" height="32" rx="7" fill="#062e24" stroke="#00e699" stroke-width="1.5"/>
      <text x="300" y="249" fill="#6ee7b7" font-size="12" font-weight="bold" text-anchor="middle">答え：182</text>
      <rect x="14" y="266" width="572" height="30" rx="7" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.5"/>
      <text x="300" y="286" fill="#ff8da1" font-size="11" font-weight="bold" text-anchor="middle">罠：桁を左から区切る／重みを 1,2,4,… と左から振る</text>
    </svg>`,
  points: ["10進化は<b>「重みの足し算」</b>。重みは右から 1,2,4,8,16,…","16進は<b>右から4桁</b>で区切る（A＝10 … F＝15）","2通りの方法で答えが一致すれば<b>検算完了</b>"],
  note: "1ビット増えるごとに重みは2倍。8ビットで表せる値は 0〜255（256通り）！"
});

/* ===== q1-04：本番ではこう問われる（追加スライド） ===== */
window.INFO_SLIDES['q1-04'].push({
  tag: 'SLIDE 6/6 // 本番ではこう問われる',
  title: "【本番ではこう問われる】音のデータ量：4つ掛けて ÷8",
  svg: `<svg viewBox="0 0 600 306" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="306" rx="12" fill="#071122"/>
      <rect x="14" y="10" width="572" height="68" rx="8" fill="#0f1d36" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="28" y="28" fill="#38bdf8" font-size="10" font-weight="bold">🎯 出題パターン</text>
      <text x="28" y="47" fill="#f1f5f9" font-size="12" font-weight="bold">標本化周波数8kHz、量子化ビット数8ビット、</text>
      <text x="28" y="65" fill="#f1f5f9" font-size="12" font-weight="bold">モノラルで10秒録音したときのデータ量は？</text>
      <rect x="14" y="88" width="572" height="40" rx="7" fill="#0f2942" stroke="#38bdf8" stroke-width="1.5"/>
      <circle cx="34" cy="108" r="11" fill="#38bdf8"/>
      <text x="34" y="113" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">1</text>
      <text x="56" y="105" fill="#f1f5f9" font-size="11" font-weight="bold">①4つ掛ける：8000 × 8 × 1 × 10 ＝ 640000bit</text>
      <text x="56" y="120" fill="#94a3b8" font-size="10">　　（周波数 × ビット数 × チャンネル数 × 秒数）</text>
      <rect x="14" y="134" width="572" height="40" rx="7" fill="#0f2942" stroke="#00e699" stroke-width="1.5"/>
      <circle cx="34" cy="154" r="11" fill="#00e699"/>
      <text x="34" y="159" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">2</text>
      <text x="56" y="151" fill="#f1f5f9" font-size="11" font-weight="bold">②Byteにする：640000 ÷ 8 ＝ 80000Byte</text>
      <text x="56" y="166" fill="#94a3b8" font-size="10">　　（最後に÷8）</text>
      <rect x="14" y="180" width="572" height="40" rx="7" fill="#0f2942" stroke="#ffb020" stroke-width="1.5"/>
      <circle cx="34" cy="200" r="11" fill="#ffb020"/>
      <text x="34" y="205" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">3</text>
      <text x="56" y="197" fill="#f1f5f9" font-size="11" font-weight="bold">③単位換算：80000Byte ＝ 80kB</text>
      <text x="56" y="212" fill="#94a3b8" font-size="10">　　（1kB＝1000Byte として計算）</text>
      <rect x="14" y="228" width="572" height="32" rx="7" fill="#062e24" stroke="#00e699" stroke-width="1.5"/>
      <text x="300" y="249" fill="#6ee7b7" font-size="12" font-weight="bold" text-anchor="middle">答え：80kB（ステレオなら2倍で160kB）</text>
      <rect x="14" y="266" width="572" height="30" rx="7" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.5"/>
      <text x="300" y="286" fill="#ff8da1" font-size="11" font-weight="bold" text-anchor="middle">罠：÷8を忘れて640kBにする／kHzを1000倍し忘れる</text>
    </svg>`,
  points: ["音のデータ量＝<b>周波数 × ビット数 × チャンネル数 × 秒数 ÷ 8</b>","標本化は「時間を刻む」、量子化は「大きさを刻む」。<b>ビットを1つ増やすと段階は2倍</b>","文字化けは<b>符号化と復号の文字コードが違う</b>ときに起きる"],
  note: "1kB＝1000B か 1024B かは問題文の指定に従う（指定がなければ問題文の注を確認）！"
});

/* ===== q1-05：本番ではこう問われる（追加スライド） ===== */
window.INFO_SLIDES['q1-05'].push({
  tag: 'SLIDE 6/6 // 本番ではこう問われる',
  title: "【本番ではこう問われる】ランレングス圧縮は「縮む／増える」の判定",
  svg: `<svg viewBox="0 0 600 306" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="306" rx="12" fill="#071122"/>
      <rect x="14" y="10" width="572" height="68" rx="8" fill="#0f1d36" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="28" y="28" fill="#38bdf8" font-size="10" font-weight="bold">🎯 出題パターン</text>
      <text x="28" y="47" fill="#f1f5f9" font-size="12" font-weight="bold">文字列「AAAABBBCCD」をランレングス圧縮し、</text>
      <text x="28" y="65" fill="#f1f5f9" font-size="12" font-weight="bold">「文字＋連続数」で表す。圧縮後の文字数は？</text>
      <rect x="14" y="88" width="572" height="40" rx="7" fill="#0f2942" stroke="#38bdf8" stroke-width="1.5"/>
      <circle cx="34" cy="108" r="11" fill="#38bdf8"/>
      <text x="34" y="113" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">1</text>
      <text x="56" y="105" fill="#f1f5f9" font-size="11" font-weight="bold">①同じ文字の連続をまとめる</text>
      <text x="56" y="120" fill="#94a3b8" font-size="10">　　AAAA｜BBB｜CC｜D</text>
      <rect x="14" y="134" width="572" height="40" rx="7" fill="#0f2942" stroke="#00e699" stroke-width="1.5"/>
      <circle cx="34" cy="154" r="11" fill="#00e699"/>
      <text x="34" y="159" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">2</text>
      <text x="56" y="151" fill="#f1f5f9" font-size="11" font-weight="bold">②「文字＋回数」で書く：A4B3C2D1</text>
      <text x="56" y="166" fill="#94a3b8" font-size="10">　　（Dは1回でも「D1」と書く約束）</text>
      <rect x="14" y="180" width="572" height="40" rx="7" fill="#0f2942" stroke="#ffb020" stroke-width="1.5"/>
      <circle cx="34" cy="200" r="11" fill="#ffb020"/>
      <text x="34" y="205" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">3</text>
      <text x="56" y="197" fill="#f1f5f9" font-size="11" font-weight="bold">③長さを比べる：元10文字 → 圧縮後8文字</text>
      <text x="56" y="212" fill="#94a3b8" font-size="10">　　（連続が少ないと逆に長くなる）</text>
      <rect x="14" y="228" width="572" height="32" rx="7" fill="#062e24" stroke="#00e699" stroke-width="1.5"/>
      <text x="300" y="249" fill="#6ee7b7" font-size="12" font-weight="bold" text-anchor="middle">答え：A4B3C2D1（8文字）</text>
      <rect x="14" y="266" width="572" height="30" rx="7" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.5"/>
      <text x="300" y="286" fill="#ff8da1" font-size="11" font-weight="bold" text-anchor="middle">罠：ABCD は A1B1C1D1 で 4文字 → 8文字に増える！</text>
    </svg>`,
  points: ["ランレングスは<b>同じ値が続くデータ（単色の多い画像など）に強い</b>","ランレングスは<b>可逆圧縮</b>（元に完全に戻る）。JPEGなどは非可逆","1ビットのパリティは<b>奇数個</b>の誤りを検出できるが、訂正はできない"],
  note: "連続が少ないデータほど効かない。「向き・不向き」を問う選択肢が出やすい！"
});
