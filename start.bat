@echo off
echo ============================================
echo     校园课程表智能体启动脚本
echo ============================================
echo.

setlocal

echo [1/3] 检查 Node.js 环境...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo 错误：未检测到 Node.js，请先安装 Node.js
    pause
    exit /b 1
)
echo Node.js 环境检测通过

echo.
echo [2/3] 安装后端依赖...
cd backend
if not exist node_modules (
    echo 正在安装依赖，请稍候...
    npm install
    if %errorlevel% neq 0 (
        echo 错误：依赖安装失败
        pause
        exit /b 1
    )
    echo 依赖安装完成
) else (
    echo 依赖已存在，跳过安装
)

echo.
echo [3/3] 启动后端服务...
start "校园课程表智能体 - 后端服务" npm start

echo.
echo 等待服务启动...
timeout /t 3 /nobreak >nul

echo.
echo 后端服务已启动，端口: 5000
echo 前端页面路径: frontend/index.html
echo.
echo 请打开浏览器访问前端页面或直接打开 frontend/index.html 文件
echo.
echo 按任意键退出...
pause >nul