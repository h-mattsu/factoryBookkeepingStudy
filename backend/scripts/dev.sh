#!/bin/bash

# 開発環境用起動スクリプト

set -e

echo "Factory Bookkeeping System - Development Setup"
echo "=============================================="

# backend ディレクトリに移動
cd backend

# 環境変数ファイルの確認
if [ ! -f .env ]; then
    echo "📋 .env file not found. Creating from template..."
    cp ../.env.example .env
    echo "✅ Please edit .env file with your configuration"
    echo "📝 Especially set your Auth0 configuration and database settings"
fi

# Go Modules の確認
echo "📦 Checking Go modules..."
go mod download
go mod tidy

# データベース接続テスト
echo "🗄️ Testing database connection..."
if command -v psql &> /dev/null; then
    # PostgreSQLクライアントがあれば接続テスト
    source .env
    if psql "postgres://${DB_USER}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}/${DB_NAME}" -c "\q" 2>/dev/null; then
        echo "✅ Database connection successful"
    else
        echo "❌ Database connection failed"
        echo "📝 Please check your database configuration in .env"
        echo "💡 You can start PostgreSQL with Docker: docker run -d --name factory-postgres -e POSTGRES_DB=factory_bookkeeping -e POSTGRES_USER=factory_user -e POSTGRES_PASSWORD=factory_password -p 5432:5432 postgres:15-alpine"
    fi
else
    echo "⚠️ PostgreSQL client not found, skipping connection test"
fi

# マイグレーション実行
echo "🔄 Running database migrations..."
if [ -x "./scripts/migrate.sh" ]; then
    ./scripts/migrate.sh up
    echo "✅ Migrations completed"
else
    echo "⚠️ Migration script not found or not executable"
fi

# アプリケーション起動
echo "🚀 Starting Factory Bookkeeping API..."
echo "📍 Server will be available at: http://localhost:8080"
echo "📊 Health check: http://localhost:8080/health"
echo "ℹ️ System info: http://localhost:8080/api/v1/public/info"
echo ""
echo "🔄 Starting server..."

go run main.go
