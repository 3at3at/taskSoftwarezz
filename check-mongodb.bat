@echo off
echo Checking for MongoDB...
echo.

REM Check if MongoDB process is running
tasklist /FI "IMAGENAME eq mongod.exe" 2>NUL | find /I /N "mongod.exe">NUL
if "%ERRORLEVEL%"=="0" (
    echo [OK] MongoDB process (mongod.exe) is running!
    goto :check_port
) else (
    echo [NOT FOUND] MongoDB process is not running
)

:check_port
echo.
echo Checking if MongoDB is listening on port 27017...
netstat -ano | findstr ":27017" >nul
if "%ERRORLEVEL%"=="0" (
    echo [OK] Port 27017 is in use (MongoDB might be running)
    netstat -ano | findstr ":27017"
) else (
    echo [NOT FOUND] Port 27017 is not in use (MongoDB is not running)
)

echo.
echo ========================================
echo To start MongoDB:
echo ========================================
echo.
echo Option 1: If MongoDB is installed as a service:
echo   1. Press Win+R, type: services.msc
echo   2. Find "MongoDB" service
echo   3. Right-click and select "Start"
echo.
echo Option 2: If MongoDB is installed manually:
echo   mongod --dbpath C:\data\db
echo.
echo Option 3: Using Docker (if installed):
echo   docker run -d -p 27017:27017 --name mongodb mongo
echo.
pause

