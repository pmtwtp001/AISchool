@echo off
cd /d "%~dp0"
if not exist package.json (
  echo 请在 jordan-studio 项目根目录运行此脚本。
  exit /b 1
)
if not exist .env.local (
  echo 请先复制 .env.example 为 .env.local 并填写环境变量。
  exit /b 1
)
echo 正在本机构建并上传到 Netlify...
call npx netlify-cli deploy --build --prod
if errorlevel 1 (
  echo.
  echo 若提示未登录，请先运行: npx netlify-cli login
  echo 若提示未连结站点，请运行: npx netlify-cli init
  exit /b 1
)
echo.
echo 部署完成。请到 Netlify 控制台查看网址。
pause