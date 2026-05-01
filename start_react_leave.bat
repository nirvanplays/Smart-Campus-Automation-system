@echo off
TITLE SCAS - React Leave App
COLOR 0E

echo ===================================================
echo   📝 Smart Campus - Leave React Application
echo ===================================================
echo.
cd frontend\react\leave-app
echo Running npm install (this will be quick if already installed)...
npm install

echo Starting Webpack Development Server on Port 3002...
set PORT=3002
npm start
pause
