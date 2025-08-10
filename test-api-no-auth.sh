#!/bin/bash

# 認証なしでAPIをテストするスクリプト

API_BASE="http://localhost:8080/api/v1"

echo "=== Factory Bookkeeping API Test (No Auth) ==="
echo ""

# ヘルスチェック
echo "1. Health Check:"
curl -s "$API_BASE/../health" | jq .
echo ""

# システム情報
echo "2. System Info:"
curl -s "$API_BASE/public/info" | jq .
echo ""

# 材料費API
echo "3. Materials API:"
echo "GET /materials:"
curl -s "$API_BASE/materials" | jq .
echo ""

echo "POST /materials:"
curl -s -X POST "$API_BASE/materials" \
  -H "Content-Type: application/json" \
  -d '{"name":"steel","price":100.0}' | jq .
echo ""

echo "GET /materials/1:"
curl -s "$API_BASE/materials/1" | jq .
echo ""

# 労務費API
echo "4. Labors API:"
echo "GET /labors:"
curl -s "$API_BASE/labors" | jq .
echo ""

# 製造間接費API
echo "5. Overheads API:"
echo "GET /overheads:"
curl -s "$API_BASE/overheads" | jq .
echo ""

# 原価計算API
echo "6. Calculations API:"
echo "GET /calculations:"
curl -s "$API_BASE/calculations" | jq .
echo ""

# レポートAPI
echo "7. Reports API:"
echo "GET /reports/cost-summary:"
curl -s "$API_BASE/reports/cost-summary" | jq .
echo ""

echo "=== API Test Complete ==="
