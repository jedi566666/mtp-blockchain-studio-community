@echo off
setlocal
cd /d "%~dp0"
if not exist "runtime\node.exe" (echo Runtime Node absent. Consultez INSTALLATION.md. & exit /b 1)
"runtime\node.exe" "scripts\control.mjs" stop
if errorlevel 1 pause

