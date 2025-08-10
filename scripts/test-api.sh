#!/bin/bash

# API テストスクリプト

BASE_URL=${1:-"http://localhost:8080"}
echo "Testing Factory Bookkeeping API at $BASE_URL"
echo "============================================="

# ヘルスチェック
echo "🔍 Testing health check..."
response=$(curl -s -w "\n%{http_code}" "$BASE_URL/health")
http_code=$(echo "$response" | tail -n1)
body=$(echo "$response" | head -n -1)

if [ "$http_code" == "200" ]; then
    echo "✅ Health check passed"
    echo "Response: $body"
else
    echo "❌ Health check failed (HTTP $http_code)"
    echo "Response: $body"
    exit 1
fi

echo ""

# システム情報
echo "📋 Testing system info..."
response=$(curl -s -w "\n%{http_code}" "$BASE_URL/api/v1/public/info")
http_code=$(echo "$response" | tail -n1)
body=$(echo "$response" | head -n -1)

if [ "$http_code" == "200" ]; then
    echo "✅ System info endpoint passed"
    echo "Response: $body"
else
    echo "❌ System info endpoint failed (HTTP $http_code)"
    echo "Response: $body"
fi

echo ""

# 認証が必要なエンドポイントのテスト（401エラーが期待される）
echo "🔐 Testing protected endpoint (should return 401)..."
response=$(curl -s -w "\n%{http_code}" "$BASE_URL/api/v1/materials")
http_code=$(echo "$response" | tail -n1)
body=$(echo "$response" | head -n -1)

if [ "$http_code" == "401" ]; then
    echo "✅ Protected endpoint correctly returns 401"
    echo "Response: $body"
else
    echo "⚠️ Protected endpoint returned unexpected status: HTTP $http_code"
    echo "Response: $body"
fi

echo ""

# 開発環境での認証スキップテスト
echo "🔓 Testing development auth skip..."
response=$(curl -s -w "\n%{http_code}" -H "X-Skip-Auth: true" "$BASE_URL/api/v1/materials")
http_code=$(echo "$response" | tail -n1)
body=$(echo "$response" | head -n -1)

if [ "$http_code" == "200" ]; then
    echo "✅ Development auth skip works"
    echo "Response: $body"
else
    echo "⚠️ Development auth skip failed: HTTP $http_code"
    echo "Response: $body"
fi

echo ""
echo "🎉 API testing completed!"

# 利用可能なエンドポイント一覧を表示
echo ""
echo "📚 Available endpoints:"
echo "GET  $BASE_URL/health"
echo "GET  $BASE_URL/api/v1/public/info"
echo ""
echo "🔐 Protected endpoints (require Auth0 token or X-Skip-Auth: true header in development):"
echo "GET  $BASE_URL/api/v1/materials"
echo "POST $BASE_URL/api/v1/materials"
echo "GET  $BASE_URL/api/v1/labors"
echo "POST $BASE_URL/api/v1/labors"
echo "GET  $BASE_URL/api/v1/overheads"
echo "POST $BASE_URL/api/v1/overheads"
echo "GET  $BASE_URL/api/v1/calculations"
echo "POST $BASE_URL/api/v1/calculations"
