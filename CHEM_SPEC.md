# chem.html 実装指示書（Claude Code 向け）v1 — 無機の縦切り

内容（化学の事実・解説）は Claude が `chem_inorg.js` に用意済み。**Claude Code は画面とロジックだけを書く**。化学の文言は勝手に書き換えない（誤りに気づいたら直さずに報告する）。

## 0. 作業ルール
- ブランチ `feature/chem-v1` で作業する。main へのマージは本人の承認後。
- 触ってよいのは `chem.html` と `chem_*.js`（新規）だけ。`index.html`、`info*.js`、`info.html`、`med_history.json`、`stats_master.json` は**触らない**。
- 外部ライブラリ・ビルド工程なし。素の HTML/CSS/JS、1枚の `chem.html` ＋データ JS。
- 型は `info.html` を踏襲する（タブ構成、知識ターミナル、集中特訓、四択＆弱点、ラボ、進捗）。コードを流用してよい。

## 1. 保存と同期（互換を壊さない）
- `const SUBJECT_KEY = 'chem_norausagi_v1';`
- `STORAGE_KEY = 'kyote_knowledge_' + SUBJECT_KEY`。中身は info と同じ形：`learnedIds, suspectIds, wrongQuizIds, quizWins, srs, stats, touched`。
- 新しいフィールドは「無ければ初期値」で読む（後方互換）。
- GAS 同期は info と同一プロトコル：`GAS_URL = localStorage.getItem('kyote_gas_url')`、`fetch(GAS_URL, {method:'POST', mode:'no-cors', body: JSON.stringify({action:'saveKnowledge', subjectKey: SUBJECT_KEY, progress:{learnedIds, suspectIds, wrongQuizIds}})})`。読み込みは `json.knowledgeProgress[SUBJECT_KEY]`。`srs` と `stats` は同期しない。
- 前回位置などのキーは `kyote_chem_*` で新設（info のキーと衝突させない）。

## 2. データの読み方
- `<script src="./chem_inorg.js?v=1"></script>` → `window.CHEM_MODULES.inorg`。
- 今後 `chem_org.js`（有機）、`chem_poly.js`（高分子）、`chem_theory1.js`、`chem_theory2.js` が同じ形で増える。単元一覧は `Object.values(window.CHEM_MODULES)` から作る。
- 構造：`chapters[]`（章・セクション・動画リンク）、`facts[]`（事実マスター）、`confusables[]`（混同ペア）、`lab`（系統分離）。各フィールドの意味は `chem_inorg.js` 冒頭のコメントを参照。

## 3. facts からの自動生成（ここが核）
1つの fact から次を全部作る。**データを二重に持たない。**
1. **知識ターミナル（赤シート）**：章ごとに fact を並べ、`a` を赤シートで隠す（タップで開閉）。`eq`・`why` は折りたたみ。`color` があれば色チップを表示。
2. **逆引きカード（最優先モード）**：`q` を表示 → 頭で答えを浮かべる → タップで `a`（＋色チップ・`eq`・`why`）を表示 → 「わかった／怪しい／ダメ」の3ボタン。「わかった」で learnedIds、「怪しい」で suspectIds、「ダメ」で wrongQuizIds に入れ、SRS に記録する。
3. **四択**：問題文 `q`、正解 `a`。誤答は ① `wrong` → ② 同じ `pool` の他 fact の `a` → ③ 同じ `cat` の他 fact の `a` の順で、正解と重複しないものを3つ選ぶ。選択肢はシャッフル。解答後に `why`・`eq`・動画リンクを出す。
4. **混同キラー**：`confusables` の left/right の2つの fact を並べ、どちらかの `q` を出して2択で仕分ける。高速モード（1問数秒）。解答後に `point` を表示。
5. **動画リンク**：fact と章の `yt.url` を「▶ 講義 h:mm:ss」で開く（新しいタブ）。動画は埋め込まない。

## 4. 復習（SRS）
- info と同じ：`SRS_DAYS = [1, 3, 7, 14]`、不正解で step 0・1日後、正解で step を進め、4段階を超えたら削除。
- 追加：**直後の再出題**。セッション中に間違えた fact は、同じセッションの3問後にもう一度出す（SRS とは別。セッション内だけ）。
- ホームに「今日の一手」ボタン：期限が来た fact（SRS）＋ suspectIds をまとめて、5問1セットで出す。終わったら結果と「次の5問」ボタン。

## 5. ラボ（簡易版でよい。演出に凝らない）
- `lab.steps` を縦に1段ずつ表示。試薬ボタンを押すと、その段で沈殿するイオン・沈殿名・色チップが出て、`why` を表示し、次の段へ進む。
- 最初に「混合溶液に含まれるイオン」を全部（`lab.ions`）表示し、段ごとに沈んだイオンを取り除いていく。
- 余力があれば：ランダムに2〜4種のイオンを選んだ未知試料を出し、各段の結果（沈殿の有無と色）を見てイオンを当てるモード。

## 6. 見た目・操作（スマホ 390px 基準）
- 主な操作ボタン（次へ／わかった・怪しい・ダメ／タブ）は画面下部の親指ゾーンに置く。
- UI の装飾色は抑える（ダーク基調＋単元のテーマ色1色だけ。無機は `#e8833a`）。**沈殿・炎色の色チップを一番目立たせる**ため、UI に派手な赤・青・黄を使わない。色チップは縁取りをつけ、白色の沈殿もダーク背景で見えるようにする。
- 化学式は Unicode の上付き・下付きで書いてある（Fe³⁺、H₂SO₄）。フォントで崩れないか確認する。長い反応式は折り返し可能にして、横スクロールを出さない。
- 1画面に出すのは核心の1〜2行だけ。解説・理由は折りたたみ。
- ダーク／ライト切替を付ける（設定は localStorage）。
- タップ領域は 44px 以上。

## 7. 完了条件（v1）
- [ ] 390px 幅で、知識ターミナル・逆引きカード・四択・混同キラー・ラボ・進捗が崩れずに動く。
- [ ] 82件すべての fact が四択で4つの異なる選択肢になる（重複なし）。開発用にチェック関数を入れて、コンソールに結果を出す。
- [ ] 回答 → localStorage 保存 → リロードで復元。GAS_URL 設定時は saveKnowledge が送られる（info と同じ形）。
- [ ] 間違えた fact が3問後に再出題され、翌日の「今日の一手」に出る。
- [ ] 動画リンクが正しい時刻で開く。
- [ ] 既存ファイルに差分がない（`git diff --stat main` で chem 系だけ）。

## 8. 今後（v1 では作らない）
- 有機・高分子・理論のデータ追加（Claude が `chem_*.js` を用意する）。※理論①②は追加済み（下記 §9）。
- 有機の「反応経路の穴埋め」モード、構造決定ラボ。
- `index.html` からのリンク追加（本人承認後）。

## 9. 実装状況（2026-12-18）
- v1 実装済み：chem.html（無機・有機・高分子の3単元切替）、chem_inorg.js（82件）、chem_org.js（60件）、chem_poly.js（40件）。
- ラボ：無機＝系統分離（流れ／未知試料）、有機＝抽出（流れ／未知混合物）、高分子＝なし（混同キラーへ誘導）。
- 「今日の一手」は全単元から出す。四択の誤答は同じ単元の中からだけ選ぶ。
- index.html のヘッダーに「情報I 知識ラボ」「化学 知識ラボ」へのリンクを追加。
- 次：理論①②のデータ（計算は立式テンプレ型）、有機の反応経路の穴埋めモード。
- 理論①②を追加（2026-12-18）：chem_theory1.js（56件・化学基礎の範囲＝動画の第1〜9章）、chem_theory2.js（68件・化学の範囲＝第10〜24章）。計 306件。動画は YvoDp7C-sv8（理論化学 8:22:18）で、章タイムスタンプは概要欄の目次から取った。
- 理論は「立式テンプレ」型：①どの式を立てるか（例：n(e⁻)＝It/F）を選ぶ問題、②数値問題（選択肢はよくある間違い方：価数の見落とし、摂氏のまま代入、希釈倍率の掛け忘れなど）。どちらも既存の fact 形式のまま（`wrong` を必ず3つ持たせる）。ラボなし（`lab: null`）。
- 数値問題の答えは Python で検算済み（/home/claude/tools/numcheck.py 相当）。化学の事実は Claude の知識で確認したもので、特定の問題集・資料との照合は未実施。
- 化学基礎の動画 9mHRC-Pv838（4:19）は、理論①に th1-08（身近な物質・気体）と th1-09（第2問の探究・資料）として一部統合済み（2026-12-18）。それ以外の範囲は理論化学動画と重なるので統合していない。リンクは `yt2`（ラベル「講義(基礎)」）。
- 次：理論の問題を解いてみて、癖が気になったら調整。
- 有機の反応経路の穴埋めモードと構造決定ラボを追加（2026-12-18）。データは新規 chem_org_ex.js（chem_org.js の直後に読む）。
  - **経路穴埋め**：`paths`（nodes＋edges）から chem.html が fact を自動生成（`buildPathFacts`）。1本の矢印から「生成物の穴埋め」「試薬・条件の穴埋め」の2問ができる（同じ試薬が並ぶ矢印は試薬の穴埋めを1問にまとめる）。計76問（8経路・39反応）。通常の知識ターミナル・逆引き・四択には混ぜず（`f.path` で除外）、ホームの「🧩 経路穴埋め」だけで出る。間違えると wrongQuizIds・SRS に入り「今日の一手」にも出る。
  - 試薬の穴埋めの誤答は、反応の大分類 `type` が違う矢印の `label` だけから作る（同じ大分類のもの＝本当に正解になりうるものを誤答に使わない）。生成物の穴埋めの誤答は同じ経路の他の化合物。答えの化合物が別の矢印にも出てくるときは、全部の行で ［？］ に隠す。
  - **構造決定ラボ**：`slab`（tests＋puzzles）。候補に官能基タグをつけ、実験の結果は tests の rules（最初に一致した rule）から決まる。候補の絞り込みは「結果が正解と同じか」で自動判定。7問（C₃H₈O、C₄H₁₀O、C₃H₆O、C₂H₄O₂、C₇H₈O、C₄H₈O₂、C₇H₆O₂）。毎回、正解の候補をランダムに選ぶ。不飽和度は分子式から画面側で計算。成績は `state.stats['lab:struct']`（GAS同期なし）。
  - 照合：候補の `smiles`（画面には出ない開発用）から RDKit で分子式と官能基タグを機械照合し、全問で一致を確認。全実験をやれば候補が1つに絞れることも全問・全正解で確認。
  - ラボタブは有機だけ「抽出ラボ／構造決定ラボ」の切替が出る。
- ○×早押しモードを追加（2026-12-18）。データは新規 chem_ox.js（`window.CHEM_OX`、全単元で60文）。
  - 1件は `{ id, unit, ch, s, ok, why }`。chem.html の `buildOxFacts` が fact の形（`ox: true`、答えは「○ 正しい／× 誤り」、動画リンクは章の `yt`）にする。
  - 通常の知識ターミナル・逆引き・四択・進捗の「覚えた」には混ぜず（`f.ox` で除外）、ホームの「⭕ ○×早押し」だけで出る。1問8秒・1セット10問。時間切れは不正解扱い。
  - 間違えると wrongQuizIds・SRS に入り、「今日の一手」にも出る（そのときは時間制限なしの2択で出る）。
  - 起動時の checkChoices で、全文の章 ID が実在するかを確認する。


## 10. 講義モード・ノート風デザイン・iPad対応・端末間同期（2026-12-18 改訂）
- **デザイン**：既定は明るいノート風。ダークは右上の🌙/☀️。幅820px以上でホーム・知識・進捗は2カラム、スライドの中身も2カラム。900px以上は下タブが左のレール。
- **講義タブ（🎓）**：スライド式。講義の章は「問題の章（chapters）」とは別に持てる：`window.CHEM_LECS[unit] = [{ id, part, title, rel, yt, slides }]`。`rel` は対応する問題の章 ID（苦手判定・「この章を演習」に使う）。手作りがない単元は chapters から自動で要点スライドを作る。
  - 有機：`chem_org_lec.js`。のろうさぎ有機動画（brMyMjOvBqE）の **第1〜12章＋第21章まとめ** の目次に沿って13章・88枚。各スライドの `yt` は動画の該当小見出しの時刻。字幕は YouTube 側で取得できないため、内容は目次をもとに自作。
  - 高分子：`chem_poly_lec.js`。同じ動画の **第13〜17章＋まとめ** に沿って6章・47枚（糖類・アミノ酸〜核酸・合成繊維と樹脂・ゴムと機能性高分子・まとめ）。α/β・シス/トランスなど立体は構造式に出ない（molSVG は平面）ので文章で書く。クイズ id は chem_poly.js の facts。変えたら `python3 chem_mols_gen.py`（108分子）。
  - 理論①：`chem_theory1_lec.js`（11章・66枚）。理論化学動画の第1〜9章＋化学基礎動画の第9・10章に沿う。理論②：`chem_theory2_lec.js`（10章・68枚）。理論化学動画の第10〜24章に沿う。動画の時刻がわかる所（chem_theory*.js の section.yt に載っている時刻）だけ `yt` をつけ、わからない所は付けない（時刻を推測で書かない）。クイズ id は各 chem_theory*.js の facts。数値例は検算済み。無機だけが自動の短い要点スライドのまま。
  - 移動：一覧の番号ボタン（章へジャンプ）、プレイヤーの「☰ 目次」（全章・全スライドへジャンプ）、上の進捗バー、スワイプ・←→キー。章の最後から「次へ」で次の章へそのまま進む。
- **スライドの形**：`{ h, yt, note, blocks:[…] }` または `{ k:'quiz', ids:[factId…] }`。ブロック `k`：`lead`（text＋`mols:[{smi,name,note}]`）、`point`（bullets）、`flow`（rows）、`fork`（root,forks）、`table`（head,rows）、`compare`（cols）、`ladder`、`layers`（抽出）、`micelle`、`chips`、`why`（なぜ？の囲み）、`trap`（共テのひっかけ：`items:[{ng,ok}]`）、`steps`（番号つき手順）、`calc`（計算の黒板）、`kv`（用語と説明）。`flow/fork/table/lead/compare` は横幅いっぱい、それ以外は iPad で2列に並ぶ。`**太字**` 可。
- **構造式**：`chem_mols_gen.py`（RDKit）が `chem_*_lec.js` の `smi` を全部集めて `chem_mols.js` を作る。講義データを変えたら `python3 chem_mols_gen.py`。
- **端末間同期（GAS）**：従来の `saveKnowledge`（subjectKey `chem_norausagi_v1`、3配列）に加え、同じ形で subjectKey `chem_norausagi_v1_meta` に「復習スケジュール（srs）・正答率（stats）・挑戦記録（touched）・quizWins・講義の進み（kyote_chem_lec_v1）」を送る。中身は JSON を encodeURIComponent して 8000 文字ごとに `番号|断片` にし、`progress.learnedIds` に入れる（GAS 側の変更不要）。読み込み時は合体：srs は「最後にさわった端末」を採用、stats・講義は大きい方。

## 11. 図エンジン（chem_figs.js）と無機の講義
- `window.CHEM_FIGS[name](opts)` が SVG 文字列を返す。講義では `{ k: 'fig', name, cap, kind?|mode? }`（全幅ブロック）。色は CSS 変数でテーマ追従（CSS は chem.html の v4 ブロック）。
- 図：heat（加熱曲線）・vapor（蒸気圧曲線）・titr（滴定曲線）・solub（溶解度曲線）・energy（活性化エネルギー）・hess（ヘス）・eq（平衡）・phscale・ptable・lattice（kind: sc/bcc/fcc/nacl/cscl/zns/fluorite/diamond）・fccface・bccdiag・gasgen（mode: solid/cold/heat）・collect・distill・filter・daniell・elec・haworth。
- 実験装置と格子は模式図（寸法は正確ではない）。構造式は wedge/dash 対応（chem_mols_gen.py が結合の 5 番目に 1=くさび・2=破線 を出す。SMILES の @ / @@ で立体を指定）。
- 無機の講義 `chem_inorg_lec.js` + `chem_inorg_lec2.js`：のろうさぎ無機（RYY97IS7R2M）の全21章を14講義86枚にまとめた。yt は概要欄の章時刻だけ。

## 概念図（chem_figs.js）追加分 — 2026-12-19
粒子・イメージ中心の図。講義の `{k:'fig', name, cap}` で呼ぶ。`tubes` だけは `items:[{t,s,c(沈殿色),l(液色)}]` を渡す。
- 理論：kspeq kspsize kspgraph kspmix / piston buffer osmosis cellcmp gasbox maxwell colloid henry ionize
- 理論1・無機：ionform hbond crystal4 polarity limiting titrapp redoxe corr calib job fountain tubes
- 有機・高分子：cshape mirror polymerize polyregion polysac prostruct dna crosslink ionex
図はすべて模式図（縮尺・個数は概念用）。
