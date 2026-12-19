window.INFO_SLIDES = window.INFO_SLIDES || {};

/* =========================================================
 * q3-01：プログラム表記・ループ・配列・関数（6枚）
 * ========================================================= */
window.INFO_SLIDES['q3-01'] = [
  {
    tag: 'SLIDE 1/6 // 代入と上書き・型・比較演算',
    title: '代入は「右辺を計算して上書き」！上から下へ1回ずつ動く',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 左：コードの流れ -->
      <rect x="16" y="14" width="236" height="152" rx="8" fill="#0f1d36" stroke="#c084fc"/>
      <text x="134" y="34" fill="#c084fc" font-size="13.5" font-weight="bold" text-anchor="middle">上書きトレース（箱の中身）</text>
      <g font-family="monospace" font-size="11">
        <text x="30" y="58" fill="#f1f5f9">① a = 5</text>
        <text x="150" y="58" fill="#38bdf8">→ a:[5]</text>
        <text x="30" y="84" fill="#f1f5f9">② b = a + 2</text>
        <text x="150" y="84" fill="#00e699">→ b:[7]</text>
        <text x="30" y="110" fill="#ffb020" font-weight="bold">③ a = 10</text>
        <text x="150" y="110" fill="#ffb020">→ a:[10]</text>
      </g>
      <rect x="26" y="124" width="216" height="34" rx="5" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="134" y="139" fill="#ff4d6d" font-size="12" font-weight="bold" text-anchor="middle">★ このとき b は 7 のまま！</text>
      <text x="134" y="152" fill="#f1f5f9" font-size="12.5" text-anchor="middle">②の行に遡って再計算(12)はされない</text>

      <!-- 右上：= vs == -->
      <rect x="266" y="14" width="318" height="70" rx="8" fill="#0f1d36" stroke="#00e5ff"/>
      <text x="425" y="33" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">代入「=」 と 比較「==」 はまったく別物！</text>
      <text x="282" y="54" fill="#ffb020" font-size="13.5" font-weight="bold">x = x + 1</text>
      <text x="366" y="54" fill="#f1f5f9" font-size="13.5">右を計算して x へ上書き(数学と別!)</text>
      <text x="282" y="74" fill="#00e699" font-size="13" font-weight="bold">x == 5</text>
      <text x="366" y="74" fill="#f1f5f9" font-size="13">等しいか判定（真 / 偽 を返す）</text>

      <!-- 右下：数値 vs 文字列 -->
      <rect x="266" y="94" width="318" height="72" rx="8" fill="#0f1d36" stroke="#ffb020"/>
      <text x="425" y="114" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">数値 12 vs 文字列 "12" の決定的な違い</text>
      <text x="284" y="136" fill="#00e699" font-size="13.5" font-weight="bold">12 + 34 ＝ 46</text>
      <text x="422" y="136" fill="#94a3b8" font-size="13.5">（数値は足し算）</text>
      <text x="284" y="156" fill="#c084fc" font-size="12.5" font-weight="bold">"12" + "34" ＝ "1234"</text>
      <text x="422" y="156" fill="#94a3b8" font-size="13">（文字列は連結!）</text>
    </svg>`,
    points: [
      '<b>代入</b>は右辺を先に計算して左辺の箱へ上書き。あとで変数を変えても<b>上の行が自動で再計算されることはない</b>',
      '<b>=</b>（代入）と <b>==</b>（比較）、さらに数値 <b>12</b> と文字列 <b>"12"</b>（連結になる）を厳密に区別する！'
    ],
    note: '▶ プログ 0:02:52 / 代入上書き 0:05:22 ｜ 表計算ソフト(Excel)の数式と違い、プログラムは上の行へ戻らない！'
  },
  {
    tag: 'SLIDE 2/6 // 割り算の3記号（/ ・ ÷ ・ %）',
    title: '小数(/)・整数商(÷)・余り(%)で「時間換算＆桁取り出し」を秒殺',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 3記号カード -->
      <rect x="16" y="14" width="180" height="66" rx="8" fill="#0f1d36" stroke="#38bdf8"/>
      <text x="106" y="34" fill="#38bdf8" font-size="13.5" font-weight="bold" text-anchor="middle">/（通常の割り算）</text>
      <text x="106" y="54" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">7 / 2 ＝ 3.5</text>
      <text x="106" y="70" fill="#94a3b8" font-size="10" text-anchor="middle">小数まで計算される</text>

      <rect x="210" y="14" width="180" height="66" rx="8" fill="#0f1d36" stroke="#00e699"/>
      <text x="300" y="34" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">÷（整数商）</text>
      <text x="300" y="54" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">7 ÷ 2 ＝ 3</text>
      <text x="300" y="70" fill="#94a3b8" font-size="10" text-anchor="middle">商の整数部分だけ</text>

      <rect x="404" y="14" width="180" height="66" rx="8" fill="#0f1d36" stroke="#ffb020"/>
      <text x="494" y="34" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">%（余り・剰余）</text>
      <text x="494" y="54" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">7 % 2 ＝ 1</text>
      <text x="494" y="70" fill="#94a3b8" font-size="10" text-anchor="middle">割り算の余りだけ</text>

      <!-- 実戦例2つ -->
      <rect x="16" y="94" width="278" height="72" rx="8" fill="#062e24" stroke="#00e699"/>
      <text x="155" y="114" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">鉄板ワザ①：135分 → 何時間何分？</text>
      <text x="155" y="136" fill="#f1f5f9" font-size="13.5" text-anchor="middle">時間 ＝ 135 ÷ 60 ＝ <tspan fill="#00e5ff" font-weight="bold">2時間</tspan></text>
      <text x="155" y="155" fill="#f1f5f9" font-size="12" text-anchor="middle">分  ＝ 135 % 60 ＝ <tspan fill="#ffb020" font-weight="bold">15分</tspan></text>

      <rect x="306" y="94" width="278" height="72" rx="8" fill="#23123b" stroke="#c084fc"/>
      <text x="445" y="114" fill="#c084fc" font-size="13.5" font-weight="bold" text-anchor="middle">鉄板ワザ②：472 の「10の位」を抜く！</text>
      <text x="445" y="136" fill="#f1f5f9" font-size="13.5" text-anchor="middle">① 472 ÷ 10 ＝ 47（1の位を消す）</text>
      <text x="445" y="155" fill="#ffb020" font-size="12" font-weight="bold" text-anchor="middle">② (472 ÷ 10) % 10 ＝ 7（取り出し完了!）</text>
    </svg>`,
    points: [
      '<b>/</b>＝小数あり、<b>÷</b>＝商（切り捨て整数）、<b>%</b>＝余り。共通テストDNCL表記の最頻出3記号！',
      '<b>135分 → `135÷60=2`時間、`135%60=15`分</b>。<b>472の10の位 → `(472÷10)%10 = 7`</b> はセットで暗記！'
    ],
    note: '「偶数判定：x % 2 == 0」「1の位：x % 10」「周期・曜日：x % 7」も全部 % のお家芸！'
  },
  {
    tag: 'SLIDE 3/6 // 縦線・L字ブロック ＆ そうでなくもし',
    title: 'ブロック範囲は縦線で見極め！条件分岐は「上から1つだけ」実行',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 左：L字ブロックの見た目 -->
      <rect x="16" y="14" width="268" height="152" rx="8" fill="#0f1d36" stroke="#00e5ff"/>
      <text x="150" y="34" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">共通テスト表記：縦線(L字)＝ひとかたまり</text>
      <g font-family="monospace" font-size="11">
        <text x="30" y="56" fill="#c084fc" font-weight="bold">もし score &gt;= 80 ならば:</text>
        <line x1="36" y1="62" x2="36" y2="82" stroke="#00e699" stroke-width="2.5"/>
        <line x1="36" y1="82" x2="46" y2="82" stroke="#00e699" stroke-width="2.5"/>
        <text x="52" y="78" fill="#00e699">評価 = "A"</text>

        <text x="30" y="102" fill="#c084fc" font-weight="bold">そうでなくもし score &gt;= 60 ならば:</text>
        <line x1="36" y1="108" x2="36" y2="128" stroke="#ffb020" stroke-width="2.5"/>
        <line x1="36" y1="128" x2="46" y2="128" stroke="#ffb020" stroke-width="2.5"/>
        <text x="52" y="124" fill="#ffb020">評価 = "B"（←80以上は来ない!）</text>

        <text x="30" y="150" fill="#94a3b8">表示する(評価) ← 縦線の外＝必ず実行</text>
      </g>

      <!-- 右：上から優先の罠 -->
      <rect x="298" y="14" width="286" height="152" rx="8" fill="#0f1d36" stroke="#ffb020"/>
      <text x="441" y="34" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">★ 鉄則：「そうでなくもし」は上から優先！</text>
      <rect x="312" y="46" width="258" height="48" rx="6" fill="#062e24" stroke="#00e699"/>
      <text x="441" y="65" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">score = 85 のとき</text>
      <text x="441" y="83" fill="#f1f5f9" font-size="11.5" text-anchor="middle">上の「80以上」が真 → "A" を入れて即終了！</text>

      <rect x="312" y="104" width="258" height="50" rx="6" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="441" y="123" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">× 順番逆の罠：上に「&gt;=60」を書くと…</text>
      <text x="441" y="142" fill="#f1f5f9" font-size="12" text-anchor="middle">85も「60以上」に吸われて "B" になる事故！</text>
    </svg>`,
    points: [
      '共通テストの疑似言語では<b>縦線（L字）の内側が if やループの実行範囲</b>。縦線の外にある行は毎回・必ず動く',
      '<b>「そうでなくもし」</b>は上から順に判定して<b>最初に真になった1つだけ実行</b>！厳しい条件（大きい値）を上に書く'
    ],
    note: 'if の中か外かを見落とすケアレスミスが超多い！問題用紙の縦線に蛍光ペンや鉛筆で印をつけよう！'
  },
  {
    tag: 'SLIDE 4/6 // 回数ループ vs 条件ループ',
    title: '回数ループは b−a+1 回 ／ 条件ループは「初めて偽になった値」で終了',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 左：回数ループ -->
      <rect x="16" y="14" width="276" height="152" rx="8" fill="#0f1d36" stroke="#00e5ff"/>
      <text x="154" y="34" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">回数指定ループ（a から b まで 1ずつ）</text>
      <rect x="30" y="46" width="248" height="38" rx="6" fill="#06283d" stroke="#00e5ff"/>
      <text x="154" y="70" fill="#00e5ff" font-size="14" font-weight="bold" text-anchor="middle">実行回数 ＝ b − a ＋ 1 回</text>
      <text x="154" y="106" fill="#f1f5f9" font-size="13.5" text-anchor="middle">例：i を 2 から 6 まで 1ずつ</text>
      <text x="154" y="124" fill="#00e699" font-size="11.5" font-weight="bold" text-anchor="middle">2, 3, 4, 5, 6 → 6−2+1 ＝ 5回！</text>
      <text x="154" y="148" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">× 6−2＝4回 と「+1」忘れが超多発!</text>

      <!-- 右：条件ループ -->
      <rect x="308" y="14" width="276" height="152" rx="8" fill="#0f1d36" stroke="#ffb020"/>
      <text x="446" y="34" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">条件指定ループ（〜の間繰り返す）</text>
      <text x="446" y="54" fill="#f1f5f9" font-size="13" text-anchor="middle">例：x=1 から「x &lt; 10 の間：x = x * 2」</text>
      <!-- トレース帯 -->
      <rect x="322" y="64" width="248" height="46" rx="6" fill="#071122" stroke="#1e3a5f"/>
      <text x="446" y="83" fill="#00e699" font-size="13.5" text-anchor="middle">真: 1→2→4→8（実行 4回）</text>
      <text x="446" y="101" fill="#ff4d6d" font-size="11.5" font-weight="bold" text-anchor="middle">偽: x = 16 で初めて偽になり終了!</text>
      <text x="446" y="132" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">★ 終了時の x は 8 ではなく「16」</text>
      <text x="446" y="152" fill="#00e5ff" font-size="13" font-weight="bold" text-anchor="middle">★ 条件の判定回数 ＝ 実行回数 ＋ 1 (5回)</text>
    </svg>`,
    compare: [
      { head: '回数ループ（決まった範囲）', body: 'a〜bまで1ずつ → b − a + 1 回\n（0からn-1までなら n回）', tone: 'info' },
      { head: '条件ループ（継続条件）', body: '抜けた時の変数は「初めて偽になった値」\n条件判定回数 ＝ ループ実行回数 ＋ 1', tone: 'warn' }
    ],
    points: [
      '条件ループに書いてあるのは<b>「続ける条件（真の間続く）」</b>。終了条件と読み違えない！',
      '抜けるための「最後の偽判定」が1回余分に行われるため、<b>判定回数 ＝ ループ本体の実行回数 ＋ 1</b>'
    ],
    note: '▶ 繰り返し・配列 0:34:34 / ループ回数 0:37:42 ｜ 1回多く判定する罠は2026本試の実行回数問題でも直撃！'
  },
  {
    tag: 'SLIDE 5/6 // 配列の0始まり vs 1始まり ＆ 添字の罠',
    title: 'Data[i-1] と Data[i]-1 は別世界！まず「0か1か」をメモ',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 0始まり -->
      <text x="20" y="26" fill="#00e5ff" font-size="11.5" font-weight="bold">【0始まり配列】（要素数4 → 添字は 0 〜 3 ＝ 要素数−1）</text>
      <g font-family="monospace" text-anchor="middle">
        <rect x="20" y="34" width="64" height="32" rx="4" fill="#06283d" stroke="#00e5ff"/><text x="52" y="55" fill="#f1f5f9" font-size="13.5" font-weight="bold">10</text><text x="52" y="80" fill="#00e5ff" font-size="13.5">[0]</text>
        <rect x="90" y="34" width="64" height="32" rx="4" fill="#06283d" stroke="#00e5ff"/><text x="122" y="55" fill="#f1f5f9" font-size="13.5" font-weight="bold">25</text><text x="122" y="80" fill="#00e5ff" font-size="13.5">[1]</text>
        <rect x="160" y="34" width="64" height="32" rx="4" fill="#06283d" stroke="#ffb020" stroke-width="2"/><text x="192" y="55" fill="#ffb020" font-size="13.5" font-weight="bold">40</text><text x="192" y="80" fill="#ffb020" font-size="13.5" font-weight="bold">[2]←i=2</text>
        <rect x="230" y="34" width="64" height="32" rx="4" fill="#06283d" stroke="#00e5ff"/><text x="262" y="55" fill="#f1f5f9" font-size="13.5" font-weight="bold">80</text><text x="262" y="80" fill="#00e5ff" font-size="13.5">[3]</text>
      </g>

      <!-- 1始まり -->
      <text x="320" y="26" fill="#00e699" font-size="13.5" font-weight="bold">【1始まり配列】（添字は 1 〜 要素数）</text>
      <g font-family="monospace" text-anchor="middle">
        <rect x="320" y="34" width="60" height="32" rx="4" fill="#062e24" stroke="#00e699"/><text x="350" y="55" fill="#f1f5f9" font-size="13.5" font-weight="bold">10</text><text x="350" y="80" fill="#00e699" font-size="13.5">[1]</text>
        <rect x="386" y="34" width="60" height="32" rx="4" fill="#062e24" stroke="#00e699"/><text x="416" y="55" fill="#f1f5f9" font-size="13.5" font-weight="bold">25</text><text x="416" y="80" fill="#00e699" font-size="13.5">[2]</text>
        <rect x="452" y="34" width="60" height="32" rx="4" fill="#062e24" stroke="#00e699"/><text x="482" y="55" fill="#f1f5f9" font-size="13.5" font-weight="bold">40</text><text x="482" y="80" fill="#00e699" font-size="13.5">[3]</text>
        <rect x="518" y="34" width="60" height="32" rx="4" fill="#062e24" stroke="#00e699"/><text x="548" y="55" fill="#f1f5f9" font-size="13.5" font-weight="bold">80</text><text x="548" y="80" fill="#00e699" font-size="13.5">[4]</text>
      </g>

      <!-- 下：Data[i-1] vs Data[i]-1 -->
      <rect x="20" y="96" width="272" height="70" rx="8" fill="#0f1d36" stroke="#c084fc" stroke-width="1.8"/>
      <text x="156" y="117" fill="#c084fc" font-size="13.5" font-weight="bold" text-anchor="middle">Data[i − 1]（カギ括弧の中！）</text>
      <text x="156" y="138" fill="#f1f5f9" font-size="13.5" text-anchor="middle">「1つ前の箱の中身」を見る</text>
      <text x="156" y="156" fill="#00e699" font-size="11.5" font-weight="bold" text-anchor="middle">i=2 なら Data[1] ＝ 25</text>

      <rect x="308" y="96" width="272" height="70" rx="8" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.8"/>
      <text x="444" y="117" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">Data[i] − 1（カギ括弧の外！）</text>
      <text x="444" y="138" fill="#f1f5f9" font-size="13.5" text-anchor="middle">「今の箱の値から 1 を引く」</text>
      <text x="444" y="156" fill="#ffb020" font-size="11.5" font-weight="bold" text-anchor="middle">i=2 なら 40 − 1 ＝ 39</text>
    </svg>`,
    points: [
      '共通テストは問題ごとに<b>0始まり(`0〜要素数-1`)</b>と<b>1始まり(`1〜要素数`)</b>が変わる！問題文の定義を即チェック',
      '<b>`Data[i-1]`＝1つ手前の要素</b>、<b>`Data[i]-1`＝値そのものから1引く</b>。括弧の位置1つで別世界！'
    ],
    note: '▶ 0始まり 0:59:58 ｜ 下のミニ実験「トレース実行器」で0始まり配列が1行ずつ足される動きを確認しよう！'
  },
  {
    tag: 'SLIDE 6/6 // 関数：整数() と 乱数() の範囲変換',
    title: '整数()＝切り捨て ／ サイコロ1〜6は「整数(乱数()*6) + 1」',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- ステップ1 -->
      <rect x="18" y="20" width="166" height="96" rx="8" fill="#0f1d36" stroke="#38bdf8"/>
      <text x="101" y="42" fill="#38bdf8" font-size="13.5" font-weight="bold" text-anchor="middle">① 乱数()</text>
      <text x="101" y="66" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">0.0 ≦ x &lt; 1.0</text>
      <text x="101" y="88" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">★ 1.0は絶対に出ない!</text>
      <text x="101" y="104" fill="#94a3b8" font-size="10" text-anchor="middle">(0.000〜0.999...)</text>

      <text x="198" y="72" fill="#ffb020" font-size="14" font-weight="bold" text-anchor="middle">→</text>

      <!-- ステップ2 -->
      <rect x="212" y="20" width="176" height="96" rx="8" fill="#0f1d36" stroke="#ffb020"/>
      <text x="300" y="42" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">② 整数(乱数() * 6)</text>
      <text x="300" y="66" fill="#f1f5f9" font-size="13.5" text-anchor="middle">×6 → 0.0 ≦ x &lt; 6.0</text>
      <text x="300" y="86" fill="#ffb020" font-size="13" font-weight="bold" text-anchor="middle">切り捨て → 0,1,2,3,4,5</text>
      <text x="300" y="104" fill="#94a3b8" font-size="11.5" text-anchor="middle">6は出ない！(全6通り)</text>

      <text x="402" y="72" fill="#00e699" font-size="14" font-weight="bold" text-anchor="middle">→</text>

      <!-- ステップ3 -->
      <rect x="416" y="20" width="166" height="96" rx="8" fill="#062e24" stroke="#00e699" stroke-width="2"/>
      <text x="499" y="42" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">③ 整数(乱数()*6) + 1</text>
      <text x="499" y="70" fill="#f1f5f9" font-size="14" font-weight="bold" text-anchor="middle">1, 2, 3, 4, 5, 6</text>
      <text x="499" y="96" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">サイコロ完成！</text>

      <!-- 下部：一般公式 -->
      <rect x="18" y="130" width="564" height="36" rx="6" fill="#0f1d36" stroke="#c084fc"/>
      <text x="300" y="152" fill="#c084fc" font-size="13.5" font-weight="bold" text-anchor="middle">検算ワザ：最小の「0.0」と最大の「0.999」を代入して両端が狙い通りか1秒チェック！</text>
    </svg>`,
    points: [
      '<b>`整数()`は小数点以下を切り捨て</b>（四捨五入ではない！）。<b>`乱数()`は 0以上1未満</b>（1は出ない）',
      'a〜bの整数を作る式で迷ったら、<b>乱数()=0.0 と 乱数()=0.999 を代入</b>して最小値と最大値を一発検算！'
    ],
    note: '▶ 乱数範囲 1:13:45 ｜ 例：10〜15なら「個数6を掛けて最小10を足す」→ 整数(乱数()*6) + 10！'
  }
];

/* =========================================================
 * q3-02：典型15パターン（6枚）
 * ========================================================= */
window.INFO_SLIDES['q3-02'] = [
  {
    tag: 'SLIDE 1/6 // 合計・条件平均・配列カウンタ',
    title: '0初期化の位置と、配列カウンタの「数[k] vs 数[i]」の罠',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 左：合計・条件平均 -->
      <rect x="16" y="14" width="274" height="152" rx="8" fill="#0f1d36" stroke="#00e5ff"/>
      <text x="153" y="34" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">① 合計 ＆ 条件付き平均の鉄則</text>
      <text x="28" y="56" fill="#00e699" font-size="13.5" font-weight="bold">合計 = 0 ／ 件数 = 0  ← 必ずループ前!</text>
      <text x="28" y="76" fill="#f1f5f9" font-size="13">ループ内：もし 点[i] &gt;= 60 ならば</text>
      <text x="42" y="94" fill="#f1f5f9" font-size="11.5">合計 = 合計 + 点[i] ／ 件数 = 件数 + 1</text>
      <rect x="28" y="108" width="250" height="46" rx="5" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="153" y="126" fill="#ffb020" font-size="13" font-weight="bold" text-anchor="middle">平均 ＝ 合計 / 件数（全人数nで割るな!）</text>
      <text x="153" y="144" fill="#ff4d6d" font-size="11" text-anchor="middle">× 0初期化をループ内に書くと毎回リセット事故!</text>

      <!-- 右：配列カウンタの罠 -->
      <rect x="304" y="14" width="280" height="152" rx="8" fill="#0f1d36" stroke="#c084fc"/>
      <text x="444" y="34" fill="#c084fc" font-size="13.5" font-weight="bold" text-anchor="middle">② 配列カウンタ（度数集計）の罠</text>
      <text x="444" y="54" fill="#94a3b8" font-size="13" text-anchor="middle">例：i番目の人が選んだ番号 k = 投票[i] を集計</text>
      <rect x="318" y="64" width="252" height="40" rx="6" fill="#062e24" stroke="#00e699"/>
      <text x="444" y="81" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">○ 正解：数[k] = 数[k] + 1</text>
      <text x="444" y="96" fill="#f1f5f9" font-size="9" text-anchor="middle">（値 k のバケツに +1 していく！）</text>

      <rect x="318" y="112" width="252" height="42" rx="6" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="444" y="129" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">× 罠：数[i] = 数[i] + 1</text>
      <text x="444" y="145" fill="#f1f5f9" font-size="10" text-anchor="middle">添字がループ番号 i だと全員1票ずつになるミス!</text>
    </svg>`,
    points: [
      '<b>合計・件数の 0初期化は必ずループの前</b>。条件付き平均は全体数ではなく<b>「条件を満たした件数」</b>で割る',
      '度数集計（配列カウンタ）は<b>値そのものを添字にする `数[k] = 数[k] + 1`</b>（ループ変数 `i` と取り違えるのが超頻出罠！）'
    ],
    note: '▶ 講義 2:44:25 / プログ(典型) 1:17:34 ｜ 「数[◯]の ◯ は何の番号？」と毎回声に出して確認！'
  },
  {
    tag: 'SLIDE 2/6 // 最大値・最小値とその位置',
    title: '最小値を「0初期化」すると破滅！ > は最初・>= は最後を取る',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 上段：配列例 -->
      <text x="300" y="24" fill="#38bdf8" font-size="13.5" font-weight="bold" text-anchor="middle">配列 A = [ 15,  40,  40,  12 ]（添字 0〜3）で最大値・最小値と位置を探す</text>
      <!-- 左：最小値0初期化の罠 -->
      <rect x="16" y="38" width="276" height="128" rx="8" fill="#0f1d36" stroke="#ff4d6d"/>
      <text x="154" y="58" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">最小値「0初期化」の大事故</text>
      <text x="154" y="79" fill="#f1f5f9" font-size="13.5" text-anchor="middle">min = 0 にすると、全要素(15,40,12)が</text>
      <text x="154" y="96" fill="#ff4d6d" font-size="10.5" font-weight="bold" text-anchor="middle">0より大きいので一度も更新されず答え0！</text>
      <rect x="28" y="108" width="252" height="46" rx="6" fill="#062e24" stroke="#00e699"/>
      <text x="154" y="127" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">○ 鉄則：先頭要素で初期化する！</text>
      <text x="154" y="145" fill="#f1f5f9" font-size="11.5" text-anchor="middle">min = A[0]（位置 = 0）→ i=1から比較</text>

      <!-- 右：> vs >= -->
      <rect x="308" y="38" width="276" height="128" rx="8" fill="#0f1d36" stroke="#ffb020"/>
      <text x="446" y="58" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">同点(40と40)がある時の位置の違い</text>
      <rect x="320" y="70" width="252" height="38" rx="5" fill="#06283d" stroke="#00e5ff"/>
      <text x="446" y="86" fill="#00e5ff" font-size="11" font-weight="bold" text-anchor="middle">A[i] &gt; max（イコールなし）</text>
      <text x="446" y="101" fill="#f1f5f9" font-size="10" text-anchor="middle">同点では上書きしない → 「最初の位置(1)」</text>

      <rect x="320" y="116" width="252" height="38" rx="5" fill="#2a1f08" stroke="#ffb020"/>
      <text x="446" y="132" fill="#ffb020" font-size="11" font-weight="bold" text-anchor="middle">A[i] &gt;= max（イコールあり）</text>
      <text x="446" y="147" fill="#f1f5f9" font-size="10" text-anchor="middle">同点でも上書きする → 「最後の位置(2)」</text>
    </svg>`,
    points: [
      '最大・最小の初期値は<b>先頭要素（`A[0]` / `A[1]`）</b>か「ありえないほど小さい/大きい値」にする。<b>最小を0で初期化は厳禁</b>！',
      '最大が複数あるとき、<b>`&gt;` なら最初に見つけた位置</b>、<b>`&gt;=` なら最後に見つけた位置</b>が残る（問題文の「最も若い番号」に注意！）'
    ],
    note: '値だけでなく「位置（添字）」も一緒に更新するのが定石！2025本試の「最も早い空き担当」でも `&lt;` か `&lt;=` が勝負を分けた！'
  },
  {
    tag: 'SLIDE 3/6 // 値交換3行・逆順・隣同士比較',
    title: '交換は temp 3行！逆順は「半分まで」・隣比較は「1つずらす」',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 左：temp 3行 -->
      <rect x="16" y="14" width="182" height="152" rx="8" fill="#0f1d36" stroke="#00e699"/>
      <text x="107" y="34" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">① 値交換（temp 3行）</text>
      <g font-family="monospace" font-size="11">
        <text x="32" y="60" fill="#ffb020">1. temp = a</text>
        <text x="32" y="84" fill="#00e5ff">2. a    = b</text>
        <text x="32" y="108" fill="#c084fc">3. b    = temp</text>
      </g>
      <text x="107" y="136" fill="#94a3b8" font-size="12.5" text-anchor="middle">斜めにたすき掛け！</text>
      <text x="107" y="152" fill="#ff4d6d" font-size="10" font-weight="bold" text-anchor="middle">※temp無しだとaが消滅!</text>

      <!-- 中：逆順（半分まで） -->
      <rect x="209" y="14" width="182" height="152" rx="8" fill="#0f1d36" stroke="#c084fc"/>
      <text x="300" y="34" fill="#c084fc" font-size="13.5" font-weight="bold" text-anchor="middle">② 配列の逆順（半分まで!）</text>
      <text x="300" y="60" fill="#f1f5f9" font-size="13.5" text-anchor="middle">[ A ][ B ][ C ][ D ]</text>
      <path d="M 248 66 Q 300 94 352 66" fill="none" stroke="#00e699" stroke-width="2"/>
      <path d="M 282 66 Q 300 80 318 66" fill="none" stroke="#ffb020" stroke-width="2"/>
      <text x="300" y="114" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">前半と後半をペア交換</text>
      <text x="300" y="136" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">× 最後まで回すと</text>
      <text x="300" y="152" fill="#ff4d6d" font-size="10" font-weight="bold" text-anchor="middle">2回交換して元に戻る!</text>

      <!-- 右：隣同士比較 -->
      <rect x="402" y="14" width="182" height="152" rx="8" fill="#0f1d36" stroke="#38bdf8"/>
      <text x="493" y="34" fill="#38bdf8" font-size="13.5" font-weight="bold" text-anchor="middle">③ 隣同士比較のループ端</text>
      <text x="493" y="62" fill="#f1f5f9" font-size="13.5" text-anchor="middle">A[i-1] と A[i] を比べるなら</text>
      <text x="493" y="80" fill="#00e699" font-size="11.5" font-weight="bold" text-anchor="middle">開始を「1つ後ろ」へ！</text>
      <line x1="416" y1="94" x2="570" y2="94" stroke="#1e3a5f"/>
      <text x="493" y="114" fill="#f1f5f9" font-size="13.5" text-anchor="middle">A[i] と A[i+1] を比べるなら</text>
      <text x="493" y="132" fill="#ffb020" font-size="11.5" font-weight="bold" text-anchor="middle">終了を「1つ手前」へ！</text>
      <text x="493" y="154" fill="#94a3b8" font-size="12.5" text-anchor="middle">配列の外へはみ出し防止</text>
    </svg>`,
    points: [
      '<b>値交換</b>は `temp = a → a = b → b = temp` の3行。配列を<b>逆順</b>にするときは<b>半分（`n ÷ 2`）まで</b>しか回さない！',
      '<b>隣同士比較</b>（階差・昇順チェック）は配列外参照を防ぐため、必ず<b>開始を1つ後ろ or 終了を1つ手前</b>にずらす'
    ],
    note: '▶ 値交換 1:30:44 ｜ ジュース2杯の中身を入れ替えるには空のコップ(temp)が1個いる、とイメージすれば絶対忘れない！'
  },
  {
    tag: 'SLIDE 4/6 // 連続カウント・周期(% n)・累積和',
    title: '連続記録は「偽で0リセット」！周期は % n・累積和は1個前を足す',
    svg: `<svg viewBox="0 0 600 356" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e699"/></marker><marker id="m-amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ffb020"/></marker><marker id="m-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ff4d6d"/></marker><marker id="m-cy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e5ff"/></marker><marker id="m-mut" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#94a3b8"/></marker><marker id="m-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#c084fc"/></marker></defs><text x="20" y="20" fill="#00e5ff" font-size="14" font-weight="bold" text-anchor="start">① 連続記録</text><rect x="20" y="28" width="46" height="30" rx="4" fill="#062e24" stroke="#00e699" stroke-width="1.5"/><text x="43" y="48" fill="#00e699" font-size="15" font-weight="bold" text-anchor="middle">○</text><rect x="20" y="64" width="46" height="28" rx="4" fill="#0f1d36" stroke="#ffb020" stroke-width="1.5"/><text x="43" y="82.66666666666667" fill="#ffb020" font-size="14" font-weight="bold" text-anchor="middle">1</text><rect x="72" y="28" width="46" height="30" rx="4" fill="#062e24" stroke="#00e699" stroke-width="1.5"/><text x="95" y="48" fill="#00e699" font-size="15" font-weight="bold" text-anchor="middle">○</text><rect x="72" y="64" width="46" height="28" rx="4" fill="#0f1d36" stroke="#ffb020" stroke-width="1.5"/><text x="95" y="82.66666666666667" fill="#ffb020" font-size="14" font-weight="bold" text-anchor="middle">2</text><rect x="124" y="28" width="46" height="30" rx="4" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.5"/><text x="147" y="48" fill="#ff4d6d" font-size="15" font-weight="bold" text-anchor="middle">×</text><rect x="124" y="64" width="46" height="28" rx="4" fill="#0f1d36" stroke="#ff4d6d" stroke-width="1.5"/><text x="147" y="82.66666666666667" fill="#ff4d6d" font-size="14" font-weight="bold" text-anchor="middle">0</text><rect x="176" y="28" width="46" height="30" rx="4" fill="#062e24" stroke="#00e699" stroke-width="1.5"/><text x="199" y="48" fill="#00e699" font-size="15" font-weight="bold" text-anchor="middle">○</text><rect x="176" y="64" width="46" height="28" rx="4" fill="#0f1d36" stroke="#ffb020" stroke-width="1.5"/><text x="199" y="82.66666666666667" fill="#ffb020" font-size="14" font-weight="bold" text-anchor="middle">1</text><rect x="228" y="28" width="46" height="30" rx="4" fill="#062e24" stroke="#00e699" stroke-width="1.5"/><text x="251" y="48" fill="#00e699" font-size="15" font-weight="bold" text-anchor="middle">○</text><rect x="228" y="64" width="46" height="28" rx="4" fill="#0f1d36" stroke="#ffb020" stroke-width="1.5"/><text x="251" y="82.66666666666667" fill="#ffb020" font-size="14" font-weight="bold" text-anchor="middle">2</text><rect x="280" y="28" width="46" height="30" rx="4" fill="#062e24" stroke="#00e699" stroke-width="1.5"/><text x="303" y="48" fill="#00e699" font-size="15" font-weight="bold" text-anchor="middle">○</text><rect x="280" y="64" width="46" height="28" rx="4" fill="#0f1d36" stroke="#ffb020" stroke-width="1.5"/><text x="303" y="82.66666666666667" fill="#ffb020" font-size="14" font-weight="bold" text-anchor="middle">3</text><rect x="332" y="28" width="46" height="30" rx="4" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.5"/><text x="355" y="48" fill="#ff4d6d" font-size="15" font-weight="bold" text-anchor="middle">×</text><rect x="332" y="64" width="46" height="28" rx="4" fill="#0f1d36" stroke="#ff4d6d" stroke-width="1.5"/><text x="355" y="82.66666666666667" fill="#ff4d6d" font-size="14" font-weight="bold" text-anchor="middle">0</text><text x="398" y="48" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="start">真なら 連続＋1</text><text x="398" y="70" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="start">偽なら 連続＝0 ←忘れ注意</text><text x="398" y="92" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="start">最大は途中で更新(最大=3)</text><line x1="20" y1="108" x2="580" y2="108" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/><text x="20" y="130" fill="#00e5ff" font-size="14" font-weight="bold" text-anchor="start">② 周期 % n (n＝3)</text><rect x="30" y="142" width="50" height="40" rx="4" fill="#1e1b4b" stroke="#c084fc" stroke-width="1.5"/><text x="55" y="167.33333333333334" fill="#c084fc" font-size="16" font-weight="bold" text-anchor="middle">0</text><line x1="82" y1="162" x2="112" y2="162" stroke="#c084fc" stroke-width="2" marker-end="url(#m-pur)"/><rect x="114" y="142" width="50" height="40" rx="4" fill="#1e1b4b" stroke="#c084fc" stroke-width="1.5"/><text x="139" y="167.33333333333334" fill="#c084fc" font-size="16" font-weight="bold" text-anchor="middle">1</text><line x1="166" y1="162" x2="196" y2="162" stroke="#c084fc" stroke-width="2" marker-end="url(#m-pur)"/><rect x="198" y="142" width="50" height="40" rx="4" fill="#1e1b4b" stroke="#c084fc" stroke-width="1.5"/><text x="223" y="167.33333333333334" fill="#c084fc" font-size="16" font-weight="bold" text-anchor="middle">2</text><path d="M223,184 Q223,214 160,214 L55,214 Q55,214 55,186" fill="none" stroke="#c084fc" stroke-width="2" marker-end="url(#m-pur)"/><text x="140" y="208" fill="#f1f5f9" font-size="14" font-weight="normal" text-anchor="middle"></text><text x="139" y="232" fill="#c084fc" font-size="13.5" font-weight="bold" text-anchor="middle">2の次は0へ戻る(ループ)</text><text x="300" y="160" fill="#ffb020" font-size="14" font-weight="bold" text-anchor="start">idx = (idx + 1) % 3</text><text x="300" y="182" fill="#94a3b8" font-size="13.5" font-weight="normal" text-anchor="start">ローテーション・リング向き</text><line x1="20" y1="244" x2="580" y2="244" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/><text x="20" y="266" fill="#00e5ff" font-size="14" font-weight="bold" text-anchor="start">③ 累積和</text><text x="20" y="292" fill="#94a3b8" font-size="13.5" font-weight="bold" text-anchor="start">A</text><rect x="50" y="276" width="50" height="28" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="75" y="294.6666666666667" fill="#f1f5f9" font-size="14" font-weight="bold" text-anchor="middle">3</text><rect x="110" y="276" width="50" height="28" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="135" y="294.6666666666667" fill="#f1f5f9" font-size="14" font-weight="bold" text-anchor="middle">1</text><rect x="170" y="276" width="50" height="28" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="195" y="294.6666666666667" fill="#f1f5f9" font-size="14" font-weight="bold" text-anchor="middle">4</text><rect x="230" y="276" width="50" height="28" rx="4" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.5"/><text x="255" y="294.6666666666667" fill="#f1f5f9" font-size="14" font-weight="bold" text-anchor="middle">2</text><text x="20" y="326" fill="#94a3b8" font-size="13.5" font-weight="bold" text-anchor="start">S</text><rect x="50" y="310" width="50" height="28" rx="4" fill="#062e24" stroke="#00e699" stroke-width="1.5"/><text x="75" y="328.6666666666667" fill="#00e699" font-size="14" font-weight="bold" text-anchor="middle">3</text><rect x="110" y="310" width="50" height="28" rx="4" fill="#062e24" stroke="#00e699" stroke-width="1.5"/><text x="135" y="328.6666666666667" fill="#00e699" font-size="14" font-weight="bold" text-anchor="middle">4</text><rect x="170" y="310" width="50" height="28" rx="4" fill="#062e24" stroke="#00e699" stroke-width="1.5"/><text x="195" y="328.6666666666667" fill="#00e699" font-size="14" font-weight="bold" text-anchor="middle">8</text><rect x="230" y="310" width="50" height="28" rx="4" fill="#062e24" stroke="#00e699" stroke-width="1.5"/><text x="255" y="328.6666666666667" fill="#00e699" font-size="14" font-weight="bold" text-anchor="middle">10</text><line x1="100" y1="304" x2="110" y2="310" stroke="#00e699" stroke-width="1.5" marker-end="url(#m-grn)"/><line x1="160" y1="304" x2="170" y2="310" stroke="#00e699" stroke-width="1.5" marker-end="url(#m-grn)"/><line x1="220" y1="304" x2="230" y2="310" stroke="#00e699" stroke-width="1.5" marker-end="url(#m-grn)"/><text x="310" y="290" fill="#ffb020" font-size="14" font-weight="bold" text-anchor="start">S[i] = S[i-1] + A[i]</text><text x="310" y="314" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="start">区間合計 ＝ S[r] − S[l-1]</text><text x="310" y="334" fill="#94a3b8" font-size="13.5" font-weight="normal" text-anchor="start">(一瞬で出せる)</text></svg>`,
    compare: [
      { head: '連続日数（最大連勝）', body: '・条件真：連続 = 連続 + 1\n → 最大連続より大きければ更新\n・条件偽：連続 = 0（リセット忘れ注意!）', tone: 'warn' },
      { head: '周期(% n) ＆ 累積和', body: '・周期：idx = (idx + 1) % n\n （0→1→2→0... と自動でループ!）\n・累積和：S[i] = S[i-1] + A[i]', tone: 'info' }
    ],
    points: [
      '<b>連続記録</b>は「途切れたら `連続 = 0` にリセット」と「最大記録の更新」の2点セット！',
      '<b>周期 `% n`</b> はローテーションやリングバッファの定番。<b>累積和 `S[i] = S[i-1] + A[i]`</b> は区間合計を一瞬で出す武器'
    ],
    note: '「連続が途切れた瞬間に0に戻し忘れる」とただの合計回数になってしまうので、そうでなければ節を必ずチェック！'
  },
  {
    tag: 'SLIDE 5/6 // 2025本試 担当割当①（終了日と次空き日）',
    title: '終了日は「開始 + 日数 − 1」、次空き日は「開始 + 日数」！',
    bigBadge: '2025本試 終了日の式 正答率 43%',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <text x="300" y="24" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">具体例で即確認：1日目から「3日間」作業する！</text>
      <!-- カレンダーマス -->
      <g text-anchor="middle">
        <rect x="46" y="40" width="96" height="54" rx="6" fill="#06283d" stroke="#00e5ff" stroke-width="2"/>
        <text x="94" y="61" fill="#00e5ff" font-size="13.5" font-weight="bold">1日目</text>
        <text x="94" y="81" fill="#f1f5f9" font-size="13">開始（1日目）</text>

        <rect x="154" y="40" width="96" height="54" rx="6" fill="#06283d" stroke="#00e5ff"/>
        <text x="202" y="61" fill="#00e5ff" font-size="13.5" font-weight="bold">2日目</text>
        <text x="202" y="81" fill="#f1f5f9" font-size="12">作業中（2日目）</text>

        <rect x="262" y="40" width="96" height="54" rx="6" fill="#2a1f08" stroke="#ffb020" stroke-width="2.2"/>
        <text x="310" y="61" fill="#ffb020" font-size="13.5" font-weight="bold">3日目 ★</text>
        <text x="310" y="81" fill="#ffb020" font-size="13" font-weight="bold">終了日(1+3-1)</text>

        <rect x="378" y="40" width="176" height="54" rx="6" fill="#062e24" stroke="#00e699" stroke-width="2.2"/>
        <text x="466" y="61" fill="#00e699" font-size="13.5" font-weight="bold">4日目 ★</text>
        <text x="466" y="81" fill="#00e699" font-size="13" font-weight="bold">次の空き日(1+3)</text>
      </g>

      <!-- 下の2公式 -->
      <rect x="20" y="112" width="272" height="54" rx="8" fill="#2a1f08" stroke="#ffb020"/>
      <text x="156" y="133" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">終了日 ＝ 開始 ＋ 日数 − 1</text>
      <text x="156" y="153" fill="#f1f5f9" font-size="13" text-anchor="middle">（1日目から3日間 → 3日目に終わる!）</text>

      <rect x="308" y="112" width="272" height="54" rx="8" fill="#062e24" stroke="#00e699"/>
      <text x="444" y="133" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">次空き日 ＝ 開始 ＋ 日数</text>
      <text x="444" y="153" fill="#f1f5f9" font-size="13" text-anchor="middle">（次の仕事に入れるのは4日目から!）</text>
    </svg>`,
    points: [
      '「1日目から3日間かかる仕事」→ 作業するのは 1・2・3日目なので、<b>終了日＝`開始 + 日数 - 1`</b>（3日目）',
      'その担当者が<b>次に空く日＝`開始 + 日数`</b>（4日目）。植木算の±1ズレは必ず「1日目・3日間」で検算！'
    ],
    note: '2025本試で正答率43%まで落ちた「1日ズレの罠」！抽象文字のまま考えず、必ず「開始=1, 日数=3」を代入！'
  },
  {
    tag: 'SLIDE 6/6 // 2025本試 担当割当②（添字取り違え＆代入回数）',
    title: '日数[工芸品] vs 日数[担当] の罠 ＆ 代入回数（正答率22%）',
    bigBadge: '2025本試 添字39%（18%が担当と誤答）／ 代入回数 正答率 22%',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 左：添字取り違え -->
      <rect x="16" y="14" width="278" height="152" rx="8" fill="#0f1d36" stroke="#c084fc"/>
      <text x="155" y="34" fill="#c084fc" font-size="13.5" font-weight="bold" text-anchor="middle">① 添字の意味取り違え（誤答18%！）</text>
      <rect x="28" y="46" width="254" height="32" rx="5" fill="#071122" stroke="#38bdf8"/>
      <text x="155" y="66" fill="#38bdf8" font-size="13.5" font-weight="bold" text-anchor="middle">配列「日数」＝ 各【工芸品】の製作日数</text>
      <rect x="28" y="86" width="254" height="32" rx="5" fill="#062e24" stroke="#00e699"/>
      <text x="155" y="106" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">○ 正解：日数[工芸品]</text>
      <rect x="28" y="124" width="254" height="32" rx="5" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="155" y="144" fill="#ff4d6d" font-size="12" font-weight="bold" text-anchor="middle">× 罠：日数[担当]（人の番号を入れて事故!）</text>

      <!-- 右：代入回数22% -->
      <rect x="306" y="14" width="278" height="152" rx="8" fill="#0f1d36" stroke="#ff4d6d"/>
      <text x="445" y="34" fill="#ff4d6d" font-size="13" font-weight="bold" text-anchor="middle">②「この行は何回実行された？」(正答率22%)</text>
      <text x="320" y="58" fill="#f1f5f9" font-size="13.5">if 条件が【真になった時だけ】動く行</text>
      <text x="320" y="76" fill="#ffb020" font-size="11.5" font-weight="bold">→ ループ回数 ≠ 代入回数！</text>
      <rect x="318" y="88" width="254" height="66" rx="6" fill="#071122" stroke="#ffb020"/>
      <text x="445" y="106" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">確実な解き方（暗算厳禁！）</text>
      <text x="445" y="124" fill="#f1f5f9" font-size="11.5" text-anchor="middle">① ループ各回で if が真か偽か○×を書く</text>
      <text x="445" y="142" fill="#00e699" font-size="11.5" font-weight="bold" text-anchor="middle">② ○の個数（＋ループ前の初期化）を数える!</text>
    </svg>`,
    points: [
      '複数配列が出たら必ず余白に<b>「配列名[何の番号]」</b>とメモ！2025本試では18%が `日数[工芸品]` を `日数[担当]` と誤答',
      '<b>「代入回数・実行回数」</b>は2025本試で<b>正答率22%の難所</b>。ifが真の回だけをトレース表に「正」の字で数え切る！'
    ],
    note: '▶ 代入回数(2025本試) 2:34:25 ｜ 「ループ前初期化の1回」を含めるかどうかも問題文の行番号で必ず確認！'
  }
];

/* =========================================================
 * q3-03：探索・整列・乱数シミュレーション（6枚）
 * ========================================================= */
window.INFO_SLIDES['q3-03'] = [
  {
    tag: 'SLIDE 1/6 // 線形探索 vs 二分探索',
    title: '端から全部(線形) vs 半分に斬る(二分・100万件もたった20回!)',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 左：線形探索 -->
      <rect x="16" y="14" width="276" height="152" rx="8" fill="#0f1d36" stroke="#38bdf8"/>
      <text x="154" y="34" fill="#38bdf8" font-size="13.5" font-weight="bold" text-anchor="middle">線形探索（端から1個ずつ）</text>
      <g font-size="10" text-anchor="middle">
        <rect x="34" y="48" width="34" height="24" rx="4" fill="#071122" stroke="#94a3b8"/><text x="51" y="64" fill="#f1f5f9">8</text>
        <rect x="74" y="48" width="34" height="24" rx="4" fill="#071122" stroke="#94a3b8"/><text x="91" y="64" fill="#f1f5f9">3</text>
        <rect x="114" y="48" width="34" height="24" rx="4" fill="#071122" stroke="#94a3b8"/><text x="131" y="64" fill="#f1f5f9">9</text>
        <rect x="154" y="48" width="34" height="24" rx="4" fill="#062e24" stroke="#00e699" stroke-width="2"/><text x="171" y="64" fill="#00e699" font-weight="bold">5★</text>
        <rect x="194" y="48" width="34" height="24" rx="4" fill="#071122" stroke="#94a3b8"/><text x="211" y="64" fill="#f1f5f9">1</text>
      </g>
      <text x="154" y="96" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">○ 未整列データでもOK！</text>
      <text x="154" y="116" fill="#f1f5f9" font-size="13" text-anchor="middle">最悪比較回数：n 回（1000個→1000回）</text>
      <text x="154" y="138" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">見つからない時の目印：場所 = 0 (or -1)</text>
      <text x="154" y="155" fill="#94a3b8" font-size="10.5" text-anchor="middle">（フラグ変数を最初に設定）</text>

      <!-- 右：二分探索 -->
      <rect x="308" y="14" width="276" height="152" rx="8" fill="#0f1d36" stroke="#00e699"/>
      <text x="446" y="34" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">二分探索（中央と比べて半分捨てる）</text>
      <text x="446" y="54" fill="#ff4d6d" font-size="13" font-weight="bold" text-anchor="middle">★ 絶対条件：データが整列済み(昇順/降順)!</text>
      <rect x="322" y="64" width="248" height="72" rx="6" fill="#071122" stroke="#00e699"/>
      <text x="446" y="83" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">最大比較回数の神コスパ（2ⁿで暗算！）</text>
      <text x="446" y="102" fill="#f1f5f9" font-size="12" text-anchor="middle">15個 → 最大 4回（2⁴=16）</text>
      <text x="446" y="118" fill="#f1f5f9" font-size="10" text-anchor="middle">1000個 → 最大 10回（2¹⁰=1024）</text>
      <text x="446" y="132" fill="#00e699" font-size="10" font-weight="bold" text-anchor="middle">100万個 → たった 20回（2²⁰≒104万）!</text>
      <text x="446" y="156" fill="#94a3b8" font-size="12.5" text-anchor="middle">2倍になっても回数は「+1回」しか増えない</text>
    </svg>`,
    compare: [
      { head: '線形探索（シンプル）', body: '未整列OK ／ 最悪 n回\n見つからない目印＝0や-1のフラグ', tone: 'info' },
      { head: '二分探索（爆速）', body: '整列済み必須！\n15個→4回 / 1000個→10回 / 100万個→20回', tone: 'good' }
    ],
    points: [
      '<b>線形探索</b>は並び替え不要だが最悪 <b>n回</b>。<b>二分探索</b>は<b>整列済みが必須</b>だが1000件でも最大<b>10回</b>！',
      '「見つからなかった」判定のために、ループ前に <b>`場所 = -1`（1始まりなら0）のフラグ</b>を仕込むのが定石'
    ],
    note: '▶ プログ 1:32:03 / 二分探索 1:38:54 ｜ 2¹⁰=1024 → 1000個は10回、2²⁰≒100万 → 100万個は20回を暗記！'
  },
  {
    tag: 'SLIDE 2/6 // 二分探索の最重要コード（無限ループの罠）',
    title: '左 = 中央 + 1 ／ 右 = 中央 − 1 の「±1」を忘れると無限ループ！',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 配列図 -->
      <g font-family="monospace" text-anchor="middle" font-size="11">
        <rect x="30" y="24" width="66" height="32" rx="4" fill="#1e293b" stroke="#475569"/><text x="63" y="45" fill="#94a3b8">10</text>
        <rect x="102" y="24" width="66" height="32" rx="4" fill="#1e293b" stroke="#475569"/><text x="135" y="45" fill="#94a3b8">20</text>
        <rect x="174" y="24" width="66" height="32" rx="4" fill="#1e293b" stroke="#475569"/><text x="207" y="45" fill="#94a3b8">30</text>
        <!-- 中央 -->
        <rect x="246" y="24" width="72" height="32" rx="4" fill="#2d1020" stroke="#ff4d6d" stroke-width="2"/>
        <text x="282" y="45" fill="#ff4d6d" font-weight="bold">40(中央)</text>
        <!-- 残る右半分 -->
        <rect x="324" y="24" width="76" height="32" rx="4" fill="#062e24" stroke="#00e699" stroke-width="2"/>
        <text x="362" y="45" fill="#00e699" font-weight="bold">50(中央+1)</text>
        <rect x="406" y="24" width="76" height="32" rx="4" fill="#062e24" stroke="#00e699"/>
        <text x="444" y="45" fill="#f1f5f9">60</text>
        <rect x="488" y="24" width="76" height="32" rx="4" fill="#062e24" stroke="#00e699"/>
        <text x="526" y="45" fill="#f1f5f9">70(右)</text>
      </g>
      <text x="174" y="72" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">← 探す値「65」より小さいので中央ごと全部捨てる!</text>
      <text x="444" y="72" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">次の範囲：左 = 中央 + 1 〜 右 →</text>

      <!-- 更新ルール2箱 -->
      <rect x="20" y="88" width="272" height="76" rx="8" fill="#0f1d36" stroke="#00e699"/>
      <text x="156" y="109" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">A[中央] &lt; 探す値（右半分にある）</text>
      <text x="156" y="131" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">左 ＝ 中央 ＋ 1</text>
      <text x="156" y="151" fill="#94a3b8" font-size="13" text-anchor="middle">逆（A[中央] &gt; 探す値）なら 右 ＝ 中央 − 1</text>

      <rect x="308" y="88" width="272" height="76" rx="8" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="444" y="109" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">×「左 = 中央」と ±1 を忘れると…</text>
      <text x="444" y="130" fill="#f1f5f9" font-size="13.5" text-anchor="middle">左=3, 右=4 で 探す値が無いとき</text>
      <text x="444" y="149" fill="#ffb020" font-size="12" font-weight="bold" text-anchor="middle">中央=(3+4)÷2=3 → 左=3 のまま無限ループ！</text>
    </svg>`,
    points: [
      '中央はもう不一致と確認済みなので<b>範囲から除外</b>！だから必ず<b>`左 = 中央 + 1`</b>・<b>`右 = 中央 - 1`</b>にする',
      '継続条件は<b>`左 &lt;= 右`</b>（左と右が交差して逆転したら「見つからない」で終了！）'
    ],
    note: '二分探索の空欄補充はほぼ100%「中央=(左+右)÷2」「左=中央+1」「右=中央-1」「左<=右」の4点セット！'
  },
  {
    tag: 'SLIDE 3/6 // 選択ソート（1パスの動き）',
    title: '選択ソート：最小を探して左端と「1回だけ交換」（他は動かない！）',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <text x="300" y="22" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">選択ソートの1パス目：[ 7, 4, 2, 9, 5 ] → 最小「2」を探して先頭「7」と交換</text>
      <!-- Before -->
      <text x="44" y="56" fill="#94a3b8" font-size="13.5" font-weight="bold">開始</text>
      <g font-family="monospace" font-size="14" font-weight="bold" text-anchor="middle">
        <rect x="86" y="34" width="64" height="34" rx="5" fill="#2a1f08" stroke="#ffb020" stroke-width="2"/><text x="118" y="56" fill="#ffb020">7</text>
        <rect x="160" y="34" width="64" height="34" rx="5" fill="#0f1d36" stroke="#475569"/><text x="192" y="56" fill="#f1f5f9">4</text>
        <rect x="234" y="34" width="64" height="34" rx="5" fill="#062e24" stroke="#00e699" stroke-width="2"/><text x="266" y="56" fill="#00e699">2(最小)</text>
        <rect x="308" y="34" width="64" height="34" rx="5" fill="#0f1d36" stroke="#475569"/><text x="340" y="56" fill="#f1f5f9">9</text>
        <rect x="382" y="34" width="64" height="34" rx="5" fill="#0f1d36" stroke="#475569"/><text x="414" y="56" fill="#f1f5f9">5</text>
      </g>
      <!-- 交換矢印 -->
      <path d="M 118 70 Q 192 94 266 70" fill="none" stroke="#ffb020" stroke-width="2.2"/>
      <text x="192" y="92" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">ここだけ1回交換！</text>

      <!-- After -->
      <text x="44" y="122" fill="#00e699" font-size="13" font-weight="bold">1パス後</text>
      <g font-family="monospace" font-size="14" font-weight="bold" text-anchor="middle">
        <rect x="86" y="100" width="64" height="34" rx="5" fill="#062e24" stroke="#00e699" stroke-width="2.2"/><text x="118" y="122" fill="#00e699">2(確定)</text>
        <rect x="160" y="100" width="64" height="34" rx="5" fill="#0f1d36" stroke="#475569"/><text x="192" y="122" fill="#f1f5f9">4</text>
        <rect x="234" y="100" width="64" height="34" rx="5" fill="#2a1f08" stroke="#ffb020"/><text x="266" y="122" fill="#ffb020">7</text>
        <rect x="308" y="100" width="64" height="34" rx="5" fill="#0f1d36" stroke="#475569"/><text x="340" y="122" fill="#f1f5f9">9</text>
        <rect x="382" y="100" width="64" height="34" rx="5" fill="#0f1d36" stroke="#475569"/><text x="414" y="122" fill="#f1f5f9">5</text>
      </g>

      <!-- 右の特徴メモ -->
      <rect x="462" y="34" width="124" height="100" rx="8" fill="#0f1d36" stroke="#00e5ff"/>
      <text x="524" y="54" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">選択ソートの特徴</text>
      <text x="524" y="76" fill="#00e699" font-size="13.5" text-anchor="middle">左端から確定！</text>
      <text x="524" y="96" fill="#f1f5f9" font-size="9" text-anchor="middle">他の要素(4,9,5)は</text>
      <text x="524" y="110" fill="#ffb020" font-size="9" font-weight="bold" text-anchor="middle">一切動かない！</text>
      <text x="524" y="126" fill="#94a3b8" font-size="10.5" text-anchor="middle">交換：0〜n−1回</text>

      <text x="300" y="164" fill="#94a3b8" font-size="12" text-anchor="middle">1パス終了後の配列を選ぶ問題 → 「左端が最小」かつ「交換した2箇所だけ入れ替わってる」のが選択ソート！</text>
    </svg>`,
    points: [
      '<b>選択ソート</b>は1パスで未確定の最小値を選び、<b>左端と1回だけ交換して確定</b>。それ以外の位置は一切変わらない！',
      '交換回数が圧倒的に少ない（<b>0〜`n-1`回</b>）。最小値がすでに左端なら交換0回で済む'
    ],
    note: '▶ 選択ソート1パス 1:50:28 ｜ 途中の配列写真からソート法を当てる問題で「他が動いてない」のが最強の目印！'
  },
  {
    tag: 'SLIDE 4/6 // バブルソート ＆ 比較回数の公式',
    title: 'バブルは隣交換で右端確定！比較回数は両方 n(n-1)/2（10個→45回）',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 上：バブルソート1パス -->
      <rect x="16" y="14" width="568" height="72" rx="8" fill="#0f1d36" stroke="#c084fc"/>
      <text x="300" y="33" fill="#c084fc" font-size="13.5" font-weight="bold" text-anchor="middle">バブルソート（隣同士を比べて大きい方を右へ押し出す → 1パスで「右端の最大」確定！）</text>
      <text x="300" y="54" fill="#f1f5f9" font-size="13.5" text-anchor="middle">[ 7, 4, 2, 9, 5 ] → 隣交換を連続 → [ 4, 2, 7, 5, <tspan fill="#00e699" font-weight="bold">9(右端確定)</tspan> ]</text>
      <text x="300" y="74" fill="#ffb020" font-size="13" font-weight="bold" text-anchor="middle">★ 内側ループ上限は「n − k」（右端の確定済みゾーンは毎回1個ずつ減る!）</text>

      <!-- 下：選択 vs バブル比較 -->
      <rect x="16" y="98" width="276" height="68" rx="8" fill="#06283d" stroke="#00e5ff"/>
      <text x="154" y="118" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">比較回数（選択もバブルも同じ！）</text>
      <text x="154" y="140" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">n(n − 1) / 2 回</text>
      <text x="154" y="157" fill="#00e699" font-size="10.5" font-weight="bold" text-anchor="middle">10個なら 10×9÷2 ＝ 45回！</text>

      <rect x="308" y="98" width="276" height="68" rx="8" fill="#2a1f08" stroke="#ffb020"/>
      <text x="446" y="118" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">交換回数（ここが全然違う！）</text>
      <text x="446" y="138" fill="#00e699" font-size="13" font-weight="bold" text-anchor="middle">選択：最大 n − 1 回（10個→最大9回）</text>
      <text x="446" y="156" fill="#ff4d6d" font-size="11.5" font-weight="bold" text-anchor="middle">バブル：最大 n(n−1)/2 回（逆順だと45回!）</text>
    </svg>`,
    compare: [
      { head: '選択ソート', body: '左端から最小確定\n比較：n(n-1)/2 ／ 交換：最大 n-1 回', tone: 'info' },
      { head: 'バブルソート', body: '右端から最大確定（隣同士交換）\n比較：n(n-1)/2 ／ 交換：最大 n(n-1)/2 回', tone: 'warn' }
    ],
    points: [
      '<b>比較回数</b>は選択ソートもバブルソートも<b>`n(n-1)/2` 回</b>（10個で<b>45回</b>）で全く同じ！',
      '違いは<b>交換回数</b>と<b>確定する端</b>（選択＝左端・交換少、バブル＝右端・交換多＆内側上限 `n-k`）'
    ],
    note: '▶ 比較回数 1:52:01 ｜ 共通鍵暗号の本数と同じ式 `n(n-1)/2`！10個なら45回と即答できるように！'
  },
  {
    tag: 'SLIDE 5/6 // 累積相対度数による乱数割り当て',
    title: '小さい区切りから順に並べて「未満(&lt;)」で判定！境界0.6に注意',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <text x="300" y="22" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">例：A(20%)・B(40%)・C(40%) を乱数 r (0≦r&lt;1) で割り当てる！</text>
      <!-- 数直線バー -->
      <rect x="30" y="38" width="108" height="34" fill="#06283d" stroke="#00e5ff" stroke-width="1.8"/>
      <text x="84" y="60" fill="#00e5ff" font-size="13" font-weight="bold" text-anchor="middle">A (0.0〜0.2未満)</text>
      <rect x="138" y="38" width="216" height="34" fill="#062e24" stroke="#00e699" stroke-width="1.8"/>
      <text x="246" y="60" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">B (0.2以上〜0.6未満)</text>
      <rect x="354" y="38" width="216" height="34" fill="#23123b" stroke="#c084fc" stroke-width="1.8"/>
      <text x="462" y="60" fill="#c084fc" font-size="13.5" font-weight="bold" text-anchor="middle">C (0.6以上〜1.0未満)</text>

      <!-- 目盛り -->
      <text x="30" y="88" fill="#94a3b8" font-size="13.5" text-anchor="middle">0.0</text>
      <text x="138" y="88" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">0.2</text>
      <text x="354" y="88" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">0.6★</text>
      <text x="570" y="88" fill="#94a3b8" font-size="13.5" text-anchor="middle">1.0</text>

      <!-- コード＆境界罠 -->
      <rect x="20" y="102" width="278" height="64" rx="7" fill="#0f1d36" stroke="#00e699"/>
      <text x="32" y="121" fill="#00e699" font-size="13.5" font-weight="bold">○ 小さい区切りから「未満」で判定：</text>
      <text x="32" y="138" fill="#f1f5f9" font-size="10.5" font-family="monospace">もし r &lt; 0.2 → A</text>
      <text x="32" y="154" fill="#f1f5f9" font-size="10.5" font-family="monospace">そうでなくもし r &lt; 0.6 → B ／ 他 → C</text>

      <rect x="310" y="102" width="270" height="64" rx="7" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="445" y="122" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">★ 境界 r = 0.6 はどっちに入る？</text>
      <text x="445" y="140" fill="#f1f5f9" font-size="11.5" text-anchor="middle">r &lt; 0.6 は偽（0.6を含まない）</text>
      <text x="445" y="156" fill="#00e699" font-size="10" font-weight="bold" text-anchor="middle">→ 答えは「C」（0.6以上〜1.0未満）!</text>
    </svg>`,
    points: [
      '確率の重み付けは<b>累積相対度数（0.2, 0.6, 1.0）</b>を<b>小さい順に並べて `r &lt; 区切り`</b> で分岐する！',
      '<b>以上(`&gt;=`)・未満(`&lt;`)</b>の境界テストが超頻出。`r = 0.6` のとき `r &lt; 0.6` は偽なので<b>次の区分(C)</b>に入る！'
    ],
    note: '大きい順（r < 0.6 を上）に書くと、0.1もBに吸われてAが二度と出なくなるので必ず「小さい順」！'
  },
  {
    tag: 'SLIDE 6/6 // 待ち行列プログラムの添字トラップ',
    title: '「前の人の終了」は 終了[i-1]！終了[i] を書く超定番ミスを防ぐ',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- プログラム骨格 -->
      <rect x="18" y="16" width="564" height="92" rx="8" fill="#0f1d36" stroke="#c084fc"/>
      <text x="32" y="36" fill="#c084fc" font-size="13.5" font-weight="bold">i番目の客（i = 1 から n-1 まで）の開始時刻と終了時刻を計算</text>
      <g font-family="monospace" font-size="11">
        <text x="34" y="58" fill="#00e699" font-weight="bold">もし 到着[i] &gt;= 終了[i - 1] ならば:</text>
        <text x="58" y="75" fill="#f1f5f9">開始[i] = 到着[i]    （窓口空き→すぐ開始）</text>
        <text x="34" y="94" fill="#ffb020" font-weight="bold">そうでなければ： 開始[i] = 終了[i - 1]（前の客の終了待ち）</text>
      </g>

      <!-- 正誤比較 -->
      <rect x="18" y="120" width="276" height="46" rx="7" fill="#062e24" stroke="#00e699"/>
      <text x="156" y="139" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">○ 終了[i] = 開始[i] + 処理[i]</text>
      <text x="156" y="156" fill="#f1f5f9" font-size="10.5" text-anchor="middle">比べる相手は1人前の「終了[i-1]」!</text>

      <rect x="306" y="120" width="276" height="46" rx="7" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="444" y="139" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">× 罠：到着[i] &gt;= 終了[i] と書くミス!</text>
      <text x="444" y="156" fill="#f1f5f9" font-size="10.5" text-anchor="middle">自分の終了[i]はまだ計算前で空っぽ!</text>
    </svg>`,
    points: [
      '待ち行列のプログラムでは、<b>i番目の客の到着 `到着[i]`</b> と比べるのは必ず<b>1人前の `終了[i-1]`</b>！',
      '自分の `終了[i]` はその後に `開始[i] + 処理[i]` で決まるので、条件式に `終了[i]` が入っていたら即アウト！'
    ],
    note: '大問2の待ち行列公式（開始＝max(到着, 前終了)）をそのまま if 文に翻訳しただけ！'
  }
];

/* =========================================================
 * q3-04：第3問実戦攻略・書き換え・実行回数（5枚）
 * ========================================================= */
window.INFO_SLIDES['q3-04'] = [
  {
    tag: 'SLIDE 1/5 // 第3問（25点）満点への4ステップ攻略',
    title: 'いきなりコードを読むな！問1の手作業表が最強の答え合わせ',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <text x="300" y="24" fill="#c084fc" font-size="13.5" font-weight="bold" text-anchor="middle">第3問 20分攻略の鉄板4ステップ（迷子ゼロ・ケアレスゼロ）</text>

      <rect x="16" y="40" width="134" height="114" rx="8" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.8"/>
      <text x="83" y="60" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">STEP 1</text>
      <text x="83" y="80" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">問1の手作業表を</text>
      <text x="83" y="96" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">答え合わせに使う</text>
      <text x="83" y="122" fill="#94a3b8" font-size="9" text-anchor="middle">ルールを手で掴めば</text>
      <text x="83" y="136" fill="#94a3b8" font-size="9" text-anchor="middle">コードの意味が透ける</text>

      <rect x="161" y="40" width="134" height="114" rx="8" fill="#0f1d36" stroke="#00e699" stroke-width="1.8"/>
      <text x="228" y="60" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">STEP 2</text>
      <text x="228" y="80" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">添字の意味と</text>
      <text x="228" y="96" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">0/1始まりをメモ</text>
      <text x="228" y="122" fill="#00e699" font-size="9" font-weight="bold" text-anchor="middle">例: A[問題番号] 0始</text>
      <text x="228" y="136" fill="#94a3b8" font-size="9" text-anchor="middle">余白に大きく書く!</text>

      <rect x="306" y="40" width="134" height="114" rx="8" fill="#0f1d36" stroke="#ffb020" stroke-width="1.8"/>
      <text x="373" y="60" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">STEP 3</text>
      <text x="373" y="80" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">空欄の役割を</text>
      <text x="373" y="96" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">先に日本語化</text>
      <text x="373" y="122" fill="#94a3b8" font-size="9" text-anchor="middle">選択肢を見る前に</text>
      <text x="373" y="136" fill="#ffb020" font-size="9" font-weight="bold" text-anchor="middle">「ここは〇〇する行」</text>

      <rect x="451" y="40" width="134" height="114" rx="8" fill="#0f1d36" stroke="#ff4d6d" stroke-width="1.8"/>
      <text x="518" y="60" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">STEP 4</text>
      <text x="518" y="80" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">境目だけ</text>
      <text x="518" y="96" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">小さくトレース</text>
      <text x="518" y="122" fill="#94a3b8" font-size="9" text-anchor="middle">最初・最後・同点の</text>
      <text x="518" y="136" fill="#ff4d6d" font-size="9" font-weight="bold" text-anchor="middle">3点検算で確定!</text>
    </svg>`,
    points: [
      '第3問は問1の<b>手作業シミュレーション表</b>がそのままプログラム仕様書！先に手で動かしてからコードを読む',
      '選択肢から選ぶと似た式に騙される！<b>「空欄の日本語訳」を自分で決めてから</b>一致する選択肢を探すのが最速'
    ],
    note: '▶ プログ 2:13:12 ｜ 迷ったら「最初・最後・同点」の3つの境目データでミニトレースすれば一発で絞れる！'
  },
  {
    tag: 'SLIDE 2/5 // 2026本試：回数ループ → 条件ループ書き換え',
    title: '初期化(前)・条件(AND)・更新(ループ最後＆ifの外)の3点セット！',
    bigBadge: '2026本試 ループ書き換え 正答率 40%台',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 左：回数ループ -->
      <rect x="16" y="16" width="232" height="148" rx="8" fill="#0f1d36" stroke="#38bdf8"/>
      <text x="132" y="36" fill="#38bdf8" font-size="13.5" font-weight="bold" text-anchor="middle">元の「回数ループ」</text>
      <g font-family="monospace" font-size="10">
        <text x="28" y="64" fill="#f1f5f9">t を 1 から 60 まで 1ずつ:</text>
        <line x1="34" y1="70" x2="34" y2="128" stroke="#38bdf8" stroke-width="2"/>
        <text x="46" y="88" fill="#f1f5f9">もし 待ち &gt;= 10 ならば:</text>
        <text x="60" y="106" fill="#ffb020">処理A</text>
        <text x="46" y="124" fill="#94a3b8">（自動で t が +1）</text>
      </g>
      <text x="132" y="150" fill="#94a3b8" font-size="12.5" text-anchor="middle">途中でやめたい → 条件ループへ!</text>

      <!-- 矢印 -->
      <text x="266" y="96" fill="#00e699" font-size="18" font-weight="bold" text-anchor="middle">⇒</text>

      <!-- 右：条件ループ書き換え -->
      <rect x="284" y="16" width="300" height="148" rx="8" fill="#062e24" stroke="#00e699" stroke-width="1.8"/>
      <text x="434" y="36" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">書き換え後「条件ループ」の3鉄則</text>
      <g font-family="monospace" font-size="10">
        <text x="296" y="58" fill="#00e5ff" font-weight="bold">① t = 1 ← 初期化はループ前！</text>
        <text x="296" y="80" fill="#ffb020" font-weight="bold">② (t &lt;= 60) かつ (継続条件) の間:</text>
        <line x1="302" y1="86" x2="302" y2="146" stroke="#00e699" stroke-width="2"/>
        <text x="314" y="104" fill="#f1f5f9">もし 〇〇 ならば:</text>
        <text x="328" y="120" fill="#94a3b8">処理A（ifの中）</text>
        <text x="314" y="142" fill="#ff4d6d" font-weight="bold">③ t = t + 1 ← ループ最後＆ifの外！</text>
      </g>
    </svg>`,
    points: [
      '回数ループを条件ループに書き換える時は<b>①ループ前で初期化 ②条件は `かつ(AND)` で継続条件 ③`t = t + 1` はループの最後かつ if の外</b>！',
      '更新行を <b>if の内側に入れてしまうと、偽の回に `t` が増えず無限ループ</b>になる超定番トラップ！'
    ],
    note: '▶ 条件ループ書き換え 3:00:23 ｜ 2026本試の40%台問題！「初期化・AND継続条件・外で+1」の3点セットで完封！'
  },
  {
    tag: 'SLIDE 3/5 // 2026本試：実行回数の罠（超低正答率）',
    title: '表示が4行でも、5分目を計算して「10分以上」と知り停止→初期化は5回！',
    bigBadge: '2026本試 実行回数の罠 正答率 20%！',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <text x="300" y="22" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">なぜ「表示4行」なのに配列初期化は「5回」実行されたのか？</text>
      <!-- 5回の実行バー -->
      <g text-anchor="middle" font-size="10">
        <rect x="20" y="38" width="102" height="58" rx="6" fill="#062e24" stroke="#00e699"/>
        <text x="71" y="56" fill="#00e699" font-weight="bold">1分目 (1回目)</text>
        <text x="71" y="73" fill="#f1f5f9">配列初期化 ○</text>
        <text x="71" y="88" fill="#00e5ff">待ち&lt;10 → 表示①</text>

        <rect x="132" y="38" width="102" height="58" rx="6" fill="#062e24" stroke="#00e699"/>
        <text x="183" y="56" fill="#00e699" font-weight="bold">2分目 (2回目)</text>
        <text x="183" y="73" fill="#f1f5f9">配列初期化 ○</text>
        <text x="183" y="88" fill="#00e5ff">待ち&lt;10 → 表示②</text>

        <rect x="244" y="38" width="102" height="58" rx="6" fill="#062e24" stroke="#00e699"/>
        <text x="295" y="56" fill="#00e699" font-weight="bold">3分目 (3回目)</text>
        <text x="295" y="73" fill="#f1f5f9">配列初期化 ○</text>
        <text x="295" y="88" fill="#00e5ff">待ち&lt;10 → 表示③</text>

        <rect x="356" y="38" width="102" height="58" rx="6" fill="#062e24" stroke="#00e699"/>
        <text x="407" y="56" fill="#00e699" font-weight="bold">4分目 (4回目)</text>
        <text x="407" y="73" fill="#f1f5f9">配列初期化 ○</text>
        <text x="407" y="88" fill="#00e5ff">待ち&lt;10 → 表示④</text>

        <!-- 5回目：罠の核心 -->
        <rect x="468" y="38" width="114" height="58" rx="6" fill="#2d1020" stroke="#ff4d6d" stroke-width="2.2"/>
        <text x="525" y="56" fill="#ffb020" font-weight="bold">5分目 (5回目★)</text>
        <text x="525" y="73" fill="#ff4d6d" font-weight="bold">配列初期化 ○!</text>
        <text x="525" y="88" fill="#f1f5f9">待ち10以上→停止</text>
      </g>

      <!-- 下部教訓 -->
      <rect x="20" y="110" width="562" height="56" rx="8" fill="#0f1d36" stroke="#ffb020"/>
      <text x="301" y="131" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">★ 鉄則：「出力された行数 ＝ 処理の実行回数」と決めつけるな！</text>
      <text x="301" y="151" fill="#f1f5f9" font-size="11" text-anchor="middle">5分目を実際にシミュレーションしてみて初めて「10分以上だ、やめよう」とわかる → だから初期化は5回動く！</text>
    </svg>`,
    points: [
      '「表示が4行だからループも4回」と早合点した受験生が大量撃沈（<b>2026本試 正答率20%</b>）！',
      '<b>「判定するより前に書いてある行」</b>は、終了のきっかけになる最後の1回（5分目）でもきっちり実行される！'
    ],
    note: '実行回数問題は「表示の行数」ではなく、必ず「ループ先頭から停止条件までの行の順番」で数える！'
  },
  {
    tag: 'SLIDE 4/5 // 2026追試①：0始まり ＆ 添字 i と b の分離',
    title: '問題番号 i と 分野番号 b を混ぜるな！2つの添字を色分け管理',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <text x="300" y="24" fill="#c084fc" font-size="13.5" font-weight="bold" text-anchor="middle">2026追試パターン：0始まり配列 × 「問題番号 i」と「分野番号 b」の分離</text>

      <!-- 左：問題番号 i 系 -->
      <rect x="16" y="40" width="272" height="124" rx="8" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.8"/>
      <text x="152" y="60" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">添字 i ＝ 問題番号（0 〜 問題数−1）</text>
      <text x="32" y="84" fill="#f1f5f9" font-size="13.5">・採用済[ <tspan fill="#00e5ff" font-weight="bold">i</tspan> ] ：問題iを使ったか(0/1)</text>
      <text x="32" y="106" fill="#f1f5f9" font-size="13.5">・分野[ <tspan fill="#00e5ff" font-weight="bold">i</tspan> ]  ：問題iの分野番号 b</text>
      <text x="32" y="128" fill="#f1f5f9" font-size="13.5">・配点[ <tspan fill="#00e5ff" font-weight="bold">i</tspan> ]  ：問題iの点数</text>
      <text x="152" y="152" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">→ 問題ごとの箱には全部 [ i ] !</text>

      <!-- 橋渡し矢印 -->
      <text x="300" y="104" fill="#ffb020" font-size="12.5" font-weight="bold" text-anchor="middle">b=分野[i]</text>

      <!-- 右：分野番号 b 系 -->
      <rect x="312" y="40" width="272" height="124" rx="8" fill="#0f1d36" stroke="#00e699" stroke-width="1.8"/>
      <text x="448" y="60" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">添字 b ＝ 分野番号（0 〜 分野数−1）</text>
      <text x="328" y="88" fill="#f1f5f9" font-size="13.5">・採用数[ <tspan fill="#00e699" font-weight="bold">b</tspan> ] ：分野bの採用済み問数</text>
      <text x="328" y="112" fill="#f1f5f9" font-size="13.5">・最大数[ <tspan fill="#00e699" font-weight="bold">b</tspan> ] ：分野bの上限問数</text>
      <rect x="326" y="126" width="244" height="28" rx="5" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="448" y="144" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">× 採用数[i] にすると別世界の箱へ!</text>
    </svg>`,
    points: [
      '配列が複数出たら<b>「どの配列の添字が `i`(問題番号) で、どれが `b`(分野番号) か」</b>を2グループに分けてメモ！',
      '<b>`b = 分野[i]`</b> で変換してから <b>`採用数[b]`</b> にアクセスする二重参照（配列の中に配列）は共通テスト大好物！'
    ],
    note: '2025本試（工芸品 vs 担当）も2026追試（問題 i vs 分野 b）も、正体はまったく同じ「2種類の添字の分離」！'
  },
  {
    tag: 'SLIDE 5/5 // 2026追試②：AND条件 ＆ リセット位置',
    title: '「未採用 かつ 上限未満」のAND条件 ＆ 冊子ごとの0リセット',
    svg: `<svg viewBox="0 0 600 344" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e699"/></marker><marker id="m-amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ffb020"/></marker><marker id="m-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ff4d6d"/></marker><marker id="m-cy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e5ff"/></marker><marker id="m-mut" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#94a3b8"/></marker><marker id="m-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#c084fc"/></marker></defs><rect x="14" y="8" width="372" height="328" rx="8" fill="#0a1730" stroke="#00e5ff" stroke-width="1.5" stroke-dasharray="6 4"/><text x="26" y="30" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="start">for 冊子 b (外側ループ)</text><rect x="28" y="40" width="344" height="44" rx="8" fill="#2b1d06" stroke="#ffb020" stroke-width="2"/><text x="200" y="60" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">採用数[分野] を 0 に戻す</text><text x="200" y="77" fill="#f1f5f9" font-size="12.5" font-weight="normal" text-anchor="middle">← 冊子ごとにここでリセット</text><rect x="28" y="96" width="344" height="230" rx="8" fill="#0f1d36" stroke="#c084fc" stroke-width="1.6" stroke-dasharray="4 3"/><text x="40" y="116" fill="#c084fc" font-size="13.5" font-weight="bold" text-anchor="start">for 問題 i (内側ループ)</text><rect x="48" y="128" width="304" height="40" rx="8" fill="#06283d" stroke="#00e5ff" stroke-width="1.6"/><text x="200" y="152" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">① 採用済[i] ＝＝ 0 ？(まだ未使用)</text><text x="200" y="186" fill="#ffb020" font-size="14" font-weight="bold" text-anchor="middle">かつ (AND)</text><line x1="200" y1="160" x2="200" y2="174" stroke="#00e5ff" stroke-width="1.5"/><rect x="48" y="194" width="304" height="40" rx="8" fill="#06283d" stroke="#00e5ff" stroke-width="1.6"/><text x="200" y="218" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">② 採用数[分野] ＜ 最大数[分野] ？</text><line x1="200" y1="236" x2="200" y2="254" stroke="#00e699" stroke-width="2.5" marker-end="url(#m-grn)"/><text x="212" y="250" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="start">両方 真</text><rect x="48" y="258" width="304" height="56" rx="8" fill="#062e24" stroke="#00e699" stroke-width="2"/><text x="200" y="280" fill="#00e699" font-size="14" font-weight="bold" text-anchor="middle">採用する</text><text x="200" y="302" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="middle">採用済[i]＝1 ／ 採用数[分野]＋1</text><rect x="398" y="8" width="188" height="152" rx="8" fill="#062e24" stroke="#00e699" stroke-width="1.6"/><text x="492" y="30" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">🔄 冊子ごとにリセット</text><text x="492" y="56" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="middle">分野別の採用数</text><text x="492" y="78" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="middle">(冊子ごとに</text><text x="492" y="100" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="middle">数え直すため)</text><rect x="398" y="172" width="188" height="100" rx="8" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.6"/><text x="492" y="194" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">🚫 リセットしない</text><text x="492" y="218" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="middle">採用済[i]</text><text x="492" y="240" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="middle">(全冊子で重複禁止)</text><rect x="398" y="284" width="188" height="52" rx="8" fill="#2b1d06" stroke="#ffb020" stroke-width="1.6"/><text x="492" y="306" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">上限は「未満(＜)」</text><text x="492" y="326" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="middle">等しいと超えるため</text></svg>`,
    compare: [
      { head: '採用できる条件（ANDで両方必須）', body: '① まだ使われていない：採用済[i] == 0\n  かつ（AND）\n② 分野の上限未満：採用数[b] < 最大数[b]', tone: 'info' },
      { head: '0リセットを置く場所の鉄則', body: '・冊子ごとに分野別採用数を数え直す\n → 外側ループ(冊子)の先頭で「採用数[b]=0」\n※ 採用済[i]は全冊子で重複禁止ならリセットしない！', tone: 'warn' }
    ],
    points: [
      '複数条件を同時に満たすチェックは <b>`かつ(AND)`</b>。上限は「等しいと超えてしまう」ので<b>未満(`&lt;`)</b>を使う！',
      '<b>「何をリセットして、何を次の冊子へ引き継ぐか」</b>を整理すれば、二重ループの初期化位置は100%迷わない！'
    ],
    note: '第3問は配点25点の最重要エリア！これで大問3コンプリート、ラストは第4弾 info_slides_q4.js（データ活用）だ！'
  }
];
