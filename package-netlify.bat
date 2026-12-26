@echo off
cd /d "%~dp0"
powershell -ExecutionPolicy Bypass -File scripts\package-netlify-source.ps1
pause