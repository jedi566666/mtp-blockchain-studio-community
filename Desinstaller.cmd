@echo off
setlocal
set "MTP_INSTALL_ROOT=%~dp0"
powershell.exe -NoProfile -NonInteractive -Command "& ([ScriptBlock]::Create([IO.File]::ReadAllText((Join-Path $env:MTP_INSTALL_ROOT 'scripts\uninstall.ps1')))) -InstallRoot $env:MTP_INSTALL_ROOT"
if errorlevel 1 pause
