/* chem_org_ex.js — 化学 有機の拡張データ（chem_org.js のあとに読み込む）
 *  1) paths：反応経路の穴埋め。nodes（化合物）と edges（矢印＝反応）から、
 *     「生成物の穴埋め」と「試薬・条件の穴埋め」の fact を chem.html が自動生成する。
 *  2) slab：構造決定ラボ。候補の構造に「官能基タグ」をつけ、実験ごとの結果はタグから自動で決まる。
 * 解説文は自作。化学の内容は検算済み（構造式は RDKit で分子式・官能基タグを機械照合）。
 */
(function () {
  const T = s => s.split(':').reduce((a, b) => a * 60 + Number(b), 0);
  const VID = 'brMyMjOvBqE'; // のろうさぎ「共通テスト化学 有機化学・高分子化合物」
  const yt = (t, label) => ({ label: '講義 ' + t + (label ? ' ' + label : ''), url: 'https://youtu.be/' + VID + '?t=' + T(t) });
  const M = window.CHEM_MODULES && window.CHEM_MODULES.org;
  if (!M) return;

  /* ───────── 1) 反応経路 ─────────
   * edge: f（出発）→ t（生成物）、label（試薬・条件。これが「試薬の穴埋め」の答え）、
   *       type（反応の大分類。試薬の穴埋めで、同じ type の label は誤答に使わない）、why、eq
   */
  M.paths = [
    {
      id: 'p-ethanol', ch: 'org-02', title: 'エタノールを中心とした経路',
      nodes: { etoh: 'エタノール', eth: 'エチレン', ether: 'ジエチルエーテル', acal: 'アセトアルデヒド', acoh: '酢酸', etac: '酢酸エチル' },
      edges: [
        { f: 'etoh', t: 'eth', label: '脱水（濃硫酸・約170℃）', type: 'dehyd', why: '同じ分子の中から H₂O がとれて C＝C ができる（分子内脱水）。温度を下げて約130℃にすると、分子間で脱水してエーテルになる。', eq: 'C₂H₅OH → CH₂＝CH₂ ＋ H₂O', yt: yt('1:19:44', 'ナトリウムとの反応と脱水') },
        { f: 'etoh', t: 'ether', label: '分子間の脱水（濃硫酸・約130℃）', type: 'dehyd', why: '2分子のエタノールから H₂O 1分子がとれて、C−O−C のエーテル結合ができる。', eq: '2C₂H₅OH → C₂H₅OC₂H₅ ＋ H₂O', yt: yt('1:19:44', 'ナトリウムとの反応と脱水') },
        { f: 'etoh', t: 'acal', label: '酸化（K₂Cr₂O₇＋H₂SO₄、穏やかに）', type: 'oxid', why: '第一級アルコールの酸化でまずアルデヒドができる。', eq: 'CH₃CH₂OH → CH₃CHO ＋ 2H', yt: yt('1:22:13', 'アルコールの酸化') },
        { f: 'acal', t: 'acoh', label: 'さらに酸化（KMnO₄など）', type: 'oxid', why: 'アルデヒドは還元性が強く、酸化されやすい。さらに酸化されるとカルボン酸になる。', eq: 'CH₃CHO ＋ [O] → CH₃COOH', yt: yt('1:22:13', 'アルコールの酸化') },
        { f: 'acoh', t: 'etac', label: 'エステル化（エタノール＋濃硫酸、加熱）', type: 'esterif', why: 'カルボン酸とアルコールから H₂O がとれてエステルができる。濃硫酸は触媒と脱水剤。', eq: 'CH₃COOH ＋ C₂H₅OH ⇌ CH₃COOC₂H₅ ＋ H₂O', yt: yt('1:47:18', 'エステル化と加水分解') },
        { f: 'eth', t: 'etoh', label: '水の付加（リン酸などの触媒）', type: 'hydr', why: 'C＝C に H₂O が付加する。エタノールの工業的な製法。', eq: 'CH₂＝CH₂ ＋ H₂O → C₂H₅OH', yt: yt('1:19:44', 'ナトリウムとの反応と脱水') }
      ]
    },
    {
      id: 'p-hydrocarbon', ch: 'org-02', title: 'アセチレン・エチレンの経路',
      nodes: { cac2: '炭化カルシウム', acet: 'アセチレン', vcl: '塩化ビニル', bz: 'ベンゼン', acal: 'アセトアルデヒド', eth: 'エチレン', dbe: '1,2-ジブロモエタン', pe: 'ポリエチレン' },
      edges: [
        { f: 'cac2', t: 'acet', label: '水と反応（常温）', type: 'gen', why: 'カーバイドに水を加えるとアセチレンが発生する。Ca(OH)₂ も生じる。', eq: 'CaC₂ ＋ 2H₂O → C₂H₂ ＋ Ca(OH)₂', yt: yt('1:05:32', 'アルキン') },
        { f: 'acet', t: 'vcl', label: '塩化水素の付加（触媒）', type: 'addn', why: 'C≡C に HCl が1分子付加して C＝C が残る。塩化ビニルは付加重合でポリ塩化ビニルになる。', eq: 'CH≡CH ＋ HCl → CH₂＝CHCl', yt: yt('1:05:32', 'アルキン') },
        { f: 'acet', t: 'bz', label: '3分子の重合（赤熱した鉄管に通す）', type: 'trimer', why: 'アセチレン3分子がつながって環をつくり、ベンゼンになる。', eq: '3C₂H₂ → C₆H₆', yt: yt('1:05:32', 'アルキン') },
        { f: 'acet', t: 'acal', label: '水の付加（硫酸水銀(II)触媒）', type: 'hydr', why: '不安定なビニルアルコールを経て、すぐに異性化してアセトアルデヒドになる。', eq: 'CH≡CH ＋ H₂O → CH₃CHO', yt: yt('1:05:32', 'アルキン') },
        { f: 'eth', t: 'dbe', label: '臭素の付加（臭素水の赤褐色が消える）', type: 'addn', why: 'C＝C に Br₂ が付加して無色の化合物になる。不飽和結合の検出に使う。', eq: 'CH₂＝CH₂ ＋ Br₂ → CH₂Br−CH₂Br', yt: yt('1:05:32', 'アルキン') },
        { f: 'eth', t: 'pe', label: '付加重合', type: 'polym', why: 'C＝C が開いて次々につながる。水などはとれない。', eq: 'nCH₂＝CH₂ → −(CH₂−CH₂)ₙ−', yt: yt('1:05:32', 'アルキン') }
      ]
    },
    {
      id: 'p-acetic', ch: 'org-02', title: '酢酸のまわりの経路',
      nodes: { acoh: '酢酸', acna: '酢酸ナトリウム', ch4: 'メタン', ac2o: '無水酢酸', etac: '酢酸エチル' },
      edges: [
        { f: 'acoh', t: 'acna', label: '中和（水酸化ナトリウム水溶液）', type: 'neutral', why: 'カルボン酸は弱酸だが、強塩基とは中和して塩になる。', eq: 'CH₃COOH ＋ NaOH → CH₃COONa ＋ H₂O', yt: yt('1:44:35', '主なカルボン酸') },
        { f: 'acna', t: 'ch4', label: 'ソーダ石灰（NaOH＋CaO）と加熱', type: 'decarb', why: 'カルボン酸ナトリウムを固体の NaOH と加熱すると、−COONa が H に置き換わって炭素が1つ少ない炭化水素になる。メタンの実験室的製法。', eq: 'CH₃COONa ＋ NaOH → CH₄ ＋ Na₂CO₃', yt: yt('1:44:35', '主なカルボン酸') },
        { f: 'acoh', t: 'ac2o', label: '脱水（十酸化四リン P₄O₁₀）', type: 'dehyd', why: '2分子の酢酸から H₂O が1分子とれて酸無水物ができる。', eq: '2CH₃COOH → (CH₃CO)₂O ＋ H₂O', yt: yt('1:46:11', '酸無水物') },
        { f: 'acoh', t: 'etac', label: 'エステル化（エタノール＋濃硫酸、加熱）', type: 'esterif', why: 'カルボン酸とアルコールから水がとれてエステルができる。', eq: 'CH₃COOH ＋ C₂H₅OH ⇌ CH₃COOC₂H₅ ＋ H₂O', yt: yt('1:47:18', 'エステル化と加水分解') },
        { f: 'etac', t: 'acna', label: 'けん化（水酸化ナトリウム水溶液、加熱）', type: 'hydrolysis', why: 'エステルを塩基で加水分解すると、カルボン酸の塩とアルコールになる。塩基は反応で消費されるので、逆反応は起こらず最後まで進む。', eq: 'CH₃COOC₂H₅ ＋ NaOH → CH₃COONa ＋ C₂H₅OH', yt: yt('1:47:18', 'エステル化と加水分解') }
      ]
    },
    {
      id: 'p-methanol', ch: 'org-02', title: 'メタノールの経路',
      nodes: { co: '一酸化炭素と水素', meoh: 'メタノール', hcho: 'ホルムアルデヒド', hcooh: 'ギ酸', hcome: 'ギ酸メチル' },
      edges: [
        { f: 'co', t: 'meoh', label: '高温・高圧で反応（ZnOなどの触媒）', type: 'synth', why: 'CO と H₂ を 1：2 で反応させる。メタノールの工業的製法。', eq: 'CO ＋ 2H₂ → CH₃OH', yt: yt('1:19:44', 'ナトリウムとの反応と脱水') },
        { f: 'meoh', t: 'hcho', label: '酸化（加熱した銅線）', type: 'oxid', why: '第一級アルコールの酸化。メタノールからはホルムアルデヒドができる。', eq: 'CH₃OH → HCHO ＋ 2H', yt: yt('1:22:13', 'アルコールの酸化') },
        { f: 'hcho', t: 'hcooh', label: 'さらに酸化（穏やかな酸化剤）', type: 'oxid', why: 'ホルムアルデヒドはさらに酸化されるとギ酸になる。ギ酸はカルボン酸なのにホルミル基ももつので、銀鏡反応を示す。', eq: 'HCHO ＋ [O] → HCOOH', yt: yt('1:44:35', '主なカルボン酸') },
        { f: 'hcooh', t: 'hcome', label: 'エステル化（メタノール＋濃硫酸）', type: 'esterif', why: 'ギ酸とメタノールのエステル。ギ酸エステルは −CHO の構造をもつので、還元性を示す。', eq: 'HCOOH ＋ CH₃OH ⇌ HCOOCH₃ ＋ H₂O', yt: yt('1:47:18', 'エステル化と加水分解') }
      ]
    },
    {
      id: 'p-benzene', ch: 'org-04', title: 'ベンゼンを出発点とした経路',
      nodes: { bz: 'ベンゼン', nbz: 'ニトロベンゼン', an: 'アニリン', acan: 'アセトアニリド', dz: '塩化ベンゼンジアゾニウム', ph: 'フェノール', azo: 'p-ヒドロキシアゾベンゼン', bsa: 'ベンゼンスルホン酸' },
      edges: [
        { f: 'bz', t: 'nbz', label: 'ニトロ化（濃硝酸＋濃硫酸、加熱）', type: 'nitr', why: '濃硫酸が硝酸からニトロニウムイオン NO₂⁺ をつくり、これがベンゼン環を攻撃する置換反応。', eq: 'C₆H₆ ＋ HNO₃ → C₆H₅NO₂ ＋ H₂O', yt: yt('2:13:00', '置換反応') },
        { f: 'nbz', t: 'an', label: '還元（スズ＋濃塩酸、のち NaOH水溶液）', type: 'redn', why: '−NO₂ が −NH₂ に還元される。酸性のままでは塩（アニリン塩酸塩）なので、最後に塩基を加えて遊離させる。', eq: 'C₆H₅NO₂ → C₆H₅NH₂', yt: yt('2:40:29', 'アニリンの製法') },
        { f: 'an', t: 'acan', label: 'アセチル化（無水酢酸）', type: 'acyl', why: 'アニリンの −NH₂ がアセチル化されてアミド結合ができる。アミドは塩基性を示さない。', eq: 'C₆H₅NH₂ ＋ (CH₃CO)₂O → C₆H₅NHCOCH₃ ＋ CH₃COOH', yt: yt('2:43:35', 'アセトアニリド') },
        { f: 'an', t: 'dz', label: 'ジアゾ化（亜硝酸ナトリウム＋塩酸、氷冷）', type: 'diaz', why: '塩化ベンゼンジアゾニウムは5℃以上で分解しやすいので、氷冷しながら反応させる。', eq: 'C₆H₅NH₂ ＋ NaNO₂ ＋ 2HCl → C₆H₅N₂Cl ＋ NaCl ＋ 2H₂O', yt: yt('2:44:20', 'ジアゾ化とカップリング') },
        { f: 'dz', t: 'ph', label: '水を加えて温める（窒素が発生）', type: 'hydrolysis', why: 'ジアゾニウム塩を水中で温めると N₂ が出て、−OH に置き換わる。', eq: 'C₆H₅N₂Cl ＋ H₂O → C₆H₅OH ＋ N₂ ＋ HCl', yt: yt('2:44:20', 'ジアゾ化とカップリング') },
        { f: 'dz', t: 'azo', label: 'カップリング（ナトリウムフェノキシド水溶液）', type: 'coup', why: 'ジアゾニウム塩とフェノール類が結合して −N＝N− をもつアゾ化合物（橙赤色）ができる。染料の合成に使う。', eq: 'C₆H₅N₂Cl ＋ C₆H₅ONa → p-HOC₆H₄−N＝N−C₆H₅ ＋ NaCl', yt: yt('2:44:20', 'ジアゾ化とカップリング') },
        { f: 'bz', t: 'bsa', label: 'スルホン化（濃硫酸、加熱）', type: 'sulf', why: '濃硫酸中で −SO₃H が置換する。ベンゼンスルホン酸は強い酸で、水によく溶ける。', eq: 'C₆H₆ ＋ H₂SO₄ → C₆H₅SO₃H ＋ H₂O', yt: yt('2:13:00', '置換反応') }
      ]
    },
    {
      id: 'p-phenol', ch: 'org-04', title: 'フェノール・サリチル酸の経路',
      nodes: { cumene: 'クメン', phenol: 'フェノール', naphe: 'ナトリウムフェノキシド', salna: 'サリチル酸ナトリウム', sal: 'サリチル酸', asp: 'アセチルサリチル酸', msal: 'サリチル酸メチル' },
      edges: [
        { f: 'cumene', t: 'phenol', label: 'クメン法（酸素で酸化したのち、希硫酸で分解）', type: 'cumene', why: 'クメンヒドロペルオキシドを経て、フェノールとアセトンが同時にできる。', eq: 'C₆H₅CH(CH₃)₂ → C₆H₅OH ＋ CH₃COCH₃', yt: yt('2:29:30', 'フェノールの製法') },
        { f: 'phenol', t: 'naphe', label: '中和（水酸化ナトリウム水溶液）', type: 'neutral', why: 'フェノールは弱酸だが、強塩基の NaOH とは中和して塩をつくる（炭酸水素ナトリウムとは反応しない）。', eq: 'C₆H₅OH ＋ NaOH → C₆H₅ONa ＋ H₂O', yt: yt('2:26:02', 'フェノール類の性質') },
        { f: 'naphe', t: 'salna', label: '二酸化炭素と反応（高温・高圧）', type: 'carbox', why: 'ナトリウムフェノキシドに CO₂ を高温・高圧で作用させると、−OH の隣（オルト位）に −COONa が入る。', eq: 'C₆H₅ONa ＋ CO₂ → o-HOC₆H₄COONa', yt: yt('2:32:30', 'サリチル酸とその誘導体') },
        { f: 'salna', t: 'sal', label: '強酸を加える（希硫酸・塩酸など）', type: 'acidify', why: '弱酸の塩に強酸を加えると、弱酸が遊離する。サリチル酸は水に溶けにくいので結晶として出る。', eq: 'o-HOC₆H₄COONa ＋ H⁺ → o-HOC₆H₄COOH ＋ Na⁺', yt: yt('2:32:30', 'サリチル酸とその誘導体') },
        { f: 'sal', t: 'asp', label: 'アセチル化（無水酢酸）', type: 'acyl', why: 'サリチル酸のフェノール性−OH がアセチル化される。解熱鎮痛剤のアセチルサリチル酸（アスピリン）。', eq: 'o-HOC₆H₄COOH ＋ (CH₃CO)₂O → o-CH₃COOC₆H₄COOH ＋ CH₃COOH', yt: yt('2:32:30', 'サリチル酸とその誘導体') },
        { f: 'sal', t: 'msal', label: 'エステル化（メタノール＋濃硫酸）', type: 'esterif', why: 'サリチル酸の −COOH がメタノールとエステルをつくる。消炎鎮痛剤（湿布薬）。', eq: 'o-HOC₆H₄COOH ＋ CH₃OH ⇌ o-HOC₆H₄COOCH₃ ＋ H₂O', yt: yt('2:32:30', 'サリチル酸とその誘導体') }
      ]
    },
    {
      id: 'p-sidechain', ch: 'org-04', title: '側鎖の酸化と芳香族カルボン酸',
      nodes: { tol: 'トルエン', bza: '安息香酸', oxy: 'o-キシレン', pha: 'フタル酸', pan: '無水フタル酸', pxy: 'p-キシレン', tpa: 'テレフタル酸', bzme: '安息香酸メチル' },
      edges: [
        { f: 'tol', t: 'bza', label: '側鎖の酸化（KMnO₄）', type: 'oxid', why: 'ベンゼン環に直接ついた炭素に H があれば、側鎖はまるごと −COOH に酸化される（環は壊れない）。', eq: 'C₆H₅CH₃ → C₆H₅COOH', yt: yt('2:17:32', '側鎖の酸化') },
        { f: 'oxy', t: 'pha', label: '側鎖の酸化（KMnO₄）', type: 'oxid', why: '2つのメチル基がどちらも −COOH になる。', eq: 'o-C₆H₄(CH₃)₂ → o-C₆H₄(COOH)₂', yt: yt('2:17:32', '側鎖の酸化') },
        { f: 'pha', t: 'pan', label: '加熱による脱水', type: 'dehyd', why: '隣り合った2つの −COOH から H₂O がとれて、五員環の酸無水物ができる。', eq: 'o-C₆H₄(COOH)₂ → 無水フタル酸 ＋ H₂O', yt: yt('2:17:32', '側鎖の酸化') },
        { f: 'pxy', t: 'tpa', label: '側鎖の酸化（KMnO₄）', type: 'oxid', why: 'ポリエチレンテレフタラート（PET）の原料になるジカルボン酸。', eq: 'p-C₆H₄(CH₃)₂ → p-C₆H₄(COOH)₂', yt: yt('2:17:32', '側鎖の酸化') },
        { f: 'bza', t: 'bzme', label: 'エステル化（メタノール＋濃硫酸）', type: 'esterif', why: '芳香族カルボン酸も、アルコールと脱水縮合してエステルになる。', eq: 'C₆H₅COOH ＋ CH₃OH ⇌ C₆H₅COOCH₃ ＋ H₂O', yt: yt('1:47:18', 'エステル化と加水分解') }
      ]
    }
  ];

  /* ───────── 2) 構造決定ラボ ─────────
   * puzzle：分子式が同じ候補（cands）から、実験（tests）の結果で1つに絞る。
   * 実験の結果は、候補の官能基タグ（tags）と tests の rules から決まる（最初に一致した rule を採用）。
   * 候補に smiles を載せているのは開発時の機械照合用（画面には出さない）。
   */
  M.slab = {
    id: 'lab-struct',
    title: '構造決定ラボ',
    yt: yt('2:51:18', '分離と構造決定'),
    tests: {
      na:      { label: '金属ナトリウムを加える', rules: [{ tags: ['OH1', 'OH2', 'OH3', 'ArOH', 'COOH'], res: '気体（H₂）が発生する' }], none: '変化なし' },
      nahco3:  { label: '炭酸水素ナトリウム水溶液を加える', rules: [{ tags: ['COOH'], res: 'CO₂が発生して溶ける' }], none: '変化なし' },
      fecl3:   { label: '塩化鉄(III)水溶液を加える', rules: [{ tags: ['ArOH'], res: '青紫〜赤紫色に呈色する' }], none: '呈色しない' },
      br2:     { label: '臭素水を加える', rules: [{ tags: ['ArOH'], res: '白色沈殿ができる' }, { tags: ['CC'], res: '臭素の赤褐色が消える' }], none: '変化なし' },
      tollens: { label: 'アンモニア性硝酸銀水溶液を加えて温める', rules: [{ tags: ['CHO', 'HCOO'], res: '銀が析出する（銀鏡）' }], none: '変化なし' },
      fehling: { label: 'フェーリング液を加えて加熱する', rules: [{ tags: ['CHO', 'HCOO'], res: '赤色沈殿（Cu₂O）ができる' }], none: '変化なし' },
      iodoform:{ label: 'ヨウ素と水酸化ナトリウム水溶液を加えて温める', rules: [{ tags: ['CH3CHOH', 'CH3CO'], res: '黄色沈殿（CHI₃）ができる' }], none: '変化なし' },
      ox:      { label: '二クロム酸カリウム＋硫酸で酸化する', rules: [{ tags: ['OH1'], res: '酸化される（アルデヒドを経てカルボン酸に）' }, { tags: ['OH2'], res: '酸化される（ケトンになる）' }, { tags: ['CHO'], res: '酸化される（カルボン酸になる）' }], none: '変化なし' },
      hydro:   { label: '水酸化ナトリウム水溶液を加えて加熱する', rules: [{ tags: ['COO'], res: '加水分解される（油状のエステルが消える）' }, { tags: ['COOH', 'ArOH'], res: '中和されるだけ（分解はしない）' }], none: '変化なし' },
      hydroI:  { label: 'けん化で生じたアルコールにヨードホルム反応を試す', rules: [{ tags: ['ALCI'], res: '黄色沈殿が生じる' }, { tags: ['COO'], res: '黄色沈殿は生じない' }], none: 'アルコールが生じない（エステルではない）' }
    },
    puzzles: [
      {
        id: 'sp-c3h8o', formula: 'C₃H₈O', tests: ['na', 'ox', 'iodoform'],
        cands: [
          { id: '1pr', name: '1-プロパノール', rf: 'CH₃CH₂CH₂OH', tags: ['OH1'], smiles: 'CCCO' },
          { id: '2pr', name: '2-プロパノール', rf: 'CH₃CH(OH)CH₃', tags: ['OH2', 'CH3CHOH'], smiles: 'CC(C)O' },
          { id: 'eme', name: 'エチルメチルエーテル', rf: 'CH₃OCH₂CH₃', tags: ['ETHER'], smiles: 'COCC' }
        ]
      },
      {
        id: 'sp-c4h10o', formula: 'C₄H₁₀O', tests: ['na', 'ox', 'iodoform'],
        note: 'このラボでは代表として4つに絞ってある（2-メチル-1-プロパノールは1-ブタノールと同じ結果になる）。',
        cands: [
          { id: '1bu', name: '1-ブタノール', rf: 'CH₃CH₂CH₂CH₂OH', tags: ['OH1'], smiles: 'CCCCO' },
          { id: '2bu', name: '2-ブタノール', rf: 'CH₃CH(OH)CH₂CH₃', tags: ['OH2', 'CH3CHOH'], smiles: 'CC(O)CC' },
          { id: 'tbu', name: '2-メチル-2-プロパノール', rf: '(CH₃)₃COH', tags: ['OH3'], smiles: 'CC(C)(C)O' },
          { id: 'dee', name: 'ジエチルエーテル', rf: 'C₂H₅OC₂H₅', tags: ['ETHER'], smiles: 'CCOCC' }
        ]
      },
      {
        id: 'sp-c3h6o', formula: 'C₃H₆O', tests: ['na', 'tollens', 'iodoform', 'br2'],
        cands: [
          { id: 'ppa', name: 'プロパナール', rf: 'CH₃CH₂CHO', tags: ['CHO'], smiles: 'CCC=O' },
          { id: 'ace', name: 'アセトン', rf: 'CH₃COCH₃', tags: ['KETONE', 'CH3CO'], smiles: 'CC(C)=O' },
          { id: 'aoh', name: 'アリルアルコール', rf: 'CH₂＝CHCH₂OH', tags: ['OH1', 'CC'], smiles: 'C=CCO' }
        ]
      },
      {
        id: 'sp-c2h4o2', formula: 'C₂H₄O₂', tests: ['na', 'nahco3', 'tollens', 'hydro'],
        cands: [
          { id: 'aca', name: '酢酸', rf: 'CH₃COOH', tags: ['COOH'], smiles: 'CC(=O)O' },
          { id: 'mfo', name: 'ギ酸メチル', rf: 'HCOOCH₃', tags: ['COO', 'HCOO'], smiles: 'COC=O' },
          { id: 'gla', name: 'グリコールアルデヒド', rf: 'HOCH₂CHO', tags: ['OH1', 'CHO'], smiles: 'OCC=O' }
        ]
      },
      {
        id: 'sp-c7h8o', formula: 'C₇H₈O', tests: ['na', 'fecl3', 'br2'],
        note: 'クレゾールは o-、m-、p- の3種類あるが、このラボでは同じ結果になるので1つにまとめてある。',
        cands: [
          { id: 'bol', name: 'ベンジルアルコール', rf: 'C₆H₅CH₂OH', tags: ['OH1', 'AR'], smiles: 'OCc1ccccc1' },
          { id: 'cre', name: 'クレゾール', rf: 'CH₃C₆H₄OH', tags: ['ArOH', 'AR'], smiles: 'Cc1ccccc1O' },
          { id: 'ani', name: 'アニソール', rf: 'C₆H₅OCH₃', tags: ['ETHER', 'AR'], smiles: 'COc1ccccc1' }
        ]
      },
      {
        id: 'sp-c4h8o2', formula: 'C₄H₈O₂', tests: ['na', 'nahco3', 'tollens', 'hydroI'],
        cands: [
          { id: 'bua', name: '酪酸', rf: 'CH₃CH₂CH₂COOH', tags: ['COOH'], smiles: 'CCCC(=O)O' },
          { id: 'eac', name: '酢酸エチル', rf: 'CH₃COOC₂H₅', tags: ['COO', 'ALCI'], smiles: 'CCOC(C)=O' },
          { id: 'ppf', name: 'ギ酸プロピル', rf: 'HCOOCH₂CH₂CH₃', tags: ['COO', 'HCOO'], smiles: 'CCCOC=O' },
          { id: 'mpr', name: 'プロピオン酸メチル', rf: 'CH₃CH₂COOCH₃', tags: ['COO'], smiles: 'CCC(=O)OC' }
        ]
      },
      {
        id: 'sp-c7h6o2', formula: 'C₇H₆O₂', tests: ['nahco3', 'fecl3', 'tollens', 'hydro'],
        cands: [
          { id: 'bza', name: '安息香酸', rf: 'C₆H₅COOH', tags: ['COOH', 'AR'], smiles: 'OC(=O)c1ccccc1' },
          { id: 'sal', name: 'サリチルアルデヒド', rf: 'HOC₆H₄CHO', tags: ['ArOH', 'CHO', 'AR'], smiles: 'O=Cc1ccccc1O' },
          { id: 'pfo', name: 'ギ酸フェニル', rf: 'HCOOC₆H₅', tags: ['COO', 'HCOO', 'AR'], smiles: 'O=COc1ccccc1' }
        ]
      }
    ]
  };
})();
