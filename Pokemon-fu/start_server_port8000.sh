#!/bin/bash

# ポート8000でサーバーを起動するスクリプト
# 管理者権限は不要です

cd "$(dirname "$0")"
echo "ローカルサーバーを起動しています..."
echo "ブラウザで http://localhost:8000/ にアクセスしてください"
echo ""
echo "サーバーを停止するには Ctrl+C を押してください"
echo ""

# ポート8000で起動
python3 -m http.server 8000
