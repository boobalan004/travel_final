# Quick Network Access Reference

## Your Current Setup
- **Backend:** Windows machine listening on `0.0.0.0:5000` ✓
- **Frontend:** Windows machine listening on `0.0.0.0:3000` ✓
- **Network:** Both devices on same WiFi ✓

## What You Need to Do

### Step 1: Enable Firewall (5 minutes)
**Right-click and Run as Administrator:**
```
D:\company\travel\ENABLE_LAN_ACCESS.bat
```

You should see:
```
✓ Frontend port 3000 opened
✓ Backend port 5000 opened
```

### Step 2: Find Your LAN IPv4 Address
**From backend startup output, find this line:**
```
Network: http://192.168.31.114:5000   <-- This is your IPv4!
```

**OR run this command:**
```bash
ipconfig
```

Look for "IPv4 Address" under your WiFi/Ethernet adapter.

### Step 3: Start Backend
```bash
cd backend
node server.js
```

**Expected output:**
```
✓ Backend server is running
  - Local:   http://localhost:5000
  - Network: http://192.168.31.114:5000   <-- Note this IP!
```

### Step 4: Start Frontend
```bash
cd myapp
npm start
```

**Expected output:**
```
You can now view myapp in the browser.
  Local:            http://localhost:3000
  On Your Network:  http://192.168.31.114:3000
```

### Step 5: Test on Desktop First
Open browser and go to:
```
http://192.168.31.114:5000/api/health
```

Should show:
```json
{"status": "Backend is running", ...}
```

### Step 6: Test on Mobile
On mobile phone (same WiFi):
1. Open browser
2. Go to: `http://192.168.31.114:3000` (use your actual IP)
3. App should load!

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Mobile still can't connect | Run ENABLE_LAN_ACCESS.bat as Admin again, then restart backend |
| Wrong IPv4? | Check backend console output for "Network: http://..." line |
| Desktop can't reach 192.168.31.114:5000 | Check firewall rule was added; restart backend |
| Port already in use? | `taskkill /PID <pid> /F` (get PID from `netstat -ano \| findstr :5000`) |
| Still not working? | Check LAN_ACCESS_SETUP.md for detailed troubleshooting |

## All Commands

```bash
# Get your IPv4 address
ipconfig

# Start backend (will show your IPv4)
cd backend && node server.js

# Start frontend
cd myapp && npm start

# Check if port 3000 is in use
netstat -ano | findstr :3000

# Check if port 5000 is in use
netstat -ano | findstr :5000

# Kill a process using a port (replace PID with number from netstat)
taskkill /PID 12345 /F
```

## Files

- `ENABLE_LAN_ACCESS.bat` ← Run this as Administrator
- `LAN_ACCESS_SETUP.md` ← Full detailed guide

---

**Ready? Start with Step 1: Run ENABLE_LAN_ACCESS.bat as Administrator!**
