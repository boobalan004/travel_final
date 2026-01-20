@echo off
echo.
echo ==========================================
echo   LAN Access Firewall Configuration
echo ==========================================
echo.

REM Check for Administrator privileges
net session >nul 2>&1
if %errorLevel% neq 0 (
    echo ERROR: This script requires Administrator privileges
    echo.
    echo Please right-click this file and select "Run as Administrator"
    pause
    exit /b 1
)

echo Adding firewall rules...
echo.

REM Add rule for Frontend (Port 3000)
echo [1/2] Adding rule for Frontend Port 3000...
netsh advfirewall firewall add rule name="Travel App Frontend" dir=in action=allow protocol=tcp localport=3000 enable=yes profile=public,private >nul 2>&1
if %errorLevel% equ 0 (
    echo     ✓ Frontend port 3000 opened
) else (
    echo     Note: Rule may already exist
)

REM Add rule for Backend (Port 5000)
echo [2/2] Adding rule for Backend Port 5000...
netsh advfirewall firewall add rule name="Travel App Backend" dir=in action=allow protocol=tcp localport=5000 enable=yes profile=public,private >nul 2>&1
if %errorLevel% equ 0 (
    echo     ✓ Backend port 5000 opened
) else (
    echo     Note: Rule may already exist
)

echo.
echo ==========================================
echo   Firewall Configuration Complete!
echo ==========================================
echo.
echo Your ports are now open for LAN access.
echo.
pause
