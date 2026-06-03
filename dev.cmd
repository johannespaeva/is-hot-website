@echo off
cd /d "%~dp0"
set "NODE_OPTIONS=--use-system-ca"
set "PATH=%~dp0.tools\node-v24.16.0-win-x64;%PATH%"
"%~dp0.tools\node-v24.16.0-win-x64\npm.cmd" run dev -- --hostname 127.0.0.1 --port 3000