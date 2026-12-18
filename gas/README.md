# GAS 同期パッチ（情報I・複数端末同期）

## 何が変わるか
クライアント（info.html）が `saveKnowledge` の `progress` に次を追加で送る。GASは「知識進捗」シートの **6列目「拡張データJSON」** に保存し、`doGet` の `knowledgeProgress[科目キー]` に `srs / stats / touched` として返す。

| フィールド | 内容 | マージ規則 |
|---|---|---|
| `srs` | 復習スケジュール（問題ID → `{step,due,at}`／完了は `{done:true,at}`） | 問題IDごとに `at` が新しい方 |
| `stats` | 正答数（`u:単元` / `c:章` → `{ok,ng}`） | ok・ng それぞれ最大 |
| `touched` | 章ごとの最終閲覧時刻(ms) | 最大 |

既存の learnedIds / suspectIds / wrongQuizIds の扱い（受信値で上書き）、既存5列、`action:'saveKnowledge'` / `mode:'no-cors'` は変更なし。

## 適用手順（かんたん版：`gas/Code.gs` を丸ごと貼る）
0. GASエディタのコードを全部消して、`gas/Code.gs` の中身を丸ごと貼り付ける。→ 手順4へ。

### （参考）部分差し替えする場合：`knowledge_sync_patch.gs` の【1】〜【3】
1. `getOrCreateSheets()` の知識進捗シート部分を【1】に差し替え（6列目の見出しを追加）。
2. `upsertKnowledgeProgress()` を【2】に差し替え（`mergeExtras_` も一緒に貼る）。
3. `doGet()` の「5. 基礎知識進捗読込」を【3】に差し替え。
4. 「デプロイ → デプロイを管理 → 新バージョン」で更新（URLは変わらないので index.html の設定変更は不要）。

## 互換性
- 旧GAS + 新クライアント: 追加フィールドは無視されるだけ。従来どおり動く。
- 新GAS + 旧クライアント: srs等が無ければ6列目は触らず従来どおり。
- 既存の行（5列のみ）: 6列目が空でも `safeJsonParse` が `{}` を返すので問題なし。

## 動作確認
1. 端末Aで数問解いて「同期」→ スプレッドシート「知識進捗」の6列目にJSONが入る。
2. 端末Bで開く → 起動時の pull で復習予定・正答率が取り込まれる。
3. B側で解いて同期 → Aで再読み込みすると両方の結果がマージされている。
