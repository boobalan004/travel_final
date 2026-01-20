@echo off
echo.
echo ========================================
echo Adding Windows Firewall Rule for Port 3000
echo ========================================
echo.

REM Check if running as administrator
net session >nul 2>&1
if %errorLevel% neq 0 (
    echo ERROR: This script requires Administrator privileges
    echo Please right-click this file and select "Run as Administrator"
    pause
    exit /b 1
)

echo Adding firewall rule...
netsh advfirewall firewall add rule name="React Dev Server Port 3000" dir=in action=allow protocol=tcp localport=3000 enable=yes

echo.
if %errorLevel% equ 0 (
    echo SUCCESS: Firewall rule added for port 3000
) else (
    echo NOTE: Rule may already exist or requires admin privileges
)

echo.
echo Firewall setup complete!
echo.
pause
