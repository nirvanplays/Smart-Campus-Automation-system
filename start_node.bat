@echo off
TITLE SCAS - Node.js Backend Server
COLOR 0B

echo ===================================================
echo   🎓 Smart Campus - Node.js Backend Server
echo ===================================================
echo.
echo Starting MongoDB daemon (Make sure it's installed)...
start cmd /c "mongod"
timeout /t 2 /nobreak >nul

echo Starting Express API Server...
cd backend-node
npm install
npm run dev || npm start
pause
