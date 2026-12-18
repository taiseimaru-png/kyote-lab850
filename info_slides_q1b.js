window.INFO_SLIDES = window.INFO_SLIDES || {};

/* =========================================================
 * q1-06：論理回路・マスク合成（6枚）
 * ========================================================= */
window.INFO_SLIDES['q1-06'] = [
  {
    tag: 'SLIDE 1/7 // 論理演算と半加算器',
    title: '基本4ゲートと「和=XOR・桁上=AND」',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 左側：4ゲートの真理値コンパクト表 -->
      <rect x="16" y="14" width="265" height="152" rx="8" fill="#0f1d36" stroke="#1e3a5f"/>
      <text x="148" y="34" fill="#38bdf8" font-size="12" font-weight="bold" text-anchor="middle">基本4演算（A, B → 出力）</text>
      <g font-size="11" text-anchor="middle">
        <text x="40" y="54" fill="#94a3b8">A</text>
        <text x="66" y="54" fill="#94a3b8">B</text>
        <text x="108" y="54" fill="#00e5ff" font-weight="bold">AND</text>
        <text x="154" y="54" fill="#00e699" font-weight="bold">OR</text>
        <text x="200" y="54" fill="#ffb020" font-weight="bold">XOR</text>
        <text x="248" y="54" fill="#ff4d6d" font-weight="bold">NOT A</text>
        <line x1="26" y1="60" x2="270" y2="60" stroke="#1e3a5f"/>
        <!-- 0,0 -->
        <text x="40" y="79" fill="#f1f5f9">0</text><text x="66" y="79" fill="#f1f5f9">0</text>
        <text x="108" y="79" fill="#94a3b8">0</text><text x="154" y="79" fill="#94a3b8">0</text>
        <text x="200" y="79" fill="#94a3b8">0</text><text x="248" y="79" fill="#ff4d6d" font-weight="bold">1</text>
        <!-- 0,1 -->
        <text x="40" y="103" fill="#f1f5f9">0</text><text x="66" y="103" fill="#f1f5f9">1</text>
        <text x="108" y="103" fill="#94a3b8">0</text><text x="154" y="103" fill="#00e699" font-weight="bold">1</text>
        <text x="200" y="103" fill="#ffb020" font-weight="bold">1</text><text x="248" y="103" fill="#ff4d6d" font-weight="bold">1</text>
        <!-- 1,0 -->
        <text x="40" y="127" fill="#f1f5f9">1</text><text x="66" y="127" fill="#f1f5f9">0</text>
        <text x="108" y="127" fill="#94a3b8">0</text><text x="154" y="127" fill="#00e699" font-weight="bold">1</text>
        <text x="200" y="127" fill="#ffb020" font-weight="bold">1</text><text x="248" y="127" fill="#94a3b8">0</text>
        <!-- 1,1 -->
        <text x="40" y="151" fill="#f1f5f9">1</text><text x="66" y="151" fill="#f1f5f9">1</text>
        <text x="108" y="151" fill="#00e5ff" font-weight="bold">1</text><text x="154" y="151" fill="#00e699" font-weight="bold">1</text>
        <text x="200" y="151" fill="#94a3b8">0</text><text x="248" y="151" fill="#94a3b8">0</text>
      </g>
      <!-- 右側：半加算器回路 -->
      <rect x="296" y="14" width="288" height="152" rx="8" fill="#0f1d36" stroke="#1e3a5f"/>
      <text x="440" y="34" fill="#c084fc" font-size="12" font-weight="bold" text-anchor="middle">半加算器（例：1 + 1 = 10₂）</text>
      <!-- 入力線 -->
      <text x="315" y="72" fill="#f1f5f9" font-size="12" font-weight="bold">A=1</text>
      <text x="315" y="128" fill="#f1f5f9" font-size="12" font-weight="bold">B=1</text>
      <line x1="342" y1="68" x2="412" y2="68" stroke="#38bdf8" stroke-width="2"/>
      <line x1="365" y1="68" x2="365" y2="114" stroke="#38bdf8" stroke-width="2"/>
      <line x1="365" y1="114" x2="412" y2="114" stroke="#38bdf8" stroke-width="2"/>
      <circle cx="365" cy="68" r="3" fill="#38bdf8"/>

      <line x1="342" y1="126" x2="412" y2="126" stroke="#c084fc" stroke-width="2"/>
      <line x1="382" y1="126" x2="382" y2="80" stroke="#c084fc" stroke-width="2"/>
      <line x1="382" y1="80" x2="412" y2="80" stroke="#c084fc" stroke-width="2"/>
      <circle cx="382" cy="126" r="3" fill="#c084fc"/>

      <!-- XOR箱 -->
      <rect x="412" y="56" width="62" height="34" rx="6" fill="#2a1f08" stroke="#ffb020" stroke-width="2"/>
      <text x="443" y="77" fill="#ffb020" font-size="12" font-weight="bold" text-anchor="middle">XOR</text>
      <line x1="474" y1="73" x2="508" y2="73" stroke="#ffb020" stroke-width="2"/>
      <text x="514" y="69" fill="#ffb020" font-size="11" font-weight="bold">和 S = 0</text>
      <text x="514" y="83" fill="#94a3b8" font-size="9">(1の位)</text>

      <!-- AND箱 -->
      <rect x="412" y="104" width="62" height="34" rx="6" fill="#06283d" stroke="#00e5ff" stroke-width="2"/>
      <text x="443" y="125" fill="#00e5ff" font-size="12" font-weight="bold" text-anchor="middle">AND</text>
      <line x1="474" y1="121" x2="508" y2="121" stroke="#00e5ff" stroke-width="2"/>
      <text x="514" y="117" fill="#00e5ff" font-size="11" font-weight="bold">桁上 C = 1</text>
      <text x="514" y="131" fill="#94a3b8" font-size="9">(2の位)</text>

      <text x="440" y="156" fill="#00e699" font-size="10" text-anchor="middle">XOR＝「違えば1」 ／ AND＝「両方1」</text>
    </svg>`,
    points: [
      '<b>AND</b>＝両方1、<b>OR</b>＝どちらか1、<b>XOR</b>＝2つが違えば1、<b>NOT</b>＝反転',
      '<b>半加算器</b>は「1の位(和 S)＝<b>XOR</b>」「桁上がり(C)＝<b>AND</b>」の鉄板セット'
    ],
    note: '▶ 講義 1:20:07 ｜ 1+1=10₂ → 下の位(S)が0で上の位(C)が1とイメージすれば絶対忘れない！'
  },
  {
    tag: 'SLIDE 2/7 // 3入力回路の突破法',
    title: '途中の線に「P・Q・R」を振って1行ずつ追う',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <text x="20" y="26" fill="#38bdf8" font-size="12" font-weight="bold">例：A=1, B=0, C=1 を流し込む（中間出力を直接書き込む！）</text>
      <!-- 入力 -->
      <rect x="20" y="42" width="46" height="24" rx="5" fill="#0f1d36" stroke="#00e5ff"/>
      <text x="43" y="58" fill="#00e5ff" font-size="12" font-weight="bold" text-anchor="middle">A=1</text>
      <rect x="20" y="84" width="46" height="24" rx="5" fill="#0f1d36" stroke="#94a3b8"/>
      <text x="43" y="100" fill="#f1f5f9" font-size="12" font-weight="bold" text-anchor="middle">B=0</text>
      <rect x="20" y="128" width="46" height="24" rx="5" fill="#0f1d36" stroke="#00e5ff"/>
      <text x="43" y="144" fill="#00e5ff" font-size="12" font-weight="bold" text-anchor="middle">C=1</text>

      <!-- NOT B -> P -->
      <line x1="66" y1="96" x2="110" y2="96" stroke="#94a3b8" stroke-width="2"/>
      <rect x="110" y="82" width="54" height="28" rx="6" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.8"/>
      <text x="137" y="100" fill="#ff4d6d" font-size="11" font-weight="bold" text-anchor="middle">NOT</text>
      <line x1="164" y1="96" x2="230" y2="96" stroke="#ffb020" stroke-width="2"/>
      <rect x="174" y="68" width="46" height="20" rx="4" fill="#2a1f08" stroke="#ffb020"/>
      <text x="197" y="82" fill="#ffb020" font-size="11" font-weight="bold" text-anchor="middle">P = 1</text>

      <!-- A AND P -> Q -->
      <line x1="66" y1="54" x2="230" y2="54" stroke="#00e5ff" stroke-width="2"/>
      <line x1="230" y1="54" x2="230" y2="66" stroke="#00e5ff" stroke-width="2"/>
      <line x1="230" y1="96" x2="230" y2="84" stroke="#ffb020" stroke-width="2"/>
      <rect x="230" y="56" width="60" height="36" rx="6" fill="#06283d" stroke="#00e5ff" stroke-width="1.8"/>
      <text x="260" y="78" fill="#00e5ff" font-size="11" font-weight="bold" text-anchor="middle">AND</text>
      <line x1="290" y1="74" x2="390" y2="74" stroke="#00e699" stroke-width="2"/>
      <rect x="308" y="46" width="50" height="20" rx="4" fill="#062e24" stroke="#00e699"/>
      <text x="333" y="60" fill="#00e699" font-size="11" font-weight="bold" text-anchor="middle">Q = 1</text>

      <!-- Q OR C -> R -->
      <line x1="66" y1="140" x2="390" y2="140" stroke="#00e5ff" stroke-width="2"/>
      <line x1="390" y1="74" x2="390" y2="100" stroke="#00e699" stroke-width="2"/>
      <line x1="390" y1="140" x2="390" y2="122" stroke="#00e5ff" stroke-width="2"/>
      <rect x="390" y="92" width="62" height="38" rx="6" fill="#062e24" stroke="#00e699" stroke-width="1.8"/>
      <text x="421" y="115" fill="#00e699" font-size="11" font-weight="bold" text-anchor="middle">OR</text>
      <line x1="452" y1="111" x2="498" y2="111" stroke="#c084fc" stroke-width="2.5"/>
      <rect x="498" y="94" width="84" height="34" rx="8" fill="#23123b" stroke="#c084fc" stroke-width="2"/>
      <text x="540" y="115" fill="#c084fc" font-size="13" font-weight="bold" text-anchor="middle">出力 R = 1</text>

      <text x="300" y="168" fill="#94a3b8" font-size="10" text-anchor="middle">暗算禁止！ 問題用紙の途中の線に「P・Q・R」と 0 / 1 を書くだけでケアレスミスが消える</text>
    </svg>`,
    points: [
      '3入力回路は頭で一発変換せず、<b>途中の線に P・Q・R を振って1段ずつ計算</b>',
      '真理値表を選ぶ問題は、<b>1行ずつ具体値（0/1）を流して消去法</b>が最速＆ノーミス'
    ],
    note: 'NOT の小さな丸（○）を見落とすミスが多発！最初に全部の ○ に赤丸をつけておこう。'
  },
  {
    tag: 'SLIDE 3/7 // ビットマスクの4法則',
    title: 'ANDは「0で穴あけ」、ORは「1で塗りつぶし」',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- ANDマスク -->
      <rect x="16" y="14" width="276" height="152" rx="8" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/>
      <text x="154" y="36" fill="#00e5ff" font-size="13" font-weight="bold" text-anchor="middle">AND マスク（0が勝つ！）</text>
      <rect x="30" y="48" width="248" height="46" rx="6" fill="#071122" stroke="#1e3a5f"/>
      <text x="42" y="68" fill="#ff4d6d" font-size="12" font-weight="bold">x AND 0 ＝ 0</text>
      <text x="152" y="68" fill="#f1f5f9" font-size="11">強制的に黒(0)へ</text>
      <text x="42" y="86" fill="#94a3b8" font-size="10">→ 画像の指定エリアに「穴をあける」</text>

      <rect x="30" y="104" width="248" height="46" rx="6" fill="#071122" stroke="#1e3a5f"/>
      <text x="42" y="124" fill="#00e699" font-size="12" font-weight="bold">x AND 1 ＝ x</text>
      <text x="152" y="124" fill="#f1f5f9" font-size="11">元の値をそのまま</text>
      <text x="42" y="142" fill="#94a3b8" font-size="10">→ 元の画像を「そのまま残す」</text>

      <!-- ORマスク -->
      <rect x="308" y="14" width="276" height="152" rx="8" fill="#0f1d36" stroke="#ffb020" stroke-width="1.5"/>
      <text x="446" y="36" fill="#ffb020" font-size="13" font-weight="bold" text-anchor="middle">OR マスク（1が勝つ！）</text>
      <rect x="322" y="48" width="248" height="46" rx="6" fill="#071122" stroke="#1e3a5f"/>
      <text x="334" y="68" fill="#00e699" font-size="12" font-weight="bold">x OR 0 ＝ x</text>
      <text x="442" y="68" fill="#f1f5f9" font-size="11">元の値をそのまま</text>
      <text x="334" y="86" fill="#94a3b8" font-size="10">→ 元の画像を「そのまま残す」</text>

      <rect x="322" y="104" width="248" height="46" rx="6" fill="#071122" stroke="#1e3a5f"/>
      <text x="334" y="124" fill="#ffb020" font-size="12" font-weight="bold">x OR 1 ＝ 1</text>
      <text x="442" y="124" fill="#f1f5f9" font-size="11">強制的に白(1)へ</text>
      <text x="334" y="142" fill="#94a3b8" font-size="10">→ 指定エリアを「白く塗りつぶす」</text>
    </svg>`,
    compare: [
      { head: 'AND（穴あけ・抽出）', body: '0 → 黒(0)で穴あけ\n1 → 元をそのまま残す', tone: 'info' },
      { head: 'OR（合成・上塗り）', body: '0 → 元をそのまま残す\n1 → 白(1)で塗りつぶす', tone: 'warn' }
    ],
    points: [
      '<b>ANDは「0が勝つ」</b>（0のところを黒くくり抜く）、<b>ORは「1が勝つ」</b>（1のところを白く塗る）',
      '8ビットRGBでも同じ！全ビット0(`00000000`)＝黒、全ビット1(`11111111`)＝白として動く'
    ],
    note: '下のミニ実験「マスク盤」で AND / OR をポチポチ切り替えて、穴あけと上塗りを体感しよう！'
  },
  {
    tag: 'SLIDE 4/7 // 画像合成の鉄板式',
    title: '背景に穴をあけてから合成：(B AND M) OR S',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- B -->
      <rect x="16" y="34" width="84" height="72" rx="6" fill="#1e3a5f" stroke="#38bdf8" stroke-width="1.5"/>
      <line x1="16" y1="58" x2="100" y2="58" stroke="#38bdf8" stroke-opacity="0.4"/>
      <line x1="16" y1="82" x2="100" y2="82" stroke="#38bdf8" stroke-opacity="0.4"/>
      <text x="58" y="24" fill="#38bdf8" font-size="11" font-weight="bold" text-anchor="middle">背景 B</text>
      <text x="58" y="75" fill="#f1f5f9" font-size="10" text-anchor="middle">風景そのまま</text>

      <text x="116" y="75" fill="#00e5ff" font-size="11" font-weight="bold" text-anchor="middle">AND</text>

      <!-- M -->
      <rect x="132" y="34" width="84" height="72" rx="6" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>
      <circle cx="174" cy="70" r="22" fill="#071122"/>
      <text x="174" y="24" fill="#f1f5f9" font-size="11" font-weight="bold" text-anchor="middle">マスク M</text>
      <text x="174" y="74" fill="#ff4d6d" font-size="10" font-weight="bold" text-anchor="middle">穴=0</text>
      <text x="174" y="120" fill="#94a3b8" font-size="9" text-anchor="middle">周囲1(白) / 対象0(黒)</text>

      <text x="232" y="75" fill="#94a3b8" font-size="14" font-weight="bold" text-anchor="middle">=</text>

      <!-- B AND M -->
      <rect x="248" y="34" width="84" height="72" rx="6" fill="#1e3a5f" stroke="#00e5ff" stroke-width="1.5"/>
      <circle cx="290" cy="70" r="22" fill="#000000" stroke="#00e5ff" stroke-dasharray="3,2"/>
      <text x="290" y="24" fill="#00e5ff" font-size="11" font-weight="bold" text-anchor="middle">B AND M</text>
      <text x="290" y="74" fill="#94a3b8" font-size="10" text-anchor="middle">黒穴(0)</text>

      <text x="348" y="75" fill="#ffb020" font-size="11" font-weight="bold" text-anchor="middle">OR</text>

      <!-- S -->
      <rect x="364" y="34" width="84" height="72" rx="6" fill="#000000" stroke="#ffb020" stroke-width="1.5"/>
      <circle cx="406" cy="70" r="22" fill="#ffb020"/>
      <text x="406" y="24" fill="#ffb020" font-size="11" font-weight="bold" text-anchor="middle">対象 S</text>
      <text x="406" y="74" fill="#071122" font-size="10" font-weight="bold" text-anchor="middle">キャラ</text>
      <text x="406" y="120" fill="#94a3b8" font-size="9" text-anchor="middle">周囲0(黒) / 対象カラー</text>

      <text x="464" y="75" fill="#94a3b8" font-size="14" font-weight="bold" text-anchor="middle">=</text>

      <!-- 完成 -->
      <rect x="480" y="34" width="104" height="72" rx="6" fill="#1e3a5f" stroke="#00e699" stroke-width="2"/>
      <circle cx="532" cy="70" r="22" fill="#ffb020"/>
      <text x="532" y="24" fill="#00e699" font-size="11" font-weight="bold" text-anchor="middle">完成画像</text>
      <text x="532" y="74" fill="#071122" font-size="10" font-weight="bold" text-anchor="middle">くっきり!</text>

      <!-- 失敗例バー -->
      <rect x="16" y="134" width="568" height="34" rx="6" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="300" y="155" fill="#ff4d6d" font-size="11" font-weight="bold" text-anchor="middle">× Mなしで「B OR S」をすると… 背景のビット1 と 対象Sのビット が OR されて色が混ざる（半透明事故）！</text>
    </svg>`,
    compare: [
      { head: '正解：(B AND M) OR S', body: '先に背景に0の穴をあける\n→ 対象Sがそのまま綺麗に入る', tone: 'good' },
      { head: '罠：B OR S（マスクなし）', body: '背景の色が残ったまま OR 合成\n→ 背景と対象の色が混ざる！', tone: 'bad' }
    ],
    points: [
      'Step1：<b>B AND M</b> で背景の「キャラが入る場所」だけを 0（黒）にくり抜く',
      'Step2：<b>OR S</b> でくり抜いた 0 の穴にキャラ S をスポッとはめ込む'
    ],
    note: '▶ マスク画像合成 1:27:43 ｜ 対象Sの「背景以外」が0(黒)になっているのも大事な前提条件！'
  },
  {
    tag: 'SLIDE 5/7 // 共テの罠＆リアル正答率',
    title: '2026本試 第2問B：ヒストグラム背景範囲の逆選択',
    bigBadge: '2026本試 画像合成 正答率 30〜45%（誤答17%が動物側を選択）',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <text x="20" y="24" fill="#f1f5f9" font-size="12" font-weight="bold">明るさヒストグラムから「背景マスク」を作る時の超定番ミス</text>
      <!-- 軸 -->
      <line x1="40" y1="140" x2="560" y2="140" stroke="#94a3b8" stroke-width="1.5"/>
      <line x1="40" y1="40" x2="40" y2="140" stroke="#94a3b8" stroke-width="1.5"/>
      <text x="48" y="156" fill="#94a3b8" font-size="10">0（暗い）</text>
      <text x="510" y="156" fill="#94a3b8" font-size="10">255（明るい）</text>
      <!-- 左の山（動物・対象） -->
      <rect x="75" y="96" width="24" height="44" fill="#38bdf8" fill-opacity="0.7"/>
      <rect x="103" y="64" width="24" height="76" fill="#38bdf8" fill-opacity="0.85"/>
      <rect x="131" y="78" width="24" height="62" fill="#38bdf8" fill-opacity="0.7"/>
      <rect x="159" y="112" width="24" height="28" fill="#38bdf8" fill-opacity="0.5"/>
      <text x="128" y="54" fill="#38bdf8" font-size="11" font-weight="bold" text-anchor="middle">対象（動物）の山</text>
      <text x="128" y="170" fill="#ff4d6d" font-size="10" font-weight="bold" text-anchor="middle">× 誤答17%がこっちを選択！</text>
      <!-- しきい値 -->
      <line x1="265" y1="36" x2="265" y2="146" stroke="#ffb020" stroke-width="2" stroke-dasharray="5,3"/>
      <rect x="230" y="34" width="70" height="18" rx="4" fill="#2a1f08" stroke="#ffb020"/>
      <text x="265" y="47" fill="#ffb020" font-size="10" font-weight="bold" text-anchor="middle">しきい値 T</text>
      <!-- 右の山（背景） -->
      <rect x="330" y="106" width="26" height="34" fill="#00e699" fill-opacity="0.6"/>
      <rect x="360" y="56" width="26" height="84" fill="#00e699" fill-opacity="0.85"/>
      <rect x="390" y="48" width="26" height="92" fill="#00e699" fill-opacity="0.9"/>
      <rect x="420" y="80" width="26" height="60" fill="#00e699" fill-opacity="0.7"/>
      <rect x="450" y="118" width="26" height="22" fill="#00e699" fill-opacity="0.5"/>
      <text x="403" y="42" fill="#00e699" font-size="11" font-weight="bold" text-anchor="middle">背景の山（こちらが背景範囲！）</text>
      <rect x="320" y="156" width="170" height="18" rx="4" fill="#062e24" stroke="#00e699"/>
      <text x="405" y="169" fill="#00e699" font-size="10" font-weight="bold" text-anchor="middle">○ 問われているのは「背景」</text>
    </svg>`,
    points: [
      '2026本試では、<b>「背景を抽出する範囲」</b>を聞かれたのに<b>動物側を選んだ誤答が17%</b>も発生',
      '<b>「マスクの0と1がどっちを表すか」「背景と対象のどっちを聞いているか」</b>を問題文に印をつける'
    ],
    note: 'グラフの2つの山を見たら、すぐ余白に「左＝動物」「右＝背景」とデカく書き込もう！'
  },
  {
    tag: 'SLIDE 6/7 // 例題の解法・1画素テスト',
    title: '式選びで迷ったら「1画素に具体値代入」で一発検算',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <text x="20" y="25" fill="#00e5ff" font-size="12" font-weight="bold">【最強検算ワザ】キャラが乗る「1画素」だけ仮に値を決めて代入！</text>
      <!-- 前提カード -->
      <rect x="20" y="38" width="560" height="32" rx="6" fill="#0f1d36" stroke="#38bdf8"/>
      <text x="300" y="58" fill="#f1f5f9" font-size="12" text-anchor="middle">
        テスト画素（対象エリア内）： <tspan fill="#38bdf8" font-weight="bold">背景 B = 1</tspan> ／ <tspan fill="#ffb020" font-weight="bold">対象 S = 0</tspan> ／ <tspan fill="#c084fc" font-weight="bold">マスク M = 0</tspan> → 正解は <tspan fill="#00e699" font-weight="bold">Sと同じ「0」</tspan> になるべき！
      </text>
      <!-- 候補1 -->
      <rect x="20" y="82" width="272" height="82" rx="8" fill="#062e24" stroke="#00e699" stroke-width="1.8"/>
      <text x="156" y="104" fill="#00e699" font-size="13" font-weight="bold" text-anchor="middle">式①：(B AND M) OR S</text>
      <text x="156" y="128" fill="#f1f5f9" font-size="12" text-anchor="middle">(1 AND 0) OR 0 ＝ 0 OR 0 ＝ <tspan fill="#00e699" font-weight="bold">0</tspan></text>
      <text x="156" y="150" fill="#00e699" font-size="11" font-weight="bold" text-anchor="middle">○ 対象の色「0」が出た！正解候補</text>
      <!-- 候補2 -->
      <rect x="308" y="82" width="272" height="82" rx="8" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.8"/>
      <text x="444" y="104" fill="#ff4d6d" font-size="13" font-weight="bold" text-anchor="middle">式②：B OR S</text>
      <text x="444" y="128" fill="#f1f5f9" font-size="12" text-anchor="middle">1 OR 0 ＝ <tspan fill="#ff4d6d" font-weight="bold">1</tspan>（背景の1が勝った！）</text>
      <text x="444" y="150" fill="#ff4d6d" font-size="11" font-weight="bold" text-anchor="middle">× 対象「0」が消えた！即ボツ</text>
    </svg>`,
    points: [
      '画像全体をイメージして混乱したら、<b>「対象エリアの1画素」と「背景エリアの1画素」</b>の2点だけテスト',
      '<b>B=1, S=0</b> のように「値がぶつかる画素」を代入すると、ダメな式が一瞬でボロを出す'
    ],
    note: '論理式・画像合成で迷ったら「1画素テスト」。暗記が飛んでも現場で100%復元できる！'
  }
];

/* =========================================================
 * q1-07：セキュリティ・認証・法規（6枚）
 * ========================================================= */
window.INFO_SLIDES['q1-07'] = [
  {
    tag: 'SLIDE 1/7 // 情報セキュリティの3要素 (CIA)',
    title: '機密性・完全性・可用性の守備マップ',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 3カード -->
      <rect x="16" y="16" width="180" height="106" rx="8" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.8"/>
      <text x="106" y="38" fill="#00e5ff" font-size="13" font-weight="bold" text-anchor="middle">C：機密性</text>
      <text x="106" y="55" fill="#94a3b8" font-size="10" text-anchor="middle">許可された人だけ見れる</text>
      <line x1="28" y1="64" x2="184" y2="64" stroke="#1e3a5f"/>
      <text x="106" y="83" fill="#f1f5f9" font-size="11" text-anchor="middle">・暗号化</text>
      <text x="106" y="102" fill="#f1f5f9" font-size="11" text-anchor="middle">・アクセス制御 / 認証</text>

      <rect x="210" y="16" width="180" height="106" rx="8" fill="#0f1d36" stroke="#00e699" stroke-width="1.8"/>
      <text x="300" y="38" fill="#00e699" font-size="13" font-weight="bold" text-anchor="middle">I：完全性</text>
      <text x="300" y="55" fill="#94a3b8" font-size="10" text-anchor="middle">改ざん・破壊されず正確</text>
      <line x1="222" y1="64" x2="378" y2="64" stroke="#1e3a5f"/>
      <text x="300" y="83" fill="#f1f5f9" font-size="11" text-anchor="middle">・ハッシュ値チェック</text>
      <text x="300" y="102" fill="#f1f5f9" font-size="11" text-anchor="middle">・デジタル署名</text>

      <rect x="404" y="16" width="180" height="106" rx="8" fill="#0f1d36" stroke="#ffb020" stroke-width="1.8"/>
      <text x="494" y="38" fill="#ffb020" font-size="13" font-weight="bold" text-anchor="middle">A：可用性</text>
      <text x="494" y="55" fill="#94a3b8" font-size="10" text-anchor="middle">使いたい時にいつでも使える</text>
      <line x1="416" y1="64" x2="572" y2="64" stroke="#1e3a5f"/>
      <text x="494" y="83" fill="#f1f5f9" font-size="11" text-anchor="middle">・冗長化 / UPS(無停電電源)</text>
      <text x="494" y="102" fill="#f1f5f9" font-size="11" text-anchor="middle">・バックアップ / DDoS対策</text>

      <!-- ランサムウェア注意バー -->
      <rect x="16" y="134" width="568" height="34" rx="6" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="300" y="155" fill="#ff4d6d" font-size="11" font-weight="bold" text-anchor="middle">★ ランサムウェアの罠：ファイル暗号化で「A(可用性)」を破壊 ＋ 暴露脅迫で「C(機密性)」も毀損！</text>
    </svg>`,
    points: [
      '<b>機密(C)</b>＝暗号・認証、<b>完全(I)</b>＝ハッシュ・署名、<b>可用(A)</b>＝冗長化・バックアップ・UPS',
      'ランサムウェアは「データを使えなくする（<b>可用性</b>）」だけでなく、盗んで公開脅迫（<b>機密性</b>）も狙う'
    ],
    note: '▶ 講義 1:32:18 / CIA 1:32:42 ｜ 「DDoS攻撃→可用性」「Web改ざん→完全性」を即リンク！'
  },
  {
    tag: 'SLIDE 2/7 // マルウェア6種の分類',
    title: '「寄生・単独・自己増殖なし・人質・遠隔」で見分ける',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 上段3つ -->
      <rect x="16" y="14" width="182" height="72" rx="7" fill="#0f1d36" stroke="#ff4d6d"/>
      <text x="107" y="34" fill="#ff4d6d" font-size="12" font-weight="bold" text-anchor="middle">ウイルス</text>
      <text x="107" y="54" fill="#f1f5f9" font-size="10" text-anchor="middle">他ファイルに「寄生」して増殖</text>
      <text x="107" y="72" fill="#94a3b8" font-size="9" text-anchor="middle">宿主あり・自己増殖 ○</text>

      <rect x="209" y="14" width="182" height="72" rx="7" fill="#0f1d36" stroke="#ffb020"/>
      <text x="300" y="34" fill="#ffb020" font-size="12" font-weight="bold" text-anchor="middle">ワーム</text>
      <text x="300" y="54" fill="#f1f5f9" font-size="10" text-anchor="middle">「単独」でネット経由に増殖</text>
      <text x="300" y="72" fill="#94a3b8" font-size="9" text-anchor="middle">宿主なし・自己増殖 ○</text>

      <rect x="402" y="14" width="182" height="72" rx="7" fill="#0f1d36" stroke="#c084fc"/>
      <text x="493" y="34" fill="#c084fc" font-size="12" font-weight="bold" text-anchor="middle">トロイの木馬</text>
      <text x="493" y="54" fill="#f1f5f9" font-size="10" text-anchor="middle">便利ソフトに偽装して侵入</text>
      <text x="493" y="72" fill="#ff4d6d" font-size="10" font-weight="bold" text-anchor="middle">★ 自己増殖なし（×）！</text>

      <!-- 下段3つ -->
      <rect x="16" y="96" width="182" height="72" rx="7" fill="#0f1d36" stroke="#00e5ff"/>
      <text x="107" y="116" fill="#00e5ff" font-size="12" font-weight="bold" text-anchor="middle">ランサムウェア</text>
      <text x="107" y="136" fill="#f1f5f9" font-size="10" text-anchor="middle">ファイルを暗号化して人質に</text>
      <text x="107" y="154" fill="#94a3b8" font-size="9" text-anchor="middle">身代金要求・オフラインBK必須</text>

      <rect x="209" y="96" width="182" height="72" rx="7" fill="#0f1d36" stroke="#38bdf8"/>
      <text x="300" y="116" fill="#38bdf8" font-size="12" font-weight="bold" text-anchor="middle">スパイウェア</text>
      <text x="300" y="136" fill="#f1f5f9" font-size="10" text-anchor="middle">こっそり行動・入力を監視</text>
      <text x="300" y="154" fill="#94a3b8" font-size="9" text-anchor="middle">キーロガー等でID/PW窃取</text>

      <rect x="402" y="96" width="182" height="72" rx="7" fill="#0f1d36" stroke="#00e699"/>
      <text x="493" y="116" fill="#00e699" font-size="12" font-weight="bold" text-anchor="middle">ボット（Bot）</text>
      <text x="493" y="136" fill="#f1f5f9" font-size="10" text-anchor="middle">外部から乗っ取り遠隔操作</text>
      <text x="493" y="154" fill="#00e699" font-size="9" font-weight="bold" text-anchor="middle">多数集めて DDoS攻撃の踏み台</text>
    </svg>`,
    points: [
      '最大のひっかけは<b>トロイの木馬＝「自己増殖しない」</b>（ウイルス・ワームと真逆）',
      '<b>ワーム</b>は他ファイルに寄生せず単独で感染拡大、<b>ボット</b>は乗っ取り→<b>DDoS攻撃</b>と直結'
    ],
    note: '▶ クイズ(マルウェア) 0:25:43 ｜ 名前と特徴が1対1で出るので、上の6マスを写真記憶しよう！'
  },
  {
    tag: 'SLIDE 3/7 // 多層防御と対策の「穴」',
    title: '最強の1個は存在しない！各対策の「防げない穴」を知る',
    bigBadge: '2026本試 セキュリティ総合 正答率 31%',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 行1：FW -->
      <rect x="16" y="14" width="144" height="44" rx="6" fill="#06283d" stroke="#00e5ff"/>
      <text x="88" y="34" fill="#00e5ff" font-size="11" font-weight="bold" text-anchor="middle">ファイアウォール</text>
      <text x="88" y="49" fill="#94a3b8" font-size="9" text-anchor="middle">許可ポート/IPで通信制御</text>
      <text x="176" y="41" fill="#ff4d6d" font-size="11" font-weight="bold">× 防げない →</text>
      <rect x="260" y="14" width="324" height="44" rx="6" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="272" y="33" fill="#f1f5f9" font-size="11">・許可ポート(Web等)を通るマルウェア</text>
      <text x="272" y="49" fill="#f1f5f9" font-size="11">・無線LANの盗聴 ／ 内部の人間による不正持ち出し</text>

      <!-- 行2：定義ファイル -->
      <rect x="16" y="68" width="144" height="44" rx="6" fill="#062e24" stroke="#00e699"/>
      <text x="88" y="88" fill="#00e699" font-size="11" font-weight="bold" text-anchor="middle">ウイルス定義ファイル</text>
      <text x="88" y="103" fill="#94a3b8" font-size="9" text-anchor="middle">既知パターンと照合</text>
      <text x="176" y="95" fill="#ff4d6d" font-size="11" font-weight="bold">× 防げない →</text>
      <rect x="260" y="68" width="324" height="44" rx="6" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="272" y="87" fill="#f1f5f9" font-size="11">・未登録の「未知マルウェア」（ゼロデイ攻撃）</text>
      <text x="272" y="103" fill="#94a3b8" font-size="10">※振る舞い検知やOS更新との併用（多層防御）が必要</text>

      <!-- 行3：バックアップ -->
      <rect x="16" y="122" width="144" height="44" rx="6" fill="#2a1f08" stroke="#ffb020"/>
      <text x="88" y="142" fill="#ffb020" font-size="11" font-weight="bold" text-anchor="middle">バックアップ</text>
      <text x="88" y="157" fill="#94a3b8" font-size="9" text-anchor="middle">データ複製で復旧に備え</text>
      <text x="176" y="149" fill="#ff4d6d" font-size="11" font-weight="bold">× 防げない →</text>
      <rect x="260" y="122" width="324" height="44" rx="6" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="272" y="141" fill="#f1f5f9" font-size="11">・情報漏洩そのもの（機密性は守れない）</text>
      <text x="272" y="157" fill="#ffb020" font-size="10" font-weight="bold">★ PCに繋ぎっぱなしだとランサムで同時暗号化→オフライン保管必須!</text>
    </svg>`,
    points: [
      '<b>ファイアウォール</b>は万能ではない！「許可ポート内のウイルス・無線盗聴・内部不正」は素通り',
      '<b>バックアップ</b>は復旧（可用性）用。漏洩は防げず、ランサム対策には<b>オフライン保管</b>が絶対条件'
    ],
    note: '2026本試の正答率31%ゾーン！「○○を入れれば安全」系の言い切り選択肢はほぼ全部ウソと疑え！'
  },
  {
    tag: 'SLIDE 4/7 // 認証の3要素と多要素認証',
    title: '「知識・所持・生体」の異種ミックスだけが多要素！',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 3要素 -->
      <rect x="16" y="14" width="180" height="72" rx="8" fill="#0f1d36" stroke="#00e5ff"/>
      <text x="106" y="34" fill="#00e5ff" font-size="12" font-weight="bold" text-anchor="middle">① 知識（知っている）</text>
      <text x="106" y="54" fill="#f1f5f9" font-size="11" text-anchor="middle">パスワード / PIN</text>
      <text x="106" y="72" fill="#ffb020" font-size="10" font-weight="bold" text-anchor="middle">秘密の質問もココ！</text>

      <rect x="210" y="14" width="180" height="72" rx="8" fill="#0f1d36" stroke="#00e699"/>
      <text x="300" y="34" fill="#00e699" font-size="12" font-weight="bold" text-anchor="middle">② 所持（持っている）</text>
      <text x="300" y="54" fill="#f1f5f9" font-size="11" text-anchor="middle">ICカード / セキュリティキー</text>
      <text x="300" y="72" fill="#00e699" font-size="10" text-anchor="middle">スマホSMS・認証アプリ</text>

      <rect x="404" y="14" width="180" height="72" rx="8" fill="#0f1d36" stroke="#c084fc"/>
      <text x="494" y="34" fill="#c084fc" font-size="12" font-weight="bold" text-anchor="middle">③ 生体（本人の特徴）</text>
      <text x="494" y="54" fill="#f1f5f9" font-size="11" text-anchor="middle">指紋 / 顔 / 虹彩 / 静脈</text>
      <text x="494" y="72" fill="#94a3b8" font-size="10" text-anchor="middle">忘れないが変更できない</text>

      <!-- 下段比較 -->
      <rect x="16" y="102" width="278" height="64" rx="8" fill="#062e24" stroke="#00e699" stroke-width="1.8"/>
      <text x="155" y="124" fill="#00e699" font-size="12" font-weight="bold" text-anchor="middle">○ 多要素認証（MFA）</text>
      <text x="155" y="146" fill="#f1f5f9" font-size="11" text-anchor="middle">PW（知識） ＋ スマホSMS（所持）</text>

      <rect x="306" y="102" width="278" height="64" rx="8" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.8"/>
      <text x="445" y="124" fill="#ff4d6d" font-size="12" font-weight="bold" text-anchor="middle">× ただの多段階認証（同種）</text>
      <text x="445" y="146" fill="#f1f5f9" font-size="11" text-anchor="middle">PW（知識） ＋ 秘密の質問（知識）</text>
    </svg>`,
    compare: [
      { head: '多要素認証（強い）', body: '異なる要素を2つ以上\n例：PW(知識)＋認証アプリ(所持)', tone: 'good' },
      { head: '多段階認証の罠', body: '同じ要素を2回聞いただけ\n例：PW(知識)＋秘密の質問(知識)', tone: 'bad' }
    ],
    points: [
      '認証3要素は<b>「知識・所持・生体」</b>。異なるカテゴリを2つ以上合わせて初めて<b>多要素認証</b>',
      '「パスワード＋秘密の質問」は<b>知識×知識</b>なので、多段階ではあるが<b>多要素ではない</b>'
    ],
    note: '▶ 認証3要素 1:40:02 ｜ ワンタイムパスワードは「スマホを持っている証明」だから所持要素！'
  },
  {
    tag: 'SLIDE 5/7 // 生体認証のトレードオフ',
    title: 'しきい値を厳しくすると「他人受入↓・本人拒否↑」',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <line x1="40" y1="138" x2="560" y2="138" stroke="#94a3b8" stroke-width="1.5"/>
      <text x="52" y="156" fill="#94a3b8" font-size="10">一致度：低い（別人っぽい）</text>
      <text x="430" y="156" fill="#94a3b8" font-size="10">一致度：高い（本人っぽい）</text>

      <!-- 他人の山 -->
      <path d="M 60 138 Q 180 18 300 138" fill="#ff4d6d" fill-opacity="0.25" stroke="#ff4d6d" stroke-width="2"/>
      <text x="175" y="42" fill="#ff4d6d" font-size="12" font-weight="bold" text-anchor="middle">他人のデータ分布</text>

      <!-- 本人の山 -->
      <path d="M 240 138 Q 380 18 520 138" fill="#00e699" fill-opacity="0.25" stroke="#00e699" stroke-width="2"/>
      <text x="400" y="42" fill="#00e699" font-size="12" font-weight="bold" text-anchor="middle">本人のデータ分布</text>

      <!-- しきい値（標準） -->
      <line x1="270" y1="30" x2="270" y2="142" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,3"/>
      <!-- しきい値（厳しく→右へ） -->
      <line x1="335" y1="30" x2="335" y2="142" stroke="#ffb020" stroke-width="2.5"/>
      <rect x="285" y="10" width="102" height="20" rx="4" fill="#2a1f08" stroke="#ffb020"/>
      <text x="336" y="24" fill="#ffb020" font-size="10" font-weight="bold" text-anchor="middle">厳しくする →</text>

      <!-- 結果ラベル -->
      <rect x="44" y="88" width="166" height="38" rx="6" fill="#0f1d36" stroke="#00e5ff"/>
      <text x="127" y="104" fill="#00e5ff" font-size="10" font-weight="bold" text-anchor="middle">他人受入率(FAR)：減少 ◎</text>
      <text x="127" y="119" fill="#94a3b8" font-size="9" text-anchor="middle">（なりすましはほぼ通らない）</text>

      <rect x="378" y="88" width="184" height="38" rx="6" fill="#0f1d36" stroke="#ff4d6d"/>
      <text x="470" y="104" fill="#ff4d6d" font-size="10" font-weight="bold" text-anchor="middle">本人拒否率(FRR)：増加 ×</text>
      <text x="470" y="119" fill="#94a3b8" font-size="9" text-anchor="middle">（本人も弾かれやすく不便に）</text>
    </svg>`,
    compare: [
      { head: '基準を「厳しく」する', body: '他人受入率 ↓（安全）\n本人拒否率 ↑（不便）', tone: 'info' },
      { head: '基準を「緩く」する', body: '本人拒否率 ↓（快適）\n他人受入率 ↑（危険）', tone: 'warn' }
    ],
    points: [
      '「めったに通さない（厳格）」ほど<b>他人受入率は下がる</b>が、<b>本人拒否率は上がる</b>',
      '安全性と利便性の<b>トレードオフ</b>！銀行金庫は厳しく、スマホ画面ロックはバランス重視'
    ],
    note: 'グラフ丸暗記不要！「審査が鬼厳しい＝他人も通らんが本人も弾かれる」で一発判定！'
  },
  {
    tag: 'SLIDE 6/7 // サイバー関連法規',
    title: '不正アクセス禁止法 vs 刑法（ウイルス作成）の線引き',
    compare: [
      { head: '不正アクセス禁止法', body: '・他人のID/PWで無断ログイン\n ※見るだけ・操作なしでも違反！\n・フィッシングでID/PW入力要求\n・他人のID/PWを無断で第三者提供', tone: 'warn' },
      { head: '刑法（不正指令電磁的記録）', body: '・ウイルスの作成・提供・供用\n・正当な理由なくウイルスを保管\n・Web改ざん・データ破壊\n・業務妨害（DDoS攻撃など）', tone: 'info' }
    ],
    points: [
      '他人のパスワードでログインした時点で、<b>中を操作・改ざんしていなくても不正アクセス禁止法違反</b>',
      '<b>フィッシングサイトでID/PWを入力させる行為</b>も不正アクセス禁止法違反（取得・入力要求の禁止）',
      '<b>ウイルスを作る・配る・保管する</b>のは不正アクセス禁止法ではなく<b>刑法</b>の管轄！'
    ],
    note: '「他人のカギ(ID/PW)にまつわる悪事＝不正アクセス禁止法」「ウイルス本体＝刑法」で整理！'
  }
];

/* =========================================================
 * q1-08：暗号・ハッシュ・デジタル署名・HTTPS（6枚）
 * ========================================================= */
window.INFO_SLIDES['q1-08'] = [
  {
    tag: 'SLIDE 1/7 // 共通鍵 vs 公開鍵暗号',
    title: '鍵本数 n(n-1)/2 vs 2n ＆ ハイブリッド方式',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 左：共通鍵 4人メッシュ -->
      <rect x="16" y="14" width="276" height="152" rx="8" fill="#0f1d36" stroke="#38bdf8"/>
      <text x="154" y="34" fill="#38bdf8" font-size="12" font-weight="bold" text-anchor="middle">共通鍵：ペアごとに1本 → n(n-1)/2</text>
      <!-- 4ノード＋6本線 -->
      <line x1="90" y1="62" x2="218" y2="62" stroke="#38bdf8" stroke-width="1.8"/>
      <line x1="90" y1="118" x2="218" y2="118" stroke="#38bdf8" stroke-width="1.8"/>
      <line x1="90" y1="62" x2="90" y2="118" stroke="#38bdf8" stroke-width="1.8"/>
      <line x1="218" y1="62" x2="218" y2="118" stroke="#38bdf8" stroke-width="1.8"/>
      <line x1="90" y1="62" x2="218" y2="118" stroke="#ffb020" stroke-width="1.5"/>
      <line x1="218" y1="62" x2="90" y2="118" stroke="#ffb020" stroke-width="1.5"/>
      <circle cx="90" cy="62" r="11" fill="#071122" stroke="#00e5ff" stroke-width="2"/><text x="90" y="66" fill="#f1f5f9" font-size="10" text-anchor="middle">A</text>
      <circle cx="218" cy="62" r="11" fill="#071122" stroke="#00e5ff" stroke-width="2"/><text x="218" y="66" fill="#f1f5f9" font-size="10" text-anchor="middle">B</text>
      <circle cx="90" cy="118" r="11" fill="#071122" stroke="#00e5ff" stroke-width="2"/><text x="90" y="122" fill="#f1f5f9" font-size="10" text-anchor="middle">C</text>
      <circle cx="218" cy="118" r="11" fill="#071122" stroke="#00e5ff" stroke-width="2"/><text x="218" y="122" fill="#f1f5f9" font-size="10" text-anchor="middle">D</text>
      <text x="154" y="148" fill="#ffb020" font-size="11" font-weight="bold" text-anchor="middle">4人で6本 ／ 10人なら 45本！</text>
      <text x="154" y="161" fill="#94a3b8" font-size="9" text-anchor="middle">処理は高速◎ ／ 鍵配送問題あり×</text>

      <!-- 右：公開鍵 4人 -->
      <rect x="308" y="14" width="276" height="152" rx="8" fill="#0f1d36" stroke="#00e699"/>
      <text x="446" y="34" fill="#00e699" font-size="12" font-weight="bold" text-anchor="middle">公開鍵：1人1組(2本) → 2n 本</text>
      <g font-size="10" text-anchor="middle">
        <rect x="330" y="54" width="50" height="58" rx="6" fill="#071122" stroke="#00e699"/>
        <text x="355" y="72" fill="#f1f5f9" font-weight="bold">A</text>
        <text x="355" y="88" fill="#00e699">公</text><text x="355" y="103" fill="#ff4d6d">秘</text>

        <rect x="392" y="54" width="50" height="58" rx="6" fill="#071122" stroke="#00e699"/>
        <text x="417" y="72" fill="#f1f5f9" font-weight="bold">B</text>
        <text x="417" y="88" fill="#00e699">公</text><text x="417" y="103" fill="#ff4d6d">秘</text>

        <rect x="454" y="54" width="50" height="58" rx="6" fill="#071122" stroke="#00e699"/>
        <text x="479" y="72" fill="#f1f5f9" font-weight="bold">C</text>
        <text x="479" y="88" fill="#00e699">公</text><text x="479" y="103" fill="#ff4d6d">秘</text>

        <rect x="516" y="54" width="50" height="58" rx="6" fill="#071122" stroke="#00e699"/>
        <text x="541" y="72" fill="#f1f5f9" font-weight="bold">D</text>
        <text x="541" y="88" fill="#00e699">公</text><text x="541" y="103" fill="#ff4d6d">秘</text>
      </g>
      <text x="446" y="148" fill="#00e699" font-size="11" font-weight="bold" text-anchor="middle">4人で8本(4組) ／ 10人なら 20本！</text>
      <text x="446" y="161" fill="#94a3b8" font-size="9" text-anchor="middle">鍵配布が楽◎ ／ 処理は遅い×</text>
    </svg>`,
    compare: [
      { head: '共通鍵（速い・鍵が増える）', body: '鍵配送問題あり\nn人で n(n-1)/2 本（10人→45本）', tone: 'info' },
      { head: '公開鍵（安全・処理が遅い）', body: '公開鍵は誰でも配れる\nn人で 2n 本 / n組（10人→20本）', tone: 'good' }
    ],
    points: [
      '実戦では両方のいいとこ取り＝<b>ハイブリッド方式</b>（重い本文は<b>共通鍵</b>、その共通鍵だけ<b>公開鍵</b>で配送）',
      '「10人で必要な鍵の本数は？」→ 共通鍵<b>45本</b>、公開鍵<b>20本（10組）</b>を即答！'
    ],
    note: '▶ 講義 1:43:48 ｜ 共通鍵の本数式 n(n-1)/2 は「リーグ戦の総当たり試合数」と全く同じ！'
  },
  {
    tag: 'SLIDE 2/7 // ハッシュ関数',
    title: '一方向性・1文字違いで激変・復元不可の「デジタル指紋」',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 上段 -->
      <rect x="20" y="24" width="160" height="44" rx="7" fill="#0f1d36" stroke="#00e5ff"/>
      <text x="100" y="43" fill="#94a3b8" font-size="10" text-anchor="middle">元データ（長さ自由）</text>
      <text x="100" y="60" fill="#f1f5f9" font-size="12" font-weight="bold" text-anchor="middle">「100円を送金」</text>

      <line x1="180" y1="46" x2="232" y2="46" stroke="#00e5ff" stroke-width="2"/>
      <rect x="232" y="28" width="110" height="36" rx="6" fill="#06283d" stroke="#00e5ff"/>
      <text x="287" y="50" fill="#00e5ff" font-size="11" font-weight="bold" text-anchor="middle">ハッシュ関数</text>
      <line x1="342" y1="46" x2="394" y2="46" stroke="#00e699" stroke-width="2"/>

      <rect x="394" y="24" width="186" height="44" rx="7" fill="#062e24" stroke="#00e699"/>
      <text x="487" y="43" fill="#00e699" font-size="10" text-anchor="middle">固定長ハッシュ値</text>
      <text x="487" y="60" fill="#f1f5f9" font-size="12" font-weight="bold" text-anchor="middle">a9f3c01b...（64桁）</text>

      <!-- 下段（1文字違い） -->
      <rect x="20" y="88" width="160" height="44" rx="7" fill="#0f1d36" stroke="#ffb020"/>
      <text x="100" y="107" fill="#ffb020" font-size="10" text-anchor="middle">たった1文字だけ改ざん</text>
      <text x="100" y="124" fill="#f1f5f9" font-size="12" font-weight="bold" text-anchor="middle">「<tspan fill="#ff4d6d">9</tspan>00円を送金」</text>

      <line x1="180" y1="110" x2="232" y2="110" stroke="#ffb020" stroke-width="2"/>
      <rect x="232" y="92" width="110" height="36" rx="6" fill="#2a1f08" stroke="#ffb020"/>
      <text x="287" y="114" fill="#ffb020" font-size="11" font-weight="bold" text-anchor="middle">ハッシュ関数</text>
      <line x1="342" y1="110" x2="394" y2="110" stroke="#ff4d6d" stroke-width="2"/>

      <rect x="394" y="88" width="186" height="44" rx="7" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="487" y="107" fill="#ff4d6d" font-size="10" text-anchor="middle">まったくの別値に激変！</text>
      <text x="487" y="124" fill="#f1f5f9" font-size="12" font-weight="bold" text-anchor="middle">7e1d884f...（不一致）</text>

      <!-- 逆向き不可バー -->
      <rect x="20" y="144" width="560" height="26" rx="6" fill="#23123b" stroke="#c084fc"/>
      <text x="300" y="161" fill="#c084fc" font-size="11" font-weight="bold" text-anchor="middle">← × 一方向性：ハッシュ値から元の文章を「復元（復号）」することは絶対にできない！</text>
    </svg>`,
    points: [
      '<b>1文字でも改ざんすると全く違う値</b>になるため、<b>改ざん検知（完全性）</b>に大活躍',
      'ハッシュ値から元データには戻せない（<b>復元不可・一方向性</b>）。「暗号化」と混同しない！'
    ],
    note: 'Webサービスがパスワードを保存するときも、生の文字列ではなくハッシュ値で保存するよ！'
  },
  {
    tag: 'SLIDE 3/7 // 暗号化 vs デジタル署名（超頻出）',
    title: '使う鍵は完全に逆！「秘密鍵＝本人にしかできない操作」',
    bigBadge: '2025本試 デジタル署名 正答率 54%',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 上段：公開鍵暗号化 -->
      <rect x="16" y="14" width="568" height="72" rx="8" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.6"/>
      <text x="30" y="34" fill="#00e5ff" font-size="12" font-weight="bold">① 公開鍵「暗号化」（目的：受信者B以外に読ませない）</text>
      <rect x="30" y="44" width="110" height="32" rx="5" fill="#071122" stroke="#38bdf8"/>
      <text x="85" y="64" fill="#f1f5f9" font-size="11" text-anchor="middle">送信者 A</text>
      <line x1="140" y1="60" x2="200" y2="60" stroke="#00e5ff" stroke-width="2"/>
      <rect x="200" y="42" width="144" height="36" rx="6" fill="#06283d" stroke="#00e5ff"/>
      <text x="272" y="57" fill="#00e5ff" font-size="10" font-weight="bold" text-anchor="middle">ロック：受信者Bの公開鍵</text>
      <text x="272" y="72" fill="#94a3b8" font-size="9" text-anchor="middle">（誰でも暗号化できる）</text>
      <line x1="344" y1="60" x2="404" y2="60" stroke="#ffb020" stroke-width="2"/>
      <rect x="404" y="42" width="166" height="36" rx="6" fill="#2a1f08" stroke="#ffb020"/>
      <text x="487" y="57" fill="#ffb020" font-size="10" font-weight="bold" text-anchor="middle">開錠：受信者Bの秘密鍵</text>
      <text x="487" y="72" fill="#f1f5f9" font-size="9" text-anchor="middle">★ B本人にしか読めない！</text>

      <!-- 下段：デジタル署名 -->
      <rect x="16" y="96" width="568" height="72" rx="8" fill="#0f1d36" stroke="#00e699" stroke-width="1.6"/>
      <text x="30" y="116" fill="#00e699" font-size="12" font-weight="bold">② デジタル「署名」（目的：送信者A本人＆改ざんナシの証明）</text>
      <rect x="30" y="124" width="166" height="36" rx="6" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="113" y="139" fill="#ff4d6d" font-size="10" font-weight="bold" text-anchor="middle">署名：送信者Aの秘密鍵</text>
      <text x="113" y="154" fill="#f1f5f9" font-size="9" text-anchor="middle">★ A本人にしか作れない！</text>
      <line x1="196" y1="142" x2="256" y2="142" stroke="#ff4d6d" stroke-width="2"/>
      <rect x="256" y="124" width="144" height="36" rx="6" fill="#062e24" stroke="#00e699"/>
      <text x="328" y="139" fill="#00e699" font-size="10" font-weight="bold" text-anchor="middle">検証：送信者Aの公開鍵</text>
      <text x="328" y="154" fill="#94a3b8" font-size="9" text-anchor="middle">（誰でも本物か確認OK）</text>
      <line x1="400" y1="142" x2="454" y2="142" stroke="#00e699" stroke-width="2"/>
      <rect x="454" y="126" width="116" height="32" rx="5" fill="#071122" stroke="#00e699"/>
      <text x="512" y="146" fill="#f1f5f9" font-size="11" text-anchor="middle">受信者 B</text>
    </svg>`,
    compare: [
      { head: '暗号化（盗聴防止）', body: '受信者の公開鍵 → 受信者の秘密鍵\n（「読む」のは受信者本人だけ）', tone: 'info' },
      { head: 'デジタル署名（本人証明）', body: '送信者の秘密鍵 → 送信者の公開鍵\n（「ハンコを押す」のは送信者本人だけ）', tone: 'good' }
    ],
    points: [
      '丸暗記せず<b>「秘密鍵＝その本人にしかできてはいけない操作」</b>と1秒で逆算する！',
      '下のミニ実験<b>「暗号ルート」</b>で、暗号化と署名の鍵の向きを実際に触って定着させよう'
    ],
    note: '▶ 暗号と署名は逆 1:50:29 ｜ 暗号は「受信者の鍵ペア」、署名は「送信者の鍵ペア」を使う！'
  },
  {
    tag: 'SLIDE 4/7 // デジタル署名の仕組みと2大トラップ',
    title: '署名は「本文を隠さない」＆「改ざんを止めるのではなく検知」',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 送信側 -->
      <text x="115" y="22" fill="#38bdf8" font-size="11" font-weight="bold" text-anchor="middle">送信者 A</text>
      <rect x="20" y="30" width="90" height="32" rx="5" fill="#0f1d36" stroke="#f1f5f9"/>
      <text x="65" y="50" fill="#f1f5f9" font-size="11" font-weight="bold" text-anchor="middle">本文(平文)</text>
      <!-- 下にハッシュ -->
      <line x1="65" y1="62" x2="65" y2="82" stroke="#38bdf8" stroke-width="1.5"/>
      <rect x="20" y="82" width="90" height="28" rx="5" fill="#06283d" stroke="#00e5ff"/>
      <text x="65" y="100" fill="#00e5ff" font-size="10" text-anchor="middle">ハッシュ値 H</text>
      <!-- A秘密鍵で署名 -->
      <line x1="110" y1="96" x2="136" y2="96" stroke="#ff4d6d" stroke-width="1.5"/>
      <rect x="136" y="76" width="92" height="40" rx="5" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="182" y="93" fill="#ff4d6d" font-size="10" font-weight="bold" text-anchor="middle">Aの秘密鍵</text>
      <text x="182" y="108" fill="#f1f5f9" font-size="9" text-anchor="middle">→ 署名完成</text>

      <!-- 送信線 -->
      <line x1="110" y1="46" x2="352" y2="46" stroke="#f1f5f9" stroke-width="1.8" stroke-dasharray="4,2"/>
      <text x="235" y="40" fill="#ffb020" font-size="10" font-weight="bold" text-anchor="middle">本文は暗号化されずそのまま送信！</text>
      <line x1="228" y1="96" x2="352" y2="96" stroke="#ff4d6d" stroke-width="1.8"/>
      <text x="290" y="90" fill="#ff4d6d" font-size="9" text-anchor="middle">デジタル署名</text>

      <!-- 受信側 -->
      <text x="468" y="22" fill="#00e699" font-size="11" font-weight="bold" text-anchor="middle">受信者 B（照合）</text>
      <rect x="352" y="30" width="96" height="32" rx="5" fill="#06283d" stroke="#00e5ff"/>
      <text x="400" y="50" fill="#00e5ff" font-size="10" text-anchor="middle">本文→ハッシュ H1</text>

      <rect x="352" y="80" width="96" height="32" rx="5" fill="#062e24" stroke="#00e699"/>
      <text x="400" y="94" fill="#00e699" font-size="9" font-weight="bold" text-anchor="middle">Aの公開鍵で復号</text>
      <text x="400" y="106" fill="#f1f5f9" font-size="9" text-anchor="middle">→ ハッシュ H2</text>

      <!-- 比較 -->
      <line x1="448" y1="46" x2="482" y2="70" stroke="#00e5ff" stroke-width="1.8"/>
      <line x1="448" y1="96" x2="482" y2="70" stroke="#00e699" stroke-width="1.8"/>
      <rect x="482" y="48" width="102" height="46" rx="7" fill="#062e24" stroke="#00e699" stroke-width="2"/>
      <text x="533" y="68" fill="#00e699" font-size="11" font-weight="bold" text-anchor="middle">H1 ＝ H2 ?</text>
      <text x="533" y="85" fill="#f1f5f9" font-size="9" text-anchor="middle">一致→改ざんなし!</text>

      <!-- 下の罠バー -->
      <rect x="20" y="132" width="564" height="36" rx="6" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="302" y="148" fill="#ff4d6d" font-size="10" font-weight="bold" text-anchor="middle">× よくある誤答①：「デジタル署名だけで内容が第三者に読まれなくなる」→ 読まれる！（本文は平文）</text>
      <text x="302" y="162" fill="#ffb020" font-size="10" font-weight="bold" text-anchor="middle">× よくある誤答②：「途中で改ざんできなくする」→ 改ざん自体は可能。受信後に「検知」する仕組み！</text>
    </svg>`,
    points: [
      'デジタル署名は<b>「ハッシュ値を送信者の秘密鍵で暗号化したもの」</b>を本文に添える仕組み',
      '<b>本文は秘匿しない</b>（秘密にしたいなら別途暗号化が必要）＆改ざんを止めるのではなく<b>検知</b>する'
    ],
    note: '「本文をハッシュ化する理由」＝本文丸ごと公開鍵暗号にかけると遅すぎるから高速化のため！'
  },
  {
    tag: 'SLIDE 5/7 // 認証局 (CA) と電子証明書',
    title: '公開鍵が「偽物（なりすまし）」でないことをCAが保証',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- CA -->
      <rect x="218" y="14" width="164" height="48" rx="8" fill="#23123b" stroke="#c084fc" stroke-width="2"/>
      <text x="300" y="34" fill="#c084fc" font-size="12" font-weight="bold" text-anchor="middle">認証局（CA）</text>
      <text x="300" y="51" fill="#f1f5f9" font-size="10" text-anchor="middle">信頼できる第三者機関</text>

      <!-- 矢印：CA -> サーバ -->
      <line x1="228" y1="62" x2="146" y2="108" stroke="#c084fc" stroke-width="2"/>
      <text x="150" y="82" fill="#c084fc" font-size="10" font-weight="bold" text-anchor="middle">① CAの秘密鍵で署名</text>

      <!-- サーバ -->
      <rect x="26" y="108" width="176" height="58" rx="8" fill="#0f1d36" stroke="#38bdf8" stroke-width="1.8"/>
      <text x="114" y="128" fill="#38bdf8" font-size="12" font-weight="bold" text-anchor="middle">Webサーバ</text>
      <text x="114" y="145" fill="#f1f5f9" font-size="10" text-anchor="middle">「電子証明書」を保有</text>
      <text x="114" y="159" fill="#94a3b8" font-size="9" text-anchor="middle">（サーバ公開鍵＋CAの署名）</text>

      <!-- 矢印：サーバ -> ブラウザ -->
      <line x1="202" y1="137" x2="392" y2="137" stroke="#00e699" stroke-width="2.2"/>
      <rect x="242" y="114" width="112" height="20" rx="4" fill="#062e24" stroke="#00e699"/>
      <text x="298" y="128" fill="#00e699" font-size="10" font-weight="bold" text-anchor="middle">② 電子証明書を提示</text>

      <!-- ブラウザ -->
      <rect x="394" y="108" width="180" height="58" rx="8" fill="#0f1d36" stroke="#00e699" stroke-width="1.8"/>
      <text x="484" y="128" fill="#00e699" font-size="12" font-weight="bold" text-anchor="middle">あなたのブラウザ</text>
      <text x="484" y="145" fill="#f1f5f9" font-size="10" text-anchor="middle">③ 内蔵の「CA公開鍵」で検証</text>
      <text x="484" y="159" fill="#ffb020" font-size="9" font-weight="bold" text-anchor="middle">→ サーバ公開鍵が本物と確定!</text>

      <!-- 点線：CA公開鍵は最初から内蔵 -->
      <line x1="372" y1="62" x2="454" y2="108" stroke="#ffb020" stroke-width="1.5" stroke-dasharray="4,3"/>
      <text x="466" y="82" fill="#ffb020" font-size="10" text-anchor="middle">CAの公開鍵は初期内蔵</text>
    </svg>`,
    points: [
      '公開鍵そのものが偽物にすり替えられる<b>中間者攻撃</b>を防ぐのが<b>認証局(CA)の電子証明書</b>',
      'ブラウザには主要な<b>CAの公開鍵が最初から入っている</b>ため、証明書の署名を自動検証できる'
    ],
    note: 'パスポート（電子証明書）を国（CA）が発行して、本人（公開鍵）を証明するイメージ！'
  },
  {
    tag: 'SLIDE 6/7 // HTTPS (TLS/SSL) の守備範囲',
    title: 'HTTPSは「通信経路」のみ保護！偽サイトでもHTTPSになる',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- ブラウザ -->
      <rect x="20" y="42" width="118" height="68" rx="8" fill="#0f1d36" stroke="#38bdf8" stroke-width="1.8"/>
      <text x="79" y="72" fill="#38bdf8" font-size="12" font-weight="bold" text-anchor="middle">ブラウザ</text>
      <text x="79" y="92" fill="#94a3b8" font-size="10" text-anchor="middle">ID / クレカ入力</text>

      <!-- トンネル -->
      <rect x="148" y="50" width="254" height="52" rx="26" fill="#062e24" stroke="#00e699" stroke-width="2"/>
      <text x="275" y="72" fill="#00e699" font-size="12" font-weight="bold" text-anchor="middle">HTTPS 暗号化経路（保護OK）</text>
      <text x="275" y="90" fill="#f1f5f9" font-size="10" text-anchor="middle">途中のWi-Fi盗聴・改ざんを防止！</text>

      <!-- 偽サーバ -->
      <rect x="412" y="42" width="168" height="68" rx="8" fill="#2d1020" stroke="#ff4d6d" stroke-width="2"/>
      <text x="496" y="64" fill="#ff4d6d" font-size="12" font-weight="bold" text-anchor="middle">偽フィッシングサイト</text>
      <text x="496" y="82" fill="#ffb020" font-size="10" font-weight="bold" text-anchor="middle">https:// でも作成可能！</text>
      <text x="496" y="98" fill="#f1f5f9" font-size="9" text-anchor="middle">経路の外＝普通に盗まれる</text>

      <!-- 下部注記 -->
      <rect x="20" y="128" width="560" height="36" rx="6" fill="#0f1d36" stroke="#ffb020"/>
      <text x="300" y="150" fill="#ffb020" font-size="11" font-weight="bold" text-anchor="middle">結論：鍵マークは「通信の暗号化」の印。サイトが善人かの保証ではない→URLドメインを必ず確認！</text>
    </svg>`,
    compare: [
      { head: 'HTTPSで守れるもの', body: 'ブラウザ〜サーバ間の「通信経路」\n（公衆Wi-Fiでの盗聴・改ざん防止）', tone: 'good' },
      { head: 'HTTPSで守れないもの', body: '接続先サイト自体の信頼性\n（詐欺サイトもHTTPS化できる！）', tone: 'bad' }
    ],
    points: [
      'HTTPSは<b>「ハイブリッド暗号＋電子証明書」</b>でブラウザ〜サーバ間の通信経路だけを守る',
      '<b>「https:// だから安全な公式サイトだ」</b>は共テの定番ひっかけ！必ずドメイン名まで確認'
    ],
    note: '偽サイトでも無料証明書で簡単に鍵マークを付けられる時代。「経路保護だけ」と割り切ろう！'
  }
];

/* =========================================================
 * q1-09：知財・著作権・個人情報（6枚）
 * ========================================================= */
window.INFO_SLIDES['q1-09'] = [
  {
    tag: 'SLIDE 1/7 // 産業財産権 vs 著作権',
    title: '登録が必要な「方式主義(4権)」と自動発生の「無方式主義」',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 左：産業財産権 -->
      <rect x="16" y="14" width="340" height="152" rx="8" fill="#0f1d36" stroke="#38bdf8" stroke-width="1.6"/>
      <text x="186" y="34" fill="#38bdf8" font-size="12" font-weight="bold" text-anchor="middle">産業財産権（方式主義＝特許庁へ出願・登録）</text>
      <g font-size="11">
        <rect x="28" y="44" width="316" height="25" rx="4" fill="#071122"/>
        <text x="38" y="61" fill="#00e5ff" font-weight="bold">特許権</text>
        <text x="108" y="61" fill="#f1f5f9">高度な発明</text>
        <text x="334" y="61" fill="#ffb020" font-weight="bold" text-anchor="end">出願から20年</text>

        <rect x="28" y="74" width="316" height="25" rx="4" fill="#071122"/>
        <text x="38" y="91" fill="#00e5ff" font-weight="bold">実用新案</text>
        <text x="108" y="91" fill="#f1f5f9">物品の形状・構造<tspan fill="#ff4d6d" font-size="10">(※方法不可)</tspan></text>
        <text x="334" y="91" fill="#ffb020" font-weight="bold" text-anchor="end">出願から10年</text>

        <rect x="28" y="104" width="316" height="25" rx="4" fill="#071122"/>
        <text x="38" y="121" fill="#00e5ff" font-weight="bold">意匠権</text>
        <text x="108" y="121" fill="#f1f5f9">デザイン・外観・UI画像</text>
        <text x="334" y="121" fill="#ffb020" font-weight="bold" text-anchor="end">出願から25年</text>

        <rect x="28" y="134" width="316" height="25" rx="4" fill="#071122"/>
        <text x="38" y="151" fill="#00e699" font-weight="bold">商標権</text>
        <text x="108" y="151" fill="#f1f5f9">ロゴ・ブランド名</text>
        <text x="334" y="151" fill="#00e699" font-weight="bold" text-anchor="end">登録10年(更新可)</text>
      </g>

      <!-- 右：著作権 -->
      <rect x="370" y="14" width="214" height="152" rx="8" fill="#0f1d36" stroke="#c084fc" stroke-width="1.6"/>
      <text x="477" y="34" fill="#c084fc" font-size="12" font-weight="bold" text-anchor="middle">著作権（無方式主義）</text>
      <text x="477" y="58" fill="#00e699" font-size="11" font-weight="bold" text-anchor="middle">★ 申請・登録は一切不要！</text>
      <text x="477" y="76" fill="#f1f5f9" font-size="10" text-anchor="middle">創作した瞬間に自動発生</text>
      <line x1="386" y1="88" x2="568" y2="88" stroke="#1e3a5f"/>
      <text x="477" y="108" fill="#ffb020" font-size="11" font-weight="bold" text-anchor="middle">原則：死後 70年</text>
      <text x="477" y="128" fill="#f1f5f9" font-size="10" text-anchor="middle">映画・法人(団体)：公表後70年</text>
      <text x="477" y="148" fill="#ff4d6d" font-size="10" font-weight="bold" text-anchor="middle">表現のみ保護(アイデアNG)</text>
    </svg>`,
    points: [
      '<b>実用新案</b>は「物品の形状・構造」限定で<b>方法（製法・プログラム手順）は対象外</b>',
      '<b>商標権だけ「登録から10年＋更新で半永久」</b>。他の3つは「出願から」（特20・実10・意25）'
    ],
    note: '▶ 講義 1:54:54 / 知財・個人情報まとめ 1:55:11 ｜ 著作権は「©マークがなくても」自動発生する！'
  },
  {
    tag: 'SLIDE 2/7 // 著作権の3本柱と保護対象',
    title: '人格権は譲渡不可・隣接権・現代語訳は別権利！',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 3本柱 -->
      <rect x="16" y="14" width="180" height="106" rx="8" fill="#0f1d36" stroke="#ff4d6d"/>
      <text x="106" y="34" fill="#ff4d6d" font-size="12" font-weight="bold" text-anchor="middle">著作者人格権</text>
      <text x="106" y="54" fill="#f1f5f9" font-size="10" text-anchor="middle">・公表権</text>
      <text x="106" y="70" fill="#f1f5f9" font-size="10" text-anchor="middle">・氏名表示権</text>
      <text x="106" y="86" fill="#f1f5f9" font-size="10" text-anchor="middle">・同一性保持権</text>
      <text x="106" y="108" fill="#ffb020" font-size="10" font-weight="bold" text-anchor="middle">★ 譲渡・相続は不可！</text>

      <rect x="210" y="14" width="180" height="106" rx="8" fill="#0f1d36" stroke="#00e5ff"/>
      <text x="300" y="34" fill="#00e5ff" font-size="12" font-weight="bold" text-anchor="middle">著作権（財産権）</text>
      <text x="300" y="54" fill="#f1f5f9" font-size="10" text-anchor="middle">・複製権 / 公衆送信権</text>
      <text x="300" y="70" fill="#f1f5f9" font-size="10" text-anchor="middle">・翻訳・翻案権など</text>
      <text x="300" y="90" fill="#00e699" font-size="10" text-anchor="middle">譲渡・相続 ○</text>
      <text x="300" y="108" fill="#94a3b8" font-size="10" text-anchor="middle">原則：死後70年</text>

      <rect x="404" y="14" width="180" height="106" rx="8" fill="#0f1d36" stroke="#c084fc"/>
      <text x="494" y="34" fill="#c084fc" font-size="12" font-weight="bold" text-anchor="middle">著作隣接権</text>
      <text x="494" y="54" fill="#94a3b8" font-size="9" text-anchor="middle">作品を広める人の権利</text>
      <text x="494" y="74" fill="#f1f5f9" font-size="10" text-anchor="middle">歌手・レコード：70年</text>
      <text x="494" y="92" fill="#f1f5f9" font-size="10" text-anchor="middle">放送事業者：50年</text>
      <text x="494" y="108" fill="#c084fc" font-size="9" text-anchor="middle">（作曲家と別に発生）</text>

      <!-- 下の罠バー -->
      <rect x="16" y="132" width="568" height="36" rx="6" fill="#2a1f08" stroke="#ffb020"/>
      <text x="300" y="148" fill="#ffb020" font-size="11" font-weight="bold" text-anchor="middle">★ ひっかけ注意：原作の著作権が切れていても（例：古典・夏目漱石）</text>
      <text x="300" y="162" fill="#f1f5f9" font-size="10" text-anchor="middle">新しい「現代語訳」や「最新CDの演奏」には、訳者・演奏者の権利がバリバリ残っている！</text>
    </svg>`,
    points: [
      '<b>著作者人格権</b>（公表・氏名表示・同一性保持）は本人の心を守る権利なので<b>譲渡不可</b>',
      '著作権は<b>「表現」のみ保護</b>（アイデア・単なる事実・公式は対象外）。<b>現代語訳</b>は訳者の権利あり！'
    ],
    note: 'クラシック音楽（モーツァルト）自体は期限切れでも、市販CD音源には演奏者・レコード会社の隣接権70年がある！'
  },
  {
    tag: 'SLIDE 3/7 // 許諾不要の4例外とNGの罠',
    title: '私的複製・引用・授業・非営利演奏の「やってはいけない線」',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 4マス -->
      <rect x="16" y="14" width="278" height="72" rx="7" fill="#0f1d36" stroke="#00e5ff"/>
      <text x="28" y="33" fill="#00e5ff" font-size="11" font-weight="bold">① 私的利用のための複製</text>
      <text x="28" y="51" fill="#00e699" font-size="10">○ 自分や家族だけで楽しむ録画・録音</text>
      <text x="28" y="69" fill="#ff4d6d" font-size="10" font-weight="bold">× コピーガード解除 ／ 違法DLはNG！</text>

      <rect x="306" y="14" width="278" height="72" rx="7" fill="#0f1d36" stroke="#00e699"/>
      <text x="318" y="33" fill="#00e699" font-size="11" font-weight="bold">② 引用（3大条件を全部クリア）</text>
      <text x="318" y="51" fill="#f1f5f9" font-size="10">・主従関係（自分の文が主・引用が従）</text>
      <text x="318" y="69" fill="#f1f5f9" font-size="10">・明瞭区分（「」等で区切る）＋ 出所明示</text>

      <rect x="16" y="96" width="278" height="72" rx="7" fill="#0f1d36" stroke="#ffb020"/>
      <text x="28" y="115" fill="#ffb020" font-size="11" font-weight="bold">③ 学校等の授業での利用</text>
      <text x="28" y="133" fill="#00e699" font-size="10">○ 授業に必要な範囲のプリント配布</text>
      <text x="28" y="151" fill="#ff4d6d" font-size="10" font-weight="bold">× 市販ドリル丸コピー（利益を不当侵害）</text>

      <rect x="306" y="96" width="278" height="72" rx="7" fill="#0f1d36" stroke="#c084fc"/>
      <text x="318" y="115" fill="#c084fc" font-size="11" font-weight="bold">④ 非営利・無料・無報酬の上演演奏</text>
      <text x="318" y="133" fill="#00e699" font-size="10">○ 文化祭で入場無料・生演奏そのもの</text>
      <text x="318" y="151" fill="#ff4d6d" font-size="10" font-weight="bold">× 録画(複製)・SNS配信(公衆送信)はNG!</text>
    </svg>`,
    points: [
      '文化祭の無料演奏はOKでも、<b>録画して配布（複製）</b>や<b>ネット配信（公衆送信）</b>は許諾が必須！',
      '<b>引用</b>は「主従関係・明瞭区分・出所明示」のセット。授業利用でも<b>市販ドリルの丸コピーはNG</b>'
    ],
    note: '「非営利だからSNSにアップしてもOK」は最頻出の罠！ネット公開＝公衆送信は原則アウト！'
  },
  {
    tag: 'SLIDE 4/7 // クリエイティブ・コモンズ (CC)',
    title: '4つの条件（BY・NC・ND・SA）を一瞬で読み解く',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 4バッジ -->
      <rect x="16" y="18" width="134" height="96" rx="8" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.8"/>
      <circle cx="83" cy="48" r="18" fill="#06283d" stroke="#00e5ff" stroke-width="2"/>
      <text x="83" y="53" fill="#00e5ff" font-size="13" font-weight="bold" text-anchor="middle">BY</text>
      <text x="83" y="84" fill="#f1f5f9" font-size="12" font-weight="bold" text-anchor="middle">表示</text>
      <text x="83" y="102" fill="#94a3b8" font-size="9" text-anchor="middle">作者クレジット必須</text>

      <rect x="161" y="18" width="134" height="96" rx="8" fill="#0f1d36" stroke="#ffb020" stroke-width="1.8"/>
      <circle cx="228" cy="48" r="18" fill="#2a1f08" stroke="#ffb020" stroke-width="2"/>
      <text x="228" y="53" fill="#ffb020" font-size="13" font-weight="bold" text-anchor="middle">NC</text>
      <text x="228" y="84" fill="#f1f5f9" font-size="12" font-weight="bold" text-anchor="middle">非営利</text>
      <text x="228" y="102" fill="#94a3b8" font-size="9" text-anchor="middle">商用利用はNG</text>

      <rect x="306" y="18" width="134" height="96" rx="8" fill="#0f1d36" stroke="#ff4d6d" stroke-width="1.8"/>
      <circle cx="373" cy="48" r="18" fill="#2d1020" stroke="#ff4d6d" stroke-width="2"/>
      <text x="373" y="53" fill="#ff4d6d" font-size="13" font-weight="bold" text-anchor="middle">ND</text>
      <text x="373" y="84" fill="#f1f5f9" font-size="12" font-weight="bold" text-anchor="middle">改変禁止</text>
      <text x="373" y="102" fill="#94a3b8" font-size="9" text-anchor="middle">加工・翻訳はNG</text>

      <rect x="451" y="18" width="134" height="96" rx="8" fill="#0f1d36" stroke="#00e699" stroke-width="1.8"/>
      <circle cx="518" cy="48" r="18" fill="#062e24" stroke="#00e699" stroke-width="2"/>
      <text x="518" y="53" fill="#00e699" font-size="13" font-weight="bold" text-anchor="middle">SA</text>
      <text x="518" y="84" fill="#f1f5f9" font-size="12" font-weight="bold" text-anchor="middle">継承</text>
      <text x="518" y="102" fill="#94a3b8" font-size="9" text-anchor="middle">改変後も同じ条件で公開</text>

      <!-- 例バー -->
      <rect x="16" y="128" width="568" height="36" rx="6" fill="#0f1d36" stroke="#c084fc"/>
      <text x="300" y="150" fill="#f1f5f9" font-size="11" text-anchor="middle">
        読解例：<tspan fill="#c084fc" font-weight="bold">CC BY-NC-SA</tspan> ＝ クレジット表示して、非営利なら改変OK（ただし同じCC条件で公開！）
      </text>
    </svg>`,
    points: [
      '<b>BY</b>(クレジット表示)は基本必須。<b>NC</b>(Non-Commercial＝非営利)、<b>ND</b>(No Derivatives＝改変禁止)、<b>SA</b>(Share Alike＝継承)',
      '<b>ND（改変禁止）</b>が付いている画像は、文字入れ・切り抜き・翻訳などの加工がすべてNG'
    ],
    note: '改変禁止(ND)と改変後の条件継承(SA)は矛盾するので、絶対に一緒には付かないよ！'
  },
  {
    tag: 'SLIDE 5/7 // 個人情報・要配慮・仮名/匿名加工',
    title: '個人データの4段階と「仮名加工 vs 匿名加工」の違い',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- ステップ4枚 -->
      <rect x="14" y="18" width="134" height="110" rx="8" fill="#0f1d36" stroke="#38bdf8"/>
      <text x="81" y="38" fill="#38bdf8" font-size="11" font-weight="bold" text-anchor="middle">個人情報</text>
      <text x="81" y="58" fill="#f1f5f9" font-size="10" text-anchor="middle">生存する個人が対象</text>
      <text x="81" y="76" fill="#94a3b8" font-size="9" text-anchor="middle">氏名・生年月日など</text>
      <text x="81" y="96" fill="#00e5ff" font-size="9" text-anchor="middle">顔データ・マイナンバー</text>
      <text x="81" y="110" fill="#00e5ff" font-size="9" text-anchor="middle">＝個人識別符号</text>

      <rect x="160" y="18" width="134" height="110" rx="8" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="227" y="38" fill="#ff4d6d" font-size="11" font-weight="bold" text-anchor="middle">要配慮個人情報</text>
      <text x="227" y="58" fill="#f1f5f9" font-size="10" text-anchor="middle">病歴・信条・犯罪歴</text>
      <text x="227" y="76" fill="#f1f5f9" font-size="10" text-anchor="middle">人種・社会的身分</text>
      <text x="227" y="98" fill="#ffb020" font-size="9" font-weight="bold" text-anchor="middle">★ オプトアウトによる</text>
      <text x="227" y="112" fill="#ffb020" font-size="9" font-weight="bold" text-anchor="middle">第三者提供は不可！</text>

      <rect x="306" y="18" width="134" height="110" rx="8" fill="#0f1d36" stroke="#ffb020"/>
      <text x="373" y="38" fill="#ffb020" font-size="11" font-weight="bold" text-anchor="middle">仮名加工情報</text>
      <text x="373" y="58" fill="#f1f5f9" font-size="10" text-anchor="middle">社内分析に活用</text>
      <text x="373" y="76" fill="#94a3b8" font-size="9" text-anchor="middle">他情報と照合で識別可</text>
      <text x="373" y="98" fill="#ff4d6d" font-size="10" font-weight="bold" text-anchor="middle">第三者提供：原則NG</text>
      <text x="373" y="114" fill="#94a3b8" font-size="9" text-anchor="middle">再識別行為は禁止</text>

      <rect x="452" y="18" width="134" height="110" rx="8" fill="#062e24" stroke="#00e699"/>
      <text x="519" y="38" fill="#00e699" font-size="11" font-weight="bold" text-anchor="middle">匿名加工情報</text>
      <text x="519" y="58" fill="#f1f5f9" font-size="10" text-anchor="middle">復元不可まで加工</text>
      <text x="519" y="76" fill="#94a3b8" font-size="9" text-anchor="middle">外部データ共有向け</text>
      <text x="519" y="98" fill="#00e699" font-size="10" font-weight="bold" text-anchor="middle">同意なし提供：OK!</text>
      <text x="519" y="114" fill="#94a3b8" font-size="9" text-anchor="middle">再識別行為は禁止</text>

      <!-- 下バー -->
      <rect x="14" y="140" width="572" height="28" rx="6" fill="#0f1d36" stroke="#c084fc"/>
      <text x="300" y="158" fill="#c084fc" font-size="11" font-weight="bold" text-anchor="middle">共通ルール：仮名加工も匿名加工も「元の個人を特定しようとする再識別」は厳禁！</text>
    </svg>`,
    compare: [
      { head: '仮名加工情報（社内用）', body: '社内でのAI・データ分析向け\n第三者提供は原則NG', tone: 'warn' },
      { head: '匿名加工情報（社外OK）', body: '完全に復元できない加工\n本人同意なしで第三者提供OK', tone: 'good' }
    ],
    points: [
      '個人情報は<b>「生存する個人」</b>のみ対象。顔認識データ・マイナンバー等は単独で<b>個人識別符号</b>',
      '<b>要配慮個人情報</b>（病歴・信条・犯罪歴など）は取得に原則同意が必要＆<b>オプトアウト提供不可</b>'
    ],
    note: '「仮名＝社内分析（外に出すな）」「匿名＝復元不可（外に出してOK）」の対比で即答！'
  },
  {
    tag: 'SLIDE 6/7 // オプトイン/アウト ＆ SNS情報漏洩',
    title: '広告メールの原則と、写真メタデータ・映り込みのリスク',
    compare: [
      { head: 'オプトイン（事前同意）', body: '事前に「受け取る」と同意した人へ送信\n★ 広告・宣伝メールの原則ルール！', tone: 'good' },
      { head: 'オプトアウト（事後拒否）', body: '不要な人だけ後から停止手続きする方式\n※ 要配慮個人情報の第三者提供は不可', tone: 'warn' }
    ],
    points: [
      'スマホ写真には撮影場所(GPS)や日時などの<b>メタデータ（Exif）</b>が埋め込まれていることがある',
      '背景の電柱・窓の景色・瞳の<b>映り込み</b>や、過去投稿の組み合わせから自宅や個人を特定されるリスク'
    ],
    note: 'オプトイン＝「In（自ら入って事前同意）」、オプトアウト＝「Out（嫌なら後から抜ける）」！'
  }
];

/* ===== q1-06：本番ではこう問われる（追加スライド） ===== */
window.INFO_SLIDES['q1-06'].push({
  tag: 'SLIDE 7/7 // 本番ではこう問われる',
  title: "【本番ではこう問われる】半加算器：和は XOR、桁上がりは AND",
  svg: `<svg viewBox="0 0 600 306" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="306" rx="12" fill="#071122"/>
      <rect x="14" y="10" width="572" height="68" rx="8" fill="#0f1d36" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="28" y="28" fill="#38bdf8" font-size="10" font-weight="bold">🎯 出題パターン</text>
      <text x="28" y="47" fill="#f1f5f9" font-size="12" font-weight="bold">半加算器に A＝1、B＝1 を入力したとき、</text>
      <text x="28" y="65" fill="#f1f5f9" font-size="12" font-weight="bold">和S と 桁上がりC の値は？</text>
      <rect x="14" y="88" width="572" height="40" rx="7" fill="#0f2942" stroke="#38bdf8" stroke-width="1.5"/>
      <circle cx="34" cy="108" r="11" fill="#38bdf8"/>
      <text x="34" y="113" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">1</text>
      <text x="56" y="105" fill="#f1f5f9" font-size="11" font-weight="bold">①和 S ＝ A XOR B （異なるとき1）</text>
      <text x="56" y="120" fill="#94a3b8" font-size="10">　　1 XOR 1 ＝ 0</text>
      <rect x="14" y="134" width="572" height="40" rx="7" fill="#0f2942" stroke="#00e699" stroke-width="1.5"/>
      <circle cx="34" cy="154" r="11" fill="#00e699"/>
      <text x="34" y="159" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">2</text>
      <text x="56" y="151" fill="#f1f5f9" font-size="11" font-weight="bold">②桁上がり C ＝ A AND B （両方1のとき1）</text>
      <text x="56" y="166" fill="#94a3b8" font-size="10">　　1 AND 1 ＝ 1</text>
      <rect x="14" y="180" width="572" height="40" rx="7" fill="#0f2942" stroke="#ffb020" stroke-width="1.5"/>
      <circle cx="34" cy="200" r="11" fill="#ffb020"/>
      <text x="34" y="205" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">3</text>
      <text x="56" y="197" fill="#f1f5f9" font-size="11" font-weight="bold">③検算：1＋1＝2 ＝ 2進数で「10」</text>
      <text x="56" y="212" fill="#94a3b8" font-size="10">　　C＝1（上の桁）、S＝0（下の桁）で一致</text>
      <rect x="14" y="228" width="572" height="32" rx="7" fill="#062e24" stroke="#00e699" stroke-width="1.5"/>
      <text x="300" y="249" fill="#6ee7b7" font-size="12" font-weight="bold" text-anchor="middle">答え：S＝0、C＝1</text>
      <rect x="14" y="266" width="572" height="30" rx="7" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.5"/>
      <text x="300" y="286" fill="#ff8da1" font-size="11" font-weight="bold" text-anchor="middle">罠：和をOR、桁上がりをXORと取り違える</text>
    </svg>`,
  points: ["<b>和＝XOR、桁上がり＝AND</b>が半加算器の合言葉","途中の線に名前を振って<b>具体値を1つずつ代入</b>する","画像合成は<b>1画素に具体値を入れて</b>式を検算すれば一発で選べる"],
  note: "XORは「違うと1」、ANDは「両方1」、ORは「どちらか1」！"
});

/* ===== q1-07：本番ではこう問われる（追加スライド） ===== */
window.INFO_SLIDES['q1-07'].push({
  tag: 'SLIDE 7/7 // 本番ではこう問われる',
  title: "【本番ではこう問われる】多要素認証は「種類」で数える",
  svg: `<svg viewBox="0 0 600 306" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="306" rx="12" fill="#071122"/>
      <rect x="14" y="10" width="572" height="68" rx="8" fill="#0f1d36" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="28" y="28" fill="#38bdf8" font-size="10" font-weight="bold">🎯 出題パターン</text>
      <text x="28" y="47" fill="#f1f5f9" font-size="12" font-weight="bold">「ID・パスワード」に加えて「スマホアプリの</text>
      <text x="28" y="65" fill="#f1f5f9" font-size="12" font-weight="bold">ワンタイムパスワード」を使う認証は多要素認証か？</text>
      <rect x="14" y="88" width="572" height="40" rx="7" fill="#0f2942" stroke="#38bdf8" stroke-width="1.5"/>
      <circle cx="34" cy="108" r="11" fill="#38bdf8"/>
      <text x="34" y="113" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">1</text>
      <text x="56" y="105" fill="#f1f5f9" font-size="11" font-weight="bold">①要素を分類：ID・パスワード ＝ 知っていること（知識）</text>
      <text x="56" y="120" fill="#94a3b8" font-size="10">　　ワンタイムパスワード ＝ 持っているもの（所持）</text>
      <rect x="14" y="134" width="572" height="40" rx="7" fill="#0f2942" stroke="#00e699" stroke-width="1.5"/>
      <circle cx="34" cy="154" r="11" fill="#00e699"/>
      <text x="34" y="159" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">2</text>
      <text x="56" y="151" fill="#f1f5f9" font-size="11" font-weight="bold">②種類が2種類以上なら多要素認証</text>
      <text x="56" y="166" fill="#94a3b8" font-size="10">　　知識 ＋ 所持 → 異種の組合せ</text>
      <rect x="14" y="180" width="572" height="40" rx="7" fill="#0f2942" stroke="#ffb020" stroke-width="1.5"/>
      <circle cx="34" cy="200" r="11" fill="#ffb020"/>
      <text x="34" y="205" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">3</text>
      <text x="56" y="197" fill="#f1f5f9" font-size="11" font-weight="bold">③逆に「パスワード＋秘密の質問」は</text>
      <text x="56" y="212" fill="#94a3b8" font-size="10">　　どちらも知識 → 同種の重ね掛けで多要素ではない</text>
      <rect x="14" y="228" width="572" height="32" rx="7" fill="#062e24" stroke="#00e699" stroke-width="1.5"/>
      <text x="300" y="249" fill="#6ee7b7" font-size="12" font-weight="bold" text-anchor="middle">答え：多要素認証にあたる（知識＋所持）</text>
      <rect x="14" y="266" width="572" height="30" rx="7" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.5"/>
      <text x="300" y="286" fill="#ff8da1" font-size="11" font-weight="bold" text-anchor="middle">罠：入力した回数ではなく、要素の種類で判定する</text>
    </svg>`,
  points: ["多要素＝<b>「知識・所持・生体」のうち異なる種類を2つ以上</b>","<b>回数ではなく種類</b>で数える（2回聞かれても同種なら多要素ではない）","暗号化＝<b>機密性</b>、改ざん検知＝<b>完全性</b>、冗長化＝<b>可用性</b>"],
  note: "生体認証は、しきい値を厳しくすると他人受入↓・本人拒否↑になる！"
});

/* ===== q1-08：本番ではこう問われる（追加スライド） ===== */
window.INFO_SLIDES['q1-08'].push({
  tag: 'SLIDE 7/7 // 本番ではこう問われる',
  title: "【本番ではこう問われる】鍵の本数 n(n−1)/2 と 2n、署名の向き",
  svg: `<svg viewBox="0 0 600 306" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="306" rx="12" fill="#071122"/>
      <rect x="14" y="10" width="572" height="68" rx="8" fill="#0f1d36" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="28" y="28" fill="#38bdf8" font-size="10" font-weight="bold">🎯 出題パターン</text>
      <text x="28" y="47" fill="#f1f5f9" font-size="12" font-weight="bold">10人が互いに秘密の通信をするとき、必要な鍵の本数は</text>
      <text x="28" y="65" fill="#f1f5f9" font-size="12" font-weight="bold">共通鍵方式と公開鍵方式でそれぞれ何本？</text>
      <rect x="14" y="88" width="572" height="40" rx="7" fill="#0f2942" stroke="#38bdf8" stroke-width="1.5"/>
      <circle cx="34" cy="108" r="11" fill="#38bdf8"/>
      <text x="34" y="113" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">1</text>
      <text x="56" y="105" fill="#f1f5f9" font-size="11" font-weight="bold">①共通鍵：2人に1本 → n(n−1)÷2</text>
      <text x="56" y="120" fill="#94a3b8" font-size="10">　　10×9÷2 ＝ 45本</text>
      <rect x="14" y="134" width="572" height="40" rx="7" fill="#0f2942" stroke="#00e699" stroke-width="1.5"/>
      <circle cx="34" cy="154" r="11" fill="#00e699"/>
      <text x="34" y="159" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">2</text>
      <text x="56" y="151" fill="#f1f5f9" font-size="11" font-weight="bold">②公開鍵：1人が「公開鍵＋秘密鍵」の1組 → 2n</text>
      <text x="56" y="166" fill="#94a3b8" font-size="10">　　2×10 ＝ 20本</text>
      <rect x="14" y="180" width="572" height="40" rx="7" fill="#0f2942" stroke="#ffb020" stroke-width="1.5"/>
      <circle cx="34" cy="200" r="11" fill="#ffb020"/>
      <text x="34" y="205" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">3</text>
      <text x="56" y="197" fill="#f1f5f9" font-size="11" font-weight="bold">③署名の向き：送信者の秘密鍵で作成</text>
      <text x="56" y="212" fill="#94a3b8" font-size="10">　　→ 送信者の公開鍵で検証（暗号化とは逆）</text>
      <rect x="14" y="228" width="572" height="32" rx="7" fill="#062e24" stroke="#00e699" stroke-width="1.5"/>
      <text x="300" y="249" fill="#6ee7b7" font-size="12" font-weight="bold" text-anchor="middle">答え：共通鍵45本、公開鍵20本</text>
      <rect x="14" y="266" width="572" height="30" rx="7" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.5"/>
      <text x="300" y="286" fill="#ff8da1" font-size="11" font-weight="bold" text-anchor="middle">罠：共通鍵は人数の2乗に比例して急増する</text>
    </svg>`,
  points: ["<b>共通鍵は n(n−1)/2、公開鍵は 2n</b>。人数が多いほど公開鍵が有利","暗号化は<b>受信者の公開鍵</b>で行い、<b>受信者の秘密鍵</b>で復号","署名は本文を隠さない。<b>改ざんの検知</b>と本人確認が目的"],
  note: "実際のHTTPSは、公開鍵で共通鍵を安全に渡し、本文は速い共通鍵で暗号化（ハイブリッド）！"
});

/* ===== q1-09：本番ではこう問われる（追加スライド） ===== */
window.INFO_SLIDES['q1-09'].push({
  tag: 'SLIDE 7/7 // 本番ではこう問われる',
  title: "【本番ではこう問われる】著作権の譲渡と人格権、CCの4記号",
  svg: `<svg viewBox="0 0 600 306" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="306" rx="12" fill="#071122"/>
      <rect x="14" y="10" width="572" height="68" rx="8" fill="#0f1d36" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="28" y="28" fill="#38bdf8" font-size="10" font-weight="bold">🎯 出題パターン</text>
      <text x="28" y="47" fill="#f1f5f9" font-size="12" font-weight="bold">著作権を他人に譲渡したとき、著作者人格権はどうなる？</text>
      <text x="28" y="65" fill="#f1f5f9" font-size="12" font-weight="bold">また CCライセンスの「ND」の意味は？</text>
      <rect x="14" y="88" width="572" height="40" rx="7" fill="#0f2942" stroke="#38bdf8" stroke-width="1.5"/>
      <circle cx="34" cy="108" r="11" fill="#38bdf8"/>
      <text x="34" y="113" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">1</text>
      <text x="56" y="105" fill="#f1f5f9" font-size="11" font-weight="bold">①著作権（財産権）は譲渡できる</text>
      <text x="56" y="120" fill="#94a3b8" font-size="10">　　複製権・公衆送信権など</text>
      <rect x="14" y="134" width="572" height="40" rx="7" fill="#0f2942" stroke="#00e699" stroke-width="1.5"/>
      <circle cx="34" cy="154" r="11" fill="#00e699"/>
      <text x="34" y="159" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">2</text>
      <text x="56" y="151" fill="#f1f5f9" font-size="11" font-weight="bold">②著作者人格権は譲渡できず、著作者に残る</text>
      <text x="56" y="166" fill="#94a3b8" font-size="10">　　公表権・氏名表示権・同一性保持権</text>
      <rect x="14" y="180" width="572" height="40" rx="7" fill="#0f2942" stroke="#ffb020" stroke-width="1.5"/>
      <circle cx="34" cy="200" r="11" fill="#ffb020"/>
      <text x="34" y="205" fill="#071122" font-size="13" font-weight="bold" text-anchor="middle">3</text>
      <text x="56" y="197" fill="#f1f5f9" font-size="11" font-weight="bold">③CC：BY＝表示、NC＝非営利、ND＝改変禁止、</text>
      <text x="56" y="212" fill="#94a3b8" font-size="10">　　SA＝同じ条件で継承</text>
      <rect x="14" y="228" width="572" height="32" rx="7" fill="#062e24" stroke="#00e699" stroke-width="1.5"/>
      <text x="300" y="249" fill="#6ee7b7" font-size="12" font-weight="bold" text-anchor="middle">答え：人格権は著作者に残る／NDは改変禁止</text>
      <rect x="14" y="266" width="572" height="30" rx="7" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.5"/>
      <text x="300" y="286" fill="#ff8da1" font-size="11" font-weight="bold" text-anchor="middle">罠：著作権の発生に登録は不要（無方式主義）。登録が必要なのは産業財産権</text>
    </svg>`,
  points: ["著作権は<b>無方式主義</b>。特許・実用新案・意匠・商標は<b>登録が必要（方式主義）</b>","<b>人格権は譲渡不可</b>。譲渡できるのは財産権の部分","CCの4記号は<b>BY・NC・ND・SA</b>。日本語に直して読む"],
  note: "「非営利なら何でもOK」ではない。動画サイトへの配信（公衆送信）は別の利用行為！"
});
