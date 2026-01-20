# 🚀 QUICK REFERENCE CARD

## Problem
Mobile app not accessible at `http://192.168.29.167:3000`

## Solution Applied
✅ Fixed WebSocket configuration  
✅ Fixed CORS whitelist for backend  
✅ Set explicit backend URL in environment

---

## Start in 3 Steps

### Terminal 1: Backend
```bash
cd backend
node server.js
```
Look for: `Backend server is running`

### Terminal 2: Frontend  
```bash
cd myapp
npm start
```
Look for: `On Your Network: http://192.168.29.167:3000`

### Mobile Browser
```
http://192.168.29.167:3000
```

---

## Files Modified

✏️ **backend/server.js** - Line 39 (CORS whitelist)
```javascript
'http://192.168.29.167:5000',  // Added
```

✏️ **myapp/package.json** - Line 20 (Start script)
```
WDS_SOCKET_HOST=0.0.0.0 WDS_SOCKET_PORT=3000  // Added
```

✏️ **myapp/.env** - Line 3 (API URL)
```
REACT_APP_API_URL=http://192.168.29.167:5000  // Changed from empty
```

---

## Verify It Works

| Check | Command | Expected |
|-------|---------|----------|
| Backend | `http://192.168.29.167:5000/api/health` | JSON response |
| Frontend PC | `http://192.168.29.167:3000` | App loads |
| Frontend Mobile | `http://192.168.29.167:3000` | App loads |
| DevTools Console | F12 | `✓ Using API URL from .env...` |
| Network Tab | F12 | Requests to 192.168.29.167:5000 |

---

## If Issues

**Can't Connect?**
```powershell
# Allow firewall (Admin)
netsh advfirewall firewall add rule name="Travel 3000" dir=in action=allow protocol=tcp localport=3000
netsh advfirewall firewall add rule name="Travel 5000" dir=in action=allow protocol=tcp localport=5000
```

**Port Already in Use?**
```powershell
netstat -ano | findstr :3000
taskkill /PID <pid> /F
```

**Wrong IP?**
```
Update myapp/.env:
REACT_APP_API_URL=http://192.168.X.X:5000
Then: npm start
```

---

## Architecture

```
[Mobile] → http://192.168.29.167:3000 (Frontend)
             ↓ API calls
             http://192.168.29.167:5000 (Backend)
             ↓ Returns data
           [Mobile] ✓
```

---

## Docs Available

📚 **[SOLUTION_COMPLETE.md](SOLUTION_COMPLETE.md)** - Full overview  
📚 **[MOBILE_NETWORK_FIX_README.md](MOBILE_NETWORK_FIX_README.md)** - Complete guide  
📚 **[MOBILE_TESTING_COMPLETE.md](MOBILE_TESTING_COMPLETE.md)** - Test procedures  
📚 **[NETWORK_VISUAL_GUIDES.md](NETWORK_VISUAL_GUIDES.md)** - Diagrams  

---

## Run Setup Script

```powershell
# As Administrator:
.\QUICK_SETUP.bat
```

Sets up firewall + displays your network info

---

## Status: ✅ READY

Your app is now configured for mobile access on local network!
