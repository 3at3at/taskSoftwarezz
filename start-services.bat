@echo off
echo ========================================
echo Starting MERN Stack Services
echo ========================================
echo.

echo [1/3] Starting Phone Service (Port 4000)...
start "Phone Service" cmd /k "cd /d %~dp0phone-service && node server.js"
timeout /t 3 /nobreak >nul

echo [2/3] Starting Items API (Port 5000)...
echo    Note: Make sure MongoDB is running first!
start "Items API" cmd /k "cd /d %~dp0items-api && node server.js"
timeout /t 2 /nobreak >nul

echo.
echo ========================================
echo Services Starting...
echo ========================================
echo Phone Service: http://localhost:4000
echo Items API: http://localhost:5000
echo React App: http://localhost:3000 (already running)
echo.
echo IMPORTANT: If Items API shows MongoDB error,
echo you need to start MongoDB first!
echo.
echo Press any key to exit...
pause >nul

