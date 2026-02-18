#!/bin/bash

# ポート80でサーバーを起動するスクリプト
# 管理者権限が必要です

cd "$(dirname "$0")"
echo "ローカルサーバーを起動しています..."
echo "ブラウザで http://localhost/ にアクセスしてください"
echo ""
echo "サーバーを停止するには Ctrl+C を押してください"
echo ""

# ポート80で起動（管理者権限が必要）
sudo python3 -m http.server 80
