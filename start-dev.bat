@echo off
title Amtreol 3D Website - Dev Server
cd /d "%~dp0"
if not exist node_modules (
  echo Installing dependencies...
  call npm install --no-audit --no-fund
)
echo Starting dev server at http://localhost:3000 ...
start "" http://localhost:3000
call npm run dev
pause
