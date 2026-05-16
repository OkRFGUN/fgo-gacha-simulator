@echo off
chcp 65001 >nul
title FGO 召唤模拟器
echo ========================================
echo   FGO 召唤模拟器 启动中...
echo ========================================
echo.
echo 正在启动本地服务器...
echo 启动成功后，请访问: http://localhost:3000
echo 按 Ctrl+C 可以停止服务器
echo.
echo ========================================
echo.

cd /d "%~dp0"
python -m http.server 3000

pause
