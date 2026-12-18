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
- 有機・高分子・理論のデータ追加（Claude が `chem_*.js` を用意する）。
- 有機の「反応経路の穴埋め」モード、構造決定ラボ。
- `index.html` からのリンク追加（本人承認後）。

## 9. 実装状況（2026-12-18）
- v1 実装済み：chem.html（無機・有機・高分子の3単元切替）、chem_inorg.js（82件）、chem_org.js（60件）、chem_poly.js（40件）。
- ラボ：無機＝系統分離（流れ／未知試料）、有機＝抽出（流れ／未知混合物）、高分子＝なし（混同キラーへ誘導）。
- 「今日の一手」は全単元から出す。四択の誤答は同じ単元の中からだけ選ぶ。
- index.html のヘッダーに「情報I 知識ラボ」「化学 知識ラボ」へのリンクを追加。
- 次：理論①②のデータ（計算は立式テンプレ型）、有機の反応経路の穴埋めモード。
