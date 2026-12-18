window.INFO_SLIDES = window.INFO_SLIDES || {};

/* =========================================================
 * q4-01：4尺度・オープンデータ・前処理（5枚）
 * ========================================================= */
window.INFO_SLIDES['q4-01'] = [
  {
    tag: 'SLIDE 1/6 // 量的データ vs 質的データ',
    title: '数字で書いてあっても「足し算・平均に意味がなければ質的」！',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 左：量的データ -->
      <rect x="16" y="14" width="276" height="152" rx="8" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.8"/>
      <text x="154" y="36" fill="#00e5ff" font-size="13" font-weight="bold" text-anchor="middle">量的データ（数量・測れる）</text>
      <text x="154" y="56" fill="#00e699" font-size="11" font-weight="bold" text-anchor="middle">★ 平均・差に意味がある！</text>
      <rect x="30" y="68" width="248" height="44" rx="6" fill="#06283d"/>
      <text x="154" y="87" fill="#f1f5f9" font-size="11" text-anchor="middle">身長 / テスト点数 / 気温(℃) / 通学時間</text>
      <text x="154" y="103" fill="#94a3b8" font-size="9" text-anchor="middle">→ 間隔尺度・比例尺度がココ</text>
      <text x="154" y="136" fill="#38bdf8" font-size="10" text-anchor="middle">例：テスト平均 72.5点（意味あり ○）</text>
      <text x="154" y="153" fill="#94a3b8" font-size="9" text-anchor="middle">ヒストグラム・散布図・箱ひげ図が使える</text>

      <!-- 右：質的データ -->
      <rect x="308" y="14" width="276" height="152" rx="8" fill="#0f1d36" stroke="#ffb020" stroke-width="1.8"/>
      <text x="446" y="36" fill="#ffb020" font-size="13" font-weight="bold" text-anchor="middle">質的データ（分類・カテゴリ）</text>
      <text x="446" y="56" fill="#ff4d6d" font-size="11" font-weight="bold" text-anchor="middle">★ 平均しても意味がない！</text>
      <rect x="322" y="68" width="248" height="44" rx="6" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="446" y="86" fill="#ffb020" font-size="11" font-weight="bold" text-anchor="middle">🚨 罠：郵便番号・出席番号・背番号</text>
      <text x="446" y="103" fill="#f1f5f9" font-size="10" text-anchor="middle">見た目は数字でも「ただのラベル(質的)」!</text>
      <text x="446" y="136" fill="#ff4d6d" font-size="10" text-anchor="middle">×「出席番号の平均15.3番」は意味ゼロ!</text>
      <text x="446" y="153" fill="#94a3b8" font-size="9" text-anchor="middle">→ 名義尺度・順序尺度がココ</text>
    </svg>`,
    points: [
      '見分け方は一発：<b>「足したり平均を出したりして意味があるか？」</b>（あれば量的、なければ質的）',
      '<b>郵便番号・出席番号・電話番号・商品ID</b>は数字で書かれていても区別ラベルなので<b>質的データ（名義尺度）</b>！'
    ],
    note: '▶ 講義 3:41:11 ｜ 性別を「男=1, 女=2」とコード化しても、平均1.5に意味はないから質的データ！'
  },
  {
    tag: 'SLIDE 2/6 // 3質問フローで4尺度を一発判定',
    title: '「時点＝間隔・長さ＝比例」！3つのYes/Noで迷いゼロ',
    bigBadge: '2025本試 4尺度水準の判定 正答率 29%！',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- Q1 -->
      <rect x="14" y="18" width="122" height="50" rx="7" fill="#0f1d36" stroke="#38bdf8"/>
      <text x="75" y="39" fill="#38bdf8" font-size="10" font-weight="bold" text-anchor="middle">Q1. 大小の順番に</text>
      <text x="75" y="55" fill="#38bdf8" font-size="10" font-weight="bold" text-anchor="middle">意味はある？</text>
      <!-- No -> 名義 -->
      <line x1="75" y1="68" x2="75" y2="106" stroke="#ff4d6d" stroke-width="1.8"/>
      <text x="84" y="90" fill="#ff4d6d" font-size="9" font-weight="bold">NO</text>
      <rect x="14" y="106" width="122" height="58" rx="7" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="75" y="125" fill="#ff4d6d" font-size="11" font-weight="bold" text-anchor="middle">名義尺度</text>
      <text x="75" y="142" fill="#f1f5f9" font-size="9" text-anchor="middle">血液型・郵便番号</text>
      <text x="75" y="156" fill="#94a3b8" font-size="9" text-anchor="middle">（一致/不一致のみ）</text>

      <!-- Yes -> Q2 -->
      <line x1="136" y1="43" x2="164" y2="43" stroke="#00e699" stroke-width="1.8"/>
      <text x="150" y="36" fill="#00e699" font-size="9" font-weight="bold" text-anchor="middle">YES</text>
      <rect x="164" y="18" width="128" height="50" rx="7" fill="#0f1d36" stroke="#00e5ff"/>
      <text x="228" y="39" fill="#00e5ff" font-size="10" font-weight="bold" text-anchor="middle">Q2. 間隔(差)が</text>
      <text x="228" y="55" fill="#00e5ff" font-size="10" font-weight="bold" text-anchor="middle">均等と言える？</text>
      <!-- No -> 順序 -->
      <line x1="228" y1="68" x2="228" y2="106" stroke="#ffb020" stroke-width="1.8"/>
      <text x="237" y="90" fill="#ffb020" font-size="9" font-weight="bold">NO</text>
      <rect x="164" y="106" width="128" height="58" rx="7" fill="#2a1f08" stroke="#ffb020"/>
      <text x="228" y="125" fill="#ffb020" font-size="11" font-weight="bold" text-anchor="middle">順序尺度</text>
      <text x="228" y="142" fill="#f1f5f9" font-size="9" text-anchor="middle">順位・震度・5段階評価</text>
      <text x="228" y="156" fill="#94a3b8" font-size="9" text-anchor="middle">（1位-2位≠2位-3位）</text>

      <!-- Yes -> Q3 -->
      <line x1="292" y1="43" x2="320" y2="43" stroke="#00e699" stroke-width="1.8"/>
      <text x="306" y="36" fill="#00e699" font-size="9" font-weight="bold" text-anchor="middle">YES</text>
      <rect x="320" y="18" width="132" height="50" rx="7" fill="#0f1d36" stroke="#c084fc"/>
      <text x="386" y="39" fill="#c084fc" font-size="10" font-weight="bold" text-anchor="middle">Q3. 0＝完全に無＆</text>
      <text x="386" y="55" fill="#c084fc" font-size="10" font-weight="bold" text-anchor="middle">「2倍」に意味あり？</text>
      <!-- No -> 間隔 -->
      <line x1="386" y1="68" x2="386" y2="106" stroke="#c084fc" stroke-width="1.8"/>
      <text x="395" y="90" fill="#c084fc" font-size="9" font-weight="bold">NO</text>
      <rect x="314" y="106" width="138" height="58" rx="7" fill="#23123b" stroke="#c084fc" stroke-width="1.8"/>
      <text x="383" y="124" fill="#c084fc" font-size="11" font-weight="bold" text-anchor="middle">間隔尺度 ★超頻出</text>
      <text x="383" y="141" fill="#f1f5f9" font-size="9" text-anchor="middle">気温(℃)・西暦・時刻(時点)</text>
      <text x="383" y="155" fill="#ffb020" font-size="9" font-weight="bold" text-anchor="middle">差○ / 比×（20℃≠10℃の2倍）</text>

      <!-- Yes -> 比例 -->
      <line x1="452" y1="43" x2="474" y2="43" stroke="#00e699" stroke-width="1.8"/>
      <rect x="474" y="18" width="112" height="146" rx="7" fill="#062e24" stroke="#00e699" stroke-width="2"/>
      <text x="530" y="42" fill="#00e699" font-size="12" font-weight="bold" text-anchor="middle">比例尺度</text>
      <text x="530" y="64" fill="#f1f5f9" font-size="10" text-anchor="middle">長さ・重さ</text>
      <text x="530" y="82" fill="#f1f5f9" font-size="10" text-anchor="middle">金額・人数</text>
      <text x="530" y="100" fill="#00e699" font-size="10" font-weight="bold" text-anchor="middle">経過時間(長さ)</text>
      <text x="530" y="124" fill="#f1f5f9" font-size="9" text-anchor="middle">0＝完全にゼロ!</text>
      <text x="530" y="142" fill="#00e5ff" font-size="10" font-weight="bold" text-anchor="middle">差○ ／ 比(2倍)○</text>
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
    tag: 'SLIDE 3/6 // オープンデータの3条件',
    title: '二次利用可・機械判読(CSV等)・無償！利用申請必須はウソ',
    bigBadge: '2026本試 オープンデータ：41%が「利用申請必須」と誤答！',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 3条件カード -->
      <rect x="16" y="14" width="180" height="96" rx="8" fill="#0f1d36" stroke="#00e699" stroke-width="1.8"/>
      <text x="106" y="36" fill="#00e699" font-size="12" font-weight="bold" text-anchor="middle">① 二次利用が可能</text>
      <text x="106" y="58" fill="#f1f5f9" font-size="10" text-anchor="middle">営利目的も含めて</text>
      <text x="106" y="74" fill="#f1f5f9" font-size="10" text-anchor="middle">加工・再配布が自由</text>
      <text x="106" y="96" fill="#00e699" font-size="10" font-weight="bold" text-anchor="middle">※事前の利用申請不要！</text>

      <rect x="210" y="14" width="180" height="96" rx="8" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.8"/>
      <text x="300" y="36" fill="#00e5ff" font-size="12" font-weight="bold" text-anchor="middle">② 機械判読に適す</text>
      <text x="300" y="58" fill="#00e699" font-size="11" font-weight="bold" text-anchor="middle">○ CSV / JSON / XML</text>
      <text x="300" y="76" fill="#f1f5f9" font-size="9" text-anchor="middle">PCがそのまま自動処理できる</text>
      <text x="300" y="96" fill="#ff4d6d" font-size="10" font-weight="bold" text-anchor="middle">× PDF・画像・セル結合表</text>

      <rect x="404" y="14" width="180" height="96" rx="8" fill="#0f1d36" stroke="#ffb020" stroke-width="1.8"/>
      <text x="494" y="36" fill="#ffb020" font-size="12" font-weight="bold" text-anchor="middle">③ 無償で利用できる</text>
      <text x="494" y="58" fill="#f1f5f9" font-size="10" text-anchor="middle">誰でも無料で入手OK</text>
      <text x="494" y="76" fill="#94a3b8" font-size="9" text-anchor="middle">（政府e-Statや自治体公開）</text>
      <text x="494" y="96" fill="#ffb020" font-size="10" font-weight="bold" text-anchor="middle">出典明記(CC BY等)が基本</text>

      <!-- 2026本試の罠バー -->
      <rect x="16" y="124" width="568" height="42" rx="7" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.8"/>
      <text x="300" y="142" fill="#ff4d6d" font-size="11" font-weight="bold" text-anchor="middle">🚨 2026本試 41%が落ちた罠：「加工・二次利用するには毎回、自治体への利用申請が必要」</text>
      <text x="300" y="158" fill="#f1f5f9" font-size="10" text-anchor="middle">→ 大ウソ！ ルール（出典記載など）を守れば「申請ナシ」で自由に二次利用・商用活用できるのがオープンデータ！</text>
    </svg>`,
    points: [
      'オープンデータの3条件＝<b>①二次利用可（商用OK・申請不要） ②機械判読可能（CSV等） ③無償</b>',
      '<b>PDFやスキャン画像</b>は人間には読めてもプログラムで集計しにくい（機械判読性が低い）ので要注意！'
    ],
    note: '「オープン(開かれた)データ」＝いちいち許可申請しなくていいからアプリや研究にガンガン使える！'
  },
  {
    tag: 'SLIDE 4/6 // データ前処理（クレンジング）の罠',
    title: '欠損値を「0埋め」すると平均が歪む！表記揺れ・異常値も整える',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 欠損値0埋めの事故 -->
      <rect x="16" y="14" width="336" height="152" rx="8" fill="#0f1d36" stroke="#ff4d6d"/>
      <text x="184" y="34" fill="#ff4d6d" font-size="11" font-weight="bold" text-anchor="middle">① 欠損値（未入力）を安易に「0」埋めする大事故</text>
      <text x="184" y="54" fill="#f1f5f9" font-size="11" text-anchor="middle">テスト点数：[ 80,  80,  80,  <tspan fill="#ffb020" font-weight="bold">(未受験)</tspan> ]</text>
      <rect x="28" y="66" width="312" height="38" rx="5" fill="#062e24" stroke="#00e699"/>
      <text x="184" y="82" fill="#00e699" font-size="10" font-weight="bold" text-anchor="middle">○ 欠損を除外して3人で計算：240 ÷ 3 ＝ 80点</text>
      <text x="184" y="97" fill="#94a3b8" font-size="9" text-anchor="middle">（実態通りの正しい平均値！）</text>
      <rect x="28" y="112" width="312" height="42" rx="5" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="184" y="129" fill="#ff4d6d" font-size="10" font-weight="bold" text-anchor="middle">× 0点で埋めて4人で計算：240 ÷ 4 ＝ 60点！</text>
      <text x="184" y="145" fill="#f1f5f9" font-size="9" text-anchor="middle">平均が−20点も激落ち＆分散も爆増する大失敗！</text>

      <!-- 右：表記揺れ＆異常値 -->
      <rect x="366" y="14" width="218" height="72" rx="8" fill="#0f1d36" stroke="#00e5ff"/>
      <text x="475" y="33" fill="#00e5ff" font-size="11" font-weight="bold" text-anchor="middle">② 表記揺れの統一</text>
      <text x="475" y="53" fill="#f1f5f9" font-size="10" text-anchor="middle">「東京」「東京都」「ＴＯＫＹＯ」</text>
      <text x="475" y="72" fill="#00e699" font-size="10" font-weight="bold" text-anchor="middle">→ 統一しないと別物集計される!</text>

      <rect x="366" y="96" width="218" height="70" rx="8" fill="#0f1d36" stroke="#ffb020"/>
      <text x="475" y="115" fill="#ffb020" font-size="11" font-weight="bold" text-anchor="middle">③ 異常値（明らかな誤り）</text>
      <text x="475" y="135" fill="#f1f5f9" font-size="10" text-anchor="middle">身長「1750cm」・年齢「-5歳」</text>
      <text x="475" y="153" fill="#94a3b8" font-size="9" text-anchor="middle">入力ミスや故障が明確→修正/除外</text>
    </svg>`,
    points: [
      '<b>欠損値</b>を安易に <b>0 で埋めると平均値が大きく下がり分布が歪む</b>！除外するか適切に補完する',
      '<b>表記揺れ</b>（全角/半角・略称）はPCが別データと判定して集計が壊れるため、分析前に必ず統一（前処理）する'
    ],
    note: '▶ 前処理と分布 3:46:20 ｜ 「0」は「データ無し」ではなく「数値のゼロ」として計算されてしまう！'
  },
  {
    tag: 'SLIDE 5/6 // 外れ値 vs 異常値の正しい扱い',
    title: '外れ値は「即削除」厳禁！まず原因を確認し、あり/なし両方で比較',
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
    tag: 'SLIDE 1/7 // 度数分布表 ＆ ヒストグラムの注意点',
    title: '階級にまとめると「正確な平均・最大最小」は復元できない！',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 左：度数分布表ミニ -->
      <rect x="16" y="14" width="290" height="152" rx="8" fill="#0f1d36" stroke="#38bdf8"/>
      <text x="161" y="34" fill="#38bdf8" font-size="11" font-weight="bold" text-anchor="middle">度数分布表（計20人）の3指標</text>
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
      <text x="161" y="154" fill="#ffb020" font-size="9" font-weight="bold" text-anchor="middle">相対度数＝度数÷合計 ／ 累積相対＝上から足し上げ</text>

      <!-- 右：読み取りの罠2つ -->
      <rect x="320" y="14" width="264" height="72" rx="8" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="452" y="34" fill="#ff4d6d" font-size="11" font-weight="bold" text-anchor="middle">🚨 階級化で失われる情報</text>
      <text x="452" y="54" fill="#f1f5f9" font-size="10" text-anchor="middle">「40〜60未満に6人」→ 最大値が59か41か不明!</text>
      <text x="452" y="72" fill="#ffb020" font-size="10" font-weight="bold" text-anchor="middle">正確な平均・最大値・最小値は読めない！</text>

      <rect x="320" y="96" width="264" height="70" rx="8" fill="#0f1d36" stroke="#c084fc"/>
      <text x="452" y="116" fill="#c084fc" font-size="11" font-weight="bold" text-anchor="middle">ヒストグラムの「階級幅」の罠</text>
      <text x="452" y="136" fill="#f1f5f9" font-size="10" text-anchor="middle">・幅が広すぎ → 2つの山が潰れて1つに見える</text>
      <text x="452" y="153" fill="#f1f5f9" font-size="10" text-anchor="middle">・幅が狭すぎ → ガタガタで全体像が見えない</text>
    </svg>`,
    points: [
      '<b>相対度数＝度数÷総数</b>（合計1.0）、<b>累積相対度数</b>は下から割合を積み上げた値（最後は必ず1.0）',
      '度数分布表・ヒストグラムからは<b>正確な平均値・最大値・最小値は復元できない</b>（わかるのは階級値を使った近似値だけ！）'
    ],
    note: '▶ 講義 3:48:32 ｜ 2つのヒストグラムを比べるときは「横軸の階級幅」と「縦軸の目盛り」が揃っているか即チェック！'
  },
  {
    tag: 'SLIDE 2/7 // クロス集計表の「分母すり替え罠」',
    title: '人数が違う群は割合で比較！ただし「行と列のどっちが分母か」厳確認',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- クロス表 -->
      <rect x="16" y="16" width="318" height="148" rx="8" fill="#0f1d36" stroke="#00e5ff"/>
      <text x="175" y="36" fill="#00e5ff" font-size="11" font-weight="bold" text-anchor="middle">例：学年別「アプリ利用あり」クロス集計表</text>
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
      <text x="175" y="152" fill="#38bdf8" font-size="10" text-anchor="middle">人数だけ見ると「1年60人 ＞ 2年40人」だが…</text>

      <!-- 右：割合比較＆分母罠 -->
      <rect x="348" y="16" width="236" height="72" rx="8" fill="#062e24" stroke="#00e699"/>
      <text x="466" y="36" fill="#00e699" font-size="11" font-weight="bold" text-anchor="middle">○ 正しい比較（各学年を分母に）</text>
      <text x="466" y="57" fill="#f1f5f9" font-size="11" text-anchor="middle">1年生：60 ÷ 100 ＝ <tspan fill="#38bdf8" font-weight="bold">60%</tspan></text>
      <text x="466" y="77" fill="#f1f5f9" font-size="11" text-anchor="middle">2年生：40 ÷ 50 ＝ <tspan fill="#00e699" font-weight="bold">80%（高い!）</tspan></text>

      <rect x="348" y="98" width="236" height="66" rx="8" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="466" y="118" fill="#ff4d6d" font-size="11" font-weight="bold" text-anchor="middle">🚨 分母すり替え罠に超注意!</text>
      <text x="466" y="138" fill="#f1f5f9" font-size="10" text-anchor="middle">「1年のうち利用あり」→ 60÷100</text>
      <text x="466" y="154" fill="#ffb020" font-size="10" font-weight="bold" text-anchor="middle">「利用ありのうち1年」→ 60÷(60+40)!</text>
    </svg>`,
    points: [
      '人数が違うグループを比較するときは、人数（60人 vs 40人）ではなく<b>割合（60% vs 80%）</b>で比較するのが鉄則！',
      '問題文の<b>「〜のうち（〜における）」の直前が分母</b>！行の合計か、列の合計か、全体合計かを必ず丸で囲む'
    ],
    note: '▶ クロス集計割合 3:50:44 ｜ 「AのうちBの割合」と「BのうちAの割合」のすり替えは共通テスト大問4の常連！'
  },
  {
    tag: 'SLIDE 3/7 // 右裾長分布・四分位数・外れ値基準',
    title: '右裾長は「最頻＜中央＜平均」！外れ値基準は Q3 + 1.5×IQR',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 左：右裾長分布 -->
      <rect x="16" y="14" width="276" height="152" rx="8" fill="#0f1d36" stroke="#ffb020"/>
      <text x="154" y="34" fill="#ffb020" font-size="11" font-weight="bold" text-anchor="middle">右に裾が長い分布（年収・貯蓄額など）</text>
      <!-- 曲線 -->
      <path d="M 36 126 Q 72 34 114 78 T 270 124" fill="#ffb020" fill-opacity="0.2" stroke="#ffb020" stroke-width="2"/>
      <line x1="30" y1="126" x2="276" y2="126" stroke="#94a3b8"/>
      <!-- 3本線 -->
      <line x1="80" y1="54" x2="80" y2="126" stroke="#00e699" stroke-width="2"/>
      <text x="80" y="141" fill="#00e699" font-size="9" font-weight="bold" text-anchor="middle">最頻値</text>
      <line x1="122" y1="84" x2="122" y2="126" stroke="#00e5ff" stroke-width="2"/>
      <text x="122" y="141" fill="#00e5ff" font-size="9" font-weight="bold" text-anchor="middle">中央値</text>
      <line x1="176" y1="104" x2="176" y2="126" stroke="#ff4d6d" stroke-width="2"/>
      <text x="176" y="141" fill="#ff4d6d" font-size="9" font-weight="bold" text-anchor="middle">平均値→</text>
      <text x="154" y="159" fill="#f1f5f9" font-size="10" font-weight="bold" text-anchor="middle">平均が右の大値に引っ張られ 最頻＜中央＜平均!</text>

      <!-- 右：四分位数＆1.5IQR -->
      <rect x="306" y="14" width="278" height="152" rx="8" fill="#0f1d36" stroke="#00e5ff"/>
      <text x="445" y="34" fill="#00e5ff" font-size="11" font-weight="bold" text-anchor="middle">四分位数（昇順に並べて半分×半分！）</text>
      <text x="320" y="56" fill="#f1f5f9" font-size="10">・奇数個(例7個)：中央4番目を<tspan fill="#ffb020" font-weight="bold">除いて</tspan>前半3/後半3</text>
      <text x="320" y="75" fill="#f1f5f9" font-size="10">・偶数個(例8個)：真ん中で割って前半4/後半4</text>
      <rect x="318" y="86" width="254" height="30" rx="5" fill="#06283d" stroke="#00e5ff"/>
      <text x="445" y="105" fill="#00e5ff" font-size="11" font-weight="bold" text-anchor="middle">四分位範囲 IQR ＝ Q3 − Q1（箱の幅!）</text>
      <rect x="318" y="122" width="254" height="36" rx="5" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="445" y="138" fill="#ff4d6d" font-size="10" font-weight="bold" text-anchor="middle">外れ値の基準（箱から1.5倍超え）：</text>
      <text x="445" y="153" fill="#f1f5f9" font-size="10" text-anchor="middle">Q1 − 1.5×IQR 未満 ／ Q3 ＋ 1.5×IQR 超</text>
    </svg>`,
    points: [
      '<b>右に裾が長い分布</b>（一部の超高額データあり）は平均が右へ引っ張られ <b>最頻値 ＜ 中央値 ＜ 平均値</b>',
      '四分位範囲 <b>IQR = Q3 − Q1</b>。外れ値は <b>`Q1 − 1.5×IQR` より小、または `Q3 + 1.5×IQR` より大</b>と定義されることが多い'
    ],
    note: '平均値は外れ値に弱い！外れ値や偏りが大きいデータでは「中央値」が代表的な実感に近いよ。'
  },
  {
    tag: 'SLIDE 4/7 // 箱ひげ図の読み方と「絶対に言えない4つ」',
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
      <text x="300" y="130" fill="#ff4d6d" font-size="12" font-weight="bold" text-anchor="middle">🚨 箱ひげ図だけでは「絶対に言えない4大NG」（即バツ選択肢！）</text>
      <text x="300" y="152" fill="#f1f5f9" font-size="11" font-weight="bold" text-anchor="middle">① 平均値(※＋印がない限り)  ② 総人数  ③ 山の数(二峰性)  ④ 個人の成績推移</text>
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
    tag: 'SLIDE 5/7 // 分散・標準偏差(SD)のデータ変換',
    title: '全員 +a 点しても散らばり不変！k倍すると SDはk倍・分散はk²倍',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 左：+a（平行移動） -->
      <rect x="16" y="16" width="276" height="148" rx="8" fill="#0f1d36" stroke="#00e699" stroke-width="1.8"/>
      <text x="154" y="38" fill="#00e699" font-size="12" font-weight="bold" text-anchor="middle">① 全員に ＋a（例：全員＋10点）</text>
      <!-- 平行移動ドット -->
      <line x1="40" y1="68" x2="268" y2="68" stroke="#475569"/>
      <circle cx="70" cy="68" r="5" fill="#94a3b8"/><circle cx="100" cy="68" r="5" fill="#94a3b8"/><circle cx="130" cy="68" r="5" fill="#94a3b8"/>
      <text x="162" y="72" fill="#00e699" font-size="11" font-weight="bold">+10→</text>
      <circle cx="196" cy="68" r="5" fill="#00e699"/><circle cx="226" cy="68" r="5" fill="#00e699"/><circle cx="256" cy="68" r="5" fill="#00e699"/>

      <text x="154" y="102" fill="#f1f5f9" font-size="11" text-anchor="middle">平均値：＋a 増える</text>
      <text x="154" y="124" fill="#00e699" font-size="12" font-weight="bold" text-anchor="middle">分散・SD：変わらない（不変!）</text>
      <text x="154" y="148" fill="#94a3b8" font-size="9" text-anchor="middle">全体が横にズレただけで「散らばり幅」は同じ!</text>

      <!-- 右：×k（拡大縮小） -->
      <rect x="308" y="16" width="276" height="148" rx="8" fill="#0f1d36" stroke="#ffb020" stroke-width="1.8"/>
      <text x="446" y="38" fill="#ffb020" font-size="12" font-weight="bold" text-anchor="middle">② 全員を k倍（例：点数2倍・単位換算）</text>
      <text x="446" y="66" fill="#f1f5f9" font-size="11" text-anchor="middle">平均値  ：k 倍（2倍）</text>
      <text x="446" y="92" fill="#00e5ff" font-size="12" font-weight="bold" text-anchor="middle">標準偏差SD：|k| 倍（2倍）</text>
      <rect x="330" y="106" width="232" height="32" rx="6" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="446" y="127" fill="#ff4d6d" font-size="12" font-weight="bold" text-anchor="middle">分散(2乗)：k² 倍（2²＝4倍!!）</text>
      <text x="446" y="154" fill="#94a3b8" font-size="9" text-anchor="middle">分散は「偏差の2乗の平均」だから2乗倍になる!</text>
    </svg>`,
    points: [
      'データ全体に <b>+a（全員+10点など）</b>しても、平均は +a されるが<b>分散・標準偏差(SD)は一切変わらない</b>！',
      'データ全体を <b>k倍</b>すると、平均とSDは <b>k倍</b>（絶対値）、<b>分散だけは 2乗の `k²` 倍</b>になる（2倍なら分散は4倍！）'
    ],
    note: '▶ 分散SD変換 4:03:55 ｜ 数学Ⅰ「データの分析」と完全共通の超おいしい得点源！'
  },
  {
    tag: 'SLIDE 6/7 // 移動平均 ＆ グラフの視覚トリック',
    title: '移動平均はトレンドを見る道具！日次の上下とはズレる＆縦軸始点に注意',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 左：移動平均イメージ -->
      <rect x="16" y="14" width="316" height="152" rx="8" fill="#0f1d36" stroke="#00e5ff"/>
      <text x="174" y="34" fill="#00e5ff" font-size="11" font-weight="bold" text-anchor="middle">移動平均（例：7日間の平均をずらしてプロット）</text>
      <line x1="36" y1="126" x2="314" y2="126" stroke="#475569"/>
      <!-- 日次ギザギザ -->
      <polyline points="42,110 68,84 94,116 120,76 146,104 172,62 198,94 224,52 250,74 276,46 302,68"
        fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="3,2"/>
      <!-- 移動平均なめらか線 -->
      <polyline points="68,104 120,96 172,84 224,72 276,60 302,56"
        fill="none" stroke="#00e699" stroke-width="3"/>
      <text x="174" y="144" fill="#00e699" font-size="10" font-weight="bold" text-anchor="middle">緑：短期の曜日変動をならして長期トレンドを把握！</text>
      <text x="174" y="159" fill="#ffb020" font-size="9" text-anchor="middle">※移動平均が上がってる日でも、単日の生値は下がることがある!</text>

      <!-- 右：縦軸始点トリック -->
      <rect x="346" y="14" width="238" height="152" rx="8" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="465" y="34" fill="#ff4d6d" font-size="11" font-weight="bold" text-anchor="middle">🚨 グラフの縦軸始点トリック</text>
      <line x1="378" y1="122" x2="554" y2="122" stroke="#94a3b8"/>
      <line x1="378" y1="48" x2="378" y2="122" stroke="#94a3b8"/>
      <text x="372" y="56" fill="#f1f5f9" font-size="9" text-anchor="end">100</text>
      <text x="372" y="122" fill="#ff4d6d" font-size="9" font-weight="bold" text-anchor="end">95!</text>
      <rect x="406" y="102" width="44" height="20" fill="#38bdf8"/>
      <text x="428" y="96" fill="#f1f5f9" font-size="9" text-anchor="middle">96</text>
      <rect x="482" y="58" width="44" height="64" fill="#ff4d6d"/>
      <text x="504" y="53" fill="#ff4d6d" font-size="9" font-weight="bold" text-anchor="middle">99</text>
      <text x="465" y="142" fill="#ffb020" font-size="10" font-weight="bold" text-anchor="middle">見た目は3倍でも実は96→99(+3%)!</text>
      <text x="465" y="158" fill="#f1f5f9" font-size="9" text-anchor="middle">棒グラフは縦軸が「0始まり」か即確認</text>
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
    tag: 'SLIDE 1/7 // 散布図・共分散・相関係数 r',
    title: '相関係数 r は「−1〜+1」で単位不変！直線関係の向きと強さ',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 正の相関 -->
      <rect x="16" y="14" width="180" height="114" rx="8" fill="#0f1d36" stroke="#00e699"/>
      <text x="106" y="32" fill="#00e699" font-size="11" font-weight="bold" text-anchor="middle">正の相関（r ≒ +1）</text>
      <line x1="36" y1="112" x2="176" y2="112" stroke="#475569"/><line x1="36" y1="42" x2="36" y2="112" stroke="#475569"/>
      <g fill="#00e699">
        <circle cx="52" cy="100" r="3.5"/><circle cx="72" cy="90" r="3.5"/><circle cx="94" cy="80" r="3.5"/>
        <circle cx="116" cy="70" r="3.5"/><circle cx="138" cy="58" r="3.5"/><circle cx="158" cy="48" r="3.5"/>
      </g>
      <text x="106" y="124" fill="#94a3b8" font-size="9" text-anchor="middle">右上がり・共分散 ＞ 0</text>

      <!-- 無相関 -->
      <rect x="210" y="14" width="180" height="114" rx="8" fill="#0f1d36" stroke="#94a3b8"/>
      <text x="300" y="32" fill="#f1f5f9" font-size="11" font-weight="bold" text-anchor="middle">無相関（r ≒ 0）</text>
      <line x1="230" y1="112" x2="370" y2="112" stroke="#475569"/><line x1="230" y1="42" x2="230" y2="112" stroke="#475569"/>
      <g fill="#38bdf8">
        <circle cx="250" cy="56" r="3.5"/><circle cx="272" cy="98" r="3.5"/><circle cx="294" cy="64" r="3.5"/>
        <circle cx="316" cy="92" r="3.5"/><circle cx="338" cy="52" r="3.5"/><circle cx="352" cy="86" r="3.5"/>
      </g>
      <text x="300" y="124" fill="#94a3b8" font-size="9" text-anchor="middle">バラバラ・共分散 ≒ 0</text>

      <!-- 負の相関 -->
      <rect x="404" y="14" width="180" height="114" rx="8" fill="#0f1d36" stroke="#ff4d6d"/>
      <text x="494" y="32" fill="#ff4d6d" font-size="11" font-weight="bold" text-anchor="middle">負の相関（r ≒ −1）</text>
      <line x1="424" y1="112" x2="564" y2="112" stroke="#475569"/><line x1="424" y1="42" x2="424" y2="112" stroke="#475569"/>
      <g fill="#ff4d6d">
        <circle cx="442" cy="48" r="3.5"/><circle cx="464" cy="58" r="3.5"/><circle cx="486" cy="70" r="3.5"/>
        <circle cx="508" cy="82" r="3.5"/><circle cx="530" cy="92" r="3.5"/><circle cx="550" cy="104" r="3.5"/>
      </g>
      <text x="494" y="124" fill="#94a3b8" font-size="9" text-anchor="middle">右下がり・共分散 ＜ 0</text>

      <!-- 下バー -->
      <rect x="16" y="138" width="568" height="30" rx="6" fill="#06283d" stroke="#00e5ff"/>
      <text x="300" y="157" fill="#00e5ff" font-size="11" font-weight="bold" text-anchor="middle">r ＝ 共分散 ÷ (SDx × SDy) ⇒ 必ず −1 ≦ r ≦ +1 ＆ 単位(cm→m等)を変えても r は不変！</text>
    </svg>`,
    points: [
      '<b>共分散</b>は単位に左右されるが、両方のSDで割った<b>相関係数 `r` は常に `−1〜+1` に収まり単位不変</b>！',
      '`r` が <b>+1</b> に近いほど強い正の相関（右上がり）、<b>−1</b> に近いほど強い負の相関（右下がり）'
    ],
    note: '▶ 講義 4:06:18 / 相関係数 4:10:18 ｜ 「xをcmからmに変えたらrは1/100になる」はウソ（共分散は変わるがrは不変）！'
  },
  {
    tag: 'SLIDE 2/7 // 相関係数 r の4大トラップ',
    title: 'U字型・傾き別物・外れ値に激弱・相関≠因果（疑似相関）',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 1. U字型 -->
      <rect x="16" y="14" width="278" height="72" rx="7" fill="#0f1d36" stroke="#c084fc"/>
      <text x="28" y="33" fill="#c084fc" font-size="11" font-weight="bold">① U字型(放物線) → r ≒ 0 でも無関係でない!</text>
      <text x="28" y="52" fill="#f1f5f9" font-size="10">r が測るのは「直線的な関係」だけ。</text>
      <text x="28" y="69" fill="#ffb020" font-size="10" font-weight="bold">きれいな曲線関係でも r=0 → 必ず散布図を見る!</text>

      <!-- 2. 傾きと別物 -->
      <rect x="306" y="14" width="278" height="72" rx="7" fill="#0f1d36" stroke="#38bdf8"/>
      <text x="318" y="33" fill="#38bdf8" font-size="11" font-weight="bold">② r の大きさ ≠ 直線の傾きの急さ！</text>
      <text x="318" y="52" fill="#f1f5f9" font-size="10">緩やかな直線でもピッタリ並べば r = +1.0。</text>
      <text x="318" y="69" fill="#94a3b8" font-size="10">傾きが急でもバラついていれば r は小さい。</text>

      <!-- 3. 外れ値に激弱 -->
      <rect x="16" y="96" width="278" height="72" rx="7" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="28" y="115" fill="#ff4d6d" font-size="11" font-weight="bold">③ たった1個の外れ値で r が激変・反転！</text>
      <text x="28" y="134" fill="#f1f5f9" font-size="10">正の相関(+1.0)でも1点外れ値が混ざるだけで</text>
      <text x="28" y="151" fill="#ffb020" font-size="10" font-weight="bold">負の相関へ大暴れ → 下のミニ実験で体感！</text>

      <!-- 4. 疑似相関 -->
      <rect x="306" y="96" width="278" height="72" rx="7" fill="#2a1f08" stroke="#ffb020"/>
      <text x="318" y="115" fill="#ffb020" font-size="11" font-weight="bold">④ 相関 ≠ 因果関係（疑似相関の罠）</text>
      <text x="318" y="134" fill="#f1f5f9" font-size="10">例：アイス売上↑ と 水難事故↑ に強い正相関</text>
      <text x="318" y="151" fill="#00e699" font-size="10" font-weight="bold">真犯人は第3の変数（交絡因子）「気温」!</text>
    </svg>`,
    points: [
      '相関係数 `r` は<b>直線関係のみ測定・傾きとは別物・外れ値に激弱・相関があっても因果関係とは限らない</b>の4大罠！',
      'すぐ下のミニ実験<b>「外れ値実験」</b>で、1点 `(15, 1)` を足すだけで `r = +1.000` が崩壊する瞬間を触って確認しよう！'
    ],
    note: '数値の r だけ見て結論づけるのは危険！必ず「散布図を目で見て」曲線や外れ値がないか確認する！'
  },
  {
    tag: 'SLIDE 3/7 // 回帰直線・残差・決定係数 r²・外挿',
    title: '残差＝実測−予測（和は0）／ r=0.5 なら決定係数は r²=25%！',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 左：回帰直線と残差図 -->
      <rect x="16" y="14" width="276" height="152" rx="8" fill="#0f1d36" stroke="#00e5ff"/>
      <text x="154" y="33" fill="#00e5ff" font-size="11" font-weight="bold" text-anchor="middle">最小二乗法（残差の2乗和を最小に！）</text>
      <line x1="36" y1="142" x2="274" y2="142" stroke="#475569"/><line x1="36" y1="42" x2="36" y2="142" stroke="#475569"/>
      <!-- 回帰直線 -->
      <line x1="48" y1="130" x2="262" y2="54" stroke="#00e5ff" stroke-width="2.2"/>
      <!-- 平均点通過 -->
      <circle cx="155" cy="92" r="5" fill="#ffb020"/>
      <text x="176" y="106" fill="#ffb020" font-size="9" font-weight="bold">(x̄, ȳ)を必ず通過!</text>
      <!-- 上の点(残差+) -->
      <circle cx="106" cy="70" r="4.5" fill="#00e699"/>
      <line x1="106" y1="70" x2="106" y2="109" stroke="#00e699" stroke-width="2" stroke-dasharray="3,2"/>
      <text x="106" y="61" fill="#00e699" font-size="9" font-weight="bold" text-anchor="middle">残差＋(上)</text>
      <!-- 下の点(残差-) -->
      <circle cx="222" cy="112" r="4.5" fill="#ff4d6d"/>
      <line x1="222" y1="68" x2="222" y2="112" stroke="#ff4d6d" stroke-width="2" stroke-dasharray="3,2"/>
      <text x="226" y="128" fill="#ff4d6d" font-size="9" font-weight="bold" text-anchor="middle">残差−(下)</text>

      <!-- 右：公式3点セット -->
      <rect x="306" y="14" width="278" height="152" rx="8" fill="#0f1d36" stroke="#ffb020"/>
      <text x="445" y="34" fill="#ffb020" font-size="11" font-weight="bold" text-anchor="middle">絶対暗記の3公式 ＆ 外挿の危険</text>
      <rect x="318" y="44" width="254" height="34" rx="5" fill="#071122" stroke="#00e699"/>
      <text x="445" y="60" fill="#00e699" font-size="11" font-weight="bold" text-anchor="middle">残差 ＝ 実測値 − 予測値</text>
      <text x="445" y="73" fill="#94a3b8" font-size="9" text-anchor="middle">※全データの残差を合計すると必ず「0」!</text>

      <rect x="318" y="84" width="254" height="34" rx="5" fill="#071122" stroke="#c084fc"/>
      <text x="445" y="100" fill="#c084fc" font-size="11" font-weight="bold" text-anchor="middle">決定係数 R² ＝ r²（当てはまり度）</text>
      <text x="445" y="113" fill="#ffb020" font-size="9" font-weight="bold" text-anchor="middle">★ r = 0.5 なら r² = 0.25 (25%だけ説明!)</text>

      <rect x="318" y="124" width="254" height="34" rx="5" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="445" y="140" fill="#ff4d6d" font-size="10" font-weight="bold" text-anchor="middle">外挿（データ範囲外の予測）は危険!</text>
      <text x="445" y="153" fill="#f1f5f9" font-size="9" text-anchor="middle">範囲外でも直線が続く保証はない</text>
    </svg>`,
    points: [
      '回帰直線は<b>残差の2乗和を最小（最小二乗法）</b>にし、必ず<b>平均点 `(x̄, ȳ)`</b>を通る。<b>残差＝実測−予測</b>（全和は0）',
      '<b>決定係数 `r²`</b> は「`r=0.5` でも `r²=0.25`(25%)」の2乗計算に注意！データ範囲外へ伸ばす予測（<b>外挿</b>）は精度保証なし'
    ],
    note: '▶ 残差 4:14:04 ｜ 「予測−実測」と引き算の向きを逆にするミスが激多！「実(じつ)−予(よ)」の順で固定しよう！'
  },
  {
    tag: 'SLIDE 4/7 // 2026本試 桜開花日の残差補正（最難関！）',
    title: '直線より下でも「予測 ＜ 実測×2」なら改善！上だけ改善は罠',
    bigBadge: '2026本試 桜開花日・残差補正 正答率 33%（誤答28%が直線より上のみ改善）',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <text x="300" y="21" fill="#ffb020" font-size="11" font-weight="bold" text-anchor="middle">例：真のズレ(実測)が「+4日」のとき、補正値(予測)を当てたら誤差は縮まる？</text>
      <!-- 数直線ゾーン図 -->
      <rect x="36" y="42" width="240" height="44" fill="#062e24" stroke="#00e699" stroke-width="1.8"/>
      <text x="156" y="61" fill="#00e699" font-size="11" font-weight="bold" text-anchor="middle">○ 改善ゾーン①（直線より上）</text>
      <text x="156" y="77" fill="#f1f5f9" font-size="10" text-anchor="middle">予測 0〜4日（まだ届かず→確実に改善）</text>

      <rect x="276" y="42" width="170" height="44" fill="#06283d" stroke="#00e5ff" stroke-width="2.2"/>
      <text x="361" y="61" fill="#00e5ff" font-size="11" font-weight="bold" text-anchor="middle">○ 改善ゾーン②★(見落とし28%!)</text>
      <text x="361" y="77" fill="#ffb020" font-size="10" font-weight="bold" text-anchor="middle">直線より下でも 4〜8日なら改善!</text>

      <rect x="446" y="42" width="126" height="44" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.8"/>
      <text x="509" y="61" fill="#ff4d6d" font-size="11" font-weight="bold" text-anchor="middle">× 悪化ゾーン</text>
      <text x="509" y="77" fill="#f1f5f9" font-size="10" text-anchor="middle">8日超(やりすぎ!)</text>

      <!-- 目盛り数値 -->
      <text x="36" y="102" fill="#94a3b8" font-size="10" text-anchor="middle">0日(補正なし)</text>
      <text x="276" y="102" fill="#00e699" font-size="11" font-weight="bold" text-anchor="middle">実測 +4日(ドンピシャ)</text>
      <text x="446" y="102" fill="#ff4d6d" font-size="11" font-weight="bold" text-anchor="middle">実測×2 ＝ +8日★</text>

      <!-- 具体例検算バー -->
      <rect x="24" y="114" width="552" height="54" rx="8" fill="#0f1d36" stroke="#c084fc"/>
      <text x="300" y="133" fill="#f1f5f9" font-size="11" text-anchor="middle">
        具体検算：実測 +4日 に対して 予測が <tspan fill="#00e5ff" font-weight="bold">+6日</tspan>（点は直線より下）だった場合…
      </text>
      <text x="300" y="154" fill="#00e699" font-size="11" font-weight="bold" text-anchor="middle">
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
    tag: 'SLIDE 5/7 // 全数調査 vs 標本調査（バイアス防止）',
    title: '標本調査は「無作為抽出」が命！偏ったサンプルは母集団を歪める',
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
    tag: 'SLIDE 6/7 // 共通テスト情報Ⅰ 本番60分タイムアタック戦略',
    title: '配分は「10 / 13 / 20 / 14 / 見直し3分」！第3問に20分を残せ',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <text x="300" y="24" fill="#00e5ff" font-size="12" font-weight="bold" text-anchor="middle">情報Ⅰ（60分・100点満点）理想のタイムスケジュール</text>
      <!-- タイムラインバー（幅540px = 60分 → 1分=9px） -->
      <rect x="30" y="42" width="90" height="44" rx="4" fill="#06283d" stroke="#00e5ff" stroke-width="1.8"/>
      <text x="75" y="61" fill="#00e5ff" font-size="11" font-weight="bold" text-anchor="middle">第1問</text>
      <text x="75" y="78" fill="#f1f5f9" font-size="11" font-weight="bold" text-anchor="middle">10分</text>

      <rect x="122" y="42" width="117" height="44" rx="4" fill="#062e24" stroke="#00e699" stroke-width="1.8"/>
      <text x="180" y="61" fill="#00e699" font-size="11" font-weight="bold" text-anchor="middle">第2問</text>
      <text x="180" y="78" fill="#f1f5f9" font-size="11" font-weight="bold" text-anchor="middle">13分</text>

      <rect x="241" y="42" width="180" height="44" rx="4" fill="#23123b" stroke="#c084fc" stroke-width="2.2"/>
      <text x="331" y="61" fill="#c084fc" font-size="12" font-weight="bold" text-anchor="middle">第3問（最重要!）</text>
      <text x="331" y="78" fill="#f1f5f9" font-size="12" font-weight="bold" text-anchor="middle">20分</text>

      <rect x="423" y="42" width="126" height="44" rx="4" fill="#2a1f08" stroke="#ffb020" stroke-width="1.8"/>
      <text x="486" y="61" fill="#ffb020" font-size="11" font-weight="bold" text-anchor="middle">第4問</text>
      <text x="486" y="78" fill="#f1f5f9" font-size="11" font-weight="bold" text-anchor="middle">14分</text>

      <rect x="551" y="42" width="27" height="44" rx="4" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.8"/>
      <text x="564" y="67" fill="#ff4d6d" font-size="9" font-weight="bold" text-anchor="middle">3分</text>

      <!-- 経過時刻目盛り -->
      <g font-size="9" fill="#94a3b8" text-anchor="middle">
        <text x="30" y="100">0分</text><text x="121" y="100">10分</text>
        <text x="240" y="100">23分</text><text x="422" y="100">43分</text>
        <text x="550" y="100">57分</text><text x="578" y="100">60分</text>
      </g>

      <!-- 本番の鉄則3カ条 -->
      <rect x="24" y="112" width="552" height="54" rx="8" fill="#0f1d36" stroke="#00e699"/>
      <text x="300" y="131" fill="#00e699" font-size="11" font-weight="bold" text-anchor="middle">🏆 9割〜満点を獲る本番3カ条</text>
      <text x="300" y="151" fill="#f1f5f9" font-size="10" text-anchor="middle">① 第1問は知識即答で10分突破 ② 詰まった1問はマークして即飛ばす ③ ラスト3分でマークズレ＆境界値検算！</text>
    </svg>`,
    points: [
      '標準配分は <b>第1問10分 → 第2問13分 → 第3問20分 → 第4問14分 → 見直し3分</b>（合計60分）',
      '<b>第1・2問を23分で抜けて第3問に20分丸々残す</b>のが高得点の絶対条件！1問に3分以上沼ったら印をつけて次へ！'
    ],
    note: '🎉 情報Ⅰ 全20章 高濃度SVGスライド完全制覇！四択＆弱点特訓タブで仕上げのアウトプットを回そう！'
  }
];

/* ===== q4-01：本番ではこう問われる（追加スライド） ===== */
window.INFO_SLIDES['q4-01'].push({
  tag: 'SLIDE 6/6 // 本番ではこう問われる',
  title: "【本番ではこう問われる】4つの尺度水準への仕分け",
  svg: `<svg viewBox="0 0 600 306" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="306" rx="12" fill="#071122"/>
      <rect x="14" y="10" width="572" height="68" rx="8" fill="#0f1d36" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="28" y="28" fill="#38bdf8" font-size="10" font-weight="bold">🎯 出題パターン</text>
      <text x="28" y="47" fill="#f1f5f9" font-size="12" font-weight="bold">「気温(℃)」「身長(cm)」「出席番号」「満足度(1〜5)」を</text>
      <text x="28" y="65" fill="#f1f5f9" font-size="12" font-weight="bold">名義・順序・間隔・比例の4尺度に分類せよ</text>
      <rect x="14" y="88" width="572" height="40" rx="7" fill="#0f2942" stroke="#38bdf8" stroke-width="1.5"/>
      <circle cx="34" cy="108" r="11" fill="#38bdf8"/>
      <text x="34" y="113" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">1</text>
      <text x="56" y="105" fill="#f1f5f9" font-size="11" font-weight="bold">①大小の順序がない → 名義尺度：出席番号</text>
      <text x="56" y="120" fill="#94a3b8" font-size="10">　　（数字でも区別のラベルにすぎない）</text>
      <rect x="14" y="134" width="572" height="40" rx="7" fill="#0f2942" stroke="#00e699" stroke-width="1.5"/>
      <circle cx="34" cy="154" r="11" fill="#00e699"/>
      <text x="34" y="159" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">2</text>
      <text x="56" y="151" fill="#f1f5f9" font-size="11" font-weight="bold">②順序はあるが差が等間隔とは限らない → 順序尺度：満足度</text>
      <text x="56" y="166" fill="#94a3b8" font-size="10">　　（5段階評価など）</text>
      <rect x="14" y="180" width="572" height="40" rx="7" fill="#0f2942" stroke="#ffb020" stroke-width="1.5"/>
      <circle cx="34" cy="200" r="11" fill="#ffb020"/>
      <text x="34" y="205" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">3</text>
      <text x="56" y="197" fill="#f1f5f9" font-size="11" font-weight="bold">③差に意味あり：気温(℃)は間隔、0が「無」を表す身長は比例</text>
      <text x="56" y="212" fill="#94a3b8" font-size="10">　　（比が言えるのは比例尺度だけ）</text>
      <rect x="14" y="228" width="572" height="32" rx="7" fill="#062e24" stroke="#00e699" stroke-width="1.5"/>
      <text x="300" y="249" fill="#6ee7b7" font-size="12" font-weight="bold" text-anchor="middle">答え：出席番号＝名義／満足度＝順序／気温＝間隔／身長＝比例</text>
      <rect x="14" y="266" width="572" height="30" rx="7" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.5"/>
      <text x="300" y="286" fill="#ff8da1" font-size="11" font-weight="bold" text-anchor="middle">罠：数字で書いてあれば量的データと思い込む（出席番号は質的）</text>
    </svg>`,
  points: ["迷ったら<b>3つのYes/No</b>：順序は？ 差に意味は？ 0は「無」？","<b>平均に意味があるか</b>が量的／質的の分かれ目","前処理：<b>欠損値の0埋めは平均を歪める</b>。外れ値は即削除せず原因を確認"],
  note: "摂氏0℃は「温度が無い」ではない → 間隔尺度（比は言えない）！"
});

/* ===== q4-02：本番ではこう問われる（追加スライド） ===== */
window.INFO_SLIDES['q4-02'].push({
  tag: 'SLIDE 7/7 // 本番ではこう問われる',
  title: "【本番ではこう問われる】分散・標準偏差と「全員+a／k倍」の変化",
  svg: `<svg viewBox="0 0 600 306" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="306" rx="12" fill="#071122"/>
      <rect x="14" y="10" width="572" height="68" rx="8" fill="#0f1d36" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="28" y="28" fill="#38bdf8" font-size="10" font-weight="bold">🎯 出題パターン</text>
      <text x="28" y="47" fill="#f1f5f9" font-size="12" font-weight="bold">データ 2, 4, 6, 8, 10 の平均・分散・標準偏差は？</text>
      <text x="28" y="65" fill="#f1f5f9" font-size="12" font-weight="bold">全員に3を加えたとき／全員を2倍したときは？</text>
      <rect x="14" y="88" width="572" height="40" rx="7" fill="#0f2942" stroke="#38bdf8" stroke-width="1.5"/>
      <circle cx="34" cy="108" r="11" fill="#38bdf8"/>
      <text x="34" y="113" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">1</text>
      <text x="56" y="105" fill="#f1f5f9" font-size="11" font-weight="bold">①平均＝30÷5＝6。偏差の2乗は 16,4,0,4,16 → 合計40</text>
      <text x="56" y="120" fill="#94a3b8" font-size="10">　　（偏差＝値−平均）</text>
      <rect x="14" y="134" width="572" height="40" rx="7" fill="#0f2942" stroke="#00e699" stroke-width="1.5"/>
      <circle cx="34" cy="154" r="11" fill="#00e699"/>
      <text x="34" y="159" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">2</text>
      <text x="56" y="151" fill="#f1f5f9" font-size="11" font-weight="bold">②分散＝40÷5＝8、標準偏差＝√8≒2.8</text>
      <text x="56" y="166" fill="#94a3b8" font-size="10">　　（分散＝偏差の2乗の平均）</text>
      <rect x="14" y="180" width="572" height="40" rx="7" fill="#0f2942" stroke="#ffb020" stroke-width="1.5"/>
      <circle cx="34" cy="200" r="11" fill="#ffb020"/>
      <text x="34" y="205" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">3</text>
      <text x="56" y="197" fill="#f1f5f9" font-size="11" font-weight="bold">③全員+3：分散・SDは不変 ／ 全員×2：SDは2倍(≒5.7)、分散は4倍(32)</text>
      <text x="56" y="212" fill="#94a3b8" font-size="10">　　（平均は+3や×2がそのまま反映される）</text>
      <rect x="14" y="228" width="572" height="32" rx="7" fill="#062e24" stroke="#00e699" stroke-width="1.5"/>
      <text x="300" y="249" fill="#6ee7b7" font-size="12" font-weight="bold" text-anchor="middle">答え：平均6、分散8、標準偏差≒2.8</text>
      <rect x="14" y="266" width="572" height="30" rx="7" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.5"/>
      <text x="300" y="286" fill="#ff8da1" font-size="11" font-weight="bold" text-anchor="middle">罠：「全員に同じ点数を足すと散らばりも増える」は誤り</text>
    </svg>`,
  points: ["<b>全員+aで分散・SDは不変</b>、k倍で<b>SDはk倍・分散はk²倍</b>","箱ひげ図の各区間は<b>約25%ずつ</b>。平均・人数・山の数は読めない","移動平均は<b>トレンド</b>を見る道具。日々の上下とは一致しない"],
  note: "分散の定義（÷データ数 か ÷(データ数−1) か）は問題文の指定を優先！"
});

/* ===== q4-03：本番ではこう問われる（追加スライド） ===== */
window.INFO_SLIDES['q4-03'].push({
  tag: 'SLIDE 7/7 // 本番ではこう問われる',
  title: "【本番ではこう問われる】相関係数 r の符号・強さ・r²",
  svg: `<svg viewBox="0 0 600 306" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="306" rx="12" fill="#071122"/>
      <rect x="14" y="10" width="572" height="68" rx="8" fill="#0f1d36" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="28" y="28" fill="#38bdf8" font-size="10" font-weight="bold">🎯 出題パターン</text>
      <text x="28" y="47" fill="#f1f5f9" font-size="12" font-weight="bold">2変数の相関係数が r＝−0.8 のとき、</text>
      <text x="28" y="65" fill="#f1f5f9" font-size="12" font-weight="bold">正しいといえる記述は？</text>
      <rect x="14" y="88" width="572" height="40" rx="7" fill="#0f2942" stroke="#38bdf8" stroke-width="1.5"/>
      <circle cx="34" cy="108" r="11" fill="#38bdf8"/>
      <text x="34" y="113" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">1</text>
      <text x="56" y="105" fill="#f1f5f9" font-size="11" font-weight="bold">①符号＝向き：マイナス → 一方が増えると他方は減る傾向</text>
      <text x="56" y="120" fill="#94a3b8" font-size="10">　　（直線的な関係の向きだけを表す）</text>
      <rect x="14" y="134" width="572" height="40" rx="7" fill="#0f2942" stroke="#00e699" stroke-width="1.5"/>
      <circle cx="34" cy="154" r="11" fill="#00e699"/>
      <text x="34" y="159" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">2</text>
      <text x="56" y="151" fill="#f1f5f9" font-size="11" font-weight="bold">②絶対値＝強さ：0.8 は強い関係（0に近いほど弱い）</text>
      <text x="56" y="166" fill="#94a3b8" font-size="10">　　（rは単位に依存しない −1〜＋1 の値）</text>
      <rect x="14" y="180" width="572" height="40" rx="7" fill="#0f2942" stroke="#ffb020" stroke-width="1.5"/>
      <circle cx="34" cy="200" r="11" fill="#ffb020"/>
      <text x="34" y="205" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">3</text>
      <text x="56" y="197" fill="#f1f5f9" font-size="11" font-weight="bold">③決定係数 r²＝0.64 → 回帰で約64%を説明</text>
      <text x="56" y="212" fill="#94a3b8" font-size="10">　　（因果関係までは言えない）</text>
      <rect x="14" y="228" width="572" height="32" rx="7" fill="#062e24" stroke="#00e699" stroke-width="1.5"/>
      <text x="300" y="249" fill="#6ee7b7" font-size="12" font-weight="bold" text-anchor="middle">答え：強い負の相関。r²＝0.64。因果は不明</text>
      <rect x="14" y="266" width="572" height="30" rx="7" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.5"/>
      <text x="300" y="286" fill="#ff8da1" font-size="11" font-weight="bold" text-anchor="middle">罠：r＝0.5 のとき r²＝0.5 と誤る（正しくは0.25）／相関＝因果</text>
    </svg>`,
  points: ["<b>r は「−1〜＋1」で単位不変</b>。曲線関係や外れ値には弱い","<b>残差＝実測−予測</b>（実測が直線より上ならプラス）","標本調査は<b>無作為抽出</b>が命。偏った標本は母集団を歪める"],
  note: "rの値だけでは「因果」も「曲線関係」も判断できない。散布図も必ず見る！"
});
