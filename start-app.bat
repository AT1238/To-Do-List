@echo off
echo Starting To-Do List...
start "" "server\to-do-list.exe"
title To-Do List Server
echo Waiting for server to start...
timeout /t 3 /nobreak >nul
echo Opening Browser...
start http://localhost:3000
echo.
echo Keep this window OPEN while using the app.
echo To stop, close this window.
pause
