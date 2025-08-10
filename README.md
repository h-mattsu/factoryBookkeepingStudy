# Factory Bookkeeping Study - Backend

工場簿記システムのバックエンドAPI - Go + Gin + GORM + Auth0

## 技術スタック

- **Go 1.21+** - プログラミング言語
- **Gin** - Webフレームワーク
- **GORM** - ORM (PostgreSQL)
- **Auth0** - 認証・認可
- **go-migrate** - データベースマイグレーション
- **Redis** - キャッシュ
- **Docker** - コンテナ化

## アーキテクチャ

オニオンアーキテクチャ（Clean Architecture）を採用

```
backend/
├── main.go               # エントリーポイント
├── domain/               # ドメイン層
│   ├── entities/         # エンティティ
│   └── repositories/     # リポジトリインターフェース
├── application/          # アプリケーション層
│   └── usecases/         # ユースケース
├── infrastructure/       # インフラ層
│   ├── database/         # データベース
│   ├── auth/             # 認証
│   └── config/           # 設定
└── presentation/         # プレゼンテーション層
    ├── handlers/         # HTTPハンドラー
    ├── middleware/       # ミドルウェア
    └── routes/           # ルーティング
```

## セットアップ

### 1. 環境変数設定

```bash
cd backend
cp .env.example .env
# .env ファイルを編集して適切な値を設定
```

### 2. 依存関係インストール

```bash
cd backend
go mod download
```

### 3. データベースセットアップ

PostgreSQLデータベースを作成し、マイグレーションを実行：

```bash
# go-migrate のインストール（必要に応じて）
brew install golang-migrate

# マイグレーション実行
cd backend
./scripts/migrate.sh up
```

### 4. アプリケーション起動

```bash
cd backend
go run main.go
```

または開発用スクリプトを使用：

```bash
cd backend
./scripts/dev.sh
```

## マイグレーション管理

```bash
# backendディレクトリで実行

# マイグレーション実行
./scripts/migrate.sh up

# マイグレーション取り消し
./scripts/migrate.sh down

# 新しいマイグレーション作成
./scripts/migrate.sh create add_new_table

# マイグレーション状態確認
./scripts/migrate.sh status
```

## API エンドポイント

### 認証

Auth0による認証が必要。ヘッダーに `Authorization: Bearer <token>` を付与。

### エンドポイント一覧

```
GET /health                           # ヘルスチェック
GET /api/v1/public/info              # システム情報

# 材料費管理
GET    /api/v1/materials             # 材料費一覧
POST   /api/v1/materials             # 材料費作成
GET    /api/v1/materials/:id         # 材料費詳細
PUT    /api/v1/materials/:id         # 材料費更新
DELETE /api/v1/materials/:id         # 材料費削除

# 労務費管理
GET    /api/v1/labors                # 労務費一覧
POST   /api/v1/labors                # 労務費作成
GET    /api/v1/labors/:id            # 労務費詳細
PUT    /api/v1/labors/:id            # 労務費更新
DELETE /api/v1/labors/:id            # 労務費削除

# 製造間接費管理
GET    /api/v1/overheads             # 製造間接費一覧
POST   /api/v1/overheads             # 製造間接費作成
GET    /api/v1/overheads/:id         # 製造間接費詳細
PUT    /api/v1/overheads/:id         # 製造間接費更新
DELETE /api/v1/overheads/:id         # 製造間接費削除

# 原価計算
GET    /api/v1/calculations          # 原価計算書一覧
POST   /api/v1/calculations          # 原価計算書作成
GET    /api/v1/calculations/:id      # 原価計算書詳細
PUT    /api/v1/calculations/:id      # 原価計算書更新
DELETE /api/v1/calculations/:id      # 原価計算書削除
POST   /api/v1/calculations/:id/calculate # 原価計算実行

# レポート
GET    /api/v1/reports/cost-summary  # 原価サマリーレポート
GET    /api/v1/reports/variance-analysis # 差異分析レポート
POST   /api/v1/reports/export        # レポートエクスポート
```

## 開発

### テスト実行

```bash
cd backend
go test ./...
```

### コード整形

```bash
cd backend
go fmt ./...
```

### 依存関係更新

```bash
cd backend
go mod tidy
```

## Docker

```bash
# イメージビルド
cd backend
docker build -t factory-bookkeeping-backend .

# コンテナ起動
docker run -p 8080:8080 --env-file .env factory-bookkeeping-backend
```

または Docker Compose を使用：

```bash
# docker-compose.yml を使用してすべてのサービスを起動
docker-compose up -d
```

## ライセンス

MIT License
