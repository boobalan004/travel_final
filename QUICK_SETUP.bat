@REM Travel App - Quick Start Script for Mobile Access
@REM Run as Administrator for firewall rules

@ECHO OFF
ECHO ========================================
ECHO Travel App - Mobile Network Setup
ECHO ========================================
ECHO.

REM Check if running as admin
net session >nul 2>&1
if %errorLevel% neq 0 (
    ECHO WARNING: This script should run as Administrator for firewall rules
    ECHO Please right-click and select "Run as Administrator"
    ECHO.
)

REM Kill existing processes on ports 3000 and 5000
ECHO [1/3] Cleaning up existing processes...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3000') do taskkill /PID %%a /F 2>nul
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5000') do taskkill /PID %%a /F 2>nul
ECHO ✓ Ports 3000 and 5000 cleaned
ECHO.

REM Setup firewall rules
ECHO [2/3] Configuring Windows Firewall...
netsh advfirewall firewall add rule name="Travel App Port 3000" dir=in action=allow protocol=tcp localport=3000 >nul 2>&1
netsh advfirewall firewall add rule name="Travel App Port 5000" dir=in action=allow protocol=tcp localport=5000 >nul 2>&1
ECHO ✓ Firewall rules added for ports 3000 and 5000
ECHO.

REM Display network info
ECHO [3/3] Network Configuration:
ECHO.
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr "IPv4"') do (
    set "ip=%%a"
    set "ip=!ip: =!"
    ECHO ✓ Your IPv4 Address: !ip!
    ECHO   Frontend: http://!ip!:3000
    ECHO   Backend:  http://!ip!:5000
)
ECHO.

ECHO ========================================
ECHO Setup Complete!
ECHO.
ECHO Next Steps:
ECHO 1. In Terminal 1: cd backend ^&^& node server.js
ECHO 2. In Terminal 2: cd myapp ^&^& npm start
ECHO 3. On Mobile: Open browser to http://^<YOUR-IP^>:3000
ECHO.
ECHO ========================================
PAUSE
