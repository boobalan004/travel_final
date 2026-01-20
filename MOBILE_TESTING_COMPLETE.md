# Mobile Access Testing Guide

## Overview
This guide helps verify that your Travel App is accessible from mobile devices on the local network at `http://192.168.29.167:3000`

---

## Prerequisites

✓ Both devices (Development PC & Mobile) connected to same Wi-Fi network  
✓ Backend running at `http://192.168.29.167:5000`  
✓ Frontend running at `http://192.168.29.167:3000`  
✓ No firewall blocking ports 3000 and 5000

---

## Test Checklist

### Test 1: Backend API Health Check
**Step 1**: On your Development PC, open browser and visit:
```
http://192.168.29.167:5000/api/health
```

**Expected Response**:
```json
{
  "status": "Backend is running",
  "timestamp": "2025-01-20T...",
  "database": "Connected" or "Disconnected"
}
```

**If Not Working**:
- ❌ Check if backend is running: `node server.js` in backend folder
- ❌ Verify port 5000 is not blocked: `netstat -ano | findstr :5000`
- ❌ Check firewall rules allow port 5000

---

### Test 2: Frontend Loads on PC
**Step 1**: On Development PC, open browser and visit:
```
http://192.168.29.167:3000
```

**Expected**:
- Page loads with Travel App UI
- No "Cannot Connect" error
- Console shows: `✓ Using API URL from .env: http://192.168.29.167:5000`

**If Not Working**:
- ❌ Check frontend is running: `npm start` in myapp folder
- ❌ Verify console output shows `WDS_SOCKET_HOST=0.0.0.0`
- ❌ Check .env file: `REACT_APP_API_URL=http://192.168.29.167:5000`

---

### Test 3: Frontend Loads on Mobile
**Step 1**: On Mobile Device, open browser and visit:
```
http://192.168.29.167:3000
```

**Expected**:
- Page loads (may take 10-15 seconds on first load)
- UI renders correctly
- No blank page or error messages

**If Shows Blank Page**:
1. Check browser console (F12 or Settings → Dev Tools)
2. Look for "Failed to fetch" or CORS errors
3. Verify backend is responding: visit `http://192.168.29.167:5000/api/health`

**If Cannot Connect**:
1. Verify IP is correct (should be `192.168.29.167`)
2. Check both devices on same Wi-Fi network
3. Try from PC first to confirm IP is working
4. Check Windows Firewall allows port 3000

---

### Test 4: API Requests from Mobile
**Step 1**: On Mobile Device browser, open Developer Tools (F12)

**Step 2**: Go to Console tab and check for errors

**Step 3**: Try clicking buttons that make API calls (Login, Browse Destinations, etc.)

**Expected**:
- Network tab shows requests going to `http://192.168.29.167:5000/api/*`
- Responses return data (not 403/404 errors)
- No CORS errors in console

**Common Issues**:

| Error | Solution |
|-------|----------|
| `Failed to fetch` | Backend not responding - verify running |
| `CORS policy: No 'Access-Control-Allow-Origin' header` | CORS not configured - check [backend/server.js](../backend/server.js) |
| `Connection refused` | Firewall blocking - run QUICK_SETUP.bat as admin |
| `Response status 404` | API route doesn't exist - check backend routes |

---

### Test 5: WebSocket Connection (Live Updates)
**Step 1**: On Mobile Device, open Developer Tools Console

**Step 2**: Look for WebSocket connection messages

**Expected** (should see one of):
```
Connected to ws://192.168.29.167:3000
✓ WebSocket connected
```

**If Not Connecting**:
1. Verify `WDS_SOCKET_HOST=0.0.0.0` in npm start output
2. Check firewall allows port 3000
3. Restart frontend: `npm start`

---

### Test 6: Functionality Tests
Try these common actions on mobile:

**Navigation**:
- [x] All menu items clickable
- [x] Pages load without errors
- [x] Back button works

**Data Loading**:
- [x] Destinations page loads travel data
- [x] Hotels page shows hotel listings
- [x] Flights page displays flights

**Authentication**:
- [x] Login page loads
- [x] Can enter credentials
- [x] Submit button works

**Bookings** (if logged in):
- [x] Can create bookings
- [x] Payment modal opens
- [x] Booking confirmation displays

---

## Debug Mode - Browser Console

### Enable Debug Logging
**Step 1**: In browser DevTools Console, paste:
```javascript
// Enable all console logs
localStorage.setItem('DEBUG_LOGS', 'true');
```

**Step 2**: Reload page (F5)

**Step 3**: Check console for detailed logs

---

## Network Diagnostics

### Check PC-to-Mobile Connectivity
**On Development PC** (Windows PowerShell):
```powershell
# Ping mobile device
ping <mobile-ip-address>

# Check if mobile is on network
arp -a | findstr -i "192.168.29"
```

### Check Mobile-to-PC Connectivity
**On Mobile Device**:
1. Test backend: Open browser → `http://192.168.29.167:5000/api/health`
2. Should see JSON response
3. If not, network connectivity issue (WiFi/Firewall)

---

## Quick Fixes

### "Cannot Connect" from Mobile
```powershell
# Step 1: Add firewall rules (run as Admin)
netsh advfirewall firewall add rule name="Travel Port 3000" dir=in action=allow protocol=tcp localport=3000
netsh advfirewall firewall add rule name="Travel Port 5000" dir=in action=allow protocol=tcp localport=5000

# Step 2: Kill and restart processes
netstat -ano | findstr :3000
taskkill /PID <pid> /F

# Step 3: Restart services
cd backend && node server.js
cd myapp && npm start
```

### Frontend Shows Errors
```bash
# Clear node modules cache
cd myapp
rm -r node_modules
npm install
npm start
```

### Backend Not Responding
```bash
cd backend
# Check if port is in use
netstat -ano | findstr :5000
# Kill if needed
taskkill /PID <pid> /F
# Restart
node server.js
```

---

## Expected Test Results

| Test | Status | Notes |
|------|--------|-------|
| Backend health check | ✅ | Should return JSON |
| Frontend on PC | ✅ | UI should render |
| Frontend on Mobile | ✅ | Should load without errors |
| API requests | ✅ | Should see network requests |
| WebSocket | ✅ | Should establish connection |
| Data loading | ✅ | Should see travel data |
| Login/Register | ✅ | Authentication should work |
| Bookings | ✅ | CRUD operations should work |

---

## Performance Notes

**First Load**: 10-15 seconds (React compilation + WebSocket setup)  
**Subsequent Loads**: 2-3 seconds (cached)  
**API Response Time**: 100-500ms (depending on operations)  

---

## Contact & Support

If issues persist:
1. Check [NETWORK_FIX_COMPLETE.md](NETWORK_FIX_COMPLETE.md) - Fix details
2. Run [QUICK_SETUP.bat](QUICK_SETUP.bat) - Automatic setup
3. Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md) - Common solutions

**Status**: Ready to test on mobile! 🚀
