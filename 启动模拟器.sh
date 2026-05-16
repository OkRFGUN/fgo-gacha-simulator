#!/bin/bash

# FGO 召唤模拟器 启动脚本

echo "========================================"
echo "  FGO 召唤模拟器 启动中..."
echo "========================================"
echo ""
echo "正在启动本地服务器..."
echo "启动成功后，请访问: http://localhost:3000"
echo "按 Ctrl+C 可以停止服务器"
echo ""
echo "========================================"
echo ""

cd "$(dirname "$0")"

# 检查Python版本
if command -v python3 &> /dev/null; then
    python3 -m http.server 3000
elif command -v python &> /dev/null; then
    python -m http.server 3000
elif command -v php &> /dev/null; then
    php -S localhost:3000
elif command -v npx &> /dev/null; then
    npx http-server -p 3000
else
    echo "错误: 未找到 Python 或 PHP 或 Node.js"
    echo "请安装以下任意一项:"
    echo "  - Python: https://www.python.org/downloads/"
    echo "  - Node.js: https://nodejs.org/"
    exit 1
fi
