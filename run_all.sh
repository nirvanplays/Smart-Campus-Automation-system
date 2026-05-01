#!/bin/bash

echo "==================================================="
echo "  🎓 Smart Campus Automation - Unified Startup"
echo "==================================================="
echo ""

echo "[1/5] Starting MongoDB service..."
# Starts mongod in background. Standard on Mac/Linux if installed as service (e.g. brew services start mongodb-community OR systemctl start mongod)
mongod --fork --logpath ./mongo.log

echo "[2/5] Starting Node.js Backend Server..."
cd backend-node && npm install && npm start &
sleep 3

echo "[3/5] Starting React Voting App (Port 3001)..."
cd ../frontend/react/voting-app
export PORT=3001 && npm install && npm start &
sleep 3

echo "[4/5] Starting React Leave App (Port 3002)..."
cd ../leave-app
export PORT=3002 && npm install && npm start &
sleep 3

cd ../../../
echo "[5/5] Launching Master Dashboard..."
# MacOS
open frontend/html/index.html || xdg-open frontend/html/index.html || start frontend/html/index.html

echo ""
echo "==================================================="
echo "✅ All frontend and backend services are launching!"
echo "⚠️  IMPORTANT RESTRICTION: Java Servlets cannot be started automatically via terminal."
echo "   Please open your XAMPP Control Panel and click [Start] on Tomcat and MySQL."
echo "==================================================="
