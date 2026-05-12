# github-team-sim

GitHub チーム開発シミュレーション用リポジトリ。

## 目的

Issue起票 → Projects管理 → ブランチ → PR → レビュー → CI → マージ の一連フローを、
3人チーム体制で実際に体験するためのシミュレーション環境です。

## 技術スタック

- **Backend**: Express + TypeScript
- **テスト**: Jest
- **Lint**: ESLint
- **CI**: GitHub Actions

## 開発フロー

1. Issue がアサインされたら `feature/issue-N-xxx` ブランチを作成
2. 実装 → コミット → PR 作成（`Closes #N` を本文に含める）
3. CI（lint → test → build）が自動実行
4. レビュー → Approve → Squash and Merge
5. Issue が自動クローズ、Projects ボードが自動遷移

## セットアップ

```bash
npm install
npm run build
npm start
```

## スクリプト

| コマンド | 説明 |
|---------|------|
| `npm run dev` | 開発サーバー起動 |
| `npm run build` | TypeScript ビルド |
| `npm run lint` | ESLint 実行 |
| `npm test` | テスト実行 |
| `npm start` | ビルド済みサーバー起動 |
