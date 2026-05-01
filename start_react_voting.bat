@echo off
TITLE SCAS - React Voting App
COLOR 0D

echo ===================================================
echo   🗳️ Smart Campus - Voting React Application
echo ===================================================
echo.
cd frontend\react\voting-app
echo Running npm install (this will be quick if already installed)...
npm install

echo Starting Webpack Development Server on Port 3001...
set PORT=3001
npm start
pause
