window.INFO_SLIDES = window.INFO_SLIDES || {};

/* ===== 第1章：コンピュータの仕組み（5枚） ===== */
window.INFO_SLIDES['q1-01'] = [
  {
    tag: 'SLIDE 1/5 // 仕組みの全体像',
    title: '五大装置とCPU：データの流れと命令の流れ',
    svg: `<svg viewBox="0 0 600 210" xmlns="http://www.w3.org/2000/svg">
      <rect x="18" y="75" width="100" height="54" rx="8" fill="#0f2942" stroke="#38bdf8" stroke-width="2"/>
      <text x="68" y="100" fill="#e0f2fe" font-size="14" font-weight="bold" text-anchor="middle">入力装置</text>
      <text x="68" y="118" fill="#94a3b8" font-size="10.5" text-anchor="middle">キーボード・センサ</text>
      <rect x="175" y="20" width="150" height="58" rx="8" fill="#0f2942" stroke="#00e699" stroke-width="2"/>
      <text x="250" y="45" fill="#6ee7b7" font-size="14" font-weight="bold" text-anchor="middle">主記憶装置(RAM)</text>
      <text x="250" y="64" fill="#94a3b8" font-size="12" text-anchor="middle">プログラム＋データを置く</text>
      <rect x="160" y="115" width="280" height="78" rx="10" fill="rgba(192,132,252,0.1)" stroke="#c084fc" stroke-width="2" stroke-dasharray="5,4"/>
      <text x="300" y="133" fill="#c084fc" font-size="13.5" font-weight="bold" text-anchor="middle">CPU（中央処理装置）</text>
      <rect x="175" y="142" width="115" height="40" rx="6" fill="#1e1b4b" stroke="#c084fc"/>
      <text x="232" y="166" fill="#f3e8ff" font-size="13.5" font-weight="bold" text-anchor="middle">演算装置</text>
      <rect x="310" y="142" width="115" height="40" rx="6" fill="#1e1b4b" stroke="#ffb020"/>
      <text x="367" y="166" fill="#fde68a" font-size="13.5" font-weight="bold" text-anchor="middle">制御装置</text>
      <rect x="480" y="75" width="102" height="54" rx="8" fill="#0f2942" stroke="#38bdf8" stroke-width="2"/>
      <text x="531" y="100" fill="#e0f2fe" font-size="14" font-weight="bold" text-anchor="middle">出力装置</text>
      <text x="531" y="118" fill="#94a3b8" font-size="12" text-anchor="middle">画面・スピーカー</text>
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
    tag: 'SLIDE 2/5 // 2026本試 正答率28%',
    title: '主記憶(RAM) vs 補助記憶(SSD/HDD) の決定的な違い',
    svg: `<svg viewBox="0 0 600 185" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="18" width="265" height="150" rx="10" fill="#0c2438" stroke="#00e5ff" stroke-width="2"/>
      <text x="152" y="44" fill="#00e5ff" font-size="15" font-weight="bold" text-anchor="middle">主記憶装置（作業机 / RAM）</text>
      <text x="36" y="74" fill="#f1f5f9" font-size="13.5">・読み書き：<tspan fill="#6ee7b7" font-weight="bold">超高速</tspan></text>
      <text x="36" y="100" fill="#f1f5f9" font-size="13.5">・電源OFF：<tspan fill="#ff4d6d" font-weight="bold">消える（揮発性）</tspan></text>
      <text x="36" y="126" fill="#f1f5f9" font-size="13.5">・用途：実行中の作業場所</text>
      <text x="36" y="152" fill="#94a3b8" font-size="13.5">※メモリ8GB → 同時起動の快適さ</text>
      <rect x="315" y="18" width="265" height="150" rx="10" fill="#171e2e" stroke="#ffb020" stroke-width="2"/>
      <text x="447" y="44" fill="#ffb020" font-size="15" font-weight="bold" text-anchor="middle">補助記憶装置（本棚 / SSD・HDD）</text>
      <text x="331" y="74" fill="#f1f5f9" font-size="13.5">・読み書き：<tspan fill="#fca5a5" font-weight="bold">遅い</tspan>（SSD＞HDD）</text>
      <text x="331" y="100" fill="#f1f5f9" font-size="13.5">・電源OFF：<tspan fill="#6ee7b7" font-weight="bold">残る（不揮発性）</tspan></text>
      <text x="331" y="126" fill="#f1f5f9" font-size="13.5">・用途：長期保存・アプリ保管</text>
      <text x="331" y="152" fill="#94a3b8" font-size="13.5">※USBメモリも「不揮発性の補助記憶」</text>
    </svg>`,
    points: ['アプリ起動時は<b>補助記憶 → 主記憶へロード</b>してからCPUが実行する', '未保存文書が電源断で消えるのは、まだ主記憶(RAM)上にあるから'],
    note: '「CPUが補助記憶から直接命令を実行する」は共テ定番の誤文！'
  },
  {
    tag: 'SLIDE 3/5 // 記憶階層ピラミッド',
    title: 'なぜ記憶装置を4段階に分けるのか？（速さ vs 容量）',
    svg: `<svg viewBox="0 0 600 190" xmlns="http://www.w3.org/2000/svg">
      <polygon points="300,14 235,52 365,52" fill="#7c3aed" stroke="#c084fc"/>
      <text x="300" y="42" fill="#fff" font-size="13.5" font-weight="bold" text-anchor="middle">レジスタ (CPU内)</text>
      <polygon points="232,56 368,56 410,94 190,94" fill="#0369a1" stroke="#38bdf8"/>
      <text x="300" y="80" fill="#fff" font-size="13.5" font-weight="bold" text-anchor="middle">キャッシュメモリ（よく使う写し）</text>
      <polygon points="186,98 414,98 456,136 144,136" fill="#047857" stroke="#00e699"/>
      <text x="300" y="122" fill="#fff" font-size="13.5" font-weight="bold" text-anchor="middle">主記憶装置（RAM）</text>
      <polygon points="140,140 460,140 505,178 95,178" fill="#334155" stroke="#94a3b8"/>
      <text x="300" y="164" fill="#f8fafc" font-size="13.5" font-weight="bold" text-anchor="middle">補助記憶装置（SSD / HDD）</text>
      <text x="54" y="45" fill="#00e5ff" font-size="13.5" font-weight="bold">▲ 速い・高価</text>
      <text x="54" y="165" fill="#ffb020" font-size="13.5" font-weight="bold">▼ 大容量・安価</text>
    </svg>`,
    points: ['CPUはまず最速の<b>キャッシュメモリ</b>を探し、無ければ主記憶から読み込む', '主記憶が不足すると遅い補助記憶と入れ替えが発生し、動作が重くなる'],
    note: 'ROMは読み出し専用＆不揮発性（起動時の基本プログラムを保持）。'
  },
  {
    tag: 'SLIDE 4/5 // 命令実行サイクル',
    title: 'プログラム内蔵方式（ノイマン型）とクロック周波数',
    svg: `<svg viewBox="0 0 600 155" xmlns="http://www.w3.org/2000/svg">
      <rect x="24" y="42" width="155" height="68" rx="10" fill="#0f2942" stroke="#00e5ff" stroke-width="2"/>
      <text x="101" y="70" fill="#00e5ff" font-size="14" font-weight="bold" text-anchor="middle">① 取り出し</text>
      <text x="101" y="92" fill="#cbd5e1" font-size="13.5" text-anchor="middle">PC(番地)の命令を読む</text>
      <text x="200" y="82" fill="#00e5ff" font-size="22" font-weight="bold">→</text>
      <rect x="225" y="42" width="155" height="68" rx="10" fill="#1e1b4b" stroke="#c084fc" stroke-width="2"/>
      <text x="302" y="70" fill="#c084fc" font-size="14" font-weight="bold" text-anchor="middle">② 解読</text>
      <text x="302" y="92" fill="#cbd5e1" font-size="13.5" text-anchor="middle">制御装置が意味を解く</text>
      <text x="401" y="82" fill="#c084fc" font-size="22" font-weight="bold">→</text>
      <rect x="426" y="42" width="150" height="68" rx="10" fill="#064e3b" stroke="#00e699" stroke-width="2"/>
      <text x="501" y="70" fill="#6ee7b7" font-size="14" font-weight="bold" text-anchor="middle">③ 実行</text>
      <text x="501" y="92" fill="#cbd5e1" font-size="13.5" text-anchor="middle">演算装置が計算・書込</text>
    </svg>`,
    points: ['命令もデータも同じ主記憶(RAM)に置く方式＝<b>プログラム内蔵方式</b>', 'CPUが直接実行できるのは2進数の<b>機械語</b>', '3GHz＝1秒間に30億回のクロック（合図）'],
    note: '「クロック周波数が2倍なら処理時間は必ず半分」は言い過ぎ（コア数やキャッシュも影響）！'
  },
  {
    tag: 'SLIDE 5/5 // 共テ実戦チェック',
    title: '第1章の鉄板ひっかけ3選',
    svg: `<svg viewBox="0 0 600 244" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e699"/></marker><marker id="m-amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ffb020"/></marker><marker id="m-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ff4d6d"/></marker><marker id="m-cy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e5ff"/></marker><marker id="m-mut" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#94a3b8"/></marker><marker id="m-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#c084fc"/></marker></defs><rect x="14" y="10" width="270" height="86" rx="8" fill="#06283d" stroke="#00e5ff" stroke-width="2"/><text x="149" y="36" fill="#00e5ff" font-size="15" font-weight="bold" text-anchor="middle">🪑 作業机 ＝ 主記憶(RAM)</text><text x="149" y="60" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="middle">速い・狭い・電源OFFで消える</text><text x="149" y="80" fill="#94a3b8" font-size="13.5" font-weight="normal" text-anchor="middle">実行中のプログラムを広げる場所</text><rect x="14" y="140" width="270" height="86" rx="8" fill="#062e24" stroke="#00e699" stroke-width="2"/><text x="149" y="166" fill="#00e699" font-size="15" font-weight="bold" text-anchor="middle">📚 本棚 ＝ 補助記憶(SSD/HDD)</text><text x="149" y="190" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="middle">遅い・広い・電源OFFでも残る</text><text x="149" y="210" fill="#94a3b8" font-size="13.5" font-weight="normal" text-anchor="middle">長期保存はこっち</text><line x1="70" y1="140" x2="70" y2="98" stroke="#ffb020" stroke-width="3" marker-end="url(#m-amb)"/><text x="86" y="124" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="start">ロード(読み込み)して実行</text><rect x="300" y="10" width="286" height="68" rx="8" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.6"/><text x="443" y="34" fill="#f1f5f9" font-size="14" font-weight="bold" text-anchor="middle">❌ 主記憶は電源OFFでも残る</text><text x="443" y="58" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">逆！残るのは補助記憶</text><rect x="300" y="88" width="286" height="68" rx="8" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.6"/><text x="443" y="112" fill="#f1f5f9" font-size="14" font-weight="bold" text-anchor="middle">❌ クロック2倍→必ず半分の時間</text><text x="443" y="136" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">言い過ぎ！コア数・キャッシュも影響</text><rect x="300" y="166" width="286" height="68" rx="8" fill="#062e24" stroke="#00e699" stroke-width="1.6"/><text x="443" y="190" fill="#f1f5f9" font-size="14" font-weight="bold" text-anchor="middle">⭕ 主記憶に読み込んで実行</text><text x="443" y="214" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">中身を変えれば別の働き(内蔵方式)</text></svg>`,
    points: ['❌ 「主記憶装置は電源を切ってもデータが残り、長期保存に使う」→ <b>逆！それは補助記憶</b>', '❌ 「クロック周波数が2倍になれば、どんな処理も必ず半分の時間で終わる」→ <b>言い過ぎ！</b>', '⭕ 「プログラムを主記憶に読み込んで実行するため、プログラムを変えれば別の働きをする」→ <b>正解！</b>'],
    note: '迷ったら「作業机(RAM)と本棚(SSD)」の図を頭に浮かべよう！'
  }
];

/* ===== 第2章：ネットワーク・メール・通信時間（5枚） ===== */
window.INFO_SLIDES['q1-02'] = [
  {
    tag: 'SLIDE 1/5 // 機器とパケット交換',
    title: 'ルータ・スイッチ・AP と パケット交換の仕組み',
    svg: `<svg viewBox="0 0 600 175" xmlns="http://www.w3.org/2000/svg">
      <rect x="18" y="30" width="110" height="46" rx="8" fill="#0f2942" stroke="#38bdf8"/>
      <text x="73" y="57" fill="#e0f2fe" font-size="13.5" font-weight="bold" text-anchor="middle">スマホ(Wi-Fi)</text>
      <rect x="18" y="100" width="110" height="46" rx="8" fill="#0f2942" stroke="#38bdf8"/>
      <text x="73" y="127" fill="#e0f2fe" font-size="13.5" font-weight="bold" text-anchor="middle">PC(有線)</text>
      <rect x="175" y="30" width="115" height="46" rx="8" fill="#1e293b" stroke="#00e699"/>
      <text x="232" y="57" fill="#6ee7b7" font-size="13.5" font-weight="bold" text-anchor="middle">AP(無線電波)</text>
      <rect x="175" y="100" width="115" height="46" rx="8" fill="#1e293b" stroke="#00e699"/>
      <text x="232" y="127" fill="#6ee7b7" font-size="13.5" font-weight="bold" text-anchor="middle">スイッチ(LAN)</text>
      <rect x="345" y="64" width="110" height="52" rx="8" fill="#312e81" stroke="#c084fc" stroke-width="2"/>
      <text x="400" y="88" fill="#f3e8ff" font-size="13.5" font-weight="bold" text-anchor="middle">ルータ</text>
      <text x="400" y="106" fill="#cbd5e1" font-size="13.5" text-anchor="middle">経路選択(NAT)</text>
      <rect x="490" y="64" width="94" height="52" rx="8" fill="#0c2438" stroke="#ffb020"/>
      <text x="537" y="94" fill="#fde68a" font-size="12.5" font-weight="bold" text-anchor="middle">インターネット</text>
      <path d="M128 53 L175 53 M128 123 L175 123 M290 53 L345 84 M290 123 L345 96 M455 90 L490 90" stroke="#38bdf8" stroke-width="2"/>
    </svg>`,
    points: ['<b>パケット交換</b>：小分け＋ヘッダ（宛先IP・番号）で送信 → 回線効率◎・障害に強い', 'ただし混雑で遅れたり、別経路を通って<b>到着順が入れ替わる</b>ことがある（TCPが並べ替え＆再送）'],
    note: '「パケットは必ず送った順に届く」は誤り！'
  },
  {
    tag: 'SLIDE 2/5 // TCP/IP 4階層とアドレス',
    title: 'IPアドレス（住所）・ポート番号（部屋）・MAC（機器固有）',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg">
      <rect x="30" y="14" width="540" height="34" rx="6" fill="#0c2438" stroke="#00e5ff"/>
      <text x="48" y="36" fill="#00e5ff" font-size="13.5" font-weight="bold">④ アプリケーション層</text>
      <text x="230" y="36" fill="#e2e8f0" font-size="13.5">HTTP / HTTPS(443) / SMTP(25) / POP / IMAP / DNS</text>
      <rect x="30" y="54" width="540" height="34" rx="6" fill="#064e3b" stroke="#00e699"/>
      <text x="48" y="76" fill="#6ee7b7" font-size="13.5" font-weight="bold">③ トランスポート層</text>
      <text x="230" y="76" fill="#e2e8f0" font-size="13.5">TCP(確実・再送) / UDP(高速・通話) ・ ポート番号</text>
      <rect x="30" y="94" width="540" height="34" rx="6" fill="#2e1065" stroke="#c084fc"/>
      <text x="48" y="116" fill="#d8b4fe" font-size="13.5" font-weight="bold">② インターネット層</text>
      <text x="230" y="116" fill="#e2e8f0" font-size="13.5">IP（IPv4:32bit＝約43億個 → IPv6:128bit＝2^128個）</text>
      <rect x="30" y="134" width="540" height="34" rx="6" fill="#1e293b" stroke="#ffb020"/>
      <text x="48" y="156" fill="#fde68a" font-size="13.5" font-weight="bold">① ネットワークIF層</text>
      <text x="230" y="156" fill="#e2e8f0" font-size="13.5">Ethernet / Wi-Fi ・ MACアドレス（同一LAN内）</text>
    </svg>`,
    points: ['送信側は<b>上から順にヘッダを付け</b>、受信側は<b>下から順に外す</b>', 'LAN内のプライベートIPはルータの<b>NAT</b>でグローバルIPへ変換して外へ出る', '<b>DHCP</b>がIPアドレスを自動割当、<b>DNS</b>がドメイン名→IPを名前解決'],
    note: 'IPv6の個数はIPv4の「4倍」ではなく「2^32を4回掛けた数（2^128）」！'
  },
  {
    tag: 'SLIDE 3/5 // 2026本試 正答率10%の核心！',
    title: 'メール宛先エラー：誰が何を知っているかで100%解ける',
    svg: `<svg viewBox="0 0 600 185" xmlns="http://www.w3.org/2000/svg">
      <rect x="18" y="25" width="115" height="50" rx="8" fill="#0f2942" stroke="#38bdf8"/>
      <text x="75" y="54" fill="#fff" font-size="13.5" font-weight="bold" text-anchor="middle">送信者</text>
      <rect x="185" y="25" width="145" height="50" rx="8" fill="#3b0764" stroke="#c084fc" stroke-width="2"/>
      <text x="257" y="48" fill="#f3e8ff" font-size="13.5" font-weight="bold" text-anchor="middle">送信側サーバ</text>
      <text x="257" y="65" fill="#cbd5e1" font-size="12.5" text-anchor="middle">DNSで@後ろを検索</text>
      <rect x="385" y="25" width="145" height="50" rx="8" fill="#064e3b" stroke="#00e699" stroke-width="2"/>
      <text x="457" y="48" fill="#d1fae5" font-size="13.5" font-weight="bold" text-anchor="middle">受信側サーバ</text>
      <text x="457" y="65" fill="#cbd5e1" font-size="12.5" text-anchor="middle">@前のユーザを確認</text>
      <path d="M133 50 L185 50 M330 50 L385 50" stroke="#38bdf8" stroke-width="2"/>
      <rect x="20" y="102" width="175" height="66" rx="8" fill="rgba(255,77,109,0.14)" stroke="#ff4d6d"/>
      <text x="107" y="124" fill="#fda4af" font-size="13.5" font-weight="bold" text-anchor="middle">① @後ろ(ドメイン)不在</text>
      <text x="107" y="148" fill="#fff" font-size="13.5" text-anchor="middle">→ 送信側サーバがエラー</text>
      <rect x="212" y="102" width="175" height="66" rx="8" fill="rgba(255,176,32,0.14)" stroke="#ffb020"/>
      <text x="299" y="124" fill="#fde68a" font-size="13.5" font-weight="bold" text-anchor="middle">② @前(ユーザ名)不在</text>
      <text x="299" y="148" fill="#fff" font-size="13.5" text-anchor="middle">→ 受信側サーバがエラー</text>
      <rect x="404" y="102" width="176" height="66" rx="8" fill="rgba(56,189,248,0.14)" stroke="#38bdf8"/>
      <text x="492" y="124" fill="#7dd3fc" font-size="13.5" font-weight="bold" text-anchor="middle">③ 実在する別人の宛先</text>
      <text x="492" y="148" fill="#fff" font-size="13.5" text-anchor="middle">→ エラーなしで誤送信！</text>
    </svg>`,
    points: ['送信＝<b>SMTP</b>、受信＝<b>POP</b>（端末へDL）または<b>IMAP</b>（サーバ上管理・複数端末同期◎）', '一斉送信で互いのアドレスを隠すには<b>BCC</b>を使う（ToとCCは全員に見える）'],
    note: '受信者のスマホ電源が切れていても、受信側サーバのメールボックスには届く！'
  },
  {
    tag: 'SLIDE 4/5 // 計算の鉄則',
    title: '通信時間計算：Byte→bitの「×8」と伝送効率',
    svg: `<svg viewBox="0 0 600 140" xmlns="http://www.w3.org/2000/svg">
      <rect x="22" y="22" width="175" height="92" rx="10" fill="#0c2438" stroke="#00e5ff" stroke-width="2"/>
      <text x="109" y="48" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">① データ量を bit に！</text>
      <text x="109" y="76" fill="#fff" font-size="16" font-weight="bold" text-anchor="middle">60 MB × 8</text>
      <text x="109" y="100" fill="#6ee7b7" font-size="14" font-weight="bold" text-anchor="middle">= 480 Mbit</text>
      <text x="215" y="75" fill="#fff" font-size="22" font-weight="bold">÷</text>
      <rect x="242" y="22" width="190" height="92" rx="10" fill="#1e1b4b" stroke="#ffb020" stroke-width="2"/>
      <text x="337" y="48" fill="#fde68a" font-size="13.5" font-weight="bold" text-anchor="middle">② 実効速度（効率を掛ける）</text>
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
    tag: 'SLIDE 5/5 // サブネット＆無線LAN',
    title: 'ホスト部の台数計算と無線LANの守備範囲',
    svg: `<svg viewBox="0 0 600 282" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e699"/></marker><marker id="m-amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ffb020"/></marker><marker id="m-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ff4d6d"/></marker><marker id="m-cy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e5ff"/></marker><marker id="m-mut" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#94a3b8"/></marker><marker id="m-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#c084fc"/></marker></defs><text x="20" y="22" fill="#94a3b8" font-size="14" font-weight="bold" text-anchor="start">IPアドレス(32ビット)</text><rect x="20" y="32" width="420" height="46" rx="8" fill="#06283d" stroke="#00e5ff" stroke-width="2"/><text x="230" y="60" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">ネット部 24bit (255.255.255.0 の「1」の部分)</text><rect x="444" y="32" width="136" height="46" rx="8" fill="#2b1d06" stroke="#ffb020" stroke-width="2"/><text x="512" y="60" fill="#ffb020" font-size="14" font-weight="bold" text-anchor="middle">ホスト部 8bit</text><line x1="512" y1="80" x2="512" y2="104" stroke="#ffb020" stroke-width="2.5" marker-end="url(#m-amb)"/><rect x="380" y="106" width="200" height="40" rx="8" fill="#2b1d06" stroke="#ffb020" stroke-width="2"/><text x="480" y="132" fill="#ffb020" font-size="16" font-weight="bold" text-anchor="middle">2⁸ − 2 ＝ 254台</text><text x="20" y="106" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="start">引く2つ：</text><text x="20" y="128" fill="#94a3b8" font-size="13.5" font-weight="normal" text-anchor="start">全部0 ＝ ネットワーク自体</text><text x="20" y="148" fill="#94a3b8" font-size="13.5" font-weight="normal" text-anchor="start">全部1 ＝ 一斉送信(ブロードキャスト)</text><line x1="20" y1="166" x2="580" y2="166" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/><rect x="20" y="190" width="100" height="46" rx="8" fill="#06283d" stroke="#00e5ff" stroke-width="1.6"/><text x="70" y="218" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">📱 端末</text><rect x="210" y="190" width="110" height="46" rx="8" fill="#062e24" stroke="#00e699" stroke-width="1.6"/><text x="265" y="218" fill="#00e699" font-size="15" font-weight="bold" text-anchor="middle">AP</text><rect x="460" y="190" width="110" height="46" rx="8" fill="#1e1b4b" stroke="#c084fc" stroke-width="1.6"/><text x="515" y="218" fill="#c084fc" font-size="15" font-weight="bold" text-anchor="middle">🌐 サーバ</text><path d="M120,213 Q140,193 160,213 T200,213" fill="none" stroke="#ffb020" stroke-width="3" marker-end="url(#m-amb)"/><text x="160" y="184" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">🔒 電波を暗号化</text><line x1="320" y1="213" x2="458" y2="213" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#m-mut)"/><text x="390" y="184" fill="#94a3b8" font-size="13.5" font-weight="normal" text-anchor="middle">その先は HTTPS で守る</text><path d="M24,246 L24,254 L206,254 L206,246" fill="none" stroke="#ffb020" stroke-width="2"/><text x="115" y="274" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">WPA2/WPA3の守備範囲はここだけ</text><text x="430" y="262" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="start">WEPは解読されるのでNG</text></svg>`,
    points: ['<b>最大接続台数</b>＝2^(ホスト部のビット数) − 2（全0のネットワーク自体と全1の一斉送信を引く）', '例：サブネット255.255.255.0（先頭24bitがネット部）→ ホスト8bit → 256 − 2 ＝ <b>254台</b>', '無線LANの暗号化（WPA2/WPA3）が守るのは<b>端末〜アクセスポイント間の電波だけ</b>（その先はHTTPSで守る）'],
    note: 'WEPは短時間で解読されるため使用NG！'
  }
];

/* ===== 第3章：2進・16進・2の補数・誤差（5枚） ===== */
window.INFO_SLIDES['q1-03'] = [
  {
    tag: 'SLIDE 1/5 // ビットと重み',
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
    tag: 'SLIDE 2/5 // 16進数と4桁区切り',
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
    tag: 'SLIDE 3/5 // 2026本試 正答率28%',
    title: '16進図案（クロスステッチ）は必ず「図に書き戻す」',
    svg: `<svg viewBox="0 0 600 262" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e699"/></marker><marker id="m-amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ffb020"/></marker><marker id="m-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ff4d6d"/></marker><marker id="m-cy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e5ff"/></marker><marker id="m-mut" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#94a3b8"/></marker><marker id="m-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#c084fc"/></marker></defs><text x="80" y="26" fill="#f1f5f9" font-size="14" font-weight="bold" text-anchor="middle">元の図</text><text x="80" y="46" fill="#ffb020" font-size="15" font-weight="bold" text-anchor="middle">8C8F</text><rect x="20" y="58" width="28" height="28" rx="3" fill="#00e5ff" stroke="#00e5ff" stroke-width="1"/><text x="34" y="78" fill="#06283d" font-size="14" font-weight="bold" text-anchor="middle">✕</text><rect x="50" y="58" width="28" height="28" rx="3" fill="#0f1d36" stroke="#00e5ff" stroke-width="1"/><rect x="80" y="58" width="28" height="28" rx="3" fill="#0f1d36" stroke="#00e5ff" stroke-width="1"/><rect x="110" y="58" width="28" height="28" rx="3" fill="#0f1d36" stroke="#00e5ff" stroke-width="1"/><text x="154" y="78" fill="#ffb020" font-size="16" font-weight="bold" text-anchor="middle">8</text><rect x="20" y="88" width="28" height="28" rx="3" fill="#00e5ff" stroke="#00e5ff" stroke-width="1"/><text x="34" y="108" fill="#06283d" font-size="14" font-weight="bold" text-anchor="middle">✕</text><rect x="50" y="88" width="28" height="28" rx="3" fill="#00e5ff" stroke="#00e5ff" stroke-width="1"/><text x="64" y="108" fill="#06283d" font-size="14" font-weight="bold" text-anchor="middle">✕</text><rect x="80" y="88" width="28" height="28" rx="3" fill="#0f1d36" stroke="#00e5ff" stroke-width="1"/><rect x="110" y="88" width="28" height="28" rx="3" fill="#0f1d36" stroke="#00e5ff" stroke-width="1"/><text x="154" y="108" fill="#ffb020" font-size="16" font-weight="bold" text-anchor="middle">C</text><rect x="20" y="118" width="28" height="28" rx="3" fill="#00e5ff" stroke="#00e5ff" stroke-width="1"/><text x="34" y="138" fill="#06283d" font-size="14" font-weight="bold" text-anchor="middle">✕</text><rect x="50" y="118" width="28" height="28" rx="3" fill="#0f1d36" stroke="#00e5ff" stroke-width="1"/><rect x="80" y="118" width="28" height="28" rx="3" fill="#0f1d36" stroke="#00e5ff" stroke-width="1"/><rect x="110" y="118" width="28" height="28" rx="3" fill="#0f1d36" stroke="#00e5ff" stroke-width="1"/><text x="154" y="138" fill="#ffb020" font-size="16" font-weight="bold" text-anchor="middle">8</text><rect x="20" y="148" width="28" height="28" rx="3" fill="#00e5ff" stroke="#00e5ff" stroke-width="1"/><text x="34" y="168" fill="#06283d" font-size="14" font-weight="bold" text-anchor="middle">✕</text><rect x="50" y="148" width="28" height="28" rx="3" fill="#00e5ff" stroke="#00e5ff" stroke-width="1"/><text x="64" y="168" fill="#06283d" font-size="14" font-weight="bold" text-anchor="middle">✕</text><rect x="80" y="148" width="28" height="28" rx="3" fill="#00e5ff" stroke="#00e5ff" stroke-width="1"/><text x="94" y="168" fill="#06283d" font-size="14" font-weight="bold" text-anchor="middle">✕</text><rect x="110" y="148" width="28" height="28" rx="3" fill="#00e5ff" stroke="#00e5ff" stroke-width="1"/><text x="124" y="168" fill="#06283d" font-size="14" font-weight="bold" text-anchor="middle">✕</text><text x="154" y="168" fill="#ffb020" font-size="16" font-weight="bold" text-anchor="middle">F</text><text x="300" y="26" fill="#00e699" font-size="14" font-weight="bold" text-anchor="middle">左右反転</text><text x="300" y="46" fill="#94a3b8" font-size="13.5" font-weight="normal" text-anchor="middle">各行の2進を逆順</text><rect x="240" y="58" width="28" height="28" rx="3" fill="#0f1d36" stroke="#00e5ff" stroke-width="1"/><rect x="270" y="58" width="28" height="28" rx="3" fill="#0f1d36" stroke="#00e5ff" stroke-width="1"/><rect x="300" y="58" width="28" height="28" rx="3" fill="#0f1d36" stroke="#00e5ff" stroke-width="1"/><rect x="330" y="58" width="28" height="28" rx="3" fill="#00e5ff" stroke="#00e5ff" stroke-width="1"/><text x="344" y="78" fill="#06283d" font-size="14" font-weight="bold" text-anchor="middle">✕</text><text x="374" y="78" fill="#ffb020" font-size="16" font-weight="bold" text-anchor="middle">1</text><rect x="240" y="88" width="28" height="28" rx="3" fill="#0f1d36" stroke="#00e5ff" stroke-width="1"/><rect x="270" y="88" width="28" height="28" rx="3" fill="#0f1d36" stroke="#00e5ff" stroke-width="1"/><rect x="300" y="88" width="28" height="28" rx="3" fill="#00e5ff" stroke="#00e5ff" stroke-width="1"/><text x="314" y="108" fill="#06283d" font-size="14" font-weight="bold" text-anchor="middle">✕</text><rect x="330" y="88" width="28" height="28" rx="3" fill="#00e5ff" stroke="#00e5ff" stroke-width="1"/><text x="344" y="108" fill="#06283d" font-size="14" font-weight="bold" text-anchor="middle">✕</text><text x="374" y="108" fill="#ffb020" font-size="16" font-weight="bold" text-anchor="middle">3</text><rect x="240" y="118" width="28" height="28" rx="3" fill="#0f1d36" stroke="#00e5ff" stroke-width="1"/><rect x="270" y="118" width="28" height="28" rx="3" fill="#0f1d36" stroke="#00e5ff" stroke-width="1"/><rect x="300" y="118" width="28" height="28" rx="3" fill="#0f1d36" stroke="#00e5ff" stroke-width="1"/><rect x="330" y="118" width="28" height="28" rx="3" fill="#00e5ff" stroke="#00e5ff" stroke-width="1"/><text x="344" y="138" fill="#06283d" font-size="14" font-weight="bold" text-anchor="middle">✕</text><text x="374" y="138" fill="#ffb020" font-size="16" font-weight="bold" text-anchor="middle">1</text><rect x="240" y="148" width="28" height="28" rx="3" fill="#00e5ff" stroke="#00e5ff" stroke-width="1"/><text x="254" y="168" fill="#06283d" font-size="14" font-weight="bold" text-anchor="middle">✕</text><rect x="270" y="148" width="28" height="28" rx="3" fill="#00e5ff" stroke="#00e5ff" stroke-width="1"/><text x="284" y="168" fill="#06283d" font-size="14" font-weight="bold" text-anchor="middle">✕</text><rect x="300" y="148" width="28" height="28" rx="3" fill="#00e5ff" stroke="#00e5ff" stroke-width="1"/><text x="314" y="168" fill="#06283d" font-size="14" font-weight="bold" text-anchor="middle">✕</text><rect x="330" y="148" width="28" height="28" rx="3" fill="#00e5ff" stroke="#00e5ff" stroke-width="1"/><text x="344" y="168" fill="#06283d" font-size="14" font-weight="bold" text-anchor="middle">✕</text><text x="374" y="168" fill="#ffb020" font-size="16" font-weight="bold" text-anchor="middle">F</text><text x="520" y="26" fill="#c084fc" font-size="14" font-weight="bold" text-anchor="middle">上下反転</text><text x="520" y="46" fill="#94a3b8" font-size="13.5" font-weight="normal" text-anchor="middle">16進の並びを逆順</text><rect x="460" y="58" width="28" height="28" rx="3" fill="#00e5ff" stroke="#00e5ff" stroke-width="1"/><text x="474" y="78" fill="#06283d" font-size="14" font-weight="bold" text-anchor="middle">✕</text><rect x="490" y="58" width="28" height="28" rx="3" fill="#00e5ff" stroke="#00e5ff" stroke-width="1"/><text x="504" y="78" fill="#06283d" font-size="14" font-weight="bold" text-anchor="middle">✕</text><rect x="520" y="58" width="28" height="28" rx="3" fill="#00e5ff" stroke="#00e5ff" stroke-width="1"/><text x="534" y="78" fill="#06283d" font-size="14" font-weight="bold" text-anchor="middle">✕</text><rect x="550" y="58" width="28" height="28" rx="3" fill="#00e5ff" stroke="#00e5ff" stroke-width="1"/><text x="564" y="78" fill="#06283d" font-size="14" font-weight="bold" text-anchor="middle">✕</text><text x="594" y="78" fill="#ffb020" font-size="16" font-weight="bold" text-anchor="middle">F</text><rect x="460" y="88" width="28" height="28" rx="3" fill="#00e5ff" stroke="#00e5ff" stroke-width="1"/><text x="474" y="108" fill="#06283d" font-size="14" font-weight="bold" text-anchor="middle">✕</text><rect x="490" y="88" width="28" height="28" rx="3" fill="#0f1d36" stroke="#00e5ff" stroke-width="1"/><rect x="520" y="88" width="28" height="28" rx="3" fill="#0f1d36" stroke="#00e5ff" stroke-width="1"/><rect x="550" y="88" width="28" height="28" rx="3" fill="#0f1d36" stroke="#00e5ff" stroke-width="1"/><text x="594" y="108" fill="#ffb020" font-size="16" font-weight="bold" text-anchor="middle">8</text><rect x="460" y="118" width="28" height="28" rx="3" fill="#00e5ff" stroke="#00e5ff" stroke-width="1"/><text x="474" y="138" fill="#06283d" font-size="14" font-weight="bold" text-anchor="middle">✕</text><rect x="490" y="118" width="28" height="28" rx="3" fill="#00e5ff" stroke="#00e5ff" stroke-width="1"/><text x="504" y="138" fill="#06283d" font-size="14" font-weight="bold" text-anchor="middle">✕</text><rect x="520" y="118" width="28" height="28" rx="3" fill="#0f1d36" stroke="#00e5ff" stroke-width="1"/><rect x="550" y="118" width="28" height="28" rx="3" fill="#0f1d36" stroke="#00e5ff" stroke-width="1"/><text x="594" y="138" fill="#ffb020" font-size="16" font-weight="bold" text-anchor="middle">C</text><rect x="460" y="148" width="28" height="28" rx="3" fill="#00e5ff" stroke="#00e5ff" stroke-width="1"/><text x="474" y="168" fill="#06283d" font-size="14" font-weight="bold" text-anchor="middle">✕</text><rect x="490" y="148" width="28" height="28" rx="3" fill="#0f1d36" stroke="#00e5ff" stroke-width="1"/><rect x="520" y="148" width="28" height="28" rx="3" fill="#0f1d36" stroke="#00e5ff" stroke-width="1"/><rect x="550" y="148" width="28" height="28" rx="3" fill="#0f1d36" stroke="#00e5ff" stroke-width="1"/><text x="594" y="168" fill="#ffb020" font-size="16" font-weight="bold" text-anchor="middle">8</text><line x1="166" y1="110" x2="226" y2="110" stroke="#00e699" stroke-width="2.5" marker-end="url(#m-grn)"/><line x1="386" y1="110" x2="446" y2="110" stroke="#c084fc" stroke-width="2.5" marker-end="url(#m-pur)"/><rect x="14" y="200" width="572" height="50" rx="8" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.6"/><text x="300" y="222" fill="#ff4d6d" font-size="14" font-weight="bold" text-anchor="middle">頭の中だけで反転 ＝ 全体正答率28%</text><text x="300" y="242" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="middle">1文字ずつ2進4桁に戻して、マス目に描けば100%</text></svg>`,
    points: ['1行4マスを2進4桁（刺す＝1、刺さない＝0）→ 16進1文字で表す', '<b>左右反転</b>：各行の2進4桁を逆順（例：1000(8) → 0001(1)）', '<b>上下反転</b>：16進4文字の並びを逆順（例：8C8F → F8C8）', '上位層でも57%、全体28%まで落ちた原因は「頭の中だけで反転させた」こと！'],
    note: '1文字ずつ2進4桁に戻してマス目に描けば100%正解できる！'
  },
  {
    tag: 'SLIDE 4/5 // 負の数：2の補数',
    title: '2の補数＝「全ビット反転 ＋ 1」（下のミニ実験で体感！）',
    svg: `<svg viewBox="0 0 600 140" xmlns="http://www.w3.org/2000/svg">
      <text x="25" y="34" fill="#94a3b8" font-size="13.5">① +3 (4bit)</text>
      <text x="165" y="34" fill="#fff" font-size="16" font-weight="bold" letter-spacing="4">0 0 1 1</text>
      <text x="25" y="72" fill="#38bdf8" font-size="13.5">② 全反転</text>
      <text x="165" y="72" fill="#7dd3fc" font-size="16" font-weight="bold" letter-spacing="4">1 1 0 0</text>
      <text x="25" y="110" fill="#ffb020" font-size="13.5">③ ＋1 (-3)</text>
      <text x="165" y="110" fill="#fde68a" font-size="16" font-weight="bold" letter-spacing="4">1 1 0 1</text>
      <rect x="310" y="24" width="265" height="92" rx="8" fill="#064e3b" stroke="#00e699"/>
      <text x="442" y="52" fill="#6ee7b7" font-size="13.5" font-weight="bold" text-anchor="middle">検算：(+3) + (-3)</text>
      <text x="442" y="78" fill="#fff" font-size="14" text-anchor="middle">0011 + 1101 = (1)0000</text>
      <text x="442" y="102" fill="#cbd5e1" font-size="13.5" text-anchor="middle">溢れた5桁目を捨てて 0000 (=0)！</text>
    </svg>`,
    points: ['8bitの2の補数で表せる範囲は <b>-128 〜 +127</b>（左端1が負の数）', '範囲を超えて左端が消える現象＝<b>桁あふれ（オーバーフロー）</b>'],
    note: '下の「2の補数ステップ変換マシン」でスライダーを動かして確かめよう！'
  },
  {
    tag: 'SLIDE 5/5 // 小数と丸め誤差',
    title: 'なぜ 0.1 を10回足してもピッタリ 1 にならないのか？',
    svg: `<svg viewBox="0 0 600 282" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e699"/></marker><marker id="m-amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ffb020"/></marker><marker id="m-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ff4d6d"/></marker><marker id="m-cy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e5ff"/></marker><marker id="m-mut" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#94a3b8"/></marker><marker id="m-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#c084fc"/></marker></defs><text x="20" y="22" fill="#94a3b8" font-size="14" font-weight="bold" text-anchor="start">2進数の小数の重み</text><rect x="20" y="32" width="104" height="36" rx="8" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.6"/><text x="72" y="56" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">1/2 = 0.5</text><rect x="132" y="32" width="104" height="36" rx="8" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.6"/><text x="184" y="56" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">1/4 = 0.25</text><rect x="244" y="32" width="104" height="36" rx="8" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.6"/><text x="296" y="56" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">1/8 = 0.125</text><rect x="356" y="32" width="104" height="36" rx="8" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.6"/><text x="408" y="56" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">1/16 = 0.0625</text><rect x="468" y="32" width="104" height="36" rx="8" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.6"/><text x="520" y="56" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">…</text><rect x="20" y="84" width="560" height="50" rx="8" fill="#062e24" stroke="#00e699" stroke-width="2"/><text x="300" y="106" fill="#00e699" font-size="15" font-weight="bold" text-anchor="middle">0.625 ＝ 0.5 ＋ 0.125 ＝ 0.101₂</text><text x="300" y="126" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="middle">✅ 有限桁でぴったり表せる</text><rect x="20" y="148" width="560" height="60" rx="8" fill="#2d1020" stroke="#ff4d6d" stroke-width="2"/><text x="300" y="172" fill="#ff4d6d" font-size="15" font-weight="bold" text-anchor="middle">0.1 ＝ 0.0001 1001 1001 1001 …₂</text><text x="300" y="196" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="middle">❌ 無限に続く(循環) → 途中で ✂ 打ち切り → 丸め誤差</text><line x1="300" y1="210" x2="300" y2="230" stroke="#ff4d6d" stroke-width="3" marker-end="url(#m-red)"/><rect x="120" y="232" width="360" height="40" rx="8" fill="#2b1d06" stroke="#ffb020" stroke-width="2"/><text x="300" y="258" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">0.1 を10回足す ≒ 0.9999… ≠ 1  →  「==」比較はNG</text></svg>`,
    points: ['2進数の小数点以下の重みは <b>0.5 (1/2), 0.25 (1/4), 0.125 (1/8)...</b>', '0.5 や 0.625 (=0.5+0.125) は正確に表せるが、<b>10進の 0.1 は無限小数</b>になる', '有限桁で打ち切るため必ず<b>丸め誤差</b>が生じる（ビット数を増やしても0にはならない！）'],
    note: 'プログラムで小数同士を「==」で比較すると丸め誤差で一致しないことがある！'
  }
];

/* ===== 第4章：デジタル化（文字・音・画像）（5枚） ===== */
window.INFO_SLIDES['q1-04'] = [
  {
    tag: 'SLIDE 1/5 // 文字コード',
    title: '文字コードと文字化けの正体',
    svg: `<svg viewBox="0 0 600 296" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e699"/></marker><marker id="m-amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ffb020"/></marker><marker id="m-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ff4d6d"/></marker><marker id="m-cy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e5ff"/></marker><marker id="m-mut" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#94a3b8"/></marker><marker id="m-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#c084fc"/></marker></defs><rect x="14" y="10" width="150" height="44" rx="8" fill="#06283d" stroke="#00e5ff" stroke-width="1.6"/><text x="89" y="38" fill="#f1f5f9" font-size="14" font-weight="bold" text-anchor="middle">✍ 書き手 UTF-8</text><line x1="166" y1="32" x2="226" y2="32" stroke="#00e5ff" stroke-width="2" marker-end="url(#m-cy)"/><rect x="228" y="10" width="120" height="44" rx="8" fill="#0f1d36" stroke="#94a3b8" stroke-width="1.6"/><text x="288" y="38" fill="#f1f5f9" font-size="14" font-weight="bold" text-anchor="middle">📄 ファイル</text><line x1="350" y1="32" x2="410" y2="32" stroke="#00e5ff" stroke-width="2" marker-end="url(#m-cy)"/><rect x="412" y="10" width="174" height="44" rx="8" fill="#062e24" stroke="#00e699" stroke-width="2"/><text x="499" y="30" fill="#f1f5f9" font-size="14" font-weight="bold" text-anchor="middle">読み手 UTF-8</text><text x="499" y="48" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">⭕ ちゃんと読める</text><rect x="14" y="70" width="150" height="44" rx="8" fill="#06283d" stroke="#00e5ff" stroke-width="1.6"/><text x="89" y="98" fill="#f1f5f9" font-size="14" font-weight="bold" text-anchor="middle">✍ 書き手 UTF-8</text><line x1="166" y1="92" x2="226" y2="92" stroke="#00e5ff" stroke-width="2" marker-end="url(#m-cy)"/><rect x="228" y="70" width="120" height="44" rx="8" fill="#0f1d36" stroke="#94a3b8" stroke-width="1.6"/><text x="288" y="98" fill="#f1f5f9" font-size="14" font-weight="bold" text-anchor="middle">📄 ファイル</text><line x1="350" y1="92" x2="410" y2="92" stroke="#ff4d6d" stroke-width="2" marker-end="url(#m-red)"/><rect x="412" y="70" width="174" height="44" rx="8" fill="#2d1020" stroke="#ff4d6d" stroke-width="2"/><text x="499" y="90" fill="#f1f5f9" font-size="14" font-weight="bold" text-anchor="middle">読み手 Shift_JIS</text><text x="499" y="108" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">❌ 縺ゅ≧縺 文字化け</text><text x="300" y="142" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">文字化けはファイル破損ではなく「文字コードの不一致」</text><text x="20" y="172" fill="#94a3b8" font-size="14" font-weight="bold" text-anchor="start">1文字あたりのバイト数</text><text x="20" y="200" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="start">ASCII(英数)</text><rect x="190" y="184" width="40" height="22" rx="3" fill="#00e5ff" stroke="#00e5ff" stroke-width="1.6"/><text x="20" y="228" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="start">Shift_JIS(日本語)</text><rect x="190" y="212" width="80" height="22" rx="3" fill="#00e699" stroke="#00e699" stroke-width="1.6"/><text x="20" y="256" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="start">UTF-8(英数)</text><rect x="190" y="240" width="40" height="22" rx="3" fill="#00e5ff" stroke="#00e5ff" stroke-width="1.6"/><text x="20" y="284" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="start">UTF-8(日本語)</text><rect x="190" y="268" width="120" height="22" rx="3" fill="#c084fc" stroke="#c084fc" stroke-width="1.6"/><text x="240" y="200" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="start">1B</text><text x="280" y="228" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="start">2B</text><text x="240" y="256" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="start">1B</text><text x="320" y="284" fill="#c084fc" font-size="13.5" font-weight="bold" text-anchor="start">3B(多くは)</text><rect x="380" y="190" width="206" height="58" rx="8" fill="#2b1d06" stroke="#ffb020" stroke-width="1.6"/><text x="483" y="214" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="middle">画面の文字サイズを</text><text x="483" y="234" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">変えてもデータ量は不変</text></svg>`,
    points: ['<b>ASCII</b>：7bit（128種）で英数字・記号。"0"=48, "A"=65, "a"=97（通常1Byteで保存）', '<b>Shift_JIS</b>：日本語の漢字を2Byteで表現 ／ <b>Unicode(UTF-8)</b>：世界中の文字を統一（半角英数1B・日本語多くは3B）', '<b>文字化け</b>はファイル破損ではなく、書き手と読み手の<b>文字コード不一致</b>が原因', '空白・改行・句読点もデータ量が増えるが、<b>画面の文字サイズ変更</b>ではデータ量は変わらない！'],
    note: '1文字何Byteかは問題文の約束に従って掛け算するだけ！'
  },
  {
    tag: 'SLIDE 2/5 // 音の3ステップ',
    title: '音のデジタル化：標本化 → 量子化 → 符号化',
    svg: `<svg viewBox="0 0 600 155" xmlns="http://www.w3.org/2000/svg">
      <rect x="18" y="30" width="168" height="96" rx="9" fill="#0c2438" stroke="#00e5ff" stroke-width="2"/>
      <text x="102" y="56" fill="#00e5ff" font-size="14" font-weight="bold" text-anchor="middle">① 標本化</text>
      <text x="102" y="80" fill="#e2e8f0" font-size="13.5" text-anchor="middle">時間(横軸)を区切る</text>
      <text x="102" y="102" fill="#7dd3fc" font-size="13.5" text-anchor="middle">単位：Hz (回/秒)</text>
      <text x="196" y="84" fill="#fff" font-size="20">→</text>
      <rect x="218" y="30" width="168" height="96" rx="9" fill="#2e1065" stroke="#c084fc" stroke-width="2"/>
      <text x="302" y="56" fill="#d8b4fe" font-size="14" font-weight="bold" text-anchor="middle">② 量子化</text>
      <text x="302" y="80" fill="#e2e8f0" font-size="13.5" text-anchor="middle">高さ(縦軸)を段階に丸める</text>
      <text x="302" y="102" fill="#e9d5ff" font-size="13.5" text-anchor="middle">単位：bit (2^n段階)</text>
      <text x="396" y="84" fill="#fff" font-size="20">→</text>
      <rect x="418" y="30" width="164" height="96" rx="9" fill="#064e3b" stroke="#00e699" stroke-width="2"/>
      <text x="500" y="56" fill="#6ee7b7" font-size="14" font-weight="bold" text-anchor="middle">③ 符号化</text>
      <text x="500" y="80" fill="#e2e8f0" font-size="13.5" text-anchor="middle">段階番号を2進数にする</text>
      <text x="500" y="102" fill="#a7f3d0" font-size="13.5" text-anchor="middle">例：5 → 101</text>
    </svg>`,
    points: ['<b>標本化定理</b>：元の最高周波数の<b>2倍より高い</b>周波数で標本化すれば再現可能（CDは44,100Hz）', '丸め方（四捨五入か切り捨てか）は問題文の指定に必ず従う！'],
    note: '量子化bitを8bit→9bitにしても段階は2倍、データ量は9/8倍！'
  },
  {
    tag: 'SLIDE 3/5 // 音のデータ量公式',
    title: '音のデータ量：4つ掛けて8で割る！',
    svg: `<svg viewBox="0 0 600 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="18" y="22" width="564" height="74" rx="10" fill="#0c2438" stroke="#00e5ff" stroke-width="2"/>
      <text x="300" y="54" fill="#fff" font-size="16" font-weight="bold" text-anchor="middle">標本化周波数(Hz) × 量子化(bit) × ch数 × 秒数 ÷ 8 ＝ Byte</text>
      <text x="300" y="80" fill="#fde68a" font-size="13.5" text-anchor="middle">例：8,000Hz × 8bit × 1(モノラル) × 10秒 ÷ 8 ＝ 80,000 Byte ＝ 80 KB</text>
    </svg>`,
    points: ['ステレオ（左右2ch）の<b>×2忘れ</b>、bit→Byteの<b>÷8忘れ</b>が2大ミス', '「何倍になるか」は変わった項目の倍率だけ掛ければ秒速で解ける！'],
    note: '1KB＝1000Byte か 1024Byte かは問題文を必ず確認！'
  },
  {
    tag: 'SLIDE 4/5 // 画像：RGB vs CMY・ラスタ vs ベクタ',
    title: '画像のデジタル化と色表現の対比',
    svg: `<svg viewBox="0 0 600 155" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="18" width="265" height="120" rx="10" fill="#0f172a" stroke="#00e5ff"/>
      <text x="152" y="42" fill="#00e5ff" font-size="14" font-weight="bold" text-anchor="middle">光の三原色 RGB（画面）</text>
      <text x="36" y="70" fill="#f1f5f9" font-size="13.5">・混ぜるほど明るい（加法混色）</text>
      <text x="36" y="94" fill="#f1f5f9" font-size="13.5">・赤＋緑＝黄、3色最大＝白(#FFFFFF)</text>
      <text x="36" y="118" fill="#7dd3fc" font-size="13.5">・各8bit × 3 ＝ 24bit（フルカラー）</text>
      <rect x="315" y="18" width="265" height="120" rx="10" fill="#0f172a" stroke="#ffb020"/>
      <text x="447" y="42" fill="#ffb020" font-size="14" font-weight="bold" text-anchor="middle">色の三原色 CMY（印刷インク）</text>
      <text x="331" y="70" fill="#f1f5f9" font-size="13.5">・混ぜるほど暗い（減法混色）</text>
      <text x="331" y="94" fill="#f1f5f9" font-size="13.5">・実務では黒(K)を加えてCMYK</text>
      <text x="331" y="118" fill="#fde68a" font-size="13.5">・RGB同値＝灰色（大きいほど明）</text>
    </svg>`,
    points: ['<b>ラスタ形式</b>（画素の集まり）：写真向き、拡大でギザギザ', '<b>ベクタ形式</b>（座標・数式）：ロゴ・図形向き、拡大しても滑らか'],
    note: '画像データ量＝横画素×縦画素×色深度(bit)÷8。24bitなら画素数×3Byte！'
  },
  {
    tag: 'SLIDE 5/5 // 動画とFPS',
    title: '動画のデータ量とフレームレート（FPS）',
    svg: `<svg viewBox="0 0 600 262" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e699"/></marker><marker id="m-amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ffb020"/></marker><marker id="m-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ff4d6d"/></marker><marker id="m-cy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e5ff"/></marker><marker id="m-mut" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#94a3b8"/></marker><marker id="m-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#c084fc"/></marker></defs><text x="20" y="24" fill="#94a3b8" font-size="14" font-weight="bold" text-anchor="start">⏱ 1秒間に並ぶ静止画(フレーム)</text><text x="20" y="62" fill="#00e5ff" font-size="16" font-weight="bold" text-anchor="start">30FPS</text><rect x="100" y="40" width="66" height="40" rx="3" fill="#16294a" stroke="#00e5ff" stroke-width="1.3"/><rect x="172" y="40" width="66" height="40" rx="3" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.3"/><rect x="244" y="40" width="66" height="40" rx="3" fill="#16294a" stroke="#00e5ff" stroke-width="1.3"/><rect x="316" y="40" width="66" height="40" rx="3" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.3"/><rect x="388" y="40" width="66" height="40" rx="3" fill="#16294a" stroke="#00e5ff" stroke-width="1.3"/><rect x="460" y="40" width="66" height="40" rx="3" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.3"/><text x="520" y="66" fill="#00e5ff" font-size="15" font-weight="bold" text-anchor="start">30枚</text><text x="20" y="132" fill="#00e699" font-size="16" font-weight="bold" text-anchor="start">60FPS</text><rect x="100" y="110" width="31.5" height="40" rx="3" fill="#16294a" stroke="#00e699" stroke-width="1.3"/><rect x="135.5" y="110" width="31.5" height="40" rx="3" fill="#0f1d36" stroke="#00e699" stroke-width="1.3"/><rect x="171" y="110" width="31.5" height="40" rx="3" fill="#16294a" stroke="#00e699" stroke-width="1.3"/><rect x="206.5" y="110" width="31.5" height="40" rx="3" fill="#0f1d36" stroke="#00e699" stroke-width="1.3"/><rect x="242" y="110" width="31.5" height="40" rx="3" fill="#16294a" stroke="#00e699" stroke-width="1.3"/><rect x="277.5" y="110" width="31.5" height="40" rx="3" fill="#0f1d36" stroke="#00e699" stroke-width="1.3"/><rect x="313" y="110" width="31.5" height="40" rx="3" fill="#16294a" stroke="#00e699" stroke-width="1.3"/><rect x="348.5" y="110" width="31.5" height="40" rx="3" fill="#0f1d36" stroke="#00e699" stroke-width="1.3"/><rect x="384" y="110" width="31.5" height="40" rx="3" fill="#16294a" stroke="#00e699" stroke-width="1.3"/><rect x="419.5" y="110" width="31.5" height="40" rx="3" fill="#0f1d36" stroke="#00e699" stroke-width="1.3"/><rect x="455" y="110" width="31.5" height="40" rx="3" fill="#16294a" stroke="#00e699" stroke-width="1.3"/><rect x="490.5" y="110" width="31.5" height="40" rx="3" fill="#0f1d36" stroke="#00e699" stroke-width="1.3"/><text x="520" y="136" fill="#00e699" font-size="15" font-weight="bold" text-anchor="start">60枚</text><line x1="300" y1="152" x2="300" y2="176" stroke="#ffb020" stroke-width="3" marker-end="url(#m-amb)"/><rect x="110" y="180" width="380" height="34" rx="8" fill="#2b1d06" stroke="#ffb020" stroke-width="2"/><text x="300" y="203" fill="#ffb020" font-size="14" font-weight="bold" text-anchor="middle">フレーム数2倍 ＝ データ量2倍・動きはなめらか</text><text x="300" y="238" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="middle">画素数・再生時間が同じなら、増えるのは「枚数」だけ</text><text x="300" y="256" fill="#94a3b8" font-size="13.5" font-weight="normal" text-anchor="middle">非圧縮は数GB → MPEGなど非可逆圧縮で保存</text></svg>`,
    points: ['<b>FPS</b>＝1秒間に表示する静止画（フレーム）の枚数', '30FPS → 60FPS にすると動きは滑らかになり、データ量は<b>2倍</b>（再生時間や画素数は変わらない）', '非圧縮動画は数GBと巨大になるため、通常はMPEG等で非可逆圧縮して保存する'],
    note: '画素数が同じまま面積だけ広げると「解像度(dpi/ppi)」が下がり荒く見える！'
  }
];

/* ===== 第5章：圧縮と誤り検出（5枚） ===== */
window.INFO_SLIDES['q1-05'] = [
  {
    tag: 'SLIDE 1/5 // 可逆 vs 非可逆',
    title: '圧縮の2種類：元に戻るか戻らないか',
    svg: `<svg viewBox="0 0 600 150" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="18" width="265" height="114" rx="10" fill="#064e3b" stroke="#00e699" stroke-width="2"/>
      <text x="152" y="44" fill="#6ee7b7" font-size="14" font-weight="bold" text-anchor="middle">可逆圧縮（完全復元）</text>
      <text x="36" y="72" fill="#fff" font-size="13.5">・1bitも違わず元に戻る</text>
      <text x="36" y="94" fill="#fff" font-size="13.5">・用途：文書・表・プログラム</text>
      <text x="36" y="116" fill="#a7f3d0" font-size="13.5">・代表：ZIP / PNG / GIF(256色迄)</text>
      <rect x="315" y="18" width="265" height="114" rx="10" fill="#3b0764" stroke="#c084fc" stroke-width="2"/>
      <text x="447" y="44" fill="#d8b4fe" font-size="14" font-weight="bold" text-anchor="middle">非可逆圧縮（不可逆削減）</text>
      <text x="331" y="72" fill="#fff" font-size="13.5">・気づきにくい情報を捨てて高圧縮</text>
      <text x="331" y="94" fill="#fff" font-size="13.5">・用途：写真・音楽・動画</text>
      <text x="331" y="116" fill="#e9d5ff" font-size="13.5">・代表：JPEG / MP3 / MPEG</text>
    </svg>`,
    points: ['<b>GIFの罠</b>：圧縮自体は可逆だが、使える色が<b>256色まで</b>なのでフルカラー写真を保存すると色が減る！', '圧縮率＝(圧縮後 ÷ 圧縮前)×100（値が小さいほどよく縮んだ）'],
    note: '文書や名簿の表を非可逆圧縮すると1文字変わって大惨事になるので必ず可逆！'
  },
  {
    tag: 'SLIDE 2/5 // ランレングス圧縮',
    title: 'ランレングス圧縮：逆に増えるパターンに注意！',
    svg: `<svg viewBox="0 0 600 262" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e699"/></marker><marker id="m-amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ffb020"/></marker><marker id="m-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ff4d6d"/></marker><marker id="m-cy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e5ff"/></marker><marker id="m-mut" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#94a3b8"/></marker><marker id="m-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#c084fc"/></marker></defs><text x="20" y="22" fill="#00e699" font-size="14" font-weight="bold" text-anchor="start">✅ 連続あり</text><rect x="20" y="32" width="34" height="34" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="37" y="54" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">A</text><rect x="58" y="32" width="34" height="34" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="75" y="54" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">A</text><rect x="96" y="32" width="34" height="34" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="113" y="54" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">A</text><rect x="134" y="32" width="34" height="34" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="151" y="54" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">A</text><rect x="172" y="32" width="34" height="34" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="189" y="54" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">B</text><rect x="210" y="32" width="34" height="34" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="227" y="54" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">B</text><rect x="248" y="32" width="34" height="34" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="265" y="54" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">B</text><line x1="290" y1="49" x2="336" y2="49" stroke="#00e699" stroke-width="3" marker-end="url(#m-grn)"/><rect x="344" y="32" width="34" height="34" rx="4" fill="#062e24" stroke="#00e699" stroke-width="1.5"/><text x="361" y="54" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">A</text><rect x="382" y="32" width="34" height="34" rx="4" fill="#062e24" stroke="#00e699" stroke-width="1.5"/><text x="399" y="54" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">4</text><rect x="420" y="32" width="34" height="34" rx="4" fill="#062e24" stroke="#00e699" stroke-width="1.5"/><text x="437" y="54" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">B</text><rect x="458" y="32" width="34" height="34" rx="4" fill="#062e24" stroke="#00e699" stroke-width="1.5"/><text x="475" y="54" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">3</text><text x="500" y="56" fill="#00e699" font-size="14" font-weight="bold" text-anchor="start">7字→4字</text><text x="20" y="106" fill="#ff4d6d" font-size="14" font-weight="bold" text-anchor="start">❌ 連続なし</text><rect x="20" y="116" width="34" height="34" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="37" y="138" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">A</text><rect x="58" y="116" width="34" height="34" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="75" y="138" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">B</text><rect x="96" y="116" width="34" height="34" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="113" y="138" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">C</text><rect x="134" y="116" width="34" height="34" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="151" y="138" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">D</text><line x1="170" y1="133" x2="216" y2="133" stroke="#ff4d6d" stroke-width="3" marker-end="url(#m-red)"/><rect x="224" y="116" width="32" height="34" rx="4" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.5"/><text x="240" y="138" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">A</text><rect x="260" y="116" width="32" height="34" rx="4" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.5"/><text x="276" y="138" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">1</text><rect x="296" y="116" width="32" height="34" rx="4" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.5"/><text x="312" y="138" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">B</text><rect x="332" y="116" width="32" height="34" rx="4" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.5"/><text x="348" y="138" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">1</text><rect x="368" y="116" width="32" height="34" rx="4" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.5"/><text x="384" y="138" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">C</text><rect x="404" y="116" width="32" height="34" rx="4" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.5"/><text x="420" y="138" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">1</text><rect x="440" y="116" width="32" height="34" rx="4" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.5"/><text x="456" y="138" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">D</text><rect x="476" y="116" width="32" height="34" rx="4" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.5"/><text x="492" y="138" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">1</text><text x="20" y="176" fill="#ff4d6d" font-size="14" font-weight="bold" text-anchor="start">4字 → 8字に肥大！</text><rect x="20" y="194" width="560" height="56" rx="8" fill="#2b1d06" stroke="#ffb020" stroke-width="1.6"/><text x="300" y="218" fill="#ffb020" font-size="14" font-weight="bold" text-anchor="middle">「可逆圧縮なら必ず小さくなる」は誤り</text><text x="300" y="240" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="middle">白黒画像は「先頭は白から数える」約束 → 黒スタートは先頭に 0 を書く</text></svg>`,
    points: ['同じ値が連続する部分を「値＋個数」にする：<b>AAAABBB → A4B3</b>（7文字→4文字）', 'しかし連続がない <b>ABCD → A1B1C1D1</b> は4文字→8文字へ<b>肥大化</b>！', '白黒画像で「先頭は必ず白から数える」約束のとき、黒スタート（11100...）なら先頭に<b>白0個（0, 3, 2...）</b>を書く！'],
    note: '「可逆圧縮ならどんなデータでも必ず小さくなる」は誤り！'
  },
  {
    tag: 'SLIDE 3/5 // ハフマン符号化',
    title: 'ハフマン符号化：頻出文字ほど短く＆一意に読める',
    svg: `<svg viewBox="0 0 600 155" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="20" width="260" height="116" rx="9" fill="#0c2438" stroke="#00e5ff"/>
      <text x="150" y="44" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">例：出現回数と符号長</text>
      <text x="38" y="68" fill="#fff" font-size="13.5">A (60回) → 0   (1bit) : 60bit</text>
      <text x="38" y="88" fill="#fff" font-size="13.5">B (25回) → 10  (2bit) : 50bit</text>
      <text x="38" y="108" fill="#fff" font-size="13.5">C (10回) → 110 (3bit) : 30bit</text>
      <text x="38" y="126" fill="#fff" font-size="13.5">D ( 5回) → 111 (3bit) : 15bit</text>
      <rect x="310" y="20" width="270" height="116" rx="9" fill="#064e3b" stroke="#00e699"/>
      <text x="445" y="48" fill="#6ee7b7" font-size="14" font-weight="bold" text-anchor="middle">合計＝155 bit（200→155）</text>
      <text x="328" y="78" fill="#e2e8f0" font-size="13.5">・どの符号も他符号の先頭になら</text>
      <text x="328" y="96" fill="#e2e8f0" font-size="13.5"> ないため区切り記号なしで読める</text>
      <text x="328" y="120" fill="#fde68a" font-size="13.5">・式：Σ(出現回数 × 符号長)</text>
    </svg>`,
    points: ['もし A=0, C=01 のように先頭が被ると「01」が C か AB か読めなくなる', '木を作るときは<b>出現回数が最小の2つ</b>を順に組にしていく'],
    note: '同じ回数の組み方によって符号の形は変わっても、合計ビット数は必ず同じ！'
  },
  {
    tag: 'SLIDE 4/5 // パリティチェック',
    title: 'パリティチェックで「できること」と「できないこと」',
    svg: `<svg viewBox="0 0 600 318" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e699"/></marker><marker id="m-amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ffb020"/></marker><marker id="m-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ff4d6d"/></marker><marker id="m-cy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e5ff"/></marker><marker id="m-mut" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#94a3b8"/></marker><marker id="m-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#c084fc"/></marker></defs><text x="20" y="22" fill="#94a3b8" font-size="13.5" font-weight="bold" text-anchor="start">偶数パリティ：1の総数が偶数になるよう末尾に1bit足す</text><text x="20" y="52" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="start">① 送信</text><rect x="20" y="60" width="34" height="34" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="37" y="82" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">1</text><rect x="58" y="60" width="34" height="34" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="75" y="82" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">0</text><rect x="96" y="60" width="34" height="34" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="113" y="82" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">1</text><rect x="134" y="60" width="34" height="34" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="151" y="82" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">1</text><rect x="172" y="60" width="34" height="34" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="189" y="82" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">0</text><rect x="210" y="60" width="34" height="34" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="227" y="82" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">0</text><rect x="248" y="60" width="34" height="34" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="265" y="82" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">1</text><line x1="310" y1="60" x2="310" y2="94" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/><rect x="318" y="60" width="34" height="34" rx="4" fill="#2b1d06" stroke="#ffb020" stroke-width="1.5"/><text x="335" y="82" fill="#ffb020" font-size="15" font-weight="bold" text-anchor="middle">0</text><text x="366" y="74" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="start">1が4個(偶数)</text><text x="366" y="92" fill="#00e699" font-size="13.5" font-weight="normal" text-anchor="start">→ 正常</text><text x="20" y="132" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="start">② 1ビット反転</text><rect x="20" y="140" width="34" height="34" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="37" y="162" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">1</text><rect x="58" y="140" width="34" height="34" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="75" y="162" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">0</text><rect x="96" y="140" width="34" height="34" rx="4" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.5"/><text x="113" y="162" fill="#ff4d6d" font-size="15" font-weight="bold" text-anchor="middle">0</text><rect x="134" y="140" width="34" height="34" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="151" y="162" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">1</text><rect x="172" y="140" width="34" height="34" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="189" y="162" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">0</text><rect x="210" y="140" width="34" height="34" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="227" y="162" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">0</text><rect x="248" y="140" width="34" height="34" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="265" y="162" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">1</text><rect x="318" y="140" width="34" height="34" rx="4" fill="#2b1d06" stroke="#ffb020" stroke-width="1.5"/><text x="335" y="162" fill="#ffb020" font-size="15" font-weight="bold" text-anchor="middle">0</text><text x="366" y="152" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="start">1が3個(奇数)→ 検出✅</text><text x="366" y="172" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="start">どこかは不明 → 訂正❌</text><text x="20" y="212" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="start">③ 2ビット反転</text><rect x="20" y="220" width="34" height="34" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="37" y="242" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">1</text><rect x="58" y="220" width="34" height="34" rx="4" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.5"/><text x="75" y="242" fill="#ff4d6d" font-size="15" font-weight="bold" text-anchor="middle">1</text><rect x="96" y="220" width="34" height="34" rx="4" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.5"/><text x="113" y="242" fill="#ff4d6d" font-size="15" font-weight="bold" text-anchor="middle">0</text><rect x="134" y="220" width="34" height="34" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="151" y="242" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">1</text><rect x="172" y="220" width="34" height="34" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="189" y="242" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">0</text><rect x="210" y="220" width="34" height="34" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="227" y="242" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">0</text><rect x="248" y="220" width="34" height="34" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="265" y="242" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">1</text><rect x="318" y="220" width="34" height="34" rx="4" fill="#2b1d06" stroke="#ffb020" stroke-width="1.5"/><text x="335" y="242" fill="#ffb020" font-size="15" font-weight="bold" text-anchor="middle">0</text><text x="366" y="232" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="start">1が4個(偶数のまま)</text><text x="366" y="252" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="start">→ 見逃す❌</text><rect x="20" y="272" width="560" height="36" rx="8" fill="#2b1d06" stroke="#ffb020" stroke-width="1.6"/><text x="300" y="296" fill="#ffb020" font-size="14" font-weight="bold" text-anchor="middle">「誤りが検出されなければデータは正しい」は言い過ぎ</text></svg>`,
    points: ['データ末尾に1bit足して、全体の1の個数を偶数（偶数パリティ）または奇数に揃える', '⭕ <b>できる</b>：1ビット（奇数個）の反転誤りを「検出」すること', '❌ <b>できない①</b>：どのビットが誤ったか特定して「訂正」すること（水平垂直パリティなら1bit訂正可）', '❌ <b>できない②</b>：2ビット（偶数個）同時に反転した誤りの検出（1の個数が偶数のまま見逃す！）'],
    note: '「誤りが検出されなければデータは正しい」は言い過ぎで誤り！'
  },
  {
    tag: 'SLIDE 5/5 // チェックディジット',
    title: 'チェックディジット（JANコード等）：隣接入替をなぜ防げる？',
    svg: `<svg viewBox="0 0 600 300" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e699"/></marker><marker id="m-amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ffb020"/></marker><marker id="m-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ff4d6d"/></marker><marker id="m-cy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e5ff"/></marker><marker id="m-mut" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#94a3b8"/></marker><marker id="m-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#c084fc"/></marker></defs><text x="300" y="22" fill="#00e5ff" font-size="14" font-weight="bold" text-anchor="middle">重み 1,3,1,3… を掛けて足し、1の位で判定</text><rect x="14" y="38" width="280" height="196" rx="8" fill="#2d1020" stroke="#ff4d6d" stroke-width="2"/><text x="154" y="62" fill="#ff4d6d" font-size="14" font-weight="bold" text-anchor="middle">差が5 の入替（1と6）</text><text x="36" y="92" fill="#94a3b8" font-size="13.5" font-weight="bold" text-anchor="start">元</text><rect x="64" y="76" width="34" height="30" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="81" y="96" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">1</text><rect x="102" y="76" width="34" height="30" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="119" y="96" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">6</text><text x="150" y="96" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="start">1×1＋6×3＝19</text><text x="36" y="134" fill="#94a3b8" font-size="13.5" font-weight="bold" text-anchor="start">入替</text><rect x="64" y="118" width="34" height="30" rx="4" fill="#0f1d36" stroke="#ffb020" stroke-width="1.5"/><text x="81" y="138" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">6</text><rect x="102" y="118" width="34" height="30" rx="4" fill="#0f1d36" stroke="#ffb020" stroke-width="1.5"/><text x="119" y="138" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">1</text><text x="150" y="138" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="start">6×1＋1×3＝9</text><text x="154" y="172" fill="#f1f5f9" font-size="14" font-weight="bold" text-anchor="middle">1の位が 9 と 9</text><rect x="44" y="184" width="220" height="36" rx="8" fill="#0f1d36" stroke="#ff4d6d" stroke-width="1.6"/><text x="154" y="208" fill="#ff4d6d" font-size="14" font-weight="bold" text-anchor="middle">同じ → 見逃す❌</text><rect x="306" y="38" width="280" height="196" rx="8" fill="#062e24" stroke="#00e699" stroke-width="2"/><text x="446" y="62" fill="#00e699" font-size="14" font-weight="bold" text-anchor="middle">差が5以外（2と3）</text><text x="328" y="92" fill="#94a3b8" font-size="13.5" font-weight="bold" text-anchor="start">元</text><rect x="356" y="76" width="34" height="30" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="373" y="96" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">2</text><rect x="394" y="76" width="34" height="30" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="411" y="96" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">3</text><text x="442" y="96" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="start">2×1＋3×3＝11</text><text x="328" y="134" fill="#94a3b8" font-size="13.5" font-weight="bold" text-anchor="start">入替</text><rect x="356" y="118" width="34" height="30" rx="4" fill="#0f1d36" stroke="#ffb020" stroke-width="1.5"/><text x="373" y="138" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">3</text><rect x="394" y="118" width="34" height="30" rx="4" fill="#0f1d36" stroke="#ffb020" stroke-width="1.5"/><text x="411" y="138" fill="#f1f5f9" font-size="15" font-weight="bold" text-anchor="middle">2</text><text x="442" y="138" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="start">3×1＋2×3＝9</text><text x="446" y="172" fill="#f1f5f9" font-size="14" font-weight="bold" text-anchor="middle">1の位が 1 と 9</text><rect x="336" y="184" width="220" height="36" rx="8" fill="#0f1d36" stroke="#00e699" stroke-width="1.6"/><text x="446" y="208" fill="#00e699" font-size="14" font-weight="bold" text-anchor="middle">違う → 検知✅</text><rect x="14" y="246" width="572" height="44" rx="8" fill="#2b1d06" stroke="#ffb020" stroke-width="1.6"/><text x="300" y="264" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">ただ足すだけだと 1＋6＝6＋1 で入替に気づけない</text><text x="300" y="282" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="middle">差が5だと合計の差が10 → 1の位が変わらず見逃す</text></svg>`,
    points: ['単純に各桁を足すだけだと、隣り合う数字を入れ替えても合計が変わらず気づけない', '左から重み <b>1, 3, 1, 3...</b> を交互に掛けて足し、1の位を10から引くことで隣接入替も検知！', 'ただし入れ替えた2数字の<b>差が5</b>（例：1と6）だと合計の差が10になり、1の位が変わらず見逃す'],
    note: '2025年本試で出題！問題文の重み計算ルールを具体例で1回なぞれば確実。'
  }
];
