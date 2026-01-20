# 📱 Mobile Hotspot Setup Guide

## Quick Setup for Mobile Testing via Hotspot

### **Step 1: Get Your Laptop's IP Address**

**Windows PowerShell:**
```powershell
ipconfig | findstr "IPv4 Address"
```

Look for an IP like: `192.168.43.100` or `192.168.1.105`

---

### **Step 2: Configure Frontend (.env file)**

Edit `D:\company\travel\myapp\.env`:

```env
# For MOBILE hotspot (replace with YOUR laptop IP):
REACT_APP_API_URL=http://192.168.43.100:5000
```

Replace `192.168.43.100` with your actual IP from Step 1.

---

### **Step 3: Start Backend**

**Terminal 1:**
```powershell
cd D:\company\travel\backend
npm start
```

✅ Should show:
```
✓ Backend server is running
  - Network: http://192.168.43.100:5000
```

---

### **Step 4: Start Frontend**

**Terminal 2:**
```powershell
cd D:\company\travel\myapp
npm start
```

Wait for: `Compiled successfully!`

---

### **Step 5: Open on Mobile Phone**

1. Connect phone to **same hotspot** as laptop
2. Open browser (Chrome/Safari)
3. Go to: `http://192.168.43.100:3000`
   - Replace `192.168.43.100` with YOUR IP

4. **Login and test IPConfig link** ✅

---

## ✅ Troubleshooting Checklist

| Issue | Fix |
|-------|-----|
| Mobile shows "Cannot connect" | Check `.env` has correct IP and both servers running |
| API calls fail | Verify `REACT_APP_API_URL` in `.env` |
| Need to switch back to localhost | Change `.env` to `http://localhost:5000` and restart frontend |
| Firewall blocks Node.js | Allow Node.js through Windows Firewall |

---

## 🔄 Quick IP Changer Script

**Save as `set-mobile-ip.ps1`:**
```powershell
# Get your IP
$ip = (ipconfig | Select-String "IPv4 Address" | Select-Object -Last 1).ToString().Split(":")[-1].Trim()
Write-Host "Your IP: $ip"

# Update .env
$envFile = "myapp\.env"
$content = @"
REACT_APP_API_URL=http://$ip:5000
"@
$content | Out-File -FilePath $envFile -Encoding UTF8
Write-Host "✓ Updated .env with IP: $ip"
```

Run it:
```powershell
.\set-mobile-ip.ps1
```

---

## 📋 Summary

- **Laptop (localhost):** `http://localhost:3000`
- **Mobile (via hotspot):** `http://192.168.x.x:3000` (use YOUR IP)
- **Backend must listen on:** `0.0.0.0` ✓ (already configured)
- **Frontend must have correct IP in `.env`**

Enjoy mobile testing! 🎉
