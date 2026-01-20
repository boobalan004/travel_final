# Mobile Connection Troubleshooting

## Step 1: Verify Backend is Running

**Open Terminal and run:**
```bash
cd backend
node server.js
```

**You should see:**
```
✓ Backend server is running
  - Local:   http://localhost:5000
  - Network: http://192.168.29.167:5000
✓ CORS enabled for localhost and network IP
```

**If you don't see this, report the error message.**

---

## Step 2: Verify Frontend is Running

**Open Another Terminal and run:**
```bash
cd myapp
npm start
```

**You should see:**
```
Compiled successfully!
You can now view myapp in the browser.
  Local:            http://localhost:3000
  On Your Network:  http://192.168.29.167:3000
```

**If you don't see this, report the error message.**

---

## Step 3: Test Backend Health on Desktop

**Open your desktop browser and go to:**
```
http://192.168.29.167:5000/api/health
```

**Does it show this JSON? (Yes/No)**
```json
{
  "status": "Backend is running",
  "timestamp": "2026-01-20T...",
  "database": "..."
}
```

---

## Step 4: Test Backend Health on Mobile

**On mobile phone, open browser and go to:**
```
http://192.168.29.167:5000/api/health
```

**What happens? (Choose one)**
- A) Shows JSON (backend works on mobile) → Go to Step 5
- B) "Cannot reach server" error → Go to Step 6
- C) Times out / Hangs → Go to Step 6
- D) Something else → Describe it

---

## Step 5: If Backend Works on Mobile

**Then test frontend on mobile:**
```
http://192.168.29.167:3000
```

**What do you see?**
- A) App loads with content → SUCCESS!
- B) Blank white page → Frontend issue
- C) Error message → Send exact message
- D) Cannot reach server → Firewall issue

---

## Step 6: If Backend Doesn't Work on Mobile

**Check firewall rules on desktop:**

Open Command Prompt and run:
```bash
netsh advfirewall firewall show rule name="Travel App Backend"
```

**Do you see rules for both Travel App Backend and Travel App Frontend?**
- Yes → Rule exists but might be blocked by Windows Firewall
- No → Rules not added

**If rules don't exist, run as Administrator:**
```bash
D:\company\travel\ENABLE_LAN_ACCESS.bat
```

(Right-click → Run as Administrator)

---

## Step 7: Verify Network Connection

**Check mobile is on SAME WiFi:**
- Look at WiFi network name on desktop and mobile
- They should be exactly the same

**Still not the same network?**
- Connect mobile to same WiFi network as laptop
- Wait 10 seconds for connection to stabilize

---

## Step 8: Test Connectivity

**On mobile, try to ping desktop (if available):**
```bash
ping 192.168.29.167
```

**Does it get responses?**
- Yes → Network connection OK, firewall issue
- No → Network problem, not same WiFi or IP wrong

---

## Quick Checklist

Before we troubleshoot further, answer these:

- [ ] Backend running? (Terminal shows "Backend server is running")
- [ ] Frontend running? (Terminal shows "Compiled successfully")
- [ ] Desktop can reach http://192.168.29.167:5000/api/health? (Shows JSON)
- [ ] Mobile on same WiFi as desktop?
- [ ] Windows Firewall rule added? (ENABLE_LAN_ACCESS.bat run as Admin)
- [ ] Tried accessing http://192.168.29.167:3000 on mobile?

---

## What Error on Mobile?

**When you try http://192.168.29.167:3000 on mobile, what exactly do you see?**

1. "Cannot reach server" / "ERR_CONNECT_REFUSED"
2. "This site can't be reached"
3. "Connection timeout"
4. Blank white page
5. Error message (describe it)
6. Something else (describe it)

---

## Common Fixes

### Issue: "Cannot reach server" on mobile

**Solution 1: Firewall Rules Missing**
```bash
# Right-click ENABLE_LAN_ACCESS.bat and Run as Administrator
D:\company\travel\ENABLE_LAN_ACCESS.bat
```

Then restart backend:
```bash
cd backend
node server.js
```

**Solution 2: Windows Firewall Manual Add**

Search "Windows Defender Firewall" → Open
- Click "Allow an app through firewall"
- Click "Change settings"
- Click "Allow another app"
- Browse: `C:\Program Files\nodejs\node.exe`
- Click "Add"
- Checkmark both "Private" and "Public"
- Click OK

Then restart backend.

### Issue: Backend works but frontend doesn't load

Check console on mobile for errors:
- Open DevTools (F12 on desktop, or via mobile browser)
- Look at Console tab
- Send any error messages

### Issue: Wrong IPv4 address

Verify correct IP:
```bash
ipconfig
```

Look for "IPv4 Address" under WiFi or Ethernet section.
It should say: `192.168.29.167`

---

**Answer the checklist above and let me know what error you see on mobile!**
