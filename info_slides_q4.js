window.INFO_SLIDES = window.INFO_SLIDES || {};

/* =========================================================
 * q4-01：4尺度・オープンデータ・前処理（5枚）
 * ========================================================= */
window.INFO_SLIDES['q4-01'] = [
  {
    tag: 'SLIDE 1/5 // 量的データ vs 質的データ',
    title: '数字で書いてあっても「足し算・平均に意味がなければ質的」！',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 左：量的データ -->
      <rect x="16" y="14" width="276" height="152" rx="8" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.8"/>
      <text x="154" y="36" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">量的データ（数量・測れる）</text>
      <text x="154" y="56" fill="#00e699" font-size="13" font-weight="bold" text-anchor="middle">★ 平均・差に意味がある！</text>
      <rect x="30" y="68" width="248" height="44" rx="6" fill="#06283d"/>
      <text x="154" y="87" fill="#f1f5f9" font-size="13.5" text-anchor="middle">身長 / テスト点数 / 気温(℃) / 通学時間</text>
      <text x="154" y="103" fill="#94a3b8" font-size="10" text-anchor="middle">→ 間隔尺度・比例尺度がココ</text>
      <text x="154" y="136" fill="#38bdf8" font-size="13.5" text-anchor="middle">例：テスト平均 72.5点（意味あり ○）</text>
      <text x="154" y="153" fill="#94a3b8" font-size="10.5" text-anchor="middle">ヒストグラム・散布図・箱ひげ図が使える</text>

      <!-- 右：質的データ -->
      <rect x="308" y="14" width="276" height="152" rx="8" fill="#0f1d36" stroke="#ffb020" stroke-width="1.8"/>
      <text x="446" y="36" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">質的データ（分類・カテゴリ）</text>
      <text x="446" y="56" fill="#ff4d6d" font-size="13" font-weight="bold" text-anchor="middle">★ 平均しても意味がない！</text>
      <rect x="322" y="68" width="248" height="44" rx="6" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="446" y="86" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">🚨 罠：郵便番号・出席番号・背番号</text>
      <text x="446" y="103" fill="#f1f5f9" font-size="10.5" text-anchor="middle">見た目は数字でも「ただのラベル(質的)」!</text>
      <text x="446" y="136" fill="#ff4d6d" font-size="13.5" text-anchor="middle">×「出席番号の平均15.3番」は意味ゼロ!</text>
      <text x="446" y="153" fill="#94a3b8" font-size="10.5" text-anchor="middle">→ 名義尺度・順序尺度がココ</text>
    </svg>`,
    points: [
      '見分け方は一発：<b>「足したり平均を出したりして意味があるか？」</b>（あれば量的、なければ質的）',
      '<b>郵便番号・出席番号・電話番号・商品ID</b>は数字で書かれていても区別ラベルなので<b>質的データ（名義尺度）</b>！'
    ],
    note: '▶ 講義 3:41:11 ｜ 性別を「男=1, 女=2」とコード化しても、平均1.5に意味はないから質的データ！'
  },
  {
    tag: 'SLIDE 2/5 // 3質問フローで4尺度を一発判定',
    title: '「時点＝間隔・長さ＝比例」！3つのYes/Noで迷いゼロ',
    bigBadge: '2025本試 4尺度水準の判定 正答率 29%！',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- Q1 -->
      <rect x="14" y="18" width="122" height="50" rx="7" fill="#0f1d36" stroke="#38bdf8"/>
      <text x="75" y="39" fill="#38bdf8" font-size="13.5" font-weight="bold" text-anchor="middle">Q1. 大小の順番に</text>
      <text x="75" y="55" fill="#38bdf8" font-size="10" font-weight="bold" text-anchor="middle">意味はある？</text>
      <!-- No -> 名義 -->
      <line x1="75" y1="68" x2="75" y2="106" stroke="#ff4d6d" stroke-width="1.8"/>
      <text x="84" y="90" fill="#ff4d6d" font-size="12.5" font-weight="bold">NO</text>
      <rect x="14" y="106" width="122" height="58" rx="7" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="75" y="125" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">名義尺度</text>
      <text x="75" y="142" fill="#f1f5f9" font-size="9" text-anchor="middle">血液型・郵便番号</text>
      <text x="75" y="156" fill="#94a3b8" font-size="9" text-anchor="middle">（一致/不一致のみ）</text>

      <!-- Yes -> Q2 -->
      <line x1="136" y1="43" x2="164" y2="43" stroke="#00e699" stroke-width="1.8"/>
      <text x="150" y="36" fill="#00e699" font-size="12.5" font-weight="bold" text-anchor="middle">YES</text>
      <rect x="164" y="18" width="128" height="50" rx="7" fill="#0f1d36" stroke="#00e5ff"/>
      <text x="228" y="39" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">Q2. 間隔(差)が</text>
      <text x="228" y="55" fill="#00e5ff" font-size="10" font-weight="bold" text-anchor="middle">均等と言える？</text>
      <!-- No -> 順序 -->
      <line x1="228" y1="68" x2="228" y2="106" stroke="#ffb020" stroke-width="1.8"/>
      <text x="237" y="90" fill="#ffb020" font-size="12.5" font-weight="bold">NO</text>
      <rect x="164" y="106" width="128" height="58" rx="7" fill="#2a1f08" stroke="#ffb020"/>
      <text x="228" y="125" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">順序尺度</text>
      <text x="228" y="142" fill="#f1f5f9" font-size="9" text-anchor="middle">順位・震度・5段階評価</text>
      <text x="228" y="156" fill="#94a3b8" font-size="9" text-anchor="middle">（1位-2位≠2位-3位）</text>

      <!-- Yes -> Q3 -->
      <line x1="292" y1="43" x2="320" y2="43" stroke="#00e699" stroke-width="1.8"/>
      <text x="306" y="36" fill="#00e699" font-size="12.5" font-weight="bold" text-anchor="middle">YES</text>
      <rect x="320" y="18" width="132" height="50" rx="7" fill="#0f1d36" stroke="#c084fc"/>
      <text x="386" y="39" fill="#c084fc" font-size="13.5" font-weight="bold" text-anchor="middle">Q3. 0＝完全に無＆</text>
      <text x="386" y="55" fill="#c084fc" font-size="10" font-weight="bold" text-anchor="middle">「2倍」に意味あり？</text>
      <!-- No -> 間隔 -->
      <line x1="386" y1="68" x2="386" y2="106" stroke="#c084fc" stroke-width="1.8"/>
      <text x="395" y="90" fill="#c084fc" font-size="12.5" font-weight="bold">NO</text>
      <rect x="314" y="106" width="138" height="58" rx="7" fill="#23123b" stroke="#c084fc" stroke-width="1.8"/>
      <text x="383" y="124" fill="#c084fc" font-size="13.5" font-weight="bold" text-anchor="middle">間隔尺度 ★超頻出</text>
      <text x="383" y="141" fill="#f1f5f9" font-size="9" text-anchor="middle">気温(℃)・西暦・時刻(時点)</text>
      <text x="383" y="155" fill="#ffb020" font-size="9" font-weight="bold" text-anchor="middle">差○ / 比×（20℃≠10℃の2倍）</text>

      <!-- Yes -> 比例 -->
      <line x1="452" y1="43" x2="474" y2="43" stroke="#00e699" stroke-width="1.8"/>
      <rect x="474" y="18" width="112" height="146" rx="7" fill="#062e24" stroke="#00e699" stroke-width="2"/>
      <text x="530" y="42" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">比例尺度</text>
      <text x="530" y="64" fill="#f1f5f9" font-size="13.5" text-anchor="middle">長さ・重さ</text>
      <text x="530" y="82" fill="#f1f5f9" font-size="11.5" text-anchor="middle">金額・人数</text>
      <text x="530" y="100" fill="#00e699" font-size="11.5" font-weight="bold" text-anchor="middle">経過時間(長さ)</text>
      <text x="530" y="124" fill="#f1f5f9" font-size="12.5" text-anchor="middle">0＝完全にゼロ!</text>
      <text x="530" y="142" fill="#00e5ff" font-size="11.5" font-weight="bold" text-anchor="middle">差○ ／ 比(2倍)○</text>
    </svg>`,
    compare: [
      { head: '間隔尺度（時点・目盛り基準）', body: '時刻(10時)・西暦(2026年)・摂氏(℃)\n0は人間が決めた仮基準→「2倍」はNG！', tone: 'warn' },
      { head: '比例尺度（長さ・量そのもの）', body: '経過時間(30分)・身長・金額・絶対温度(K)\n0＝完全に無→「2倍」に意味あり！', tone: 'good' }
    ],
    points: [
      '2025本試で<b>正答率29%</b>まで落ちた最難関！ポイントは<b>「時点(何時・何年)＝間隔」「長さ(何分間・何cm)＝比例」</b>',
      '「20℃は10℃の2倍暑い？→NO（間隔）」「20分は10分の2倍長い？→YES（比例）」と<b>2倍テスト</b>で1秒判定！'
    ],
    note: '▶ 間隔尺度 3:43:10 ｜ 「テストの偏差値」も0が基準点じゃないから間隔尺度！'
  },
  {
    tag: 'SLIDE 3/5 // オープンデータの3条件',
    title: '二次利用可・機械判読(CSV等)・無償！利用申請必須はウソ',
    bigBadge: '2026本試 オープンデータ：41%が「利用申請必須」と誤答！',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 3条件カード -->
      <rect x="16" y="14" width="180" height="96" rx="8" fill="#0f1d36" stroke="#00e699" stroke-width="1.8"/>
      <text x="106" y="36" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">① 二次利用が可能</text>
      <text x="106" y="58" fill="#f1f5f9" font-size="13.5" text-anchor="middle">営利目的も含めて</text>
      <text x="106" y="74" fill="#f1f5f9" font-size="10" text-anchor="middle">加工・再配布が自由</text>
      <text x="106" y="96" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">※事前の利用申請不要！</text>

      <rect x="210" y="14" width="180" height="96" rx="8" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.8"/>
      <text x="300" y="36" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">② 機械判読に適す</text>
      <text x="300" y="58" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">○ CSV / JSON / XML</text>
      <text x="300" y="76" fill="#f1f5f9" font-size="11.5" text-anchor="middle">PCがそのまま自動処理できる</text>
      <text x="300" y="96" fill="#ff4d6d" font-size="13" font-weight="bold" text-anchor="middle">× PDF・画像・セル結合表</text>

      <rect x="404" y="14" width="180" height="96" rx="8" fill="#0f1d36" stroke="#ffb020" stroke-width="1.8"/>
      <text x="494" y="36" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">③ 無償で利用できる</text>
      <text x="494" y="58" fill="#f1f5f9" font-size="13.5" text-anchor="middle">誰でも無料で入手OK</text>
      <text x="494" y="76" fill="#94a3b8" font-size="11.5" text-anchor="middle">（政府e-Statや自治体公開）</text>
      <text x="494" y="96" fill="#ffb020" font-size="13" font-weight="bold" text-anchor="middle">出典明記(CC BY等)が基本</text>

      <!-- 2026本試の罠バー -->
      <rect x="16" y="124" width="568" height="42" rx="7" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.8"/>
      <text x="300" y="142" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">🚨 2026本試 41%が落ちた罠：「加工・二次利用するには毎回、自治体への利用申請が必要」</text>
      <text x="300" y="158" fill="#f1f5f9" font-size="10" text-anchor="middle">→ 大ウソ！ ルール（出典記載など）を守れば「申請ナシ」で自由に二次利用・商用活用できるのがオープンデータ！</text>
    </svg>`,
    points: [
      'オープンデータの3条件＝<b>①二次利用可（商用OK・申請不要） ②機械判読可能（CSV等） ③無償</b>',
      '<b>PDFやスキャン画像</b>は人間には読めてもプログラムで集計しにくい（機械判読性が低い）ので要注意！'
    ],
    note: '「オープン(開かれた)データ」＝いちいち許可申請しなくていいからアプリや研究にガンガン使える！'
  },
  {
    tag: 'SLIDE 4/5 // データ前処理（クレンジング）の罠',
    title: '欠損値を「0埋め」すると平均が歪む！表記揺れ・異常値も整える',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 欠損値0埋めの事故 -->
      <rect x="16" y="14" width="336" height="152" rx="8" fill="#0f1d36" stroke="#ff4d6d"/>
      <text x="184" y="34" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">① 欠損値（未入力）を安易に「0」埋めする大事故</text>
      <text x="184" y="54" fill="#f1f5f9" font-size="13" text-anchor="middle">テスト点数：[ 80,  80,  80,  <tspan fill="#ffb020" font-weight="bold">(未受験)</tspan> ]</text>
      <rect x="28" y="66" width="312" height="38" rx="5" fill="#062e24" stroke="#00e699"/>
      <text x="184" y="82" fill="#00e699" font-size="13" font-weight="bold" text-anchor="middle">○ 欠損を除外して3人で計算：240 ÷ 3 ＝ 80点</text>
      <text x="184" y="97" fill="#94a3b8" font-size="9" text-anchor="middle">（実態通りの正しい平均値！）</text>
      <rect x="28" y="112" width="312" height="42" rx="5" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="184" y="129" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">× 0点で埋めて4人で計算：240 ÷ 4 ＝ 60点！</text>
      <text x="184" y="145" fill="#f1f5f9" font-size="10" text-anchor="middle">平均が−20点も激落ち＆分散も爆増する大失敗！</text>

      <!-- 右：表記揺れ＆異常値 -->
      <rect x="366" y="14" width="218" height="72" rx="8" fill="#0f1d36" stroke="#00e5ff"/>
      <text x="475" y="33" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">② 表記揺れの統一</text>
      <text x="475" y="53" fill="#f1f5f9" font-size="13" text-anchor="middle">「東京」「東京都」「ＴＯＫＹＯ」</text>
      <text x="475" y="72" fill="#00e699" font-size="12" font-weight="bold" text-anchor="middle">→ 統一しないと別物集計される!</text>

      <rect x="366" y="96" width="218" height="70" rx="8" fill="#0f1d36" stroke="#ffb020"/>
      <text x="475" y="115" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">③ 異常値（明らかな誤り）</text>
      <text x="475" y="135" fill="#f1f5f9" font-size="13" text-anchor="middle">身長「1750cm」・年齢「-5歳」</text>
      <text x="475" y="153" fill="#94a3b8" font-size="11.5" text-anchor="middle">入力ミスや故障が明確→修正/除外</text>
    </svg>`,
    points: [
      '<b>欠損値</b>を安易に <b>0 で埋めると平均値が大きく下がり分布が歪む</b>！除外するか適切に補完する',
      '<b>表記揺れ</b>（全角/半角・略称）はPCが別データと判定して集計が壊れるため、分析前に必ず統一（前処理）する'
    ],
    note: '▶ 前処理と分布 3:46:20 ｜ 「0」は「データ無し」ではなく「数値のゼロ」として計算されてしまう！'
  },
  {
    tag: 'SLIDE 5/5 // 外れ値 vs 異常値の正しい扱い',
    title: '外れ値は「即削除」厳禁！まず原因を確認し、あり/なし両方で比較',
    svg: `<svg viewBox="0 0 600 320" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e699"/></marker><marker id="m-amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ffb020"/></marker><marker id="m-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ff4d6d"/></marker><marker id="m-cy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e5ff"/></marker><marker id="m-mut" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#94a3b8"/></marker><marker id="m-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#c084fc"/></marker></defs><line x1="24" y1="64" x2="576" y2="64" stroke="#94a3b8" stroke-width="2"/><circle cx="142.8" cy="52" r="7" fill="#00e5ff"/><circle cx="164.4" cy="52" r="7" fill="#00e5ff"/><circle cx="180.60000000000002" cy="52" r="7" fill="#00e5ff"/><circle cx="191.4" cy="52" r="7" fill="#00e5ff"/><circle cx="202.20000000000002" cy="52" r="7" fill="#00e5ff"/><circle cx="213" cy="52" r="7" fill="#00e5ff"/><circle cx="229.20000000000002" cy="52" r="7" fill="#00e5ff"/><circle cx="240" cy="52" r="7" fill="#00e5ff"/><circle cx="261.6" cy="52" r="7" fill="#00e5ff"/><circle cx="277.8" cy="52" r="7" fill="#00e5ff"/><circle cx="520.8" cy="52" r="9" fill="#ff4d6d" stroke="#fff" stroke-width="2"/><text x="520.8" y="28" fill="#ff4d6d" font-size="14" font-weight="bold" text-anchor="middle">外れ値</text><text x="150" y="86" fill="#94a3b8" font-size="13.5" font-weight="normal" text-anchor="middle">ふつうの値のかたまり</text><rect x="196" y="100" width="208" height="42" rx="8" fill="#2d1020" stroke="#ff4d6d" stroke-width="2"/><text x="300" y="127" fill="#ff4d6d" font-size="15" font-weight="bold" text-anchor="middle">外れ値を発見！</text><rect x="20" y="100" width="150" height="42" rx="8" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.6" stroke-dasharray="5 3"/><text x="95" y="118" fill="#ff4d6d" font-size="14" font-weight="bold" text-anchor="middle">❌ 即削除</text><text x="95" y="136" fill="#94a3b8" font-size="13.5" font-weight="normal" text-anchor="middle">理由も調べず消す</text><line x1="196" y1="121" x2="172" y2="121" stroke="#ff4d6d" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#m-red)"/><line x1="300" y1="144" x2="300" y2="168" stroke="#ffb020" stroke-width="3" marker-end="url(#m-amb)"/><rect x="180" y="170" width="240" height="40" rx="8" fill="#2b1d06" stroke="#ffb020" stroke-width="2"/><text x="300" y="196" fill="#ffb020" font-size="15" font-weight="bold" text-anchor="middle">まず「原因」を確認</text><path d="M250,212 L150,238" fill="none" stroke="#ffb020" stroke-width="2" marker-end="url(#m-amb)"/><path d="M350,212 L450,238" fill="none" stroke="#00e699" stroke-width="2" marker-end="url(#m-grn)"/><rect x="14" y="240" width="282" height="66" rx="8" fill="#0f1d36" stroke="#ffb020" stroke-width="1.6"/><text x="155" y="262" fill="#ffb020" font-size="14" font-weight="bold" text-anchor="middle">入力ミス・測定ミス</text><text x="155" y="284" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="middle">→ 修正 or 除外(理由を記録)</text><rect x="304" y="240" width="282" height="66" rx="8" fill="#062e24" stroke="#00e699" stroke-width="2"/><text x="445" y="262" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">本物の特大データ(大ヒット日等)</text><text x="445" y="284" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="middle">→ 残す・あり/なし両方で比較</text></svg>`,
    compare: [
      { head: '× よくある誤答（NG対応）', body: '・他の値と離れているから理由も調べず即削除\n・「外れ値は常に測定ミスだから除外すべき」', tone: 'bad' },
      { head: '○ 正しいデータ分析の姿勢', body: '・まず原因を確認（入力ミス＝異常値か、本物の希少データか）\n・本物の特大イベント等なら残す／あり・なし両方で比較検討', tone: 'good' }
    ],
    points: [
      '<b>外れ値</b>は「他から大きく離れた値」のこと。<b>入力ミスとは限らず、重要な発見（大ヒット日・災害日など）</b>の場合もある！',
      '「外れ値を見つけたら無条件で即削除する」という選択肢は共テの定番ひっかけ→<b>必ず原因確認！</b>'
    ],
    note: '▶ クイズ(外れ値) 1:59:33 ｜ 原因不明のまま消すと「都合の悪いデータを隠した(恣意的操作)」ことになる！'
  }
];

/* =========================================================
 * q4-02：度数・クロス・箱ひげ・分散・移動平均（6枚）
 * ========================================================= */
window.INFO_SLIDES['q4-02'] = [
  {
    tag: 'SLIDE 1/6 // 度数分布表 ＆ ヒストグラムの注意点',
    title: '階級にまとめると「正確な平均・最大最小」は復元できない！',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 左：度数分布表ミニ -->
      <rect x="16" y="14" width="290" height="152" rx="8" fill="#0f1d36" stroke="#38bdf8"/>
      <text x="161" y="34" fill="#38bdf8" font-size="13.5" font-weight="bold" text-anchor="middle">度数分布表（計20人）の3指標</text>
      <g font-size="10" text-anchor="middle">
        <text x="64" y="54" fill="#94a3b8">階級(以上〜未満)</text>
        <text x="142" y="54" fill="#f1f5f9">度数</text>
        <text x="198" y="54" fill="#00e5ff">相対度数</text>
        <text x="264" y="54" fill="#00e699">累積相対</text>
        <line x1="26" y1="60" x2="296" y2="60" stroke="#1e3a5f"/>

        <text x="64" y="80" fill="#f1f5f9">0〜20</text><text x="142" y="80" fill="#f1f5f9">4</text>
        <text x="198" y="80" fill="#00e5ff">0.20</text><text x="264" y="80" fill="#00e699">0.20</text>

        <text x="64" y="104" fill="#f1f5f9">20〜40</text><text x="142" y="104" fill="#f1f5f9">10</text>
        <text x="198" y="104" fill="#00e5ff">0.50</text><text x="264" y="104" fill="#00e699">0.70</text>

        <text x="64" y="128" fill="#f1f5f9">40〜60</text><text x="142" y="128" fill="#f1f5f9">6</text>
        <text x="198" y="128" fill="#00e5ff">0.30</text><text x="264" y="128" fill="#00e699">1.00</text>
      </g>
      <text x="161" y="154" fill="#ffb020" font-size="12" font-weight="bold" text-anchor="middle">相対度数＝度数÷合計 ／ 累積相対＝上から足し上げ</text>

      <!-- 右：読み取りの罠2つ -->
      <rect x="320" y="14" width="264" height="72" rx="8" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="452" y="34" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">🚨 階級化で失われる情報</text>
      <text x="452" y="54" fill="#f1f5f9" font-size="12" text-anchor="middle">「40〜60未満に6人」→ 最大値が59か41か不明!</text>
      <text x="452" y="72" fill="#ffb020" font-size="11.5" font-weight="bold" text-anchor="middle">正確な平均・最大値・最小値は読めない！</text>

      <rect x="320" y="96" width="264" height="70" rx="8" fill="#0f1d36" stroke="#c084fc"/>
      <text x="452" y="116" fill="#c084fc" font-size="13.5" font-weight="bold" text-anchor="middle">ヒストグラムの「階級幅」の罠</text>
      <text x="452" y="136" fill="#f1f5f9" font-size="12.5" text-anchor="middle">・幅が広すぎ → 2つの山が潰れて1つに見える</text>
      <text x="452" y="153" fill="#f1f5f9" font-size="10.5" text-anchor="middle">・幅が狭すぎ → ガタガタで全体像が見えない</text>
    </svg>`,
    points: [
      '<b>相対度数＝度数÷総数</b>（合計1.0）、<b>累積相対度数</b>は下から割合を積み上げた値（最後は必ず1.0）',
      '度数分布表・ヒストグラムからは<b>正確な平均値・最大値・最小値は復元できない</b>（わかるのは階級値を使った近似値だけ！）'
    ],
    note: '▶ 講義 3:48:32 ｜ 2つのヒストグラムを比べるときは「横軸の階級幅」と「縦軸の目盛り」が揃っているか即チェック！'
  },
  {
    tag: 'SLIDE 2/6 // クロス集計表の「分母すり替え罠」',
    title: '人数が違う群は割合で比較！ただし「行と列のどっちが分母か」厳確認',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- クロス表 -->
      <rect x="16" y="16" width="318" height="148" rx="8" fill="#0f1d36" stroke="#00e5ff"/>
      <text x="175" y="36" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">例：学年別「アプリ利用あり」クロス集計表</text>
      <g font-size="11" text-anchor="middle">
        <text x="64" y="60" fill="#94a3b8">学年</text>
        <text x="134" y="60" fill="#00e699" font-weight="bold">利用あり</text>
        <text x="204" y="60" fill="#94a3b8">利用なし</text>
        <text x="278" y="60" fill="#ffb020" font-weight="bold">合計(分母)</text>
        <line x1="26" y1="67" x2="324" y2="67" stroke="#1e3a5f"/>

        <text x="64" y="92" fill="#f1f5f9" font-weight="bold">1年生</text>
        <text x="134" y="92" fill="#f1f5f9">60人</text>
        <text x="204" y="92" fill="#94a3b8">40人</text>
        <text x="278" y="92" fill="#ffb020">100人</text>

        <text x="64" y="122" fill="#f1f5f9" font-weight="bold">2年生</text>
        <text x="134" y="122" fill="#f1f5f9">40人</text>
        <text x="204" y="122" fill="#94a3b8">10人</text>
        <text x="278" y="122" fill="#ffb020">50人</text>
      </g>
      <text x="175" y="152" fill="#38bdf8" font-size="13.5" text-anchor="middle">人数だけ見ると「1年60人 ＞ 2年40人」だが…</text>

      <!-- 右：割合比較＆分母罠 -->
      <rect x="348" y="16" width="236" height="72" rx="8" fill="#062e24" stroke="#00e699"/>
      <text x="466" y="36" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">○ 正しい比較（各学年を分母に）</text>
      <text x="466" y="57" fill="#f1f5f9" font-size="13.5" text-anchor="middle">1年生：60 ÷ 100 ＝ <tspan fill="#38bdf8" font-weight="bold">60%</tspan></text>
      <text x="466" y="77" fill="#f1f5f9" font-size="13" text-anchor="middle">2年生：40 ÷ 50 ＝ <tspan fill="#00e699" font-weight="bold">80%（高い!）</tspan></text>

      <rect x="348" y="98" width="236" height="66" rx="8" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="466" y="118" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">🚨 分母すり替え罠に超注意!</text>
      <text x="466" y="138" fill="#f1f5f9" font-size="13" text-anchor="middle">「1年のうち利用あり」→ 60÷100</text>
      <text x="466" y="154" fill="#ffb020" font-size="10" font-weight="bold" text-anchor="middle">「利用ありのうち1年」→ 60÷(60+40)!</text>
    </svg>`,
    points: [
      '人数が違うグループを比較するときは、人数（60人 vs 40人）ではなく<b>割合（60% vs 80%）</b>で比較するのが鉄則！',
      '問題文の<b>「〜のうち（〜における）」の直前が分母</b>！行の合計か、列の合計か、全体合計かを必ず丸で囲む'
    ],
    note: '▶ クロス集計割合 3:50:44 ｜ 「AのうちBの割合」と「BのうちAの割合」のすり替えは共通テスト大問4の常連！'
  },
  {
    tag: 'SLIDE 3/6 // 右裾長分布・四分位数・外れ値基準',
    title: '右裾長は「最頻＜中央＜平均」！外れ値基準は Q3 + 1.5×IQR',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 左：右裾長分布 -->
      <rect x="16" y="14" width="276" height="152" rx="8" fill="#0f1d36" stroke="#ffb020"/>
      <text x="154" y="34" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">右に裾が長い分布（年収・貯蓄額など）</text>
      <!-- 曲線 -->
      <path d="M 36 126 Q 72 34 114 78 T 270 124" fill="#ffb020" fill-opacity="0.2" stroke="#ffb020" stroke-width="2"/>
      <line x1="30" y1="126" x2="276" y2="126" stroke="#94a3b8"/>
      <!-- 3本線 -->
      <line x1="80" y1="54" x2="80" y2="126" stroke="#00e699" stroke-width="2"/>
      <text x="80" y="141" fill="#00e699" font-size="12.5" font-weight="bold" text-anchor="middle">最頻値</text>
      <line x1="122" y1="84" x2="122" y2="126" stroke="#00e5ff" stroke-width="2"/>
      <text x="122" y="141" fill="#00e5ff" font-size="12.5" font-weight="bold" text-anchor="middle">中央値</text>
      <line x1="176" y1="104" x2="176" y2="126" stroke="#ff4d6d" stroke-width="2"/>
      <text x="176" y="141" fill="#ff4d6d" font-size="12.5" font-weight="bold" text-anchor="middle">平均値→</text>
      <text x="154" y="159" fill="#f1f5f9" font-size="11.5" font-weight="bold" text-anchor="middle">平均が右の大値に引っ張られ 最頻＜中央＜平均!</text>

      <!-- 右：四分位数＆1.5IQR -->
      <rect x="306" y="14" width="278" height="152" rx="8" fill="#0f1d36" stroke="#00e5ff"/>
      <text x="445" y="34" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">四分位数（昇順に並べて半分×半分！）</text>
      <text x="320" y="56" fill="#f1f5f9" font-size="11.5">・奇数個(例7個)：中央4番目を<tspan fill="#ffb020" font-weight="bold">除いて</tspan>前半3/後半3</text>
      <text x="320" y="75" fill="#f1f5f9" font-size="12">・偶数個(例8個)：真ん中で割って前半4/後半4</text>
      <rect x="318" y="86" width="254" height="30" rx="5" fill="#06283d" stroke="#00e5ff"/>
      <text x="445" y="105" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">四分位範囲 IQR ＝ Q3 − Q1（箱の幅!）</text>
      <rect x="318" y="122" width="254" height="36" rx="5" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="445" y="138" fill="#ff4d6d" font-size="10.5" font-weight="bold" text-anchor="middle">外れ値の基準（箱から1.5倍超え）：</text>
      <text x="445" y="153" fill="#f1f5f9" font-size="10" text-anchor="middle">Q1 − 1.5×IQR 未満 ／ Q3 ＋ 1.5×IQR 超</text>
    </svg>`,
    points: [
      '<b>右に裾が長い分布</b>（一部の超高額データあり）は平均が右へ引っ張られ <b>最頻値 ＜ 中央値 ＜ 平均値</b>',
      '四分位範囲 <b>IQR = Q3 − Q1</b>。外れ値は <b>`Q1 − 1.5×IQR` より小、または `Q3 + 1.5×IQR` より大</b>と定義されることが多い'
    ],
    note: '平均値は外れ値に弱い！外れ値や偏りが大きいデータでは「中央値」が代表的な実感に近いよ。'
  },
  {
    tag: 'SLIDE 4/6 // 箱ひげ図の読み方と「絶対に言えない4つ」',
    title: '各区間は約25%（長い＝まばら）！平均・人数・山の数・個人は読めない',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 箱ひげ図本体 -->
      <line x1="50" y1="62" x2="120" y2="62" stroke="#00e5ff" stroke-width="2.5"/>
      <line x1="50" y1="48" x2="50" y2="76" stroke="#00e5ff" stroke-width="2.5"/>
      <rect x="120" y="38" width="210" height="48" fill="#06283d" stroke="#00e5ff" stroke-width="2.5"/>
      <line x1="176" y1="38" x2="176" y2="86" stroke="#ffb020" stroke-width="3"/>
      <line x1="330" y1="62" x2="540" y2="62" stroke="#00e5ff" stroke-width="2.5"/>
      <line x1="540" y1="48" x2="540" y2="76" stroke="#00e5ff" stroke-width="2.5"/>

      <!-- 25%ラベル -->
      <g font-size="10" text-anchor="middle" font-weight="bold">
        <text x="85" y="30" fill="#00e699">約25%</text>
        <text x="148" y="30" fill="#00e699">約25%(密集!)</text>
        <text x="253" y="30" fill="#38bdf8">約25%(まばら)</text>
        <text x="435" y="30" fill="#38bdf8">約25%(長い＝薄く広がる)</text>
      </g>
      <g font-size="9" fill="#94a3b8" text-anchor="middle">
        <text x="50" y="96">最小</text><text x="120" y="96">Q1</text>
        <text x="176" y="98" fill="#ffb020" font-weight="bold">中央値(Q2)</text>
        <text x="330" y="96">Q3</text><text x="540" y="96">最大</text>
      </g>

      <!-- 絶対に言えない4つバー -->
      <rect x="18" y="110" width="564" height="58" rx="8" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.8"/>
      <text x="300" y="130" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">🚨 箱ひげ図だけでは「絶対に言えない4大NG」（即バツ選択肢！）</text>
      <text x="300" y="152" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">① 平均値(※＋印がない限り)  ② 総人数  ③ 山の数(二峰性)  ④ 個人の成績推移</text>
    </svg>`,
    compare: [
      { head: '箱ひげ図で「言える」こと', body: '・4区間それぞれに約25%のデータが入る\n・幅が狭い＝密集 ／ 幅が長い＝まばら\n（× 長いから人数が多い、は大ウソ！）', tone: 'good' },
      { head: '箱ひげ図で「言えない」4つ', body: '① 正確な平均値 ② データの総人数\n③ ヒストグラムの山の数（分布の形）\n④ 特定個人の変化（例：A君が上がった）', tone: 'bad' }
    ],
    points: [
      '箱やひげの<b>「長さが長い＝データが多い」は最大の誤解</b>！4区間の割合は全部約25%なので、<b>長いほど「まばら」</b>',
      '<b>平均・総人数・山の数・個人追跡</b>の4つは箱ひげ図だけでは判定不能！選択肢に出たら即切りできるボーナスポイント！'
    ],
    note: '▶ 箱ひげ・相関・回帰 3:52:18 ｜ 「中央値より上の点数が増えた」は言えても「全員の点数が上がった」は個人追跡なのでNG！'
  },
  {
    tag: 'SLIDE 5/6 // 分散・標準偏差(SD)のデータ変換',
    title: '全員 +a 点しても散らばり不変！k倍すると SDはk倍・分散はk²倍',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 左：+a（平行移動） -->
      <rect x="16" y="16" width="276" height="148" rx="8" fill="#0f1d36" stroke="#00e699" stroke-width="1.8"/>
      <text x="154" y="38" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">① 全員に ＋a（例：全員＋10点）</text>
      <!-- 平行移動ドット -->
      <line x1="40" y1="68" x2="268" y2="68" stroke="#475569"/>
      <circle cx="70" cy="68" r="5" fill="#94a3b8"/><circle cx="100" cy="68" r="5" fill="#94a3b8"/><circle cx="130" cy="68" r="5" fill="#94a3b8"/>
      <text x="162" y="72" fill="#00e699" font-size="13.5" font-weight="bold">+10→</text>
      <circle cx="196" cy="68" r="5" fill="#00e699"/><circle cx="226" cy="68" r="5" fill="#00e699"/><circle cx="256" cy="68" r="5" fill="#00e699"/>

      <text x="154" y="102" fill="#f1f5f9" font-size="13.5" text-anchor="middle">平均値：＋a 増える</text>
      <text x="154" y="124" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">分散・SD：変わらない（不変!）</text>
      <text x="154" y="148" fill="#94a3b8" font-size="12.5" text-anchor="middle">全体が横にズレただけで「散らばり幅」は同じ!</text>

      <!-- 右：×k（拡大縮小） -->
      <rect x="308" y="16" width="276" height="148" rx="8" fill="#0f1d36" stroke="#ffb020" stroke-width="1.8"/>
      <text x="446" y="38" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">② 全員を k倍（例：点数2倍・単位換算）</text>
      <text x="446" y="66" fill="#f1f5f9" font-size="13.5" text-anchor="middle">平均値  ：k 倍（2倍）</text>
      <text x="446" y="92" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">標準偏差SD：|k| 倍（2倍）</text>
      <rect x="330" y="106" width="232" height="32" rx="6" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="446" y="127" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">分散(2乗)：k² 倍（2²＝4倍!!）</text>
      <text x="446" y="154" fill="#94a3b8" font-size="12.5" text-anchor="middle">分散は「偏差の2乗の平均」だから2乗倍になる!</text>
    </svg>`,
    points: [
      'データ全体に <b>+a（全員+10点など）</b>しても、平均は +a されるが<b>分散・標準偏差(SD)は一切変わらない</b>！',
      'データ全体を <b>k倍</b>すると、平均とSDは <b>k倍</b>（絶対値）、<b>分散だけは 2乗の `k²` 倍</b>になる（2倍なら分散は4倍！）'
    ],
    note: '▶ 分散SD変換 4:03:55 ｜ 数学Ⅰ「データの分析」と完全共通の超おいしい得点源！'
  },
  {
    tag: 'SLIDE 6/6 // 移動平均 ＆ グラフの視覚トリック',
    title: '移動平均はトレンドを見る道具！日次の上下とはズレる＆縦軸始点に注意',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 左：移動平均イメージ -->
      <rect x="16" y="14" width="316" height="152" rx="8" fill="#0f1d36" stroke="#00e5ff"/>
      <text x="174" y="34" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">移動平均（例：7日間の平均をずらしてプロット）</text>
      <line x1="36" y1="126" x2="314" y2="126" stroke="#475569"/>
      <!-- 日次ギザギザ -->
      <polyline points="42,110 68,84 94,116 120,76 146,104 172,62 198,94 224,52 250,74 276,46 302,68"
        fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="3,2"/>
      <!-- 移動平均なめらか線 -->
      <polyline points="68,104 120,96 172,84 224,72 276,60 302,56"
        fill="none" stroke="#00e699" stroke-width="3"/>
      <text x="174" y="144" fill="#00e699" font-size="13" font-weight="bold" text-anchor="middle">緑：短期の曜日変動をならして長期トレンドを把握！</text>
      <text x="174" y="159" fill="#ffb020" font-size="9" text-anchor="middle">※移動平均が上がってる日でも、単日の生値は下がることがある!</text>

      <!-- 右：縦軸始点トリック -->
      <rect x="346" y="14" width="238" height="152" rx="8" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="465" y="34" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">🚨 グラフの縦軸始点トリック</text>
      <line x1="378" y1="122" x2="554" y2="122" stroke="#94a3b8"/>
      <line x1="378" y1="48" x2="378" y2="122" stroke="#94a3b8"/>
      <text x="372" y="56" fill="#f1f5f9" font-size="12.5" text-anchor="end">100</text>
      <text x="372" y="122" fill="#ff4d6d" font-size="12.5" font-weight="bold" text-anchor="end">95!</text>
      <rect x="406" y="102" width="44" height="20" fill="#38bdf8"/>
      <text x="428" y="96" fill="#f1f5f9" font-size="12.5" text-anchor="middle">96</text>
      <rect x="482" y="58" width="44" height="64" fill="#ff4d6d"/>
      <text x="504" y="53" fill="#ff4d6d" font-size="12" font-weight="bold" text-anchor="middle">99</text>
      <text x="465" y="142" fill="#ffb020" font-size="13" font-weight="bold" text-anchor="middle">見た目は3倍でも実は96→99(+3%)!</text>
      <text x="465" y="158" fill="#f1f5f9" font-size="10" text-anchor="middle">棒グラフは縦軸が「0始まり」か即確認</text>
    </svg>`,
    points: [
      '<b>移動平均</b>は曜日ごとのギザギザ（短期変動）をならして全体傾向を見る手法。<b>移動平均が上昇＝毎日必ず前日超え、は誤り！</b>',
      '棒グラフで<b>縦軸の始点を0以外（95始まり等）</b>に切ると、わずかな差が数倍に見える錯覚（印象操作）に注意！'
    ],
    note: '大問4のグラフ問題を見たら、真っ先に「縦軸の0（始点）」と「単位」に指差し確認するクセをつけよう！'
  }
];

/* =========================================================
 * q4-03：相関・回帰・残差補正・60分戦略（6枚）
 * ========================================================= */
window.INFO_SLIDES['q4-03'] = [
  {
    tag: 'SLIDE 1/6 // 散布図・共分散・相関係数 r',
    title: '相関係数 r は「−1〜+1」で単位不変！直線関係の向きと強さ',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 正の相関 -->
      <rect x="16" y="14" width="180" height="114" rx="8" fill="#0f1d36" stroke="#00e699"/>
      <text x="106" y="32" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">正の相関（r ≒ +1）</text>
      <line x1="36" y1="112" x2="176" y2="112" stroke="#475569"/><line x1="36" y1="42" x2="36" y2="112" stroke="#475569"/>
      <g fill="#00e699">
        <circle cx="52" cy="100" r="3.5"/><circle cx="72" cy="90" r="3.5"/><circle cx="94" cy="80" r="3.5"/>
        <circle cx="116" cy="70" r="3.5"/><circle cx="138" cy="58" r="3.5"/><circle cx="158" cy="48" r="3.5"/>
      </g>
      <text x="106" y="124" fill="#94a3b8" font-size="12.5" text-anchor="middle">右上がり・共分散 ＞ 0</text>

      <!-- 無相関 -->
      <rect x="210" y="14" width="180" height="114" rx="8" fill="#0f1d36" stroke="#94a3b8"/>
      <text x="300" y="32" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">無相関（r ≒ 0）</text>
      <line x1="230" y1="112" x2="370" y2="112" stroke="#475569"/><line x1="230" y1="42" x2="230" y2="112" stroke="#475569"/>
      <g fill="#38bdf8">
        <circle cx="250" cy="56" r="3.5"/><circle cx="272" cy="98" r="3.5"/><circle cx="294" cy="64" r="3.5"/>
        <circle cx="316" cy="92" r="3.5"/><circle cx="338" cy="52" r="3.5"/><circle cx="352" cy="86" r="3.5"/>
      </g>
      <text x="300" y="124" fill="#94a3b8" font-size="12.5" text-anchor="middle">バラバラ・共分散 ≒ 0</text>

      <!-- 負の相関 -->
      <rect x="404" y="14" width="180" height="114" rx="8" fill="#0f1d36" stroke="#ff4d6d"/>
      <text x="494" y="32" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">負の相関（r ≒ −1）</text>
      <line x1="424" y1="112" x2="564" y2="112" stroke="#475569"/><line x1="424" y1="42" x2="424" y2="112" stroke="#475569"/>
      <g fill="#ff4d6d">
        <circle cx="442" cy="48" r="3.5"/><circle cx="464" cy="58" r="3.5"/><circle cx="486" cy="70" r="3.5"/>
        <circle cx="508" cy="82" r="3.5"/><circle cx="530" cy="92" r="3.5"/><circle cx="550" cy="104" r="3.5"/>
      </g>
      <text x="494" y="124" fill="#94a3b8" font-size="12.5" text-anchor="middle">右下がり・共分散 ＜ 0</text>

      <!-- 下バー -->
      <rect x="16" y="138" width="568" height="30" rx="6" fill="#06283d" stroke="#00e5ff"/>
      <text x="300" y="157" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">r ＝ 共分散 ÷ (SDx × SDy) ⇒ 必ず −1 ≦ r ≦ +1 ＆ 単位(cm→m等)を変えても r は不変！</text>
    </svg>`,
    points: [
      '<b>共分散</b>は単位に左右されるが、両方のSDで割った<b>相関係数 `r` は常に `−1〜+1` に収まり単位不変</b>！',
      '`r` が <b>+1</b> に近いほど強い正の相関（右上がり）、<b>−1</b> に近いほど強い負の相関（右下がり）'
    ],
    note: '▶ 講義 4:06:18 / 相関係数 4:10:18 ｜ 「xをcmからmに変えたらrは1/100になる」はウソ（共分散は変わるがrは不変）！'
  },
  {
    tag: 'SLIDE 2/6 // 相関係数 r の4大トラップ',
    title: 'U字型・傾き別物・外れ値に激弱・相関≠因果（疑似相関）',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 1. U字型 -->
      <rect x="16" y="14" width="278" height="72" rx="7" fill="#0f1d36" stroke="#c084fc"/>
      <text x="28" y="33" fill="#c084fc" font-size="13" font-weight="bold">① U字型(放物線) → r ≒ 0 でも無関係でない!</text>
      <text x="28" y="52" fill="#f1f5f9" font-size="12">r が測るのは「直線的な関係」だけ。</text>
      <text x="28" y="69" fill="#ffb020" font-size="10.5" font-weight="bold">きれいな曲線関係でも r=0 → 必ず散布図を見る!</text>

      <!-- 2. 傾きと別物 -->
      <rect x="306" y="14" width="278" height="72" rx="7" fill="#0f1d36" stroke="#38bdf8"/>
      <text x="318" y="33" fill="#38bdf8" font-size="13.5" font-weight="bold">② r の大きさ ≠ 直線の傾きの急さ！</text>
      <text x="318" y="52" fill="#f1f5f9" font-size="12">緩やかな直線でもピッタリ並べば r = +1.0。</text>
      <text x="318" y="69" fill="#94a3b8" font-size="10.5">傾きが急でもバラついていれば r は小さい。</text>

      <!-- 3. 外れ値に激弱 -->
      <rect x="16" y="96" width="278" height="72" rx="7" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="28" y="115" fill="#ff4d6d" font-size="13.5" font-weight="bold">③ たった1個の外れ値で r が激変・反転！</text>
      <text x="28" y="134" fill="#f1f5f9" font-size="12">正の相関(+1.0)でも1点外れ値が混ざるだけで</text>
      <text x="28" y="151" fill="#ffb020" font-size="10.5" font-weight="bold">負の相関へ大暴れ → 下のミニ実験で体感！</text>

      <!-- 4. 疑似相関 -->
      <rect x="306" y="96" width="278" height="72" rx="7" fill="#2a1f08" stroke="#ffb020"/>
      <text x="318" y="115" fill="#ffb020" font-size="13.5" font-weight="bold">④ 相関 ≠ 因果関係（疑似相関の罠）</text>
      <text x="318" y="134" fill="#f1f5f9" font-size="12">例：アイス売上↑ と 水難事故↑ に強い正相関</text>
      <text x="318" y="151" fill="#00e699" font-size="10.5" font-weight="bold">真犯人は第3の変数（交絡因子）「気温」!</text>
    </svg>`,
    points: [
      '相関係数 `r` は<b>直線関係のみ測定・傾きとは別物・外れ値に激弱・相関があっても因果関係とは限らない</b>の4大罠！',
      'すぐ下のミニ実験<b>「外れ値実験」</b>で、1点 `(15, 1)` を足すだけで `r = +1.000` が崩壊する瞬間を触って確認しよう！'
    ],
    note: '数値の r だけ見て結論づけるのは危険！必ず「散布図を目で見て」曲線や外れ値がないか確認する！'
  },
  {
    tag: 'SLIDE 3/6 // 回帰直線・残差・決定係数 r²・外挿',
    title: '残差＝実測−予測（和は0）／ r=0.5 なら決定係数は r²=25%！',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 左：回帰直線と残差図 -->
      <rect x="16" y="14" width="276" height="152" rx="8" fill="#0f1d36" stroke="#00e5ff"/>
      <text x="154" y="33" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">最小二乗法（残差の2乗和を最小に！）</text>
      <line x1="36" y1="142" x2="274" y2="142" stroke="#475569"/><line x1="36" y1="42" x2="36" y2="142" stroke="#475569"/>
      <!-- 回帰直線 -->
      <line x1="48" y1="130" x2="262" y2="54" stroke="#00e5ff" stroke-width="2.2"/>
      <!-- 平均点通過 -->
      <circle cx="155" cy="92" r="5" fill="#ffb020"/>
      <text x="176" y="106" fill="#ffb020" font-size="12.5" font-weight="bold">(x̄, ȳ)を必ず通過!</text>
      <!-- 上の点(残差+) -->
      <circle cx="106" cy="70" r="4.5" fill="#00e699"/>
      <line x1="106" y1="70" x2="106" y2="109" stroke="#00e699" stroke-width="2" stroke-dasharray="3,2"/>
      <text x="106" y="61" fill="#00e699" font-size="12.5" font-weight="bold" text-anchor="middle">残差＋(上)</text>
      <!-- 下の点(残差-) -->
      <circle cx="222" cy="112" r="4.5" fill="#ff4d6d"/>
      <line x1="222" y1="68" x2="222" y2="112" stroke="#ff4d6d" stroke-width="2" stroke-dasharray="3,2"/>
      <text x="226" y="128" fill="#ff4d6d" font-size="12.5" font-weight="bold" text-anchor="middle">残差−(下)</text>

      <!-- 右：公式3点セット -->
      <rect x="306" y="14" width="278" height="152" rx="8" fill="#0f1d36" stroke="#ffb020"/>
      <text x="445" y="34" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">絶対暗記の3公式 ＆ 外挿の危険</text>
      <rect x="318" y="44" width="254" height="34" rx="5" fill="#071122" stroke="#00e699"/>
      <text x="445" y="60" fill="#00e699" font-size="13" font-weight="bold" text-anchor="middle">残差 ＝ 実測値 − 予測値</text>
      <text x="445" y="73" fill="#94a3b8" font-size="12.5" text-anchor="middle">※全データの残差を合計すると必ず「0」!</text>

      <rect x="318" y="84" width="254" height="34" rx="5" fill="#071122" stroke="#c084fc"/>
      <text x="445" y="100" fill="#c084fc" font-size="13" font-weight="bold" text-anchor="middle">決定係数 R² ＝ r²（当てはまり度）</text>
      <text x="445" y="113" fill="#ffb020" font-size="12.5" font-weight="bold" text-anchor="middle">★ r = 0.5 なら r² = 0.25 (25%だけ説明!)</text>

      <rect x="318" y="124" width="254" height="34" rx="5" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="445" y="140" fill="#ff4d6d" font-size="13" font-weight="bold" text-anchor="middle">外挿（データ範囲外の予測）は危険!</text>
      <text x="445" y="153" fill="#f1f5f9" font-size="12.5" text-anchor="middle">範囲外でも直線が続く保証はない</text>
    </svg>`,
    points: [
      '回帰直線は<b>残差の2乗和を最小（最小二乗法）</b>にし、必ず<b>平均点 `(x̄, ȳ)`</b>を通る。<b>残差＝実測−予測</b>（全和は0）',
      '<b>決定係数 `r²`</b> は「`r=0.5` でも `r²=0.25`(25%)」の2乗計算に注意！データ範囲外へ伸ばす予測（<b>外挿</b>）は精度保証なし'
    ],
    note: '▶ 残差 4:14:04 ｜ 「予測−実測」と引き算の向きを逆にするミスが激多！「実(じつ)−予(よ)」の順で固定しよう！'
  },
  {
    tag: 'SLIDE 4/6 // 2026本試 桜開花日の残差補正（最難関！）',
    title: '直線より下でも「予測 ＜ 実測×2」なら改善！上だけ改善は罠',
    bigBadge: '2026本試 桜開花日・残差補正 正答率 33%（誤答28%が直線より上のみ改善）',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <text x="300" y="21" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">例：真のズレ(実測)が「+4日」のとき、補正値(予測)を当てたら誤差は縮まる？</text>
      <!-- 数直線ゾーン図 -->
      <rect x="36" y="42" width="240" height="44" fill="#062e24" stroke="#00e699" stroke-width="1.8"/>
      <text x="156" y="61" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">○ 改善ゾーン①（直線より上）</text>
      <text x="156" y="77" fill="#f1f5f9" font-size="10" text-anchor="middle">予測 0〜4日（まだ届かず→確実に改善）</text>

      <rect x="276" y="42" width="170" height="44" fill="#06283d" stroke="#00e5ff" stroke-width="2.2"/>
      <text x="361" y="61" fill="#00e5ff" font-size="11" font-weight="bold" text-anchor="middle">○ 改善ゾーン②★(見落とし28%!)</text>
      <text x="361" y="77" fill="#ffb020" font-size="10" font-weight="bold" text-anchor="middle">直線より下でも 4〜8日なら改善!</text>

      <rect x="446" y="42" width="126" height="44" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.8"/>
      <text x="509" y="61" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">× 悪化ゾーン</text>
      <text x="509" y="77" fill="#f1f5f9" font-size="10" text-anchor="middle">8日超(やりすぎ!)</text>

      <!-- 目盛り数値 -->
      <text x="36" y="102" fill="#94a3b8" font-size="10.5" text-anchor="middle">0日(補正なし)</text>
      <text x="276" y="102" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">実測 +4日(ドンピシャ)</text>
      <text x="446" y="102" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">実測×2 ＝ +8日★</text>

      <!-- 具体例検算バー -->
      <rect x="24" y="114" width="552" height="54" rx="8" fill="#0f1d36" stroke="#c084fc"/>
      <text x="300" y="133" fill="#f1f5f9" font-size="13.5" text-anchor="middle">
        具体検算：実測 +4日 に対して 予測が <tspan fill="#00e5ff" font-weight="bold">+6日</tspan>（点は直線より下）だった場合…
      </text>
      <text x="300" y="154" fill="#00e699" font-size="13" font-weight="bold" text-anchor="middle">
        補正前の誤差 4日 → 補正後の誤差 |4 − 6| ＝ 2日 に縮小！ ⇒ 予測 ＜ 実測×2 なら改善する！
      </text>
    </svg>`,
    compare: [
      { head: '× 誤答28%の思い込み', body: '「回帰直線より上にある点だけ\n誤差が縮まって改善する」', tone: 'bad' },
      { head: '○ 正しい条件（誤差の絶対値で判定）', body: '補正前より近づけばOK！\n直線より下でも「予測 ＜ 実測×2」なら改善！', tone: 'good' }
    ],
    points: [
      '「補正して改善したか？」は点の向きではなく<b>「補正前後の誤差の絶対値（0との距離 vs 予測との距離）」</b>で判定！',
      '少し行き過ぎて直線より下になっても、<b>行き過ぎが実測の2倍未満（`予測 ＜ 実測×2`）なら補正前より近づいて改善</b>！'
    ],
    note: '▶ 残差補正 4:17:34 ｜ 2026本試で上位層すら33%だった超良問！「実測4・予測6→誤差4から2に改善」を丸暗記！'
  },
  {
    tag: 'SLIDE 5/6 // 全数調査 vs 標本調査（バイアス防止）',
    title: '標本調査は「無作為抽出」が命！偏ったサンプルは母集団を歪める',
    svg: `<svg viewBox="0 0 600 320" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e699"/></marker><marker id="m-amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ffb020"/></marker><marker id="m-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ff4d6d"/></marker><marker id="m-cy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e5ff"/></marker><marker id="m-mut" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#94a3b8"/></marker><marker id="m-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#c084fc"/></marker></defs><text x="150" y="22" fill="#00e699" font-size="15" font-weight="bold" text-anchor="middle">✅ 無作為抽出</text><circle cx="150" cy="114" r="86" fill="#0a1730" stroke="#94a3b8" stroke-width="1.5"/><circle cx="93.2" cy="117.4" r="6.5" fill="#00e699" stroke="#fff" stroke-width="1.5"/><circle cx="178.1" cy="138.9" r="4" fill="#475569"/><circle cx="99.3" cy="132.9" r="4" fill="#475569"/><circle cx="212.7" cy="147.8" r="4" fill="#475569"/><circle cx="108.8" cy="88.0" r="4" fill="#475569"/><circle cx="135.6" cy="179.6" r="6.5" fill="#00e699" stroke="#fff" stroke-width="1.5"/><circle cx="138.4" cy="96.4" r="4" fill="#475569"/><circle cx="113.2" cy="114.3" r="4" fill="#475569"/><circle cx="135.8" cy="87.4" r="4" fill="#475569"/><circle cx="100.7" cy="94.3" r="4" fill="#475569"/><circle cx="157.6" cy="129.2" r="6.5" fill="#00e699" stroke="#fff" stroke-width="1.5"/><circle cx="219.4" cy="86.1" r="4" fill="#475569"/><circle cx="186.8" cy="148.9" r="4" fill="#475569"/><circle cx="181.8" cy="104.9" r="4" fill="#475569"/><circle cx="100.7" cy="141.4" r="4" fill="#475569"/><circle cx="131.0" cy="78.5" r="6.5" fill="#00e699" stroke="#fff" stroke-width="1.5"/><circle cx="186.2" cy="180.2" r="4" fill="#475569"/><circle cx="115.5" cy="126.3" r="4" fill="#475569"/><circle cx="108.2" cy="101.3" r="4" fill="#475569"/><circle cx="188.0" cy="168.9" r="4" fill="#475569"/><circle cx="123.2" cy="150.1" r="6.5" fill="#00e699" stroke="#fff" stroke-width="1.5"/><circle cx="214.2" cy="149.1" r="4" fill="#475569"/><circle cx="155.1" cy="185.3" r="4" fill="#475569"/><circle cx="113.7" cy="120.8" r="4" fill="#475569"/><circle cx="111.6" cy="85.0" r="4" fill="#475569"/><circle cx="153.4" cy="52.7" r="6.5" fill="#00e699" stroke="#fff" stroke-width="1.5"/><circle cx="173.6" cy="141.1" r="4" fill="#475569"/><circle cx="128.3" cy="121.0" r="4" fill="#475569"/><circle cx="196.6" cy="128.4" r="4" fill="#475569"/><circle cx="124.3" cy="58.5" r="4" fill="#475569"/><circle cx="191.6" cy="102.0" r="6.5" fill="#00e699" stroke="#fff" stroke-width="1.5"/><circle cx="100.5" cy="134.2" r="4" fill="#475569"/><circle cx="85.5" cy="140.1" r="4" fill="#475569"/><circle cx="102.0" cy="129.3" r="4" fill="#475569"/><circle cx="146.7" cy="150.8" r="4" fill="#475569"/><circle cx="148.8" cy="86.4" r="6.5" fill="#00e699" stroke="#fff" stroke-width="1.5"/><circle cx="141.5" cy="180.0" r="4" fill="#475569"/><circle cx="197.1" cy="55.9" r="4" fill="#475569"/><circle cx="213.2" cy="82.7" r="4" fill="#475569"/><circle cx="149.0" cy="53.2" r="4" fill="#475569"/><circle cx="138.9" cy="110.0" r="6.5" fill="#00e699" stroke="#fff" stroke-width="1.5"/><circle cx="129.7" cy="154.7" r="4" fill="#475569"/><circle cx="160.4" cy="160.5" r="4" fill="#475569"/><circle cx="124.4" cy="54.0" r="4" fill="#475569"/><circle cx="142.2" cy="187.9" r="4" fill="#475569"/><circle cx="195.5" cy="116.0" r="6.5" fill="#00e699" stroke="#fff" stroke-width="1.5"/><text x="150" y="226" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">全体から満遍なく → 母集団の縮図</text><text x="450" y="22" fill="#ff4d6d" font-size="15" font-weight="bold" text-anchor="middle">❌ 偏った抽出</text><circle cx="450" cy="114" r="86" fill="#0a1730" stroke="#94a3b8" stroke-width="1.5"/><circle cx="393.2" cy="117.4" r="4" fill="#475569"/><circle cx="478.1" cy="138.9" r="4" fill="#475569"/><circle cx="399.3" cy="132.9" r="4" fill="#475569"/><circle cx="512.7" cy="147.8" r="4" fill="#475569"/><circle cx="408.8" cy="88.0" r="4" fill="#475569"/><circle cx="435.6" cy="179.6" r="4" fill="#475569"/><circle cx="438.4" cy="96.4" r="4" fill="#475569"/><circle cx="413.2" cy="114.3" r="4" fill="#475569"/><circle cx="435.8" cy="87.4" r="4" fill="#475569"/><circle cx="400.7" cy="94.3" r="4" fill="#475569"/><circle cx="457.6" cy="129.2" r="4" fill="#475569"/><circle cx="519.4" cy="86.1" r="6.5" fill="#ff4d6d" stroke="#fff" stroke-width="1.5"/><circle cx="486.8" cy="148.9" r="4" fill="#475569"/><circle cx="481.8" cy="104.9" r="6.5" fill="#ff4d6d" stroke="#fff" stroke-width="1.5"/><circle cx="400.7" cy="141.4" r="4" fill="#475569"/><circle cx="431.0" cy="78.5" r="4" fill="#475569"/><circle cx="486.2" cy="180.2" r="4" fill="#475569"/><circle cx="415.5" cy="126.3" r="4" fill="#475569"/><circle cx="408.2" cy="101.3" r="4" fill="#475569"/><circle cx="488.0" cy="168.9" r="4" fill="#475569"/><circle cx="423.2" cy="150.1" r="4" fill="#475569"/><circle cx="514.2" cy="149.1" r="4" fill="#475569"/><circle cx="455.1" cy="185.3" r="4" fill="#475569"/><circle cx="413.7" cy="120.8" r="4" fill="#475569"/><circle cx="411.6" cy="85.0" r="4" fill="#475569"/><circle cx="453.4" cy="52.7" r="6.5" fill="#ff4d6d" stroke="#fff" stroke-width="1.5"/><circle cx="473.6" cy="141.1" r="4" fill="#475569"/><circle cx="428.3" cy="121.0" r="4" fill="#475569"/><circle cx="496.6" cy="128.4" r="4" fill="#475569"/><circle cx="424.3" cy="58.5" r="4" fill="#475569"/><circle cx="491.6" cy="102.0" r="6.5" fill="#ff4d6d" stroke="#fff" stroke-width="1.5"/><circle cx="400.5" cy="134.2" r="4" fill="#475569"/><circle cx="385.5" cy="140.1" r="4" fill="#475569"/><circle cx="402.0" cy="129.3" r="4" fill="#475569"/><circle cx="446.7" cy="150.8" r="4" fill="#475569"/><circle cx="448.8" cy="86.4" r="4" fill="#475569"/><circle cx="441.5" cy="180.0" r="4" fill="#475569"/><circle cx="497.1" cy="55.9" r="6.5" fill="#ff4d6d" stroke="#fff" stroke-width="1.5"/><circle cx="513.2" cy="82.7" r="6.5" fill="#ff4d6d" stroke="#fff" stroke-width="1.5"/><circle cx="449.0" cy="53.2" r="4" fill="#475569"/><circle cx="438.9" cy="110.0" r="4" fill="#475569"/><circle cx="429.7" cy="154.7" r="4" fill="#475569"/><circle cx="460.4" cy="160.5" r="4" fill="#475569"/><circle cx="424.4" cy="54.0" r="4" fill="#475569"/><circle cx="442.2" cy="187.9" r="4" fill="#475569"/><circle cx="495.5" cy="116.0" r="4" fill="#475569"/><text x="450" y="226" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">一角だけ(SNSフォロワー・昼の駅前)</text><text x="450" y="246" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">→ 選択バイアス</text><line x1="300" y1="40" x2="300" y2="240" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/><rect x="14" y="262" width="572" height="46" rx="8" fill="#2b1d06" stroke="#ffb020" stroke-width="1.6"/><text x="300" y="282" fill="#ffb020" font-size="15" font-weight="bold" text-anchor="middle">偏った1万人 ＜ 無作為の1000人</text><text x="300" y="300" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="middle">人数を増やしても偏りは消えない</text></svg>`,
    compare: [
      { head: '全数調査（全員調べる）', body: '・正確だが時間・コストが莫大\n・破壊検査（電球の寿命等）には使えない\n例：国勢調査・学校の健康診断', tone: 'info' },
      { head: '標本調査（一部を抜き出す）', body: '・低コスト＆破壊検査もOK\n★ 無作為抽出(ランダム)が絶対条件！\n例：テレビ視聴率・世論調査・品質検査', tone: 'good' }
    ],
    points: [
      '標本調査で<b>「SNSフォロワーだけに聞く」「昼間の駅前だけ」</b>のように偏ると<b>選択バイアス</b>が乗り母集団を正しく推定できない',
      '標本の大きさ（サンプル数 n）を増やすほど推定のブレは小さくなるが、<b>抽出が偏っていれば人数を増やしても無意味</b>！'
    ],
    note: '「回答数1万人の偏ったアンケート」より「無作為抽出した1000人」のほうが統計的に圧倒的に信頼できる！'
  },
  {
    tag: 'SLIDE 6/6 // 共通テスト情報Ⅰ 本番60分タイムアタック戦略',
    title: '配分は「10 / 13 / 20 / 14 / 見直し3分」！第3問に20分を残せ',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <text x="300" y="24" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">情報Ⅰ（60分・100点満点）理想のタイムスケジュール</text>
      <!-- タイムラインバー（幅540px = 60分 → 1分=9px） -->
      <rect x="30" y="42" width="90" height="44" rx="4" fill="#06283d" stroke="#00e5ff" stroke-width="1.8"/>
      <text x="75" y="61" fill="#00e5ff" font-size="11" font-weight="bold" text-anchor="middle">第1問</text>
      <text x="75" y="78" fill="#f1f5f9" font-size="11" font-weight="bold" text-anchor="middle">10分</text>

      <rect x="122" y="42" width="117" height="44" rx="4" fill="#062e24" stroke="#00e699" stroke-width="1.8"/>
      <text x="180" y="61" fill="#00e699" font-size="11" font-weight="bold" text-anchor="middle">第2問</text>
      <text x="180" y="78" fill="#f1f5f9" font-size="11" font-weight="bold" text-anchor="middle">13分</text>

      <rect x="241" y="42" width="180" height="44" rx="4" fill="#23123b" stroke="#c084fc" stroke-width="2.2"/>
      <text x="331" y="61" fill="#c084fc" font-size="13.5" font-weight="bold" text-anchor="middle">第3問（最重要!）</text>
      <text x="331" y="78" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">20分</text>

      <rect x="423" y="42" width="126" height="44" rx="4" fill="#2a1f08" stroke="#ffb020" stroke-width="1.8"/>
      <text x="486" y="61" fill="#ffb020" font-size="11" font-weight="bold" text-anchor="middle">第4問</text>
      <text x="486" y="78" fill="#f1f5f9" font-size="11" font-weight="bold" text-anchor="middle">14分</text>

      <rect x="551" y="42" width="27" height="44" rx="4" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.8"/>
      <text x="564" y="67" fill="#ff4d6d" font-size="12.5" font-weight="bold" text-anchor="middle">3分</text>

      <!-- 経過時刻目盛り -->
      <g font-size="9" fill="#94a3b8" text-anchor="middle">
        <text x="30" y="100">0分</text><text x="121" y="100">10分</text>
        <text x="240" y="100">23分</text><text x="422" y="100">43分</text>
        <text x="550" y="100">57分</text><text x="578" y="100">60分</text>
      </g>

      <!-- 本番の鉄則3カ条 -->
      <rect x="24" y="112" width="552" height="54" rx="8" fill="#0f1d36" stroke="#00e699"/>
      <text x="300" y="131" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">🏆 9割〜満点を獲る本番3カ条</text>
      <text x="300" y="151" fill="#f1f5f9" font-size="11" text-anchor="middle">① 第1問は知識即答で10分突破 ② 詰まった1問はマークして即飛ばす ③ ラスト3分でマークズレ＆境界値検算！</text>
    </svg>`,
    points: [
      '標準配分は <b>第1問10分 → 第2問13分 → 第3問20分 → 第4問14分 → 見直し3分</b>（合計60分）',
      '<b>第1・2問を23分で抜けて第3問に20分丸々残す</b>のが高得点の絶対条件！1問に3分以上沼ったら印をつけて次へ！'
    ],
    note: '🎉 情報Ⅰ 全20章 高濃度SVGスライド完全制覇！四択＆弱点特訓タブで仕上げのアウトプットを回そう！'
  }
];
