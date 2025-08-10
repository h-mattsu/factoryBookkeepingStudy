#!/bin/bash

# マイグレーション管理スクリプト
# go-migrate を使用してデータベースマイグレーションを実行

set -e

# 環境変数の読み込み
if [ -f .env ]; then
    source .env
fi

# デフォルト値設定
DB_HOST=${DB_HOST:-localhost}
DB_PORT=${DB_PORT:-5432}
DB_NAME=${DB_NAME:-factory_bookkeeping}
DB_USER=${DB_USER:-postgres}
DB_PASSWORD=${DB_PASSWORD:-}

# データベースURL構築
DATABASE_URL="postgres://${DB_USER}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}/${DB_NAME}?sslmode=disable"
MIGRATION_PATH="./internal/infrastructure/database/migrations"

# go-migrate のインストールチェック
if ! command -v migrate &> /dev/null; then
    echo "go-migrate is not installed. Please install it first:"
    echo "brew install golang-migrate"
    echo "or"
    echo "go install -tags 'postgres' github.com/golang-migrate/migrate/v4/cmd/migrate@latest"
    exit 1
fi

# 関数定義
migrate_up() {
    echo "Running database migrations..."
    migrate -path $MIGRATION_PATH -database "$DATABASE_URL" up
    echo "Migrations completed successfully!"
}

migrate_down() {
    local steps=${1:-1}
    echo "Rolling back $steps migration(s)..."
    migrate -path $MIGRATION_PATH -database "$DATABASE_URL" down $steps
    echo "Rollback completed!"
}

migrate_force() {
    local version=$1
    if [ -z "$version" ]; then
        echo "Error: Version number required for force command"
        echo "Usage: $0 force <version>"
        exit 1
    fi
    echo "Forcing migration to version $version..."
    migrate -path $MIGRATION_PATH -database "$DATABASE_URL" force $version
    echo "Force completed!"
}

migrate_version() {
    echo "Current migration version:"
    migrate -path $MIGRATION_PATH -database "$DATABASE_URL" version
}

migrate_create() {
    local name=$1
    if [ -z "$name" ]; then
        echo "Error: Migration name required"
        echo "Usage: $0 create <migration_name>"
        exit 1
    fi
    echo "Creating new migration: $name"
    migrate create -ext sql -dir $MIGRATION_PATH -seq $name
    echo "Migration files created!"
}

migrate_drop() {
    echo "WARNING: This will drop the entire database!"
    read -p "Are you sure? (y/N): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        migrate -path $MIGRATION_PATH -database "$DATABASE_URL" drop
        echo "Database dropped!"
    else
        echo "Operation cancelled."
    fi
}

migrate_status() {
    echo "Database migration status:"
    echo "Database URL: $DATABASE_URL"
    echo "Migration Path: $MIGRATION_PATH"
    echo ""
    migrate_version
}

# ヘルプ表示
show_help() {
    echo "Database Migration Tool"
    echo ""
    echo "Usage: $0 <command> [options]"
    echo ""
    echo "Commands:"
    echo "  up                 Run all pending migrations"
    echo "  down [steps]       Rollback migrations (default: 1 step)"
    echo "  force <version>    Force set migration version"
    echo "  version            Show current migration version"
    echo "  create <name>      Create new migration files"
    echo "  drop               Drop entire database (BE CAREFUL!)"
    echo "  status             Show migration status"
    echo "  help               Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0 up                     # Run all pending migrations"
    echo "  $0 down 2                 # Rollback 2 migrations"
    echo "  $0 create add_users_table # Create new migration"
    echo "  $0 force 1                # Force version to 1"
    echo ""
}

# メイン処理
case "${1:-help}" in
    up)
        migrate_up
        ;;
    down)
        migrate_down $2
        ;;
    force)
        migrate_force $2
        ;;
    version)
        migrate_version
        ;;
    create)
        migrate_create $2
        ;;
    drop)
        migrate_drop
        ;;
    status)
        migrate_status
        ;;
    help|--help|-h)
        show_help
        ;;
    *)
        echo "Unknown command: $1"
        echo ""
        show_help
        exit 1
        ;;
esac
