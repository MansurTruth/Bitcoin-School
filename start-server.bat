@echo off
cd /d "%~dp0"
echo Starting Bitcoin School app at http://localhost:5454 ...
start "" http://localhost:5454
node serve.js
