# Complete Network Access Setup Guide

## Problem
Backend running on Windows but not accessible from mobile on same WiFi network.

## Root Causes
1. Windows Firewall blocking ports 3000 and 5000
2. Mobile not using correct IPv4 address
3. Backend not bound to all network interfaces

## Solution Steps

### Step 1: Get Your LAN IPv4 Address

**Method A: From Backend Console Output**
When you run `node server.js`, look for:
```
✓ Backend server is running
  - Local:   http://localhost:5000
  - Network: http://192.168.xxx.xxx:5000    <-- This is your IPv4!
```

**Method B: Using Command Prompt**
Open Command Prompt and run:
```bash
ipconfig
```

Look for the section that says "Wireless LAN adapter WiFi:" or "Ethernet adapter":
```
IPv4 Address. . . . . . . . . : 192.168.xx.xxx    <-- This is your LAN IP
```

**Method C: From PowerShell**
```powershell
Get-NetIPAddress -AddressFamily IPv4 | Where-Object {$_.InterfaceAlias -match "WiFi|Ethernet"} | Select-Object IPAddress
```

### Step 2: Configure Windows Firewall for Ports 3000 and 5000

**Option A: Automatic Setup (Recommended)**

Create a file `ENABLE_LAN_ACCESS.bat` in `D:\company\travel\` with this content:

```batch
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
```

**To use it:**
1. Create file `ENABLE_LAN_ACCESS.bat` (copy the content above)
2. **Right-click** → "Run as Administrator"
3. Allow changes when prompted
4. You should see checkmarks for both ports

---

**Option B: Manual Setup via Windows Defender**

1. Search for "Windows Defender Firewall" → Open
2. Click "Allow an app through firewall"
3. Click "Change settings" (Administrator needed)
4. Click "Allow another app"
5. Browse to `C:\Program Files\nodejs\node.exe`
6. Click "Add"
7. Make sure both "Private" and "Public" are checked
8. Click OK

Repeat for Frontend (if running external Node apps).

---

**Option C: PowerShell Commands**

Run PowerShell as Administrator and execute:

```powershell
# Add Frontend Port 3000
New-NetFirewallRule -DisplayName "Travel App Frontend Port 3000" -Direction Inbound -Action Allow -Protocol TCP -LocalPort 3000

# Add Backend Port 5000
New-NetFirewallRule -DisplayName "Travel App Backend Port 5000" -Direction Inbound -Action Allow -Protocol TCP -LocalPort 5000
```

### Step 3: Verify Backend is Running on All Interfaces

**Check server.js listens on 0.0.0.0:**
The backend is already correctly configured. When you start it:

```bash
cd backend
node server.js
```

You should see output like:
```
✓ Backend server is running
  - Local:   http://localhost:5000
  - Network: http://192.168.31.114:5000
```

The "Network" line shows your mobile access URL.

### Step 4: Test Backend Connectivity

**From Desktop Browser:**
1. Open: `http://192.168.31.114:5000/api/health`
2. Should show:
```json
{
  "status": "Backend is running",
  "timestamp": "2026-01-20T...",
  "database": "Connected"
}
```

**If you get "Cannot reach server":**
- Stop and restart backend: `node server.js`
- Check backend console output for the correct IPv4 address
- Check Windows Firewall settings (repeat Step 2)

### Step 5: Access from Mobile

**Get Your LAN IPv4 Address:**
When backend starts, note the IPv4 from:
```
Network: http://192.168.31.114:5000   <-- Example, yours might be different
```

**On Mobile Phone:**
1. Ensure connected to same WiFi network
2. Open browser
3. Go to: `http://192.168.31.114:3000` (use your actual IPv4)
4. App should load!

**If mobile still can't connect:**
- Verify by opening `http://192.168.31.114:5000/api/health` on mobile first
- If health check fails, check firewall rules
- If health check works but app doesn't load, check frontend configuration

## Complete Testing Checklist

```
[ ] 1. Get LAN IPv4 address from backend startup
[ ] 2. Desktop: http://192.168.31.114:5000/api/health works?
[ ] 3. Desktop: http://192.168.31.114:3000 loads app?
[ ] 4. Run ENABLE_LAN_ACCESS.bat as Administrator
[ ] 5. Restart backend: node server.js
[ ] 6. Restart frontend: npm start
[ ] 7. Mobile on same WiFi?
[ ] 8. Mobile: http://192.168.31.114:5000/api/health works?
[ ] 9. Mobile: http://192.168.31.114:3000 loads app?
```

## Command Reference

| Action | Command |
|--------|---------|
| Get LAN IP | `ipconfig` or check backend console |
| Start Backend | `cd backend && node server.js` |
| Start Frontend | `cd myapp && npm start` |
| Check Port 5000 | `netstat -ano \| findstr :5000` |
| Check Port 3000 | `netstat -ano \| findstr :3000` |
| Kill Port 5000 | `taskkill /PID <pid> /F` (use PID from netstat) |
| View Firewall Rules | `netsh advfirewall firewall show rule all` |
| Remove Firewall Rule | `netsh advfirewall firewall delete rule name="Rule Name"` |

## Common Issues

### "Network not accessible from mobile"
1. Verify mobile is on **same WiFi**
2. Verify correct **IPv4 address** from backend console
3. Check firewall rules added successfully
4. Restart backend after firewall changes

### "Backend works on desktop but not mobile"
1. Check IPv4 address is correct (not localhost)
2. Verify firewall port 5000 is open
3. Try accessing `/api/health` endpoint first

### "Firewall script failed"
1. Ensure running as Administrator
2. Manually add rules via Windows Defender
3. Or use PowerShell commands above

## Your Current Setup

✓ Backend: Listening on `0.0.0.0:5000`  
✓ Frontend: Available on `0.0.0.0:3000`  
✓ CORS: Configured for network IP  
⏳ Firewall: Needs rules for ports 3000 & 5000 (use ENABLE_LAN_ACCESS.bat)

## Next Steps

1. **Run `ENABLE_LAN_ACCESS.bat` as Administrator**
2. **Note your LAN IPv4 address** from backend startup
3. **Test backend:** `http://192.168.31.114:5000/api/health` on desktop
4. **Test mobile:** `http://192.168.31.114:3000` on mobile
5. **Report any errors** and I'll help fix them

---

Need help? Let me know what error message you see on mobile or desktop!
