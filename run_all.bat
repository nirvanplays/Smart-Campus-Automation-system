@echo off
TITLE SCAS - Master Startup Script
COLOR 0A

echo ===================================================
echo   🎓 Smart Campus Automation - Unified Startup
echo ===================================================
echo.

echo [1/5] Starting MongoDB service (assuming local defaults)...
start cmd /k "mongod"
timeout /t 3 /nobreak >nul

echo [2/5] Starting Node.js Backend Server...
start cmd /k "cd backend-node && npm install && npm start"
timeout /t 3 /nobreak >nul

echo [3/5] Starting React Voting App (Port 3001)...
set PORT=3001
start cmd /k "cd frontend\react\voting-app && npm install && npm start"
timeout /t 2 /nobreak >nul

echo [4/5] Starting React Leave App (Port 3002)...
set PORT=3002
start cmd /k "cd frontend\react\leave-app && npm install && npm start"
timeout /t 2 /nobreak >nul

echo [5/5] Launching Master Dashboard...
start "" "frontend\html\index.html"

echo.
echo ===================================================
echo ✅ All frontend and backend services are launching!
echo ⚠️  IMPORTANT RESTRICTION: Java Servlets cannot be started automatically via terminal.
echo    Please open your XAMPP Control Panel and click [Start] on Tomcat and MySQL.
echo ===================================================
pause
