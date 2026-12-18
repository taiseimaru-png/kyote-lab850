# GAS 同期パッチ（情報I・複数端末同期）

## 何が変わるか
クライアント（info.html）が `saveKnowledge` の `progress` に次を追加で送る。

| フィールド | 内容 | マージ規則 |
|---|---|---|
| `srs` | 復習スケジュール（問題ID → `{step,due,at}` / 完了は `{done:true,at}`） | 問題IDごとに `at` が新しい方 |
| `stats` | 正答数（`u:単元` / `c:章` → `{ok,ng}`） | ok・ng それぞれ最大 |
| `touched` | 章ごとの最終閲覧時刻 | 最大 |
| `updatedAt` | 送信時刻 | 最大 |

送信方式（`action:'saveKnowledge'` / `mode:'no-cors'`）と既存3フィールドは変更なし。

## 適用手順
1. GASエディタで既存コードを開く。
2. `knowledge_sync_patch.gs` の `mergeKnowledgeProgress_` を貼り付ける。
3. `saveKnowledge` の保存処理を `mergeKnowledgeProgress_(既存, body.progress)` 経由にする。
4. デプロイ → 「新バージョン」で更新（URLは変わらないので `index.html` の設定変更は不要）。

## 互換性
- 旧GAS + 新クライアント: 追加フィールドは無視されるだけ。従来どおり動く。
- 新GAS + 旧クライアント: 追加フィールドが無いので既存値を維持して従来どおり保存。

## 注意
既存GASコードを確認できていないため、手順3は実コードに合わせた調整が必要。
