window.INFO_SLIDES = window.INFO_SLIDES || {};

/* =========================================================
 * q2-01：情報システム図・RDB（6枚）
 * ========================================================= */
window.INFO_SLIDES['q2-01'] = [
  {
    tag: 'SLIDE 1/6 // 第2問A（15点）初見システム図の読み方',
    title: '初見の情報システム図は「鉄板5手順」で丸裸にする',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <text x="300" y="24" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">初見システム図 攻略5ステップ（上から順に印をつける！）</text>
      <!-- 5ステップカード -->
      <rect x="14" y="38" width="106" height="106" rx="8" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.6"/>
      <text x="67" y="58" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">① 登場人物</text>
      <text x="67" y="80" fill="#f1f5f9" font-size="13.5" text-anchor="middle">人・端末・DB</text>
      <text x="67" y="96" fill="#94a3b8" font-size="9" text-anchor="middle">四角の箱を</text>
      <text x="67" y="110" fill="#94a3b8" font-size="9" text-anchor="middle">最初に把握</text>

      <line x1="120" y1="90" x2="132" y2="90" stroke="#38bdf8" stroke-width="2"/>
      <rect x="132" y="38" width="106" height="106" rx="8" fill="#0f1d36" stroke="#38bdf8" stroke-width="1.6"/>
      <text x="185" y="58" fill="#38bdf8" font-size="13.5" font-weight="bold" text-anchor="middle">② 矢印と中身</text>
      <text x="185" y="80" fill="#f1f5f9" font-size="13.5" text-anchor="middle">番号順に追う</text>
      <text x="185" y="96" fill="#ffb020" font-size="9" font-weight="bold" text-anchor="middle">情報か？モノか？</text>
      <text x="185" y="110" fill="#94a3b8" font-size="9" text-anchor="middle">向きに超注意</text>

      <line x1="238" y1="90" x2="250" y2="90" stroke="#00e699" stroke-width="2"/>
      <rect x="250" y="38" width="106" height="106" rx="8" fill="#0f1d36" stroke="#00e699" stroke-width="1.6"/>
      <text x="303" y="58" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">③ 改良前後</text>
      <text x="303" y="80" fill="#f1f5f9" font-size="13.5" text-anchor="middle">旧→新の差分</text>
      <text x="303" y="96" fill="#94a3b8" font-size="9" text-anchor="middle">何の手間が</text>
      <text x="303" y="110" fill="#94a3b8" font-size="9" text-anchor="middle">消えたか確認</text>

      <line x1="356" y1="90" x2="368" y2="90" stroke="#c084fc" stroke-width="2"/>
      <rect x="368" y="38" width="106" height="106" rx="8" fill="#0f1d36" stroke="#c084fc" stroke-width="1.6"/>
      <text x="421" y="58" fill="#c084fc" font-size="13.5" font-weight="bold" text-anchor="middle">④ 新コード</text>
      <text x="421" y="80" fill="#f1f5f9" font-size="13.5" text-anchor="middle">発行元はどこ？</text>
      <text x="421" y="96" fill="#f1f5f9" font-size="10" text-anchor="middle">照合先はどこ？</text>
      <text x="421" y="112" fill="#ffb020" font-size="10.5" font-weight="bold" text-anchor="middle">中身に何が入る?</text>

      <line x1="474" y1="90" x2="486" y2="90" stroke="#ff4d6d" stroke-width="2"/>
      <rect x="486" y="38" width="100" height="106" rx="8" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.6"/>
      <text x="536" y="58" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">⑤ リスク対策</text>
      <text x="536" y="80" fill="#f1f5f9" font-size="13.5" text-anchor="middle">漏れたら？</text>
      <text x="536" y="96" fill="#f1f5f9" font-size="10" text-anchor="middle">止まったら？</text>
      <text x="536" y="112" fill="#ff4d6d" font-size="10.5" font-weight="bold" text-anchor="middle">CIAで即判定</text>

      <text x="300" y="166" fill="#94a3b8" font-size="13.5" text-anchor="middle">暗記科目じゃない！ 図に書いてある矢印と番号を「5手順」でチェックするだけで15点丸取り</text>
    </svg>`,
    points: [
      '第2問Aは<b>初見の業務システム図</b>が必ず出る。文章をダラダラ読まず、まず図の<b>箱と矢印番号</b>を見る',
      '特に狙われるのは<b>「④新コードの発行元・確認先・中身」</b>と<b>「⑤流出/故障時のリスク対策」</b>'
    ],
    note: '▶ 講義 2:06:49 ｜ 問題文と図を行ったり来たりするとき、矢印の番号①②③に丸をつけると迷子ゼロ！'
  },
  {
    tag: 'SLIDE 2/6 // 実戦例：ロッカー受取コードの仕組みと罠',
    title: 'コードに「氏名・住所」は入れない！流出時はなりすましリスク',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- サーバ -->
      <rect x="20" y="20" width="150" height="62" rx="8" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.8"/>
      <text x="95" y="43" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">配送管理サーバ</text>
      <text x="95" y="61" fill="#f1f5f9" font-size="10" text-anchor="middle">受取コード「X9K2」発行</text>
      <text x="95" y="75" fill="#94a3b8" font-size="9" text-anchor="middle">（氏名・住所と紐づけ管理）</text>

      <!-- 矢印：発行 -->
      <line x1="170" y1="51" x2="226" y2="51" stroke="#00e699" stroke-width="2"/>
      <text x="198" y="43" fill="#00e699" font-size="12.5" font-weight="bold" text-anchor="middle">①メール通知</text>

      <!-- 利用者スマホ -->
      <rect x="226" y="20" width="150" height="62" rx="8" fill="#0f1d36" stroke="#00e699" stroke-width="1.8"/>
      <text x="301" y="43" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">利用者スマホ</text>
      <text x="301" y="61" fill="#ffb020" font-size="10" font-weight="bold" text-anchor="middle">中身＝ランダム番号のみ</text>
      <text x="301" y="75" fill="#94a3b8" font-size="9" text-anchor="middle">※氏名・住所は含まない！</text>

      <!-- 矢印：入力 -->
      <line x1="376" y1="51" x2="432" y2="51" stroke="#c084fc" stroke-width="2"/>
      <text x="404" y="43" fill="#c084fc" font-size="12.5" font-weight="bold" text-anchor="middle">②かざす</text>

      <!-- ロッカー -->
      <rect x="432" y="20" width="148" height="62" rx="8" fill="#0f1d36" stroke="#c084fc" stroke-width="1.8"/>
      <text x="506" y="43" fill="#c084fc" font-size="13.5" font-weight="bold" text-anchor="middle">宅配ロッカー</text>
      <text x="506" y="61" fill="#f1f5f9" font-size="10" text-anchor="middle">サーバに照合 → 解錠</text>
      <text x="506" y="75" fill="#00e699" font-size="9" text-anchor="middle">1回受取で即無効化！</text>

      <!-- リスクと対策バー -->
      <rect x="20" y="102" width="272" height="64" rx="8" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="156" y="122" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">🚨 受取コードが漏洩した時のリスク</text>
      <text x="156" y="140" fill="#f1f5f9" font-size="11.5" text-anchor="middle">・氏名住所はバレないが…</text>
      <text x="156" y="156" fill="#ffb020" font-size="10" font-weight="bold" text-anchor="middle">・第三者に「なりすまし受取」される！</text>

      <rect x="308" y="102" width="272" height="64" rx="8" fill="#062e24" stroke="#00e699"/>
      <text x="444" y="122" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">🛡️ 鉄板のセキュリティ対策</text>
      <text x="444" y="140" fill="#f1f5f9" font-size="11.5" text-anchor="middle">・有効期限の設定（時間切れで失効）</text>
      <text x="444" y="156" fill="#00e699" font-size="10" font-weight="bold" text-anchor="middle">・1回限りの使い捨て＋PIN/認証併用</text>
    </svg>`,
    compare: [
      { head: 'コードの中身', body: 'ただの識別番号だけ\n（氏名・住所はサーバ側DBに保管）', tone: 'info' },
      { head: '流出時のリスク＆対策', body: 'なりすまし受取のリスク\n→ 有効期限・1回無効化・推測困難化', tone: 'warn' }
    ],
    points: [
      'QRや受取コードには<b>個人情報を直接埋め込まず、ランダムな識別IDだけ</b>にするのが設計の鉄則',
      'コード流出時は「個人情報漏洩」ではなく<b>「なりすまし受取」</b>が直接リスク→<b>有効期限・1回無効化</b>で守る'
    ],
    note: '「コード自体に何が入っていて、サーバDB側に何があるか」を切り分ければ第2問Aは楽勝！'
  },
  {
    tag: 'SLIDE 3/6 // POSバーコード ＆ トレーサビリティ',
    title: 'バーコードに値段は入っていない！特売はDBの1箇所変更',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 商品バーコード -->
      <rect x="18" y="22" width="144" height="92" rx="8" fill="#0f1d36" stroke="#38bdf8"/>
      <text x="90" y="42" fill="#38bdf8" font-size="13.5" font-weight="bold" text-anchor="middle">商品のJANコード</text>
      <!-- バーコード模様 -->
      <g fill="#f1f5f9">
        <rect x="40" y="52" width="3" height="30"/><rect x="46" y="52" width="6" height="30"/>
        <rect x="55" y="52" width="2" height="30"/><rect x="61" y="52" width="5" height="30"/>
        <rect x="70" y="52" width="3" height="30"/><rect x="77" y="52" width="7" height="30"/>
        <rect x="88" y="52" width="2" height="30"/><rect x="94" y="52" width="5" height="30"/>
        <rect x="103" y="52" width="3" height="30"/><rect x="110" y="52" width="6" height="30"/>
        <rect x="120" y="52" width="2" height="30"/><rect x="126" y="52" width="5" height="30"/>
        <rect x="135" y="52" width="4" height="30"/>
      </g>
      <text x="90" y="96" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">4901234567890</text>
      <text x="90" y="109" fill="#ff4d6d" font-size="12" font-weight="bold" text-anchor="middle">※価格・消費期限は無し!</text>

      <!-- 矢印 -->
      <line x1="162" y1="68" x2="210" y2="68" stroke="#00e5ff" stroke-width="2"/>
      <text x="186" y="60" fill="#00e5ff" font-size="12.5" text-anchor="middle">ピッ!</text>

      <!-- POSレジ -->
      <rect x="210" y="22" width="144" height="92" rx="8" fill="#0f1d36" stroke="#00e699"/>
      <text x="282" y="42" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">POSレジ端末</text>
      <text x="282" y="64" fill="#f1f5f9" font-size="13.5" text-anchor="middle">①番号でDBへ問合せ</text>
      <text x="282" y="82" fill="#f1f5f9" font-size="11.5" text-anchor="middle">②価格を取得して会計</text>
      <text x="282" y="100" fill="#00e699" font-size="11.5" font-weight="bold" text-anchor="middle">③売上・在庫を即記録</text>

      <!-- 矢印 -->
      <line x1="354" y1="68" x2="402" y2="68" stroke="#ffb020" stroke-width="2"/>
      <text x="378" y="60" fill="#ffb020" font-size="12.5" text-anchor="middle">参照</text>

      <!-- 商品マスタDB -->
      <rect x="402" y="22" width="180" height="92" rx="8" fill="#06283d" stroke="#ffb020" stroke-width="1.8"/>
      <text x="492" y="42" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">商品マスタDB（価格表）</text>
      <text x="492" y="64" fill="#f1f5f9" font-size="13.5" text-anchor="middle">49012... ｜ お茶 ｜ 150円</text>
      <text x="492" y="84" fill="#00e699" font-size="12.5" font-weight="bold" text-anchor="middle">特売日はDBだけ 100円 に変更!</text>
      <text x="492" y="102" fill="#94a3b8" font-size="11.5" text-anchor="middle">商品シール貼り替え不要◎</text>

      <!-- トレーサビリティ帯 -->
      <rect x="18" y="128" width="564" height="38" rx="6" fill="#0f1d36" stroke="#c084fc"/>
      <text x="300" y="145" fill="#c084fc" font-size="11" font-weight="bold" text-anchor="middle">トレーサビリティ（追跡可能性）：生産 → 加工 → 流通 → 販売の履歴をIDで追跡</text>
      <text x="300" y="160" fill="#94a3b8" font-size="10" text-anchor="middle">食品事故やリコール発生時に、原因ロットを素早く特定・回収できる仕組み！</text>
    </svg>`,
    points: [
      '商品のバーコード（JANコード）は<b>商品識別番号のみ</b>。値段は入っていないから、<b>特売時はDB価格を変えるだけ</b>',
      '<b>POSシステム</b>は販売時点のデータを即集計して在庫管理・発注に活用。<b>トレーサビリティ</b>は履歴追跡の仕組み'
    ],
    note: '▶ クイズ(POS) 1:50:49 ｜ 「バーコードに定価が記録されている」は超定番のひっかけ誤答！'
  },
  {
    tag: 'SLIDE 4/6 // リレーショナルデータベース (RDB) の構造',
    title: '行=レコード・列=フィールド・主キー(重複/空NG)＆排他制御',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 表 -->
      <rect x="18" y="34" width="334" height="106" rx="6" fill="#0f1d36" stroke="#38bdf8"/>
      <!-- ヘッダ -->
      <rect x="18" y="34" width="334" height="28" rx="6" fill="#06283d"/>
      <text x="68" y="52" fill="#ffb020" font-size="11.5" font-weight="bold" text-anchor="middle">🔑生徒ID(主キー)</text>
      <text x="168" y="52" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">氏名</text>
      <text x="248" y="52" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">学年</text>
      <text x="316" y="52" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">部活ID</text>
      <!-- 行 -->
      <line x1="18" y1="62" x2="352" y2="62" stroke="#1e3a5f"/>
      <text x="68" y="82" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">S001</text>
      <text x="168" y="82" fill="#f1f5f9" font-size="13.5" text-anchor="middle">佐藤 太郎</text>
      <text x="248" y="82" fill="#f1f5f9" font-size="13.5" text-anchor="middle">3</text>
      <text x="316" y="82" fill="#c084fc" font-size="13.5" text-anchor="middle">C02</text>

      <rect x="20" y="90" width="330" height="22" fill="#00e699" fill-opacity="0.16"/>
      <text x="68" y="105" fill="#ffb020" font-size="12" font-weight="bold" text-anchor="middle">S002</text>
      <text x="168" y="105" fill="#f1f5f9" font-size="12" text-anchor="middle">佐藤 太郎</text>
      <text x="248" y="105" fill="#f1f5f9" font-size="12" text-anchor="middle">2</text>
      <text x="316" y="105" fill="#c084fc" font-size="12" text-anchor="middle">C05</text>

      <text x="68" y="130" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">S003</text>
      <text x="168" y="130" fill="#f1f5f9" font-size="13.5" text-anchor="middle">鈴木 花子</text>
      <text x="248" y="130" fill="#f1f5f9" font-size="13.5" text-anchor="middle">3</text>
      <text x="316" y="130" fill="#c084fc" font-size="13.5" text-anchor="middle">C02</text>

      <!-- 注釈ラベル -->
      <text x="168" y="22" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">↓ 縦の列 ＝ フィールド（属性）</text>
      <text x="185" y="160" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">→ 横の1行 ＝ レコード（組）</text>

      <!-- 右側：重要用語ボックス -->
      <rect x="366" y="18" width="218" height="148" rx="8" fill="#0f1d36" stroke="#c084fc"/>
      <text x="378" y="38" fill="#ffb020" font-size="13.5" font-weight="bold">🔑 主キーの絶対ルール</text>
      <text x="378" y="54" fill="#f1f5f9" font-size="10">・重複NG / 空(NULL)もNG</text>
      <text x="378" y="69" fill="#94a3b8" font-size="10">※氏名は同姓同名あり→不適!</text>
      <text x="378" y="85" fill="#00e5ff" font-size="10.5" font-weight="bold">複合キー：複数列セットで一意</text>

      <line x1="376" y1="95" x2="574" y2="95" stroke="#1e3a5f"/>
      <text x="378" y="113" fill="#00e699" font-size="12.5" font-weight="bold">正規化：表を分けて重複・矛盾解消</text>
      <text x="378" y="131" fill="#c084fc" font-size="11.5" font-weight="bold">排他制御：同時更新をロック制御</text>
      <text x="378" y="147" fill="#94a3b8" font-size="10">（チケット二重予約を防ぐ！）</text>
    </svg>`,
    points: [
      '<b>行＝レコード</b>、<b>列＝フィールド</b>。1行を確実に特定する列が<b>主キー</b>（重複NG・空欄NULLもNG）',
      '1列で一意にできない時は複数列を組む<b>複合キー</b>。重複データを別表に分けるのが<b>正規化</b>、同時更新衝突を防ぐのが<b>排他制御</b>'
    ],
    note: '「レコード(横)はレコード盤が横に回る」「フィールド(縦)は項目列」とイメージで覚えよう！'
  },
  {
    tag: 'SLIDE 5/6 // RDBの3大操作（選択・射影・結合）',
    title: '選択＝「行」を絞る ／ 射影＝「列」を抜く ／ 結合＝表をつなぐ',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 選択（行） -->
      <rect x="16" y="16" width="180" height="148" rx="8" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.6"/>
      <text x="106" y="38" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">選択（行を抽出）</text>
      <rect x="34" y="50" width="144" height="16" fill="#1e293b"/>
      <rect x="34" y="70" width="144" height="18" fill="#00e5ff" fill-opacity="0.35" stroke="#00e5ff"/>
      <rect x="34" y="92" width="144" height="16" fill="#1e293b"/>
      <rect x="34" y="112" width="144" height="18" fill="#00e5ff" fill-opacity="0.35" stroke="#00e5ff"/>
      <text x="106" y="152" fill="#f1f5f9" font-size="13.5" text-anchor="middle">条件に合う「横の行」を抜く</text>

      <!-- 射影（列） -->
      <rect x="210" y="16" width="180" height="148" rx="8" fill="#0f1d36" stroke="#ffb020" stroke-width="1.6"/>
      <text x="300" y="38" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">射影（列を抽出）</text>
      <rect x="234" y="50" width="38" height="80" fill="#ffb020" fill-opacity="0.35" stroke="#ffb020"/>
      <rect x="281" y="50" width="38" height="80" fill="#1e293b"/>
      <rect x="328" y="50" width="38" height="80" fill="#ffb020" fill-opacity="0.35" stroke="#ffb020"/>
      <text x="300" y="152" fill="#f1f5f9" font-size="13.5" text-anchor="middle">指定した「縦の列」を抜く</text>

      <!-- 結合 -->
      <rect x="404" y="16" width="180" height="148" rx="8" fill="#0f1d36" stroke="#00e699" stroke-width="1.6"/>
      <text x="494" y="38" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">結合（2表を合体）</text>
      <rect x="420" y="56" width="60" height="66" rx="4" fill="#1e293b" stroke="#38bdf8"/>
      <rect x="462" y="56" width="18" height="66" fill="#00e699" fill-opacity="0.4"/>
      <text x="494" y="94" fill="#00e699" font-size="14" font-weight="bold" text-anchor="middle">＋</text>
      <rect x="508" y="56" width="60" height="66" rx="4" fill="#1e293b" stroke="#c084fc"/>
      <rect x="508" y="56" width="18" height="66" fill="#00e699" fill-opacity="0.4"/>
      <text x="494" y="152" fill="#f1f5f9" font-size="13.5" text-anchor="middle">「共通項目」を鍵に連結！</text>
    </svg>`,
    compare: [
      { head: '選択（WHERE）＝ 横の行', body: '例：「学年 = 3」の生徒だけ絞る\n行数が減る操作！', tone: 'info' },
      { head: '射影（SELECT列）＝ 縦の列', body: '例：「氏名と部活ID」だけ表示\n列数が減る操作！', tone: 'warn' }
    ],
    points: [
      '<b>選択＝横の行</b>、<b>射影＝縦の列</b>、<b>結合＝共通の列（外部キーなど）</b>で2つの表をつなぐ',
      '「選択と射影が逆」の選択肢はRDB問題で最もよく出るひっかけ！図の横帯・縦帯で記憶しよう'
    ],
    note: '▶ RDB操作 2:11:31 ｜ 「しゃえい＝縦に光が射(さ)す＝縦の列！」と覚えたら一生間違わない！'
  },
  {
    tag: 'SLIDE 6/6 // DBMSの限界とまとめ',
    title: 'DBMSは「形式チェック」はできても「事実の正誤」は判別不可！',
    svg: `<svg viewBox="0 0 600 278" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e699"/></marker><marker id="m-amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ffb020"/></marker><marker id="m-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ff4d6d"/></marker><marker id="m-cy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e5ff"/></marker><marker id="m-mut" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#94a3b8"/></marker><marker id="m-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#c084fc"/></marker></defs><text x="100" y="20" fill="#94a3b8" font-size="13.5" font-weight="bold" text-anchor="middle">入力データ</text><text x="300" y="20" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">DBMSの関門(形式チェック)</text><text x="505" y="20" fill="#94a3b8" font-size="13.5" font-weight="bold" text-anchor="middle">結果</text><rect x="14" y="32" width="172" height="50" rx="8" fill="#0f1d36" stroke="#ff4d6d" stroke-width="1.6"/><text x="100" y="52" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">ID が重複</text><text x="100" y="72" fill="#94a3b8" font-size="13.5" font-weight="normal" text-anchor="middle">(主キー・NULL)</text><rect x="14" y="104" width="172" height="50" rx="8" fill="#0f1d36" stroke="#ff4d6d" stroke-width="1.6"/><text x="100" y="124" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">数量に「あいう」</text><text x="100" y="144" fill="#94a3b8" font-size="13.5" font-weight="normal" text-anchor="middle">(型ミス)</text><rect x="14" y="176" width="172" height="50" rx="8" fill="#0f1d36" stroke="#ffb020" stroke-width="1.6"/><text x="100" y="196" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">数量＝10</text><text x="100" y="216" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">(本当は100個)</text><rect x="240" y="28" width="120" height="206" rx="8" fill="#06283d" stroke="#00e5ff" stroke-width="2.5"/><text x="300" y="90" fill="#00e5ff" font-size="17" font-weight="bold" text-anchor="middle">DBMS</text><text x="300" y="118" fill="#94a3b8" font-size="13.5" font-weight="normal" text-anchor="middle">型・桁</text><text x="300" y="138" fill="#94a3b8" font-size="13.5" font-weight="normal" text-anchor="middle">重複・NULL</text><text x="300" y="158" fill="#94a3b8" font-size="13.5" font-weight="normal" text-anchor="middle">排他制御</text><line x1="188" y1="57" x2="236" y2="57" stroke="#ff4d6d" stroke-width="2" marker-end="url(#m-red)"/><line x1="188" y1="129" x2="236" y2="129" stroke="#ff4d6d" stroke-width="2" marker-end="url(#m-red)"/><line x1="188" y1="201" x2="236" y2="201" stroke="#ffb020" stroke-width="2" marker-end="url(#m-amb)"/><rect x="420" y="32" width="166" height="50" rx="8" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.6"/><text x="503" y="62" fill="#ff4d6d" font-size="15" font-weight="bold" text-anchor="middle">❌ 拒否</text><line x1="362" y1="57" x2="416" y2="57" stroke="#ff4d6d" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#m-red)"/><rect x="420" y="104" width="166" height="50" rx="8" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.6"/><text x="503" y="134" fill="#ff4d6d" font-size="15" font-weight="bold" text-anchor="middle">❌ 拒否</text><line x1="362" y1="129" x2="416" y2="129" stroke="#ff4d6d" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#m-red)"/><rect x="420" y="176" width="166" height="50" rx="8" fill="#2b1d06" stroke="#ffb020" stroke-width="2.5"/><text x="503" y="198" fill="#ffb020" font-size="14" font-weight="bold" text-anchor="middle">素通りして登録</text><text x="503" y="216" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="middle">誤りのまま</text><line x1="362" y1="201" x2="416" y2="201" stroke="#ffb020" stroke-width="2" marker-end="url(#m-amb)"/><rect x="14" y="244" width="572" height="30" rx="8" fill="#0f1d36" stroke="#94a3b8" stroke-width="1.6"/><text x="300" y="264" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">事実が正しいかは機械には分からない → 人の確認・運用ルールが必要</text></svg>`,
    compare: [
      { head: 'DBMSが自動で防げること', body: '・主キーの重複・空(NULL)入力\n・数値欄に文字を入れる型ミス\n・同時更新によるデータ破壊(排他制御)', tone: 'good' },
      { head: 'DBMSでは見抜けないこと（罠）', body: '・入力内容が「事実として正しいか」\n 例：本当は100個なのに10個と誤入力\n・他人の正しいIDでのなりすまし入力', tone: 'bad' }
    ],
    points: [
      '「データベース管理システム(DBMS)を導入すれば、<b>入力内容の事実誤認も自動検出できる</b>」は完全な誤答！',
      '型や桁数・重複チェックは機械が得意、<b>中身が現実と合っているかの確認</b>は人のチェックや運用ルールが必要'
    ],
    note: '第2問A・DB共通の鉄則：「システムは万能じゃない！」言い切り選択肢を冷静に切ろう。'
  }
];

/* =========================================================
 * q2-02：稼働率・信頼性設計（5枚）
 * ========================================================= */
window.INFO_SLIDES['q2-02'] = [
  {
    tag: 'SLIDE 1/5 // 信頼性の3大設計思想',
    title: '止まらない(FT)・安全に止まる(FS)・間違えさせない(FP)',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- FT -->
      <rect x="16" y="16" width="180" height="148" rx="8" fill="#0f1d36" stroke="#00e699" stroke-width="1.8"/>
      <text x="106" y="38" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">フォールトトレランス</text>
      <rect x="34" y="48" width="144" height="22" rx="4" fill="#062e24"/>
      <text x="106" y="63" fill="#00e699" font-size="12" font-weight="bold" text-anchor="middle">故障しても動き続ける</text>
      <text x="106" y="92" fill="#f1f5f9" font-size="13.5" text-anchor="middle">・サーバの冗長化(2重化)</text>
      <text x="106" y="110" fill="#f1f5f9" font-size="11.5" text-anchor="middle">・予備電源(UPS)</text>
      <text x="106" y="138" fill="#94a3b8" font-size="12.5" text-anchor="middle">キーワード：耐障害・冗長化</text>

      <!-- FS -->
      <rect x="210" y="16" width="180" height="148" rx="8" fill="#0f1d36" stroke="#ffb020" stroke-width="1.8"/>
      <text x="300" y="38" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">フェールセーフ</text>
      <rect x="228" y="48" width="144" height="22" rx="4" fill="#2a1f08"/>
      <text x="300" y="63" fill="#ffb020" font-size="12" font-weight="bold" text-anchor="middle">故障したら安全側へ停止</text>
      <text x="300" y="92" fill="#f1f5f9" font-size="13.5" text-anchor="middle">・ストーブ転倒で自動消火</text>
      <text x="300" y="110" fill="#f1f5f9" font-size="11.5" text-anchor="middle">・故障時に全赤信号へ</text>
      <text x="300" y="138" fill="#94a3b8" font-size="12.5" text-anchor="middle">原因：機械の故障・異常</text>

      <!-- FP -->
      <rect x="404" y="16" width="180" height="148" rx="8" fill="#0f1d36" stroke="#00e5ff" stroke-width="1.8"/>
      <text x="494" y="38" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">フールプルーフ</text>
      <rect x="422" y="48" width="144" height="22" rx="4" fill="#06283d"/>
      <text x="494" y="63" fill="#00e5ff" font-size="12" font-weight="bold" text-anchor="middle">人の誤操作を構造で防ぐ</text>
      <text x="494" y="92" fill="#f1f5f9" font-size="13.5" text-anchor="middle">・電子レンジ扉開で動かない</text>
      <text x="494" y="110" fill="#f1f5f9" font-size="11.5" text-anchor="middle">・「本当に削除?」確認画面</text>
      <text x="494" y="138" fill="#94a3b8" font-size="12.5" text-anchor="middle">原因：人間のうっかりミス</text>
    </svg>`,
    compare: [
      { head: 'フェールセーフ（Fail＝故障）', body: '機械が壊れた時に「安全側に」倒す\n例：踏切故障で遮断機が下りる', tone: 'warn' },
      { head: 'フールプルーフ（Fool＝誤操作）', body: '人間がヘマをしても事故らせない\n例：逆差しできないUSB/コネクタ形状', tone: 'info' }
    ],
    points: [
      '<b>フォールトトレランス</b>＝冗長化で止めない、<b>フェールセーフ</b>＝故障時に安全側へ、<b>フールプルーフ</b>＝人の誤操作防止',
      '迷ったら「きっかけが<b>機械の故障</b>(フェール)か、<b>人のうっかり</b>(フール)か」で一瞬で見分ける！'
    ],
    note: '▶ 講義 2:13:32 / クイズ(フールプルーフ) 1:01:03 ｜ 英語の Fail(故障) と Fool(うっかり) で秒殺！'
  },
  {
    tag: 'SLIDE 2/5 // 直列システムの稼働率',
    title: '直列は「全部動いて初めてOK」→ 掛け算 A × B で必ず下がる',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 入力線 -->
      <line x1="30" y1="68" x2="110" y2="68" stroke="#38bdf8" stroke-width="3"/>
      <!-- 装置A -->
      <rect x="110" y="40" width="130" height="56" rx="8" fill="#0f1d36" stroke="#38bdf8" stroke-width="2"/>
      <text x="175" y="64" fill="#38bdf8" font-size="13.5" font-weight="bold" text-anchor="middle">装置 A</text>
      <text x="175" y="84" fill="#f1f5f9" font-size="13" text-anchor="middle">稼働率 0.9</text>
      <!-- つなぎ線 -->
      <line x1="240" y1="68" x2="320" y2="68" stroke="#ffb020" stroke-width="3"/>
      <text x="280" y="58" fill="#ffb020" font-size="14" font-weight="bold" text-anchor="middle">×</text>
      <!-- 装置B -->
      <rect x="320" y="40" width="130" height="56" rx="8" fill="#0f1d36" stroke="#38bdf8" stroke-width="2"/>
      <text x="385" y="64" fill="#38bdf8" font-size="13.5" font-weight="bold" text-anchor="middle">装置 B</text>
      <text x="385" y="84" fill="#f1f5f9" font-size="13" text-anchor="middle">稼働率 0.9</text>
      <!-- 出力線 -->
      <line x1="450" y1="68" x2="570" y2="68" stroke="#38bdf8" stroke-width="3"/>

      <!-- 計算結果ボックス -->
      <rect x="40" y="114" width="520" height="48" rx="8" fill="#2a1f08" stroke="#ffb020" stroke-width="1.8"/>
      <text x="300" y="135" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">直列稼働率 ＝ A × B ＝ 0.9 × 0.9 ＝ 0.81（81%）</text>
      <text x="300" y="153" fill="#f1f5f9" font-size="11.5" text-anchor="middle">1台でも止まると全停止！ 直列に繋ぐほどシステム全体の稼働率は「単体より低く」なる</text>
    </svg>`,
    points: [
      '直列システムは「Aも動く <b>かつ</b> Bも動く」確率なので単純に掛け算：<b>A × B</b>',
      '0.9の装置を2台直列にすると <b>0.81</b>。1未満の掛け算だから、直列を増やすほど弱くなる！'
    ],
    note: 'リレーのバトンと同じ！1人でも転んだら失格だから、全員成功する確率を掛け算するよ。'
  },
  {
    tag: 'SLIDE 3/5 // 並列システムの稼働率（超頻出）',
    title: '並列は「両方止まる確率」を1から引く：1 − (1−A)(1−B)',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 並列回路図 -->
      <line x1="20" y1="68" x2="64" y2="68" stroke="#00e699" stroke-width="2.5"/>
      <line x1="64" y1="36" x2="64" y2="100" stroke="#00e699" stroke-width="2.5"/>
      <line x1="64" y1="36" x2="100" y2="36" stroke="#00e699" stroke-width="2.5"/>
      <line x1="64" y1="100" x2="100" y2="100" stroke="#00e699" stroke-width="2.5"/>

      <rect x="100" y="18" width="120" height="36" rx="6" fill="#062e24" stroke="#00e699" stroke-width="1.8"/>
      <text x="160" y="40" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">A：0.9（故障0.1）</text>

      <rect x="100" y="82" width="120" height="36" rx="6" fill="#062e24" stroke="#00e699" stroke-width="1.8"/>
      <text x="160" y="104" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">B：0.9（故障0.1）</text>

      <line x1="220" y1="36" x2="256" y2="36" stroke="#00e699" stroke-width="2.5"/>
      <line x1="220" y1="100" x2="256" y2="100" stroke="#00e699" stroke-width="2.5"/>
      <line x1="256" y1="36" x2="256" y2="100" stroke="#00e699" stroke-width="2.5"/>
      <line x1="256" y1="68" x2="292" y2="68" stroke="#00e699" stroke-width="2.5"/>

      <!-- 右：3ステップ計算 -->
      <rect x="306" y="16" width="278" height="106" rx="8" fill="#0f1d36" stroke="#00e699"/>
      <text x="320" y="38" fill="#00e699" font-size="11" font-weight="bold">① まず「止まる確率(故障率)」を出す</text>
      <text x="330" y="55" fill="#f1f5f9" font-size="11">Aが止まる＝0.1 ／ Bが止まる＝0.1</text>
      <text x="320" y="75" fill="#ffb020" font-size="11" font-weight="bold">② 「両方同時に止まる」確率を掛ける</text>
      <text x="330" y="92" fill="#f1f5f9" font-size="11">0.1 × 0.1 ＝ 0.01（全停止は1%だけ！）</text>
      <text x="320" y="112" fill="#00e5ff" font-size="13" font-weight="bold">③ 1から引く → 1 − 0.01 ＝ 0.99！</text>

      <!-- 足し算の罠 -->
      <rect x="18" y="134" width="566" height="32" rx="6" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="301" y="154" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">× 絶対ダメな罠：0.9 + 0.9 = 1.80 と足すミス！ 確率は絶対に 1.0 を超えない！</text>
    </svg>`,
    compare: [
      { head: '並列の正解ルート（余事象）', body: '1 − (故障A × 故障B)\n＝ 1 − (0.1 × 0.1) ＝ 0.99', tone: 'good' },
      { head: 'ありがちな誤答', body: '0.9 ＋ 0.9 ＝ 1.80（1超え！）\nまたは直列と混同して 0.81', tone: 'bad' }
    ],
    points: [
      '並列は「どちらか片方でも生きていれば動く」＝<b>「両方とも死ぬ確率」を1から引く</b>のが最速！',
      '0.9の2台並列なら <b>0.99</b>（故障率が10%→1%へ10分の1に激減する冗長化パワー！）'
    ],
    note: '▶ 稼働率と冗長化 2:14:11 ｜ 3台並列なら 1 − (1−A)(1−B)(1−C)。何台になっても「全員故障を1から引く」だけ！'
  },
  {
    tag: 'SLIDE 4/5 // 複合システムの計算手順',
    title: '並列のかたまりを「1つの箱」に潰してから直列で掛ける！',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <text x="300" y="22" fill="#38bdf8" font-size="13.5" font-weight="bold" text-anchor="middle">例題：(0.9の2台並列) と (0.5の1台) を直列につないだ複合システム</text>
      <!-- 左の並列ブロック枠 -->
      <rect x="24" y="34" width="210" height="84" rx="8" fill="#062e24" fill-opacity="0.4" stroke="#00e699" stroke-dasharray="5,3"/>
      <text x="129" y="49" fill="#00e699" font-size="12" font-weight="bold" text-anchor="middle">Step1：先に並列を1箱にまとめる</text>
      <rect x="66" y="56" width="126" height="22" rx="4" fill="#0f1d36" stroke="#00e699"/>
      <text x="129" y="71" fill="#f1f5f9" font-size="12" text-anchor="middle">装置A：0.9</text>
      <rect x="66" y="86" width="126" height="22" rx="4" fill="#0f1d36" stroke="#00e699"/>
      <text x="129" y="101" fill="#f1f5f9" font-size="12" text-anchor="middle">装置B：0.9</text>

      <!-- 直列つなぎ -->
      <line x1="234" y1="76" x2="294" y2="76" stroke="#ffb020" stroke-width="2.5"/>
      <text x="264" y="68" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">×</text>

      <!-- 右の直列装置 -->
      <rect x="294" y="52" width="114" height="48" rx="8" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.8"/>
      <text x="351" y="73" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">装置C（単体）</text>
      <text x="351" y="90" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">0.5</text>

      <!-- 矢印＝ -->
      <text x="428" y="81" fill="#f1f5f9" font-size="16" font-weight="bold" text-anchor="middle">=</text>

      <!-- 答え箱 -->
      <rect x="448" y="46" width="136" height="60" rx="8" fill="#0f1d36" stroke="#00e5ff" stroke-width="2"/>
      <text x="516" y="68" fill="#94a3b8" font-size="13.5" text-anchor="middle">0.99 × 0.5</text>
      <text x="516" y="92" fill="#00e5ff" font-size="16" font-weight="bold" text-anchor="middle">0.495</text>

      <!-- 下の教訓 -->
      <rect x="24" y="130" width="560" height="36" rx="6" fill="#0f1d36" stroke="#ffb020"/>
      <text x="304" y="152" fill="#ffb020" font-size="12.5" font-weight="bold" text-anchor="middle">★ 鉄則：どれだけ左側を並列(0.99)にしても、直列に 0.5 がある限り全体は 0.5 未満に縛られる！</text>
    </svg>`,
    points: [
      '複合システムは<b>①並列ブロックを `1-(1-A)(1-B)` で1つの数値に潰す → ②残りの直列を全部掛け算</b>',
      '例：0.9並列(<b>0.99</b>) × 0.5直列 ＝ <b>0.495</b>。システム全体は<b>一番弱い直列パーツ（ボトルネック）</b>を超えることはない！'
    ],
    note: '▶ 複合稼働率 2:15:07 ｜ 「どこを並列化すれば一番効率よく上がるか？」＝一番稼働率が低い直列部分を並列化！'
  },
  {
    tag: 'SLIDE 5/5 // 実戦チェック＆ミニ実験へ',
    title: '稼働率スライダーで「直列の落ち込み vs 並列の伸び」を体感',
    svg: `<svg viewBox="0 0 600 286" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e699"/></marker><marker id="m-amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ffb020"/></marker><marker id="m-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ff4d6d"/></marker><marker id="m-cy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e5ff"/></marker><marker id="m-mut" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#94a3b8"/></marker><marker id="m-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#c084fc"/></marker></defs><line x1="40" y1="214" x2="360" y2="214" stroke="#94a3b8" stroke-width="1.5"/><line x1="40" y1="63.99999999999997" x2="360" y2="63.99999999999997" stroke="#ffb020" stroke-width="1.5" stroke-dasharray="6 4"/><text x="364" y="68.99999999999997" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="start">1.00</text><text x="40" y="55.99999999999997" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="start">100%には絶対ならない</text><rect x="56" y="113.99999999999996" width="64" height="100.00000000000004" rx="4" fill="#06283d" stroke="#00e5ff" stroke-width="2"/><text x="88" y="105.99999999999996" fill="#00e5ff" font-size="15" font-weight="bold" text-anchor="middle">0.9</text><text x="88" y="234" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">単体A</text><text x="88" y="252" fill="#94a3b8" font-size="13.5" font-weight="normal" text-anchor="middle">0.9</text><rect x="156" y="158.99999999999994" width="64" height="55.00000000000006" rx="4" fill="#2d1020" stroke="#ff4d6d" stroke-width="2"/><text x="188" y="150.99999999999994" fill="#ff4d6d" font-size="15" font-weight="bold" text-anchor="middle">0.81</text><text x="188" y="234" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">直列</text><text x="188" y="252" fill="#94a3b8" font-size="13.5" font-weight="normal" text-anchor="middle">0.9×0.9</text><rect x="256" y="68.99999999999997" width="64" height="145.00000000000003" rx="4" fill="#062e24" stroke="#00e699" stroke-width="2"/><text x="288" y="60.99999999999997" fill="#00e699" font-size="15" font-weight="bold" text-anchor="middle">0.99</text><text x="288" y="234" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">並列</text><text x="288" y="252" fill="#94a3b8" font-size="13.5" font-weight="normal" text-anchor="middle">1−0.1×0.1</text><text x="200" y="278" fill="#94a3b8" font-size="13.5" font-weight="normal" text-anchor="middle">※縦軸は0.7〜1.0に拡大</text><text x="480" y="26" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">直列：弱い所に引きずられ下がる</text><rect x="420" y="40" width="50" height="36" rx="4" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.5"/><text x="445" y="62.666666666666664" fill="#f1f5f9" font-size="14" font-weight="bold" text-anchor="middle">A</text><line x1="472" y1="58" x2="500" y2="58" stroke="#ff4d6d" stroke-width="2" marker-end="url(#m-red)"/><rect x="502" y="40" width="50" height="36" rx="4" fill="#2d1020" stroke="#ff4d6d" stroke-width="1.5"/><text x="527" y="62.666666666666664" fill="#f1f5f9" font-size="14" font-weight="bold" text-anchor="middle">B</text><text x="480" y="112" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">0.81 → 単体より低い</text><text x="480" y="150" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">並列：どれか動けばOK</text><rect x="450" y="164" width="60" height="32" rx="4" fill="#062e24" stroke="#00e699" stroke-width="1.5"/><text x="480" y="184.66666666666666" fill="#f1f5f9" font-size="14" font-weight="bold" text-anchor="middle">A</text><rect x="450" y="204" width="60" height="32" rx="4" fill="#062e24" stroke="#00e699" stroke-width="1.5"/><text x="480" y="224.66666666666666" fill="#f1f5f9" font-size="14" font-weight="bold" text-anchor="middle">B</text><line x1="400" y1="200" x2="448" y2="180" stroke="#00e699" stroke-width="1.5" marker-end="url(#m-grn)"/><line x1="400" y1="200" x2="448" y2="220" stroke="#00e699" stroke-width="1.5" marker-end="url(#m-grn)"/><line x1="512" y1="180" x2="550" y2="200" stroke="#00e699" stroke-width="1.5"/><line x1="512" y1="220" x2="550" y2="200" stroke="#00e699" stroke-width="1.5"/><text x="500" y="262" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">0.99 → グッと高い</text><text x="200" y="0" fill="#f1f5f9" font-size="14" font-weight="normal" text-anchor="middle"></text></svg>`,
    compare: [
      { head: '直列の性質（A × B）', body: '・一番弱い装置よりさらに下がる\n・単一障害点(SPOF)が生まれやすい', tone: 'warn' },
      { head: '並列の性質（1-(1-A)(1-B)）', body: '・単体よりグッと高まる（0.9→0.99）\n・ただし絶対に 1.00(100%) にはならない', tone: 'good' }
    ],
    points: [
      '「並列化すれば絶対に故障しなくなる（稼働率100%）」という選択肢は<b>即バツ</b>！',
      'すぐ下のミニ実験<b>「稼働率スライダー」</b>で、AとBを動かして直列と並列の差を目に焼き付けよう'
    ],
    note: '計算問題で小数点の位置ミスが多発！0.1×0.1＝0.01（0.1じゃない！）を必ず指差し確認！'
  }
];

/* =========================================================
 * q2-03：モデル・乱数・待ち行列・状態遷移（6枚）
 * ========================================================= */
window.INFO_SLIDES['q2-03'] = [
  {
    tag: 'SLIDE 1/6 // モデルの3つの分類軸',
    title: '物理/論理・静的/動的・確定/確率的を「具体例」で一発分類',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 軸1 -->
      <rect x="16" y="14" width="568" height="44" rx="7" fill="#0f1d36" stroke="#00e5ff"/>
      <text x="30" y="40" fill="#00e5ff" font-size="13.5" font-weight="bold">① 形があるか</text>
      <text x="150" y="33" fill="#f1f5f9" font-size="13.5"><tspan fill="#38bdf8" font-weight="bold">物理モデル</tspan>：ミニチュア模型・風洞実験（実物あり）</text>
      <text x="150" y="49" fill="#f1f5f9" font-size="13.5"><tspan fill="#c084fc" font-weight="bold">論理モデル</tspan>：数式・グラフ・図・プログラム（記号で表現）</text>

      <!-- 軸2 -->
      <rect x="16" y="68" width="568" height="44" rx="7" fill="#0f1d36" stroke="#00e699"/>
      <text x="30" y="94" fill="#00e699" font-size="13.5" font-weight="bold">② 時間で変化?</text>
      <text x="150" y="87" fill="#f1f5f9" font-size="13.5"><tspan fill="#38bdf8" font-weight="bold">静的モデル</tspan>：時間変化なし（路線図・見取り図・建物の間取り）</text>
      <text x="150" y="103" fill="#f1f5f9" font-size="13.5"><tspan fill="#00e699" font-weight="bold">動的モデル</tspan>：時間で状態が変化（預金残高・待ち行列・人口推移）</text>

      <!-- 軸3 -->
      <rect x="16" y="122" width="568" height="44" rx="7" fill="#0f1d36" stroke="#ffb020"/>
      <text x="30" y="148" fill="#ffb020" font-size="13.5" font-weight="bold">③ 偶然が入る?</text>
      <text x="150" y="141" fill="#f1f5f9" font-size="13.5"><tspan fill="#00e5ff" font-weight="bold">確定的モデル</tspan>：条件同じなら結果1つ（<tspan fill="#ffb020" font-weight="bold">預金利息・自由落下</tspan>）</text>
      <text x="150" y="157" fill="#f1f5f9" font-size="13.5"><tspan fill="#ff4d6d" font-weight="bold">確率的モデル</tspan>：乱数・偶然を含む（<tspan fill="#ffb020" font-weight="bold">待ち行列・お釣り・サイコロ</tspan>）</text>
    </svg>`,
    compare: [
      { head: '預金残高・物理法則', body: '時間変化あり＋偶然なし\n→ 動的・確定的モデル', tone: 'info' },
      { head: '窓口待ち行列・レジお釣り', body: '時間変化あり＋乱数あり\n→ 動的・確率的モデル', tone: 'warn' }
    ],
    points: [
      'モデル化＝本質以外を削ぎ落として<b>抽象化</b>すること。目的に応じて「物理/論理」「静的/動的」「確定/確率」を選ぶ',
      '<b>預金利息＝動的・確定的</b>、<b>待ち行列＝動的・確率的</b>、<b>路線図＝論理・静的</b>が超鉄板の具体例！'
    ],
    note: '▶ 講義 2:16:05 / モデル分類 2:17:17 ｜ 「ランダム・ばらつき・乱数」の文字があれば即「確率的モデル」！'
  },
  {
    tag: 'SLIDE 2/6 // 試行回数と条件比較の鉄則',
    title: '10回はブレ大→1000回で安定！条件比較は「同一乱数」を使う',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- グラフ軸 -->
      <line x1="44" y1="138" x2="352" y2="138" stroke="#94a3b8" stroke-width="1.5"/>
      <line x1="44" y1="26" x2="44" y2="138" stroke="#94a3b8" stroke-width="1.5"/>
      <!-- 理論値ライン -->
      <line x1="44" y1="82" x2="352" y2="82" stroke="#00e699" stroke-width="1.5" stroke-dasharray="5,3"/>
      <text x="348" y="76" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="end">理論値（収束先）</text>
      <!-- 揺れ曲線 -->
      <polyline points="54,42 74,124 94,52 118,108 148,68 184,92 224,78 270,84 316,81 348,82"
        fill="none" stroke="#00e5ff" stroke-width="2.5"/>
      <text x="84" y="154" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">10回（ブレ大）</text>
      <text x="310" y="154" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">1000回（安定◎）</text>

      <!-- 右：条件比較の鉄則 -->
      <rect x="372" y="20" width="212" height="142" rx="8" fill="#0f1d36" stroke="#ffb020" stroke-width="1.6"/>
      <text x="478" y="42" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">案A vs 案B を比べる鉄則</text>
      <text x="386" y="68" fill="#00e699" font-size="13.5" font-weight="bold">○ 同じ乱数列（同じ客）で比較</text>
      <text x="386" y="84" fill="#94a3b8" font-size="10">→ 純粋な仕組みの差だけ測れる！</text>
      <line x1="384" y1="98" x2="572" y2="98" stroke="#1e3a5f"/>
      <text x="386" y="118" fill="#ff4d6d" font-size="13.5" font-weight="bold">× 別々の乱数で1回だけ比較</text>
      <text x="386" y="134" fill="#94a3b8" font-size="10">→ たまたま客が少なかっただけかも</text>
      <text x="386" y="152" fill="#f1f5f9" font-size="12">（対照実験と同じフェアな発想！）</text>
    </svg>`,
    points: [
      '試行回数が少ない（10回）と偶然のブレが大きい。<b>1000回など試行を増やすほど結果の分布が安定</b>する',
      'レジ台数やルール変更の効果を比べる時は、<b>同じ乱数列（同一条件）</b>を使ってフェアに比較する！'
    ],
    note: '▶ 試行回数・待ち行列 2:17:42 ｜ 確率的シミュレーションで「必ず」「絶対に」と言い切る選択肢は全部アウト！'
  },
  {
    tag: 'SLIDE 3/6 // 2025本試型 お釣り問題①（途中最小値の罠）',
    title: '必要初期枚数は最終値(+5)ではなく「途中の最小値(-2)」で決まる！',
    bigBadge: '2025本試型 超頻出：最終累計と途中最小値のすり替え罠',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 0ライン -->
      <line x1="44" y1="100" x2="564" y2="100" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,3"/>
      <text x="36" y="104" fill="#94a3b8" font-size="13.5" text-anchor="end">0</text>
      <line x1="44" y1="24" x2="44" y2="156" stroke="#94a3b8" stroke-width="1.5"/>

      <!-- 折れ線：0 -> +1 -> -1 -> -2 -> +1 -> +3 -> +5 -->
      <polyline points="60,100 140,86 220,114 300,136 380,86 460,58 540,34"
        fill="none" stroke="#00e5ff" stroke-width="3"/>
      <circle cx="60" cy="100" r="4" fill="#f1f5f9"/>
      <circle cx="140" cy="86" r="4" fill="#00e5ff"/>
      <circle cx="220" cy="114" r="4" fill="#ffb020"/>
      <circle cx="300" cy="136" r="7" fill="#ff4d6d" stroke="#fff" stroke-width="1.5"/>
      <circle cx="380" cy="86" r="4" fill="#00e5ff"/>
      <circle cx="460" cy="58" r="4" fill="#00e5ff"/>
      <circle cx="540" cy="34" r="6" fill="#00e699"/>

      <!-- ラベル -->
      <rect x="210" y="144" width="184" height="24" rx="5" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="302" y="160" fill="#ff4d6d" font-size="13" font-weight="bold" text-anchor="middle">途中最小値 −2 → 初期2枚必須!</text>

      <rect x="404" y="16" width="176" height="24" rx="5" fill="#062e24" stroke="#00e699"/>
      <text x="492" y="32" fill="#00e699" font-size="10.5" font-weight="bold" text-anchor="middle">最終累計 +5（×これで安心は罠!）</text>
    </svg>`,
    points: [
      'お釣りの増減を累計すると、最後に<b>+5枚</b>余っていても、途中で<b>−2枚</b>に沈んでいたらその瞬間にパンク！',
      'パンクしない最低初期枚数 ＝ <b>「途中累計の最小値のマイナスを取った数（−2なら2枚）」</b>（最小値が0以上なら0枚）'
    ],
    note: 'グラフで「一番下に谷が沈んでいる深さ」＝最初にレジへ入れておくべき準備金（初期枚数）！'
  },
  {
    tag: 'SLIDE 4/6 // 2025本試型 お釣り問題②（不足5%以下ライン）',
    title: '1000回ヒストグラムで「不足5%以下」→ 右端から足して50回以内！',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <text x="300" y="22" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">1000回試行の「必要初期枚数」ヒストグラム（不足を 5%＝50回以下 に抑えたい）</text>
      <!-- 軸 -->
      <line x1="36" y1="136" x2="564" y2="136" stroke="#94a3b8" stroke-width="1.5"/>
      <!-- バー群（左：安全、右：不足5%ゾーン） -->
      <rect x="60" y="96" width="44" height="40" fill="#38bdf8" fill-opacity="0.7"/>
      <text x="82" y="152" fill="#94a3b8" font-size="13.5" text-anchor="middle">0〜3枚</text>
      <rect x="116" y="64" width="44" height="72" fill="#38bdf8" fill-opacity="0.8"/>
      <text x="138" y="152" fill="#94a3b8" font-size="13.5" text-anchor="middle">4〜5枚</text>
      <rect x="172" y="46" width="44" height="90" fill="#38bdf8" fill-opacity="0.9"/>
      <text x="194" y="152" fill="#94a3b8" font-size="13.5" text-anchor="middle">6枚</text>
      <rect x="228" y="68" width="44" height="68" fill="#00e699" fill-opacity="0.8"/>
      <text x="250" y="152" fill="#94a3b8" font-size="13.5" text-anchor="middle">7枚</text>
      <text x="250" y="62" fill="#f1f5f9" font-size="13.5" text-anchor="middle">110</text>
      <rect x="284" y="88" width="44" height="48" fill="#00e699" fill-opacity="0.95" stroke="#00e699" stroke-width="2"/>
      <text x="306" y="152" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">8枚★</text>
      <text x="306" y="82" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">65</text>

      <!-- 境界線 -->
      <line x1="342" y1="32" x2="342" y2="160" stroke="#ffb020" stroke-width="2.5" stroke-dasharray="5,3"/>
      <text x="342" y="173" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">8枚用意すればココより右だけ不足!</text>

      <!-- 右側（不足ゾーン） -->
      <rect x="356" y="114" width="44" height="22" fill="#ff4d6d"/>
      <text x="378" y="109" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">28</text>
      <text x="378" y="152" fill="#ff4d6d" font-size="13.5" text-anchor="middle">9枚</text>

      <rect x="412" y="124" width="44" height="12" fill="#ff4d6d"/>
      <text x="434" y="119" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">12</text>
      <text x="434" y="152" fill="#ff4d6d" font-size="13.5" text-anchor="middle">10枚</text>

      <rect x="468" y="130" width="44" height="6" fill="#ff4d6d"/>
      <text x="490" y="125" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">5</text>
      <text x="490" y="152" fill="#ff4d6d" font-size="13.5" text-anchor="middle">11枚+</text>

      <!-- 合計吹き出し -->
      <rect x="356" y="42" width="214" height="52" rx="6" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="463" y="61" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">右端から足す：5+12+28 ＝ 45回</text>
      <text x="463" y="80" fill="#00e699" font-size="12" font-weight="bold" text-anchor="middle">45回(4.5%) ≦ 50回(5%) → 8枚でOK!</text>
    </svg>`,
    points: [
      '「不足確率5%以下」＝1000回なら<b>不足が50回以下</b>。<b>ヒストグラムの右端（枚数が多い側）から度数を足していく</b>のが最速！',
      '9枚以上必要な回数が 28+12+5＝<b>45回（4.5%≦5%）</b>、8枚も含めると110回超え→だから<b>8枚用意すればOK</b>！'
    ],
    note: '左から950回足すのは時間のムダ！ 絶対に「右端の大きい側から5%（50回）を数える」テクを使え！'
  },
  {
    tag: 'SLIDE 5/6 // 2026本試型 待ち行列の鉄板公式',
    title: '開始＝max(到着, 前終了) ／ 待ち＝開始 − 到着 を帯図で描く！',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 時間軸 -->
      <line x1="60" y1="142" x2="560" y2="142" stroke="#94a3b8" stroke-width="1.5"/>
      <g font-size="10" fill="#94a3b8" text-anchor="middle">
        <text x="80" y="158">0分</text><text x="160" y="158">2分</text><text x="240" y="158">4分</text>
        <text x="320" y="158">6分</text><text x="400" y="158">8分</text><text x="480" y="158">10分</text>
      </g>

      <!-- 1人目：到着0, 処理5 -> 終了5 -->
      <text x="48" y="44" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="end">客1</text>
      <rect x="80" y="28" width="200" height="24" rx="4" fill="#06283d" stroke="#00e5ff" stroke-width="1.8"/>
      <text x="180" y="44" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">処理 0→5分（終了=5）</text>

      <!-- 2人目：到着2, 処理3 -> 待ち2〜5(3分), 処理5〜8 -->
      <text x="48" y="84" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="end">客2</text>
      <rect x="160" y="68" width="120" height="24" rx="4" fill="#2d1020" stroke="#ff4d6d" stroke-dasharray="4,2"/>
      <text x="220" y="84" fill="#ff4d6d" font-size="13" font-weight="bold" text-anchor="middle">待ち 3分</text>
      <rect x="280" y="68" width="120" height="24" rx="4" fill="#2a1f08" stroke="#ffb020" stroke-width="1.8"/>
      <text x="340" y="84" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">開始5→終了8</text>
      <line x1="280" y1="52" x2="280" y2="68" stroke="#ffb020" stroke-width="1.5" stroke-dasharray="3,2"/>

      <!-- 3人目：到着9 -> 窓口空き！待ち0, 開始9→11 -->
      <text x="48" y="124" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="end">客3</text>
      <rect x="440" y="108" width="80" height="24" rx="4" fill="#062e24" stroke="#00e699" stroke-width="1.8"/>
      <text x="480" y="124" fill="#00e699" font-size="11.5" font-weight="bold" text-anchor="middle">待ち0 (9→11)</text>
      <text x="418" y="124" fill="#94a3b8" font-size="12.5" text-anchor="end">空き1分</text>
    </svg>`,
    points: [
      '<b>開始時刻 ＝ max(自分の到着時刻, 前の人の終了時刻)</b>（遅い方！）',
      '<b>待ち時間 ＝ 開始時刻 − 到着時刻</b>（前の人が既に終わっていれば、着いて即開始＝待ち0分）'
    ],
    note: '2026本試でも出題！表の数字だけで混乱したら、上の図みたいに横棒（帯図）をサッと描けば100%合う！'
  },
  {
    tag: 'SLIDE 6/6 // 状態遷移図のトレース術',
    title: '状態（○）とイベント（矢印）を1入力ずつ指でなぞる',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 状態0 -->
      <circle cx="96" cy="86" r="34" fill="#0f1d36" stroke="#38bdf8" stroke-width="2"/>
      <text x="96" y="82" fill="#38bdf8" font-size="13.5" font-weight="bold" text-anchor="middle">状態A</text>
      <text x="96" y="98" fill="#94a3b8" font-size="10" text-anchor="middle">(0円)</text>
      <!-- 矢印 A->B -->
      <line x1="130" y1="86" x2="228" y2="86" stroke="#00e699" stroke-width="2"/>
      <text x="179" y="76" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">100円投入 →</text>

      <!-- 状態1 -->
      <circle cx="266" cy="86" r="34" fill="#0f1d36" stroke="#ffb020" stroke-width="2"/>
      <text x="266" y="82" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">状態B</text>
      <text x="266" y="98" fill="#94a3b8" font-size="10" text-anchor="middle">(100円)</text>
      <!-- 自己ループ -->
      <path d="M 248 54 C 242 20, 290 20, 284 54" fill="none" stroke="#c084fc" stroke-width="2"/>
      <text x="266" y="24" fill="#c084fc" font-size="12.5" font-weight="bold" text-anchor="middle">購入ボタン(不足→変化なし)</text>

      <!-- 矢印 B->C -->
      <line x1="300" y1="86" x2="398" y2="86" stroke="#00e699" stroke-width="2"/>
      <text x="349" y="76" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">100円投入 →</text>

      <!-- 状態2 -->
      <circle cx="436" cy="86" r="34" fill="#062e24" stroke="#00e699" stroke-width="2.2"/>
      <text x="436" y="82" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">状態C</text>
      <text x="436" y="98" fill="#f1f5f9" font-size="10" text-anchor="middle">(200円/可)</text>

      <!-- 戻り矢印 C->A -->
      <path d="M 436 120 Q 266 168 96 120" fill="none" stroke="#ff4d6d" stroke-width="2"/>
      <text x="266" y="160" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">← 商品購入 / 返却レバー（状態Aへリセット）</text>

      <!-- 右上コツ -->
      <rect x="486" y="22" width="102" height="106" rx="7" fill="#0f1d36" stroke="#1e3a5f"/>
      <text x="537" y="44" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">確認ポイント</text>
      <text x="537" y="66" fill="#f1f5f9" font-size="11.5" text-anchor="middle">・初期状態はどこ?</text>
      <text x="537" y="86" fill="#f1f5f9" font-size="9" text-anchor="middle">・自分に戻る矢印</text>
      <text x="537" y="100" fill="#f1f5f9" font-size="9" text-anchor="middle">  (変化なし)に注意</text>
      <text x="537" y="118" fill="#ffb020" font-size="12" font-weight="bold" text-anchor="middle">・出力もメモ!</text>
    </svg>`,
    points: [
      '状態遷移図は<b>「今の状態（○）」＋「起きたイベント（矢印）」→「次の状態」</b>を1歩ずつ追うだけ',
      '<b>自分自身に戻るループ矢印</b>（無効なボタン操作など）を見落とさないよう、入力列の下に状態名を書き並べよう'
    ],
    note: '状態遷移表（行＝状態、列＝入力）と状態遷移図は同じ情報の別表現。相互変換できるように！'
  }
];

/* =========================================================
 * q2-04：情報デザイン・UI・問題解決（6枚）
 * ========================================================= */
window.INFO_SLIDES['q2-04'] = [
  {
    tag: 'SLIDE 1/6 // 情報デザインの3手法 ＆ 4原則',
    title: '抽象化・構造化・可視化 ＆ レイアウト4原則（近・整・反・対）',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 上段：3手法 -->
      <text x="20" y="22" fill="#00e5ff" font-size="13.5" font-weight="bold">【情報デザインの3手法】複雑な情報を相手に伝わる形へ変換</text>
      <rect x="18" y="30" width="178" height="44" rx="6" fill="#0f1d36" stroke="#00e5ff"/>
      <text x="107" y="48" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">① 抽象化</text>
      <text x="107" y="64" fill="#f1f5f9" font-size="10" text-anchor="middle">不要を削ぎ本質だけ残す</text>

      <rect x="211" y="30" width="178" height="44" rx="6" fill="#0f1d36" stroke="#00e699"/>
      <text x="300" y="48" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">② 構造化</text>
      <text x="300" y="64" fill="#f1f5f9" font-size="10" text-anchor="middle">関係性・階層を整理する</text>

      <rect x="404" y="30" width="178" height="44" rx="6" fill="#0f1d36" stroke="#c084fc"/>
      <text x="493" y="48" fill="#c084fc" font-size="13.5" font-weight="bold" text-anchor="middle">③ 可視化</text>
      <text x="493" y="64" fill="#f1f5f9" font-size="10" text-anchor="middle">図・グラフ・ピクトグラム化</text>

      <!-- 下段：4原則 -->
      <text x="20" y="98" fill="#ffb020" font-size="13.5" font-weight="bold">【レイアウトの4大原則】パッと見のわかりやすさを決める</text>
      <rect x="18" y="106" width="134" height="60" rx="6" fill="#0f1d36" stroke="#ffb020"/>
      <text x="85" y="126" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">近接</text>
      <text x="85" y="144" fill="#f1f5f9" font-size="11.5" text-anchor="middle">関連項目は近づけ</text>
      <text x="85" y="157" fill="#94a3b8" font-size="12.5" text-anchor="middle">別グループは離す</text>

      <rect x="162" y="106" width="134" height="60" rx="6" fill="#0f1d36" stroke="#38bdf8"/>
      <text x="229" y="126" fill="#38bdf8" font-size="13.5" font-weight="bold" text-anchor="middle">整列</text>
      <text x="229" y="144" fill="#f1f5f9" font-size="11.5" text-anchor="middle">見えない線で</text>
      <text x="229" y="157" fill="#94a3b8" font-size="12.5" text-anchor="middle">左端や中央を揃える</text>

      <rect x="306" y="106" width="134" height="60" rx="6" fill="#0f1d36" stroke="#00e699"/>
      <text x="373" y="126" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">反復</text>
      <text x="373" y="144" fill="#f1f5f9" font-size="11.5" text-anchor="middle">見出し色や記号の</text>
      <text x="373" y="157" fill="#94a3b8" font-size="12.5" text-anchor="middle">ルールを統一する</text>

      <rect x="450" y="106" width="134" height="60" rx="6" fill="#0f1d36" stroke="#ff4d6d"/>
      <text x="517" y="126" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">対比</text>
      <text x="517" y="144" fill="#f1f5f9" font-size="11.5" text-anchor="middle">重要箇所の大きさ・色</text>
      <text x="517" y="157" fill="#94a3b8" font-size="12.5" text-anchor="middle">にメリハリをつける</text>
    </svg>`,
    points: [
      '情報デザイン3手法は<b>抽象化</b>（削る）・<b>構造化</b>（並べる）・<b>可視化</b>（見せる）の順番',
      'レイアウト4原則は<b>近接・整列・反復・対比</b>。スライド・ポスター改善問題でそのまま答えになる！'
    ],
    note: '▶ 講義 3:34:08 ｜ 地下鉄路線図＝正確な距離を捨てて乗換関係だけ見せた「抽象化＋構造化＋可視化」の傑作！'
  },
  {
    tag: 'SLIDE 2/6 // 色の三属性・コントラスト・CUD',
    title: '無彩色は「明度のみ」！読みやすさは補色より「明度差」',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 左：色の三属性 -->
      <rect x="16" y="14" width="272" height="152" rx="8" fill="#0f1d36" stroke="#38bdf8"/>
      <text x="152" y="34" fill="#38bdf8" font-size="13.5" font-weight="bold" text-anchor="middle">色の三属性と無彩色の罠</text>
      <text x="30" y="58" fill="#00e5ff" font-size="13.5" font-weight="bold">・色相</text><text x="86" y="58" fill="#f1f5f9" font-size="13.5">赤・青・黄などの色味</text>
      <text x="30" y="80" fill="#ffb020" font-size="13.5" font-weight="bold">・明度</text><text x="86" y="80" fill="#f1f5f9" font-size="13.5">明るさの度合い（白〜黒）</text>
      <text x="30" y="102" fill="#c084fc" font-size="13.5" font-weight="bold">・彩度</text><text x="86" y="102" fill="#f1f5f9" font-size="13.5">鮮やかさ（純色↔くすみ）</text>
      <rect x="28" y="116" width="248" height="40" rx="6" fill="#071122" stroke="#ffb020"/>
      <text x="152" y="133" fill="#ffb020" font-size="10" font-weight="bold" text-anchor="middle">★ 白・灰・黒（無彩色）が持つのは</text>
      <text x="152" y="149" fill="#f1f5f9" font-size="11" font-weight="bold" text-anchor="middle">「明度のみ」！（色相なし・彩度0）</text>

      <!-- 右：コントラスト＆CUD -->
      <rect x="302" y="14" width="282" height="152" rx="8" fill="#0f1d36" stroke="#00e699"/>
      <text x="443" y="34" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">読みやすさ ＆ CUD（色覚配慮）</text>
      <!-- 悪い例 -->
      <rect x="318" y="46" width="120" height="36" rx="5" fill="#16a34a"/>
      <text x="378" y="69" fill="#ef4444" font-size="13.5" font-weight="bold" text-anchor="middle">× 補色・明度差小</text>
      <!-- 良い例 -->
      <rect x="448" y="46" width="120" height="36" rx="5" fill="#f8fafc"/>
      <text x="508" y="69" fill="#0f172a" font-size="13.5" font-weight="bold" text-anchor="middle">○ 明度差が大!</text>

      <rect x="318" y="94" width="250" height="62" rx="6" fill="#062e24" stroke="#00e699"/>
      <text x="443" y="112" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">カラーユニバーサルデザイン (CUD)</text>
      <text x="443" y="130" fill="#f1f5f9" font-size="11.5" text-anchor="middle">・赤と緑の組み合わせを避ける</text>
      <text x="443" y="147" fill="#ffb020" font-size="10.5" font-weight="bold" text-anchor="middle">・色だけに頼らず「形・線種・文字」を併用!</text>
    </svg>`,
    points: [
      '白・灰・黒の<b>無彩色は「明度」だけ</b>を持つ（色相なし・彩度ゼロ）',
      '文字の読みやすさは補色より<b>「文字と背景の明度差（コントラスト）」</b>！CUDでは<b>色＋形/線種/ハッチング</b>を併用'
    ],
    note: '▶ クイズ(非同期・無彩色) 0:48:27 ｜ 「補色なら明度差ゼロでも読みやすい」は完全にウソ（目がチカチカする）！'
  },
  {
    tag: 'SLIDE 3/6 // UD・A11y・UI/UX・アフォーダンス',
    title: '混同しやすい横文字6用語を3ペアで一発整理！',
    svg: `<svg viewBox="0 0 600 350" xmlns="http://www.w3.org/2000/svg"><defs><marker id="m-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e699"/></marker><marker id="m-amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ffb020"/></marker><marker id="m-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ff4d6d"/></marker><marker id="m-cy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#00e5ff"/></marker><marker id="m-mut" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#94a3b8"/></marker><marker id="m-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#c084fc"/></marker></defs><text x="20" y="22" fill="#00e5ff" font-size="14" font-weight="bold" text-anchor="start">① 「いつ・どう配慮するか」</text><rect x="14" y="32" width="184" height="84" rx="8" fill="#062e24" stroke="#00e699" stroke-width="2"/><text x="106" y="54" fill="#00e699" font-size="16" font-weight="bold" text-anchor="middle">UD</text><text x="106" y="74" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">最初から</text><text x="106" y="94" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="middle">みんな向けに設計</text><rect x="208" y="32" width="184" height="84" rx="8" fill="#2b1d06" stroke="#ffb020" stroke-width="2"/><text x="300" y="54" fill="#ffb020" font-size="15" font-weight="bold" text-anchor="middle">バリアフリー</text><text x="300" y="74" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">あとから</text><text x="300" y="94" fill="#f1f5f9" font-size="12" font-weight="normal" text-anchor="middle">障壁を取り除く(段差→スロープ)</text><rect x="402" y="32" width="184" height="84" rx="8" fill="#06283d" stroke="#00e5ff" stroke-width="2"/><text x="494" y="54" fill="#00e5ff" font-size="14" font-weight="bold" text-anchor="middle">アクセシビリティ</text><text x="494" y="74" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">情報・機能に</text><text x="494" y="94" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="middle">誰でも届く</text><text x="20" y="146" fill="#00e5ff" font-size="14" font-weight="bold" text-anchor="start">② UI ＜ UX</text><rect x="14" y="156" width="284" height="82" rx="40" fill="#1e1b4b" stroke="#c084fc" stroke-width="2"/><text x="156" y="176" fill="#c084fc" font-size="13.5" font-weight="bold" text-anchor="middle">UX ＝ 利用体験の全体</text><text x="60" y="204" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="middle">調べる</text><rect x="94" y="190" width="88" height="38" rx="8" fill="#06283d" stroke="#00e5ff" stroke-width="2"/><text x="138" y="214" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">UI(画面)</text><text x="244" y="204" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="middle">使う→満足</text><text x="444" y="176" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">UI ＝ 操作画面(接点)</text><text x="444" y="198" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">UX ＝ 体験すべて</text><text x="444" y="220" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">UI は UX の一部</text><text x="20" y="268" fill="#00e5ff" font-size="14" font-weight="bold" text-anchor="start">③ 行動の「可能性」vs「手がかり」</text><rect x="14" y="278" width="284" height="62" rx="8" fill="#062e24" stroke="#00e699" stroke-width="2"/><text x="156" y="302" fill="#00e699" font-size="14" font-weight="bold" text-anchor="middle">アフォーダンス</text><text x="156" y="324" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="middle">🪑 椅子は「座れる」＝可能性</text><rect x="308" y="278" width="278" height="62" rx="8" fill="#2b1d06" stroke="#ffb020" stroke-width="2"/><text x="447" y="302" fill="#ffb020" font-size="14" font-weight="bold" text-anchor="middle">シグニファイア</text><text x="447" y="324" fill="#f1f5f9" font-size="13.5" font-weight="normal" text-anchor="middle">🚪 「PUSH」表示＝合図(Sign)</text></svg>`,
    compare: [
      { head: '① UD vs バリアフリー vs A11y', body: '・UD：最初から誰にでも使いやすく設計\n・バリアフリー：既存の障壁を後から除去\n・アクセシビリティ(A11y)：情報への到達しやすさ', tone: 'info' },
      { head: '② UI vs UX ／ ③ アフォーダンス vs シグニファイア', body: '・UI＝操作画面(接点) ／ UX＝利用体験全体\n・アフォーダンス＝行動の可能性（椅子は座れる）\n・シグニファイア＝操作の手がかり（PUSH表示・凹凸）', tone: 'good' }
    ],
    points: [
      '<b>UD</b>は「初めからみんな向け」、<b>バリアフリー</b>は「障害を後から取り除く」というスタート地点の違い',
      '<b>アフォーダンス</b>＝モノが持つ行動可能性、<b>シグニファイア</b>＝「ここを押せ・引け」と知らせる<b>視覚的手がかり</b>'
    ],
    note: 'ドアの「PUSH」の貼り紙やボタンの立体的な影＝操作の合図(Sign)だから「シグニファイア」！'
  },
  {
    tag: 'SLIDE 4/6 // 2025フィッツの法則 ＆ 2026スクロール初期値',
    title: '近い＆大きい＆画面端が最速 ／ 移動合計最小は「中央値」！',
    bigBadge: '2025本試 フィッツの法則 ／ 2026本試 スクロール初期値（平均値の罠！）',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 左：フィッツの法則 -->
      <rect x="16" y="14" width="274" height="152" rx="8" fill="#0f1d36" stroke="#00e5ff"/>
      <text x="153" y="34" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">2025本試：フィッツの法則</text>
      <circle cx="52" cy="94" r="7" fill="#ffb020"/>
      <text x="52" y="114" fill="#ffb020" font-size="12.5" text-anchor="middle">カーソル</text>
      <!-- 近い大ボタン -->
      <line x1="60" y1="88" x2="108" y2="70" stroke="#00e699" stroke-width="2"/>
      <rect x="108" y="48" width="84" height="36" rx="6" fill="#062e24" stroke="#00e699" stroke-width="2"/>
      <text x="150" y="70" fill="#00e699" font-size="12.5" font-weight="bold" text-anchor="middle">近い＆大→速!</text>
      <!-- 遠い小ボタン -->
      <line x1="60" y1="98" x2="218" y2="112" stroke="#ff4d6d" stroke-width="1.5" stroke-dasharray="3,2"/>
      <rect x="218" y="102" width="44" height="22" rx="4" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="240" y="117" fill="#ff4d6d" font-size="12" text-anchor="middle">遠＆小</text>
      <text x="153" y="148" fill="#f1f5f9" font-size="13.5" text-anchor="middle">★ 画面端のメニューは突き当たって止まる</text>
      <text x="153" y="161" fill="#00e699" font-size="12.5" font-weight="bold" text-anchor="middle">→ 実質サイズ「無限大」で超押しやすい！</text>

      <!-- 右：2026スクロール初期値 -->
      <rect x="304" y="14" width="280" height="152" rx="8" fill="#0f1d36" stroke="#ffb020"/>
      <text x="444" y="34" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">2026本試：スクロール初期値の選び方</text>
      <rect x="318" y="46" width="252" height="44" rx="6" fill="#06283d" stroke="#00e5ff"/>
      <text x="444" y="64" fill="#00e5ff" font-size="11" font-weight="bold" text-anchor="middle">目的①「スクロール0回」を最多にしたい</text>
      <text x="444" y="81" fill="#f1f5f9" font-size="11" text-anchor="middle">→ 初期値は <tspan fill="#00e699" font-weight="bold">最頻値</tspan>（一番人気の値）!</text>

      <rect x="318" y="100" width="252" height="54" rx="6" fill="#2a1f08" stroke="#ffb020"/>
      <text x="444" y="118" fill="#ffb020" font-size="11" font-weight="bold" text-anchor="middle">目的②「平均(合計)回数」を最小にしたい</text>
      <text x="444" y="135" fill="#f1f5f9" font-size="11" text-anchor="middle">→ 初期値は <tspan fill="#00e699" font-weight="bold">中央値</tspan>（絶対値差の和が最小）!</text>
      <text x="444" y="149" fill="#ff4d6d" font-size="9" font-weight="bold" text-anchor="middle">×「平均値」を選ぶのが最大の罠！</text>
    </svg>`,
    points: [
      '<b>フィッツの法則</b>：ボタンは<b>近く・大きい</b>ほど速く正確に押せる。<b>画面端</b>はカーソルが止まるため実質サイズ無限大！',
      '<b>2026本試スクロール問題</b>：0回最多＝<b>最頻値</b>、全体の移動(平均)回数最小＝<b>中央値</b>（平均値の罠に注意！）'
    ],
    note: '▶ スクロール初期値 3:38:09 ｜ 例：データ[1, 1, 100]なら、初期値1(中央値)だと合計移動99、平均34だと合計132で損！'
  },
  {
    tag: 'SLIDE 5/6 // 問題解決プロセス・PDCA・ブレスト',
    title: '「問題」はギャップ、「課題」は具体策！ブレストは批判厳禁',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 左：問題 vs 課題 -->
      <rect x="16" y="14" width="278" height="152" rx="8" fill="#0f1d36" stroke="#c084fc"/>
      <text x="155" y="34" fill="#c084fc" font-size="13.5" font-weight="bold" text-anchor="middle">問題 vs 課題（超大事！）</text>
      <rect x="34" y="46" width="106" height="30" rx="5" fill="#062e24" stroke="#00e699"/>
      <text x="87" y="65" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">理想（目標）</text>
      <rect x="170" y="46" width="106" height="30" rx="5" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="223" y="65" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">現状（いま）</text>
      <line x1="140" y1="61" x2="170" y2="61" stroke="#ffb020" stroke-width="2.5"/>
      <text x="155" y="96" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">▲ この差（ギャップ）＝「問題」</text>
      <rect x="30" y="108" width="250" height="46" rx="6" fill="#06283d" stroke="#00e5ff"/>
      <text x="155" y="126" fill="#00e5ff" font-size="13.5" font-weight="bold" text-anchor="middle">差を埋める具体アクション＝「課題」</text>
      <text x="155" y="144" fill="#f1f5f9" font-size="9.5" text-anchor="middle">例：問題「売上が低い」→課題「レジ待ちを半減する」</text>

      <!-- 右：PDCA & ブレスト -->
      <rect x="308" y="14" width="276" height="72" rx="8" fill="#0f1d36" stroke="#00e699"/>
      <text x="446" y="34" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">PDCAサイクル（回して改善）</text>
      <text x="446" y="56" fill="#f1f5f9" font-size="13.5" font-weight="bold" text-anchor="middle">P(計画) → D(実行) → C(評価) → A(改善)</text>
      <text x="446" y="74" fill="#94a3b8" font-size="11.5" text-anchor="middle">1回で終わらずAから次のPへつなぐ</text>

      <rect x="308" y="96" width="276" height="70" rx="8" fill="#0f1d36" stroke="#ffb020"/>
      <text x="446" y="115" fill="#ffb020" font-size="13.5" font-weight="bold" text-anchor="middle">ブレインストーミング4原則</text>
      <text x="446" y="135" fill="#f1f5f9" font-size="13" text-anchor="middle">①批判厳禁 ②自由奔放</text>
      <text x="446" y="153" fill="#f1f5f9" font-size="11.5" text-anchor="middle">③質より量 ④結合・改善（便乗OK）</text>
    </svg>`,
    points: [
      '<b>問題＝理想と現状のギャップ</b>、<b>課題＝そのギャップを埋めるために取り組む具体策</b>',
      '<b>ブレインストーミング</b>は発散フェーズなので「実現可能性で即却下」はNG！<b>批判厳禁・質より量・便乗改善</b>'
    ],
    note: 'ブレストで案を出した（発散）あとに、KJ法でグルーピング（収束）する流れもセットで覚えておこう！'
  },
  {
    tag: 'SLIDE 6/6 // 情報リテラシー ＆ グラフ選択の罠',
    title: '同じ元記事の写しは独立検証NG！複数回答は棒グラフ一択',
    svg: `<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
      <rect width="600" height="180" rx="12" fill="#071122"/>
      <!-- 左：一次・二次情報の罠 -->
      <rect x="16" y="14" width="276" height="152" rx="8" fill="#0f1d36" stroke="#ff4d6d"/>
      <text x="154" y="34" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">情報検証の罠（独立ソースか？）</text>
      <rect x="104" y="44" width="100" height="24" rx="5" fill="#2d1020" stroke="#ff4d6d"/>
      <text x="154" y="60" fill="#ffb020" font-size="12.5" font-weight="bold" text-anchor="middle">元記事 A（1次）</text>
      <line x1="126" y1="68" x2="84" y2="92" stroke="#94a3b8" stroke-width="1.5"/>
      <line x1="182" y1="68" x2="224" y2="92" stroke="#94a3b8" stroke-width="1.5"/>
      <rect x="34" y="92" width="100" height="24" rx="5" fill="#071122" stroke="#38bdf8"/>
      <text x="84" y="108" fill="#f1f5f9" font-size="12.5" text-anchor="middle">まとめB（写し）</text>
      <rect x="174" y="92" width="100" height="24" rx="5" fill="#071122" stroke="#38bdf8"/>
      <text x="224" y="108" fill="#f1f5f9" font-size="11" text-anchor="middle">SNS投稿C（写し）</text>
      <text x="154" y="138" fill="#ff4d6d" font-size="13.5" font-weight="bold" text-anchor="middle">× BとCが同じ内容でも裏付けにならない!</text>
      <text x="154" y="154" fill="#00e699" font-size="10" text-anchor="middle">○ 元の一次情報（公的機関・論文等）を確認</text>

      <!-- 右上：フィルターバブル vs フィルタリング -->
      <rect x="306" y="14" width="278" height="72" rx="8" fill="#0f1d36" stroke="#c084fc"/>
      <text x="320" y="34" fill="#c084fc" font-size="12" font-weight="bold">フィルターバブル</text>
      <text x="418" y="34" fill="#f1f5f9" font-size="10">アルゴリズムで好み情報に偏る現象</text>
      <line x1="318" y1="46" x2="572" y2="46" stroke="#1e3a5f"/>
      <text x="320" y="64" fill="#00e5ff" font-size="13.5" font-weight="bold">フィルタリング</text>
      <text x="418" y="64" fill="#f1f5f9" font-size="12.5">有害サイト等の閲覧制限技術</text>
      <text x="445" y="79" fill="#94a3b8" font-size="9" text-anchor="middle">※名前が似てるので混同注意！</text>

      <!-- 右下：複数回答グラフ -->
      <rect x="306" y="96" width="278" height="70" rx="8" fill="#062e24" stroke="#00e699"/>
      <text x="445" y="116" fill="#00e699" font-size="13.5" font-weight="bold" text-anchor="middle">複数回答アンケート（合計100%超）</text>
      <text x="445" y="136" fill="#00e699" font-size="13" font-weight="bold" text-anchor="middle">○ 棒グラフ を使う！</text>
      <text x="445" y="154" fill="#ff4d6d" font-size="11.5" font-weight="bold" text-anchor="middle">× 円グラフ・帯グラフはNG（100%に収まらない）</text>
    </svg>`,
    points: [
      '同じ元記事AをコピペしたB・Cをいくつ読んでも<b>独立した裏付け（クロスチェック）にはならない</b>！必ず一次情報を当たる',
      '<b>フィルターバブル</b>（情報偏り現象）と<b>フィルタリング</b>（有害制限）は別物。合計100%超の<b>複数回答は棒グラフ</b>（円・帯はNG）'
    ],
    note: '大問2は知識＋現場読解のハイブリッド！ ここまで来たら次は第3弾 info_slides_q3.js（大問3・プログラミング）へ！'
  }
];
