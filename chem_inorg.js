/* chem_inorg.js — 化学 無機（単一データ設計 v1）
 * 事実（facts）を1件ずつ持ち、赤シート・逆引きカード・四択・混同ペア・ラボを chem.html 側で自動生成する。
 * 解説文はすべて自作。動画はタイムスタンプ付きリンクで案内するだけ（埋め込まない）。
 * 化学の内容は高校化学の標準的な扱いで検算済み。新しい事実を足すときも必ず検算すること。
 */
(function () {
  const T = s => s.split(':').reduce((a, b) => a * 60 + Number(b), 0);
  const VID = 'RYY97IS7R2M'; // のろうさぎ「共通テスト化学 無機化学」
  const yt = (t, label) => ({ label: '講義 ' + t + (label ? ' ' + label : ''), url: 'https://youtu.be/' + VID + '?t=' + T(t) });

  window.CHEM_MODULES = window.CHEM_MODULES || {};
  window.CHEM_MODULES.inorg = {
    unit: 'inorg',
    title: '無機',
    color: '#e8833a',
    video: { id: VID, title: '【1本で完全攻略】共通テスト化学 無機化学' },

    /* 章：授業の「3本柱（気体・沈殿・錯イオン）」＋工業的製法＋性質と保存 */
    chapters: [
      {
        id: 'inorg-01', shortTitle: '1.気体',
        title: '第1章：気体（製法・捕集・乾燥・検出）',
        summary: '製法は「どの反応の型か」で覚える。捕集法と乾燥剤は、水への溶けやすさと酸・塩基の相性で決まる。',
        yt: yt('1:37:06', '気体の製法と性質'),
        sections: [
          { heading: '製法は反応の型で分ける', body: '気体の製法はほぼ「弱酸・弱塩基の遊離」「揮発性酸の遊離」「酸化還元」「熱分解」のどれか。型が分かれば、反応物から生成物を自分で組み立てられる。', yt: yt('22:21', '八つの反応の種類') },
          { heading: '捕集法は2つの質問で決まる', body: '①水に溶けにくい？→水上置換。②溶けるなら空気（平均分子量 約29）より重い？→下方置換、軽い→上方置換。上方置換はほぼNH₃だけ。', yt: yt('1:44:23', '三つの捕集法') },
          { heading: '乾燥剤は「ケンカしない相手」を選ぶ', body: '酸性の乾燥剤（濃硫酸・十酸化四リン）は塩基性のNH₃に使えない。塩基性のソーダ石灰は酸性の気体に使えない。中性の塩化カルシウムもNH₃とは結びつくので不可。濃硫酸は酸化作用でH₂Sも駄目にする。', yt: yt('1:46:49', '乾燥剤の選び方') }
        ]
      },
      {
        id: 'inorg-02', shortTitle: '2.沈殿',
        title: '第2章：沈殿（陰イオン別・OH⁻とNH₃・H₂S・系統分析）',
        summary: '沈殿は「陰イオンごとに沈む陽イオン」を覚え、試薬を過剰にすると溶けるかどうかを錯イオンで説明する。',
        yt: yt('2:56:29', '沈殿をつくる組合せ'),
        sections: [
          { heading: '陰イオンから引く', body: 'Cl⁻ならAg⁺・Pb²⁺、SO₄²⁻ならBa²⁺・Ca²⁺・Pb²⁺、CrO₄²⁻ならAg⁺・Pb²⁺・Ba²⁺。陽イオンから覚えるより、試薬（陰イオン）から引く方が系統分析にそのまま使える。', yt: yt('2:57:05', '陰イオン別の沈殿') },
          { heading: 'H₂Sは液性で沈む相手が変わる', body: '酸性ではS²⁻が少ないので、溶解度積がとても小さいCuS・PbS・Ag₂Sなどだけが沈む。中性〜塩基性ではS²⁻が増えるので、ZnS・FeS・MnSなども沈む。', yt: yt('3:02:46', '硫化水素と溶解度積') },
          { heading: '系統分析は「先に落とすもの」の順番', body: 'HCl→（酸性で）H₂S→煮沸してHNO₃→NH₃過剰→（塩基性で）H₂S→(NH₄)₂CO₃→炎色反応。各段で「ここで落ちるのは誰か」を言えればよい。', yt: yt('3:11:34', '系統分析') }
        ]
      },
      {
        id: 'inorg-03', shortTitle: '3.錯イオン・色',
        title: '第3章：錯イオンとイオンの色・確認反応・炎色反応',
        summary: '錯イオンは「中心の金属イオン＋配位子」。配位数で形が決まる。色は覚えた方が早いが、確認反応は組み合わせで覚える。',
        yt: yt('2:42:21', '錯イオンとクロム・マンガン'),
        sections: [
          { heading: '配位数と形', body: 'Ag⁺は2配位で直線形、Zn²⁺は4配位で正四面体、Cu²⁺は4配位で正方形、Fe²⁺・Fe³⁺は6配位で正八面体。', yt: yt('2:51:01', '錯イオンとは') },
          { heading: '鉄イオンの確認反応', body: 'ヘキサシアニド鉄の塩は「価数が違う鉄どうし」で濃青色沈殿になる。Fe²⁺にはK₃[Fe(CN)₆]、Fe³⁺にはK₄[Fe(CN)₆]。Fe³⁺はKSCNで血赤色の溶液にもなる。', yt: yt('3:18:34', '確認反応と沈殿の色') },
          { heading: '炎色反応', body: 'Li赤、Na黄、K赤紫、Ca橙赤、Sr紅（深赤）、Ba黄緑、Cu青緑。Mgは炎色反応を示さない。', yt: yt('3:17:17', '炎色反応') }
        ]
      },
      {
        id: 'inorg-04', shortTitle: '4.工業的製法',
        title: '第4章：工業的製法（ここは暗記）',
        summary: '工業的製法は名前・原料・触媒・反応式のセットで覚える。安い原料から、効率よく、副産物を再利用する発想を押さえる。',
        yt: yt('3:24:15', '無機工業化学'),
        sections: [
          { heading: '触媒の3点セット', body: 'ハーバー・ボッシュ法は鉄（Fe₃O₄主体）、オストワルト法は白金、接触法は酸化バナジウム(V) V₂O₅。', yt: yt('3:24:41', '工業的製法の一覧') },
          { heading: '金属の製錬', body: 'Alは融点を下げる氷晶石を使った溶融塩電解、Feは溶鉱炉でCOによる還元、Cuは電解精錬（陽極が粗銅、陰極が純銅）。', yt: yt('2:14:42', 'アルミニウムの製錬') }
        ]
      },
      {
        id: 'inorg-05', shortTitle: '5.性質・保存',
        title: '第5章：単体・化合物の性質と試薬の保存',
        summary: '保存法・不動態・濃硫酸の性質は「なぜそうするか」が言えれば正誤問題で迷わない。',
        yt: yt('3:37:05', '試薬の保存と安全'),
        sections: [
          { heading: '保存法は「何と反応してしまうか」', body: 'Naは水・O₂と反応するので石油中、黄リンは空気中で自然発火するので水中、フッ化水素酸はガラスを溶かすのでポリエチレン容器、濃硝酸は光で分解するので褐色びん。', yt: yt('3:37:05', '試薬の保存と安全') },
          { heading: '濃硫酸の4つの性質', body: '不揮発性（揮発性の酸を追い出す）、吸湿性（乾燥剤）、脱水作用（スクロースが黒くなる）、熱濃硫酸の酸化作用（Cuも溶かす）。', yt: yt('1:05:02', '硫酸') }
        ]
      }
    ],

    /* 事実マスター
     * cat: gas | ppt | complex | color | flame | industry | prop
     * q: 本番と同じ向きの問い（現象・条件 → 答え）。逆引きカード／四択の問題文に使う
     * a: 答え（短く）。choices を作るときは同じ cat・pool の a から誤答を選ぶ
     * pool: 誤答を選ぶグループ（同じ pool の a どうしは紛らわしい選択肢になる）
 *   wrong: 手書きの誤答（任意）。あればこれを優先し、足りない分を同じ pool → 同じ cat の a から補う
     * eq: 反応式（任意）  color: 実色チップ {hex, name}（任意）  why: なぜそうなるか（任意）
     */
    facts: [
      /* ── 気体 ── */
      { id: 'g-cl2', ch: 'inorg-01', cat: 'gas', pool: 'gasname', q: '酸化マンガン(IV)に濃塩酸を加えて加熱すると発生する気体は？', a: 'Cl₂（塩素）', eq: 'MnO₂ + 4HCl → MnCl₂ + Cl₂ + 2H₂O', color: { hex: '#c9d94a', name: '黄緑色' }, why: 'MnO₂が酸化剤となり、Cl⁻を酸化してCl₂にする（酸化還元）。', yt: yt('43:55', '塩素の製法') },
      { id: 'g-cl2-wash', ch: 'inorg-01', cat: 'gas', pool: 'wash', q: 'MnO₂と濃塩酸で発生させたCl₂を、水→濃硫酸の順に通す。水のはたらきは？', a: 'HClを除く', why: '水はHClをよく溶かす。先に水でHClを除き、次に濃硫酸で水蒸気を除く。順番を逆にすると、水を通したあとの水蒸気が残る。', wrong: ['水蒸気を除く', 'O₂を除く', 'Cl₂を冷やして液化する'], yt: yt('43:55', '塩素の製法') },
      { id: 'g-cl2-bleach', ch: 'inorg-01', cat: 'gas', pool: 'gasname', q: 'さらし粉に塩酸を加えると、加熱しなくても発生する気体は？', a: 'Cl₂（塩素）', eq: 'CaCl(ClO)·H₂O + 2HCl → CaCl₂ + 2H₂O + Cl₂', why: 'ClO⁻（Clの酸化数+1）とCl⁻（−1）が反応して、Cl₂（0）になる。', yt: yt('43:55', '塩素の製法') },
      { id: 'g-hcl', ch: 'inorg-01', cat: 'gas', pool: 'gasname', q: '塩化ナトリウムに濃硫酸を加えて加熱すると発生する気体は？', a: 'HCl（塩化水素）', eq: 'NaCl + H₂SO₄ → NaHSO₄ + HCl', why: '不揮発性の濃硫酸が、揮発性のHClを追い出す（揮発性酸の遊離）。', yt: yt('47:34', 'ハロゲン化水素') },
      { id: 'g-nh3', ch: 'inorg-01', cat: 'gas', pool: 'gasname', q: '塩化アンモニウムと水酸化カルシウムを混ぜて加熱すると発生する気体は？', a: 'NH₃（アンモニア）', eq: '2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2H₂O + 2NH₃', why: '強塩基が弱塩基のNH₃を追い出す（弱塩基の遊離）。', yt: yt('1:12:13', 'アンモニアの性質と製法') },
      { id: 'g-nh3-tube', ch: 'inorg-01', cat: 'gas', pool: 'device', q: 'NH₄ClとCa(OH)₂の固体を試験管で加熱するとき、試験管の口を少し下げるのはなぜ？', a: '生じた水が加熱部に流れて試験管が割れるのを防ぐ', why: '固体どうしの加熱では水が生じる。口側で冷えた水滴が熱い底へ戻ると、急に冷えて割れる。', wrong: ['NH₃が空気より重く、下にたまるから', '試験管の底を炎に近づけるため', '固体が飛び出さないようにするため'], yt: yt('1:42:34', '発生装置の選び方') },
      { id: 'g-h2s', ch: 'inorg-01', cat: 'gas', pool: 'gasname', q: '硫化鉄(II)に希硫酸を加えると発生する、腐卵臭の気体は？', a: 'H₂S（硫化水素）', eq: 'FeS + H₂SO₄ → FeSO₄ + H₂S', why: '強酸が弱酸のH₂Sを追い出す（弱酸の遊離）。', yt: yt('1:02:00', '硫化水素') },
      { id: 'g-so2', ch: 'inorg-01', cat: 'gas', pool: 'gasname', q: '銅に熱濃硫酸を加えると発生する気体は？', a: 'SO₂（二酸化硫黄）', eq: 'Cu + 2H₂SO₄ → CuSO₄ + 2H₂O + SO₂', why: 'Cuは水素よりイオン化傾向が小さいので希硫酸には溶けない。熱濃硫酸の酸化作用で溶ける。', yt: yt('1:03:16', '二酸化硫黄') },
      { id: 'g-no', ch: 'inorg-01', cat: 'gas', pool: 'gasname', q: '銅に希硝酸を加えると発生する無色の気体は？', a: 'NO（一酸化窒素）', eq: '3Cu + 8HNO₃ → 3Cu(NO₃)₂ + 4H₂O + 2NO', why: '希硝酸ではNOまで還元される。NOは水に溶けにくいので水上置換。空気に触れると赤褐色のNO₂になる。', yt: yt('1:15:33', '一酸化窒素と二酸化窒素') },
      { id: 'g-no2', ch: 'inorg-01', cat: 'gas', pool: 'gasname', q: '銅に濃硝酸を加えると発生する赤褐色の気体は？', a: 'NO₂（二酸化窒素）', eq: 'Cu + 4HNO₃ → Cu(NO₃)₂ + 2H₂O + 2NO₂', color: { hex: '#a0482a', name: '赤褐色' }, why: '濃硝酸ではNO₂まで（還元の度合いが小さい）。水に溶けて空気より重いので下方置換。', yt: yt('1:15:33', '一酸化窒素と二酸化窒素') },
      { id: 'g-co2', ch: 'inorg-01', cat: 'gas', pool: 'gasname', q: '石灰石に希塩酸を加えると発生し、石灰水を白く濁らせる気体は？', a: 'CO₂（二酸化炭素）', eq: 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂', why: '強酸が弱酸のCO₂（炭酸）を追い出す（弱酸の遊離）。', yt: yt('1:25:51', '一酸化炭素と二酸化炭素') },
      { id: 'g-o2', ch: 'inorg-01', cat: 'gas', pool: 'gasname', q: '過酸化水素水に酸化マンガン(IV)を加えると発生する気体は？', a: 'O₂（酸素）', eq: '2H₂O₂ → 2H₂O + O₂', why: 'MnO₂は触媒（自分は変化しない）。Cl₂の製法ではMnO₂が酸化剤なので、役割の違いが狙われる。', yt: yt('1:37:36', '気体の製法') },
      { id: 'g-co', ch: 'inorg-01', cat: 'gas', pool: 'gasname', q: 'ギ酸に濃硫酸を加えて加熱すると発生する気体は？', a: 'CO（一酸化炭素）', eq: 'HCOOH → CO + H₂O', why: '濃硫酸の脱水作用。COは水に溶けにくいので水上置換。', yt: yt('1:25:51', '一酸化炭素と二酸化炭素') },
      { id: 'g-collect-up', ch: 'inorg-01', cat: 'gas', pool: 'collect', q: '水によく溶け、空気より軽い気体の捕集法は？（代表はNH₃）', a: '上方置換', why: 'NH₃の分子量17は空気の平均分子量約29より小さい。', wrong: ['下方置換', '水上置換', 'どの方法でもよい'], yt: yt('1:44:23', '三つの捕集法') },
      { id: 'g-collect-down', ch: 'inorg-01', cat: 'gas', pool: 'collect', q: 'Cl₂・HCl・H₂S・SO₂・NO₂・CO₂の捕集法は？', a: '下方置換', why: 'どれも水に溶け、空気より重い（分子量が29より大きい）。', wrong: ['上方置換', '水上置換', 'どの方法でもよい'], yt: yt('1:44:23', '三つの捕集法') },
      { id: 'g-collect-water', ch: 'inorg-01', cat: 'gas', pool: 'collect', q: 'H₂・O₂・N₂・NO・COの捕集法は？', a: '水上置換', why: '水に溶けにくい気体は、純度よく集められる水上置換が基本。', wrong: ['上方置換', '下方置換', 'どの方法でもよい'], yt: yt('1:44:23', '三つの捕集法') },
      { id: 'g-dry-nh3', ch: 'inorg-01', cat: 'gas', pool: 'dry', q: 'NH₃の乾燥に使える乾燥剤は？', a: 'ソーダ石灰（CaO＋NaOH）', why: '濃硫酸・十酸化四リンは酸性なのでNH₃と中和してしまう。塩化カルシウムはNH₃と結びつくので使えない。', wrong: ['濃硫酸', '十酸化四リン', '塩化カルシウム'], yt: yt('1:46:49', '乾燥剤の選び方') },
      { id: 'g-dry-h2s', ch: 'inorg-01', cat: 'gas', pool: 'dry', q: 'H₂Sの乾燥に濃硫酸が使えないのはなぜ？', a: '濃硫酸がH₂Sを酸化してしまうから', why: 'H₂Sは還元性が強い。酸性どうしでも、酸化還元が起きると使えない。', wrong: ['濃硫酸がH₂Sと中和するから', '濃硫酸が水を出してしまうから', 'H₂Sが濃硫酸を還元して水素を出すから'], yt: yt('1:46:49', '乾燥剤の選び方') },
      { id: 'g-test-nh3hcl', ch: 'inorg-01', cat: 'gas', pool: 'test', q: '濃塩酸をつけたガラス棒を近づけると白煙を生じる気体は？', a: 'NH₃', eq: 'NH₃ + HCl → NH₄Cl', why: '気体どうしが中和して、NH₄Clの固体の細かい粒（白煙）ができる。', wrong: ['HCl', 'Cl₂', 'CO₂'], yt: yt('1:49:28', '気体の性質と検出法') },
      { id: 'g-test-ki', ch: 'inorg-01', cat: 'gas', pool: 'test', q: '湿ったヨウ化カリウムデンプン紙を青紫色に変える代表的な気体は？', a: 'Cl₂（またはO₃）', why: '酸化力の強い気体がI⁻をI₂に酸化し、I₂がデンプンと反応して青紫色になる。', wrong: ['NH₃', 'CO₂', 'H₂S'], yt: yt('1:49:28', '気体の性質と検出法') },

      /* ── 沈殿 ── */
      { id: 'p-agcl', ch: 'inorg-02', cat: 'ppt', pool: 'pptname', q: 'Ag⁺を含む水溶液に希塩酸を加えると生じる白色沈殿は？', a: 'AgCl', color: { hex: '#f4f4f0', name: '白色' }, why: 'AgClはアンモニア水に溶ける（[Ag(NH₃)₂]⁺）。光で分解して黒っぽくなる（感光性）。', yt: yt('2:57:05', '陰イオン別の沈殿') },
      { id: 'p-pbcl2', ch: 'inorg-02', cat: 'ppt', pool: 'pptname', q: 'Pb²⁺に希塩酸を加えると生じ、熱水に溶ける白色沈殿は？', a: 'PbCl₂', color: { hex: '#f4f4f0', name: '白色' }, why: 'AgClとの区別は「熱水に溶けるのがPbCl₂、アンモニア水に溶けるのがAgCl」。', yt: yt('2:57:05', '陰イオン別の沈殿') },
      { id: 'p-baso4', ch: 'inorg-02', cat: 'ppt', pool: 'pptname', q: 'Ba²⁺に希硫酸を加えると生じる白色沈殿は？（X線の造影剤にも使う）', a: 'BaSO₄', color: { hex: '#f4f4f0', name: '白色' }, why: '水にも酸にもほとんど溶けないので、飲んでも体に吸収されにくい。', yt: yt('2:07:58', '硫酸バリウム') },
      { id: 'p-pbso4', ch: 'inorg-02', cat: 'ppt', pool: 'pptname', q: 'SO₄²⁻で沈殿する陽イオンの組として正しいのは？', a: 'Ba²⁺・Ca²⁺・Pb²⁺', why: '「硫酸塩で沈むのはBa・Ca・Pb」。Ag⁺やCu²⁺の硫酸塩は水に溶ける。', yt: yt('2:57:05', '陰イオン別の沈殿') },
      { id: 'p-caco3', ch: 'inorg-02', cat: 'ppt', pool: 'pptname', q: '石灰水にCO₂を通すと生じる白色沈殿は？', a: 'CaCO₃', eq: 'Ca(OH)₂ + CO₂ → CaCO₃ + H₂O', color: { hex: '#f4f4f0', name: '白色' }, why: 'さらにCO₂を通し続けると、Ca(HCO₃)₂となって溶け、白濁が消える。', yt: yt('2:05:45', 'カルシウム化合物のサイクル') },
      { id: 'p-caco3-redissolve', ch: 'inorg-02', cat: 'ppt', pool: 'pptname', q: '石灰水にCO₂を通し続けて白濁が消えたとき、溶けている物質は？', a: 'Ca(HCO₃)₂', eq: 'CaCO₃ + H₂O + CO₂ → Ca(HCO₃)₂', why: '加熱するとCO₂が抜けて、再びCaCO₃の白濁が生じる（鍾乳洞の仕組み）。', yt: yt('2:05:45', 'カルシウム化合物のサイクル') },
      { id: 'p-ag2cro4', ch: 'inorg-02', cat: 'ppt', pool: 'pptcolor', q: 'Ag⁺にクロム酸カリウム水溶液を加えると生じる沈殿の色は？', a: '赤褐色（Ag₂CrO₄）', color: { hex: '#8e3b22', name: '赤褐色' }, why: 'CrO₄²⁻の沈殿はPbCrO₄・BaCrO₄が黄色、Ag₂CrO₄だけ赤褐色。', yt: yt('2:57:05', '陰イオン別の沈殿') },
      { id: 'p-pbcro4', ch: 'inorg-02', cat: 'ppt', pool: 'pptcolor', q: 'Pb²⁺にクロム酸カリウム水溶液を加えると生じる沈殿の色は？', a: '黄色（PbCrO₄）', color: { hex: '#f2c81b', name: '黄色' }, why: 'BaCrO₄も黄色。Pb²⁺の確認に使う。', yt: yt('2:57:05', '陰イオン別の沈殿') },
      { id: 'p-cus', ch: 'inorg-02', cat: 'ppt', pool: 'pptcolor', q: 'Cu²⁺を含む酸性の水溶液にH₂Sを通すと生じる沈殿の色は？', a: '黒色（CuS）', color: { hex: '#1c1c1c', name: '黒色' }, why: '溶解度積がとても小さいので、S²⁻が少ない酸性でも沈殿する。', yt: yt('3:02:46', '硫化水素と溶解度積') },
      { id: 'p-cds', ch: 'inorg-02', cat: 'ppt', pool: 'pptcolor', q: 'Cd²⁺にH₂Sを通すと生じる沈殿の色は？', a: '黄色（CdS）', color: { hex: '#f2c81b', name: '黄色' }, why: '硫化物はほとんど黒色。例外の黄色CdS、白色ZnS、淡赤色MnSを覚える。', yt: yt('3:02:46', '硫化水素と溶解度積') },
      { id: 'p-zns', ch: 'inorg-02', cat: 'ppt', pool: 'pptcolor', q: 'Zn²⁺を含む中性〜塩基性の水溶液にH₂Sを通すと生じる沈殿の色は？', a: '白色（ZnS）', color: { hex: '#f4f4f0', name: '白色' }, why: 'ZnSは酸性では沈殿しない。中性〜塩基性でS²⁻が増えると沈殿する。', yt: yt('3:02:46', '硫化水素と溶解度積') },
      { id: 'p-mns', ch: 'inorg-02', cat: 'ppt', pool: 'pptcolor', q: 'Mn²⁺を含む塩基性の水溶液にH₂Sを通すと生じる沈殿の色は？', a: '淡赤色（MnS）', color: { hex: '#e8b4b0', name: '淡赤色' }, why: '硫化物の数少ない「黒くない」例外。', yt: yt('3:02:46', '硫化水素と溶解度積') },
      { id: 'p-h2s-acid', ch: 'inorg-02', cat: 'ppt', pool: 'h2s', q: '酸性の水溶液にH₂Sを通したとき沈殿する組は？', a: 'Cu²⁺・Pb²⁺・Ag⁺など（ZnやFeは沈まない）', why: '酸性ではH⁺が多く、H₂S ⇄ 2H⁺ + S²⁻ が左に寄ってS²⁻が少ない。溶解度積の小さい硫化物だけが沈殿する。', wrong: ['Zn²⁺・Fe²⁺・Mn²⁺', 'Ca²⁺・Ba²⁺・Na⁺', 'Al³⁺・Fe³⁺'], yt: yt('3:02:46', '硫化水素と溶解度積') },
      { id: 'p-cuoh2', ch: 'inorg-02', cat: 'ppt', pool: 'pptcolor', q: 'Cu²⁺に少量のNaOH水溶液（またはアンモニア水）を加えると生じる沈殿の色は？', a: '青白色（Cu(OH)₂）', color: { hex: '#8fc3e6', name: '青白色' }, why: 'アンモニア水を過剰に加えると、[Cu(NH₃)₄]²⁺となって溶け、深青色の溶液になる。', yt: yt('2:59:36', '水酸化物イオン・アンモニア') },
      { id: 'p-feoh2', ch: 'inorg-02', cat: 'ppt', pool: 'pptcolor', q: 'Fe²⁺に少量のNaOH水溶液を加えると生じる沈殿の色は？', a: '緑白色（Fe(OH)₂）', color: { hex: '#c9dcc0', name: '緑白色' }, why: 'Fe²⁺は淡緑色、その水酸化物は緑白色。空気中で酸化されて赤褐色に変わっていく。', yt: yt('2:59:36', '水酸化物イオン・アンモニア') },
      { id: 'p-feoh3', ch: 'inorg-02', cat: 'ppt', pool: 'pptcolor', q: 'Fe³⁺に少量のNaOH水溶液を加えると生じる沈殿の色は？', a: '赤褐色（水酸化鉄(III)）', color: { hex: '#9a4a24', name: '赤褐色' }, why: '組成は一定でないが、教科書ではFe(OH)₃と書くことが多い。NaOHを過剰に加えても溶けない。', yt: yt('2:59:36', '水酸化物イオン・アンモニア') },
      { id: 'p-ag2o', ch: 'inorg-02', cat: 'ppt', pool: 'pptcolor', q: 'Ag⁺に少量のNaOH水溶液を加えると生じる沈殿の色は？', a: '褐色（Ag₂O）', color: { hex: '#6b4a2e', name: '褐色' }, eq: '2Ag⁺ + 2OH⁻ → Ag₂O + H₂O', why: 'AgOHは不安定で、すぐに酸化銀Ag₂Oになる。アンモニア水を過剰に加えると[Ag(NH₃)₂]⁺で溶ける。', yt: yt('2:59:36', '水酸化物イオン・アンモニア') },
      { id: 'p-amph-naoh', ch: 'inorg-02', cat: 'ppt', pool: 'excess', q: 'NaOH水溶液を過剰に加えると、いったん生じた水酸化物の沈殿が溶けるのは？', a: 'Al³⁺・Zn²⁺・Pb²⁺・Sn²⁺（両性金属）', why: '両性水酸化物は強塩基とも反応し、[Al(OH)₄]⁻、[Zn(OH)₄]²⁻などのヒドロキシド錯イオンになって溶ける。', wrong: ['Ag⁺・Cu²⁺・Zn²⁺（Ni²⁺も）', 'Fe³⁺・Cu²⁺', 'Ca²⁺・Ba²⁺'], yt: yt('2:22:43', '両性金属のイオンと試薬') },
      { id: 'p-nh3-excess', ch: 'inorg-02', cat: 'ppt', pool: 'excess', q: 'アンモニア水を過剰に加えると、いったん生じた沈殿が溶けるのは？', a: 'Ag⁺・Cu²⁺・Zn²⁺（Ni²⁺も）', why: 'アンミン錯イオンをつくる金属。Al³⁺・Fe³⁺はアンモニア水を過剰にしても溶けない。', wrong: ['Al³⁺・Zn²⁺・Pb²⁺・Sn²⁺（両性金属）', 'Al³⁺・Fe³⁺', 'Ca²⁺・Ba²⁺'], yt: yt('2:59:36', '水酸化物イオン・アンモニア') },
      { id: 'p-zn-both', ch: 'inorg-02', cat: 'ppt', pool: 'excess', q: 'NaOH過剰にもアンモニア水過剰にも溶ける水酸化物をつくるイオンは？', a: 'Zn²⁺', why: '両性金属でもあり、アンミン錯イオンもつくる。Zn²⁺とAl³⁺はアンモニア水過剰で区別できる（Alは溶けない）。', wrong: ['Al³⁺', 'Cu²⁺', 'Fe³⁺'], yt: yt('2:22:43', '両性金属のイオンと試薬') },

      /* ── 錯イオン・イオンの色・確認反応・炎色 ── */
      { id: 'c-cunh3', ch: 'inorg-03', cat: 'complex', pool: 'cxcolor', q: '[Cu(NH₃)₄]²⁺の水溶液の色は？', a: '深青色', color: { hex: '#1f3fae', name: '深青色' }, why: 'Cu²⁺の水溶液（青色）より濃い青になる。形は正方形。', wrong: ['無色', '淡緑色', '黄褐色'], yt: yt('2:51:01', '錯イオンとは') },
      { id: 'c-agnh3', ch: 'inorg-03', cat: 'complex', pool: 'cxshape', q: '[Ag(NH₃)₂]⁺の形は？', a: '直線形', why: 'Ag⁺は配位数2。', yt: yt('2:51:01', '錯イオンとは') },
      { id: 'c-znnh3', ch: 'inorg-03', cat: 'complex', pool: 'cxshape', q: '[Zn(NH₃)₄]²⁺の形は？', a: '正四面体形', why: 'Zn²⁺は配位数4で正四面体。同じ配位数4でもCu²⁺は正方形。', yt: yt('2:51:01', '錯イオンとは') },
      { id: 'c-cunh3-shape', ch: 'inorg-03', cat: 'complex', pool: 'cxshape', q: '[Cu(NH₃)₄]²⁺の形は？', a: '正方形', why: '配位数4でもZnは正四面体、Cuは正方形。ここが混同ポイント。', yt: yt('2:51:01', '錯イオンとは') },
      { id: 'c-fecn', ch: 'inorg-03', cat: 'complex', pool: 'cxshape', q: '[Fe(CN)₆]⁴⁻・[Fe(CN)₆]³⁻の形は？', a: '正八面体形', why: '配位数6は正八面体。', yt: yt('2:51:01', '錯イオンとは') },
      { id: 'c-name', ch: 'inorg-03', cat: 'complex', pool: 'cxname', q: '[Zn(OH)₄]²⁻の名称は？', a: 'テトラヒドロキシド亜鉛(II)酸イオン', why: '配位子の数（テトラ）→配位子名（ヒドロキシド）→中心金属（亜鉛）→価数→陰イオンなので「酸イオン」。', wrong: ['テトラアンミン亜鉛(II)イオン', 'テトラヒドロキシド亜鉛(II)イオン', 'ヘキサヒドロキシド亜鉛(II)酸イオン'], yt: yt('2:51:01', '錯イオンとは') },
      { id: 'i-cu', ch: 'inorg-03', cat: 'color', pool: 'ioncolor', q: 'Cu²⁺の水溶液の色は？', a: '青色', color: { hex: '#3f8fd6', name: '青色' }, yt: yt('3:18:34', '確認反応と沈殿の色') },
      { id: 'i-fe2', ch: 'inorg-03', cat: 'color', pool: 'ioncolor', q: 'Fe²⁺の水溶液の色は？', a: '淡緑色', color: { hex: '#bfe0b0', name: '淡緑色' }, yt: yt('3:18:34', '確認反応と沈殿の色') },
      { id: 'i-fe3', ch: 'inorg-03', cat: 'color', pool: 'ioncolor', q: 'Fe³⁺の水溶液の色は？', a: '黄褐色', color: { hex: '#c99a3a', name: '黄褐色' }, yt: yt('3:18:34', '確認反応と沈殿の色') },
      { id: 'i-mno4', ch: 'inorg-03', cat: 'color', pool: 'ioncolor', q: 'MnO₄⁻の水溶液の色は？', a: '赤紫色', color: { hex: '#8a1f6b', name: '赤紫色' }, why: '酸性で還元されるとMn²⁺（淡桃色でほぼ無色）になり、色が消える。滴定の終点の目印になる。', yt: yt('2:45:12', '過マンガン酸カリウム') },
      { id: 'i-cr2o7', ch: 'inorg-03', cat: 'color', pool: 'ioncolor', q: 'Cr₂O₇²⁻の水溶液の色は？', a: '赤橙色', color: { hex: '#e0601f', name: '赤橙色' }, why: '塩基性にするとCrO₄²⁻（黄色）、酸性に戻すとCr₂O₇²⁻（赤橙色）。2CrO₄²⁻ + 2H⁺ ⇄ Cr₂O₇²⁻ + H₂O', yt: yt('2:42:42', 'クロム') },
      { id: 'i-cro4', ch: 'inorg-03', cat: 'color', pool: 'ioncolor', q: 'CrO₄²⁻の水溶液の色は？', a: '黄色', color: { hex: '#f2c81b', name: '黄色' }, yt: yt('2:42:42', 'クロム') },
      { id: 'i-ni', ch: 'inorg-03', cat: 'color', pool: 'ioncolor', q: 'Ni²⁺の水溶液の色は？', a: '緑色', color: { hex: '#4fa05a', name: '緑色' }, yt: yt('2:47:46', 'ニッケル') },
      { id: 't-fe2', ch: 'inorg-03', cat: 'complex', pool: 'fetest', q: 'Fe²⁺を含む水溶液に加えると濃青色沈殿を生じる試薬は？', a: 'K₃[Fe(CN)₆]（ヘキサシアニド鉄(III)酸カリウム）', color: { hex: '#1b3f8b', name: '濃青色' }, why: '「価数が違う鉄どうし」で濃青色。Fe²⁺には3価の鉄の錯塩。', wrong: ['K₄[Fe(CN)₆]（ヘキサシアニド鉄(II)酸カリウム）', 'KSCN（チオシアン酸カリウム）', 'K₂CrO₄（クロム酸カリウム）'], yt: yt('3:18:34', '確認反応と沈殿の色') },
      { id: 't-fe3', ch: 'inorg-03', cat: 'complex', pool: 'fetest', q: 'Fe³⁺を含む水溶液に加えると濃青色沈殿を生じる試薬は？', a: 'K₄[Fe(CN)₆]（ヘキサシアニド鉄(II)酸カリウム）', color: { hex: '#1b3f8b', name: '濃青色' }, why: 'Fe³⁺には2価の鉄の錯塩。', wrong: ['K₃[Fe(CN)₆]（ヘキサシアニド鉄(III)酸カリウム）', 'K₂CrO₄（クロム酸カリウム）', 'NH₃水'], yt: yt('3:18:34', '確認反応と沈殿の色') },
      { id: 't-scn', ch: 'inorg-03', cat: 'complex', pool: 'fetest', q: 'Fe³⁺を含む水溶液に加えると血赤色の溶液になる試薬は？', a: 'KSCN（チオシアン酸カリウム）', color: { hex: '#9b111e', name: '血赤色' }, why: '沈殿ではなく溶液の色が変わる点に注意。Fe²⁺では変化しない。', wrong: ['K₃[Fe(CN)₆]（ヘキサシアニド鉄(III)酸カリウム）', 'K₄[Fe(CN)₆]（ヘキサシアニド鉄(II)酸カリウム）', 'K₂CrO₄（クロム酸カリウム）'], yt: yt('3:18:34', '確認反応と沈殿の色') },
      { id: 'f-li', ch: 'inorg-03', cat: 'flame', pool: 'flame', q: '炎色反応で赤色を示す元素は？', a: 'Li', color: { hex: '#d7263d', name: '赤' }, yt: yt('3:17:17', '炎色反応') },
      { id: 'f-na', ch: 'inorg-03', cat: 'flame', pool: 'flame', q: '炎色反応で黄色を示す元素は？', a: 'Na', color: { hex: '#ffc914', name: '黄' }, yt: yt('3:17:17', '炎色反応') },
      { id: 'f-k', ch: 'inorg-03', cat: 'flame', pool: 'flame', q: '炎色反応で赤紫色を示す元素は？', a: 'K', color: { hex: '#a23b9c', name: '赤紫' }, yt: yt('3:17:17', '炎色反応') },
      { id: 'f-ca', ch: 'inorg-03', cat: 'flame', pool: 'flame', q: '炎色反応で橙赤色を示す元素は？', a: 'Ca', color: { hex: '#ef6a2c', name: '橙赤' }, yt: yt('3:17:17', '炎色反応') },
      { id: 'f-sr', ch: 'inorg-03', cat: 'flame', pool: 'flame', q: '炎色反応で紅色（深赤色）を示す元素は？', a: 'Sr', color: { hex: '#b5122e', name: '紅' }, yt: yt('3:17:17', '炎色反応') },
      { id: 'f-ba', ch: 'inorg-03', cat: 'flame', pool: 'flame', q: '炎色反応で黄緑色を示す元素は？', a: 'Ba', color: { hex: '#9ccc3c', name: '黄緑' }, yt: yt('3:17:17', '炎色反応') },
      { id: 'f-cu', ch: 'inorg-03', cat: 'flame', pool: 'flame', q: '炎色反応で青緑色を示す元素は？', a: 'Cu', color: { hex: '#1fa38a', name: '青緑' }, yt: yt('3:17:17', '炎色反応') },
      { id: 'f-mg', ch: 'inorg-03', cat: 'flame', pool: 'flame2', q: '2族元素のうち、炎色反応を示さないのは？', a: 'Be・Mg', why: '同じ2族でもCa・Sr・Baは炎色反応を示す。正誤問題の定番。', wrong: ['Ca・Sr', 'Ba・Ra', 'Ca・Ba'], yt: yt('2:02:55', '二族元素の全体像') },

      /* ── 工業的製法 ── */
      { id: 'm-haber', ch: 'inorg-04', cat: 'industry', pool: 'process', q: 'N₂とH₂から鉄を主成分とする触媒でNH₃をつくる工業的製法は？', a: 'ハーバー・ボッシュ法', eq: 'N₂ + 3H₂ ⇄ 2NH₃', why: '発熱反応で、気体の分子数が減る。平衡だけ考えると低温・高圧が有利だが、低温では遅いので、触媒を使い適度な高温・高圧で行う。', yt: yt('3:30:02', 'ハーバー・ボッシュ法の条件') },
      { id: 'm-ostwald', ch: 'inorg-04', cat: 'industry', pool: 'process', q: 'NH₃を白金触媒で酸化し、HNO₃をつくる工業的製法は？', a: 'オストワルト法', eq: '4NH₃ + 5O₂ → 4NO + 6H₂O ／ 2NO + O₂ → 2NO₂ ／ 3NO₂ + H₂O → 2HNO₃ + NO（全体 NH₃ + 2O₂ → HNO₃ + H₂O）', why: '最後の段で生じたNOは回収して再利用する。全体の式から「NH₃ 1 molでHNO₃ 1 mol」と量的関係を出せる。', yt: yt('1:16:56', 'オストワルト法') },
      { id: 'm-contact', ch: 'inorg-04', cat: 'industry', pool: 'process', q: 'SO₂をV₂O₅触媒でSO₃に酸化し、硫酸をつくる工業的製法は？', a: '接触法', eq: '2SO₂ + O₂ → 2SO₃ ／ SO₃ + H₂O → H₂SO₄', why: 'SO₃を直接水に吸収させると、発熱で霧ができて吸収しにくい。そこで濃硫酸に吸収させて発煙硫酸とし、希硫酸で薄める。', yt: yt('1:05:02', '接触法') },
      { id: 'm-solvay', ch: 'inorg-04', cat: 'industry', pool: 'process', q: 'NaClの飽和水溶液にNH₃とCO₂を吹き込み、NaHCO₃を沈殿させてNa₂CO₃をつくる工業的製法は？', a: 'アンモニアソーダ法（ソルベー法）', eq: 'NaCl + H₂O + NH₃ + CO₂ → NaHCO₃ + NH₄Cl ／ 2NaHCO₃ → Na₂CO₃ + H₂O + CO₂（全体 2NaCl + CaCO₃ → Na₂CO₃ + CaCl₂）', why: 'NaHCO₃は比較的溶けにくいので沈殿する。CO₂とNH₃は回収して再利用する。', yt: yt('3:32:23', 'アンモニアソーダ法の工程') },
      { id: 'm-ionex', ch: 'inorg-04', cat: 'industry', pool: 'process', q: 'NaCl水溶液を陽イオン交換膜で仕切って電気分解し、NaOHをつくる方法は？', a: 'イオン交換膜法', eq: '陽極 2Cl⁻ → Cl₂ + 2e⁻ ／ 陰極 2H₂O + 2e⁻ → H₂ + 2OH⁻', why: '膜はNa⁺だけを陰極側へ通す。陰極側にNa⁺とOH⁻がたまり、NaOHが得られる。', yt: yt('3:34:51', 'イオン交換膜法') },
      { id: 'm-al', ch: 'inorg-04', cat: 'industry', pool: 'metal', q: 'Alの製錬で、Al₂O₃に氷晶石を加えて溶融塩電解するのはなぜ？', a: 'Al₂O₃の融点を下げるため', why: 'Al₂O₃の融点は約2000℃と高い。氷晶石Na₃AlF₆に溶かすと約1000℃で電解できる。水溶液を電解しても、Alよりイオン化傾向の小さいH₂が出るだけ。', wrong: ['Al₂O₃を還元するため', '電気を流れにくくするため', 'Alを酸化から守るため'], yt: yt('2:14:42', 'アルミニウムの製錬') },
      { id: 'm-al-anode', ch: 'inorg-04', cat: 'industry', pool: 'metal', q: 'Alの溶融塩電解で、炭素の陽極が消耗するのはなぜ？', a: '陽極で生じたO₂（O²⁻）と炭素が反応してCO・CO₂になるから', why: 'C + O²⁻ → CO + 2e⁻、C + 2O²⁻ → CO₂ + 4e⁻。', wrong: ['陽極でAlが析出して重くなるから', '陽極にNaが析出するから', '炭素が電解液に溶け出すから'], yt: yt('2:14:42', 'アルミニウムの製錬') },
      { id: 'm-fe', ch: 'inorg-04', cat: 'industry', pool: 'metal', q: '溶鉱炉で鉄鉱石（Fe₂O₃など）を還元する主な物質は？', a: 'CO（コークスから生じる）', eq: 'Fe₂O₃ + 3CO → 2Fe + 3CO₂', why: '溶鉱炉で得られる銑鉄は炭素を約4％含み、もろい。転炉で酸素を吹き込み炭素を減らすと鋼になる。', wrong: ['H₂', 'C（コークスそのものだけ）', 'Al'], yt: yt('2:29:32', '鉄の製錬') },
      { id: 'm-cu', ch: 'inorg-04', cat: 'industry', pool: 'metal', q: '銅の電解精錬で、陽極と陰極に使うものは？', a: '陽極が粗銅、陰極が純銅', why: '陽極ではCuより酸化されやすいZn・Feなどもイオンとして溶けるが、陰極ではCu²⁺だけが析出する。Cuより酸化されにくいAg・Auは陽極泥として下に沈む。', wrong: ['陽極が純銅、陰極が粗銅', '両極とも粗銅', '陽極が白金、陰極が粗銅'], yt: yt('2:35:09', '銅の製錬') },

      /* ── 性質・保存 ── */
      { id: 'r-na', ch: 'inorg-05', cat: 'prop', pool: 'store', q: 'ナトリウムの単体の保存方法は？', a: '石油（灯油）中', why: '水とも空気中のO₂とも激しく反応するため。', wrong: ['水中', '褐色びん', 'ポリエチレン容器'], yt: yt('3:37:05', '試薬の保存と安全') },
      { id: 'r-p4', ch: 'inorg-05', cat: 'prop', pool: 'store', q: '黄リンの保存方法は？', a: '水中', why: '空気中で自然発火する。水とは反応しない。赤リンは自然発火しない。', wrong: ['石油中', '空気中', '褐色びん'], yt: yt('1:18:59', '黄リンと赤リン') },
      { id: 'r-hf', ch: 'inorg-05', cat: 'prop', pool: 'store', q: 'フッ化水素酸の保存容器は？', a: 'ポリエチレン容器', eq: 'SiO₂ + 6HF → H₂SiF₆ + 2H₂O', why: 'ガラスの主成分SiO₂を溶かすため、ガラスびんには入れられない。', wrong: ['ガラスびん', '褐色ガラスびん', '金属缶'], yt: yt('47:34', 'ハロゲン化水素') },
      { id: 'r-hno3', ch: 'inorg-05', cat: 'prop', pool: 'store', q: '濃硝酸の保存方法は？', a: '褐色びんに入れ冷暗所', why: '光や熱で分解してNO₂を生じるため。', wrong: ['石油中', '水中', 'ポリエチレン容器のみ（光は関係ない）'], yt: yt('3:37:05', '試薬の保存と安全') },
      { id: 'r-passive', ch: 'inorg-05', cat: 'prop', pool: 'passive', q: '濃硝酸に入れても、表面に緻密な酸化被膜ができて溶けない（不動態）金属は？', a: 'Fe・Al・Ni', why: '内部が守られる。希硝酸には溶ける点に注意。', wrong: ['Cu・Ag・Hg', 'Zn・Sn・Pb', 'Na・K・Ca'], yt: yt('2:13:35', 'アルミニウムの単体') },
      { id: 'r-hf-acid', ch: 'inorg-05', cat: 'prop', pool: 'halogen', q: 'ハロゲン化水素のうち、水溶液が弱酸なのは？', a: 'HF', why: 'HFは水素結合が強く、電離しにくい。沸点もハロゲン化水素の中で最も高い。HCl・HBr・HIは強酸。', wrong: ['HCl', 'HBr', 'HI'], yt: yt('47:34', 'ハロゲン化水素') },
      { id: 'r-hal-ox', ch: 'inorg-05', cat: 'prop', pool: 'halogen', q: 'ハロゲン単体の酸化力の大小として正しいのは？', a: 'F₂ ＞ Cl₂ ＞ Br₂ ＞ I₂', why: '原子番号が小さいほど電子を受け取りやすい。だから2KBr + Cl₂ → 2KCl + Br₂は起こるが、逆は起こらない。', wrong: ['I₂ ＞ Br₂ ＞ Cl₂ ＞ F₂', 'Cl₂ ＞ F₂ ＞ Br₂ ＞ I₂', 'F₂ ＞ I₂ ＞ Br₂ ＞ Cl₂'], yt: yt('41:54', 'ハロゲンの単体') },
      { id: 'r-h2so4', ch: 'inorg-05', cat: 'prop', pool: 'h2so4', q: 'スクロースに濃硫酸をかけると黒くなる。濃硫酸のどの性質による？', a: '脱水作用', why: '有機物からH₂Oの形でHとOを奪い、炭素が残る。吸湿性（水を吸う）と区別する。', wrong: ['吸湿性', '不揮発性', '強い酸性'], yt: yt('1:05:02', '硫酸') },
      { id: 'r-h2so4-dilute', ch: 'inorg-05', cat: 'prop', pool: 'h2so4', q: '濃硫酸を薄めるときの正しい操作は？', a: '水をかき混ぜながら、濃硫酸を少しずつ加える', why: '溶解熱が大きい。濃硫酸に水を加えると、水が一気に沸騰して濃硫酸が飛び散る。', wrong: ['濃硫酸をかき混ぜながら、水を少しずつ加える', '水と濃硫酸を同時に一気に混ぜる', '濃硫酸を加熱してから水を加える'], yt: yt('3:37:05', '試薬の保存と安全') }
    ],

    /* 混同キラー：2択で高速に仕分ける。left/right は facts の id */
    confusables: [
      { id: 'cf-fe-test', title: 'Fe²⁺とFe³⁺の確認試薬', left: 't-fe2', right: 't-fe3', point: '「価数が違う鉄どうし」で濃青色' },
      { id: 'cf-fe-ion', title: 'Fe²⁺とFe³⁺の水溶液の色', left: 'i-fe2', right: 'i-fe3', point: '2価は淡緑、3価は黄褐' },
      { id: 'cf-fe-oh', title: '鉄の水酸化物の色', left: 'p-feoh2', right: 'p-feoh3', point: '2価は緑白、3価は赤褐' },
      { id: 'cf-excess', title: 'NaOH過剰とNH₃過剰で溶ける金属', left: 'p-amph-naoh', right: 'p-nh3-excess', point: 'Znは両方に溶ける。Alは NaOH だけ、Cu・Ag は NH₃ だけ' },
      { id: 'cf-cl', title: 'AgClとPbCl₂の見分け', left: 'p-agcl', right: 'p-pbcl2', point: 'アンモニア水に溶けるならAgCl、熱水に溶けるならPbCl₂' },
      { id: 'cf-cro4', title: 'クロム酸塩の沈殿の色', left: 'p-ag2cro4', right: 'p-pbcro4', point: 'Agだけ赤褐、Pb・Baは黄' },
      { id: 'cf-shape4', title: '配位数4の形', left: 'c-znnh3', right: 'c-cunh3-shape', point: 'Znは正四面体、Cuは正方形' },
      { id: 'cf-mno2', title: 'MnO₂の役割', left: 'g-cl2', right: 'g-o2', point: 'Cl₂の製法では酸化剤、O₂の製法では触媒' },
      { id: 'cf-cuhno3', title: '銅と硝酸', left: 'g-no', right: 'g-no2', point: '希硝酸はNO（無色）、濃硝酸はNO₂（赤褐）' },
      { id: 'cf-flame-red', title: '赤っぽい炎色', left: 'f-li', right: 'f-sr', point: 'Liは赤、Srは紅（深赤）、Caは橙赤' },
      { id: 'cf-h2so4', title: '濃硫酸の性質', left: 'r-h2so4', right: 'g-hcl', point: '黒くするのは脱水作用、HClを追い出すのは不揮発性' }
    ],

    /* ラボ：金属イオンの系統分離（簡易版。試薬ボタン→沈殿の色→次の分岐）
     subtests: 同じ色の沈殿を見分けるための追加の確認（そのイオンがあるときだけ表示） */
    lab: {
      id: 'lab-sep',
      title: '系統分離ラボ',
      ions: ['Ag⁺', 'Pb²⁺', 'Cu²⁺', 'Fe³⁺', 'Al³⁺', 'Zn²⁺', 'Ca²⁺', 'Na⁺'],
      yt: yt('3:11:34', '系統分析'),
      steps: [
        { id: 's1', reagent: '希塩酸（HCl）', precipitate: [{ ion: 'Ag⁺', solid: 'AgCl', color: '#f4f4f0', colorName: '白' }, { ion: 'Pb²⁺', solid: 'PbCl₂', color: '#f4f4f0', colorName: '白' }], subtests: [{ ion: 'Pb²⁺', text: '沈殿に熱水を加えると、溶ける部分があった（PbCl₂）' }, { ion: 'Ag⁺', text: '沈殿にアンモニア水を加えると、溶ける部分があった（AgCl → [Ag(NH₃)₂]⁺）' }], why: 'Cl⁻で沈むのはAg⁺とPb²⁺。PbCl₂は少し水に溶けるので、Pb²⁺の一部はろ液に残ることがある。', next: 'ろ液へ' },
        { id: 's2', reagent: '酸性のまま H₂S を通じる', precipitate: [{ ion: 'Cu²⁺', solid: 'CuS', color: '#1c1c1c', colorName: '黒' }], why: '酸性ではS²⁻が少なく、溶解度積がとても小さいCuSだけが沈む（残ったPb²⁺もPbSとして沈む）。', next: 'ろ液を煮沸してH₂Sを追い出し、希硝酸を加える' },
        { id: 's3', reagent: '煮沸・希硝酸のあと、アンモニア水を過剰に', precipitate: [{ ion: 'Fe³⁺', solid: '水酸化鉄(III)', color: '#9a4a24', colorName: '赤褐' }, { ion: 'Al³⁺', solid: 'Al(OH)₃', color: '#f4f4f0', colorName: '白' }], subtests: [{ ion: 'Al³⁺', text: '沈殿にNaOH水溶液を過剰に加えると、溶ける部分があった（Al(OH)₃ → [Al(OH)₄]⁻）' }], why: 'H₂SでFe³⁺がFe²⁺に還元されているので、希硝酸でFe³⁺に戻す。Zn²⁺は[Zn(NH₃)₄]²⁺となって溶けたまま。', next: 'ろ液へ（沈殿はNaOH過剰でAlだけ溶かして分けられる）' },
        { id: 's4', reagent: '塩基性で H₂S を通じる', precipitate: [{ ion: 'Zn²⁺', solid: 'ZnS', color: '#f4f4f0', colorName: '白' }], why: '塩基性ではS²⁻が多いので、ZnSも沈殿する。', next: 'ろ液へ' },
        { id: 's5', reagent: '炭酸アンモニウム（(NH₄)₂CO₃）', precipitate: [{ ion: 'Ca²⁺', solid: 'CaCO₃', color: '#f4f4f0', colorName: '白' }], why: '炭酸塩で沈むのは2族のCa²⁺（Ba²⁺も）。', next: 'ろ液へ' },
        { id: 's6', reagent: '炎色反応', precipitate: [], flame: { ion: 'Na⁺', color: '#ffc914', colorName: '黄' }, why: 'Na⁺はどの試薬でも沈まないので、最後に炎色反応で確かめる。' }
      ]
    }
  };
})();
