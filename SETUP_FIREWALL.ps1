# Add Firewall Rules for Travel App
# Right-click PowerShell and select "Run as Administrator" to execute this

# Check if running as Administrator
$isAdmin = ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole] "Administrator")

if (-not $isAdmin) {
    Write-Host "ERROR: This script requires Administrator privileges!" -ForegroundColor Red
    Write-Host "Please right-click PowerShell and select 'Run as Administrator'" -ForegroundColor Yellow
    exit 1
}

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "  Adding Firewall Rules for Travel App" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

# Add rule for Port 3000 (Frontend)
Write-Host "[1/2] Adding rule for Frontend Port 3000..." -ForegroundColor Yellow
$rule3000 = Get-NetFirewallRule -DisplayName "Travel App Frontend" -ErrorAction SilentlyContinue
if ($rule3000) {
    Write-Host "     ✓ Frontend rule already exists" -ForegroundColor Green
} else {
    New-NetFirewallRule -DisplayName "Travel App Frontend" -Direction Inbound -Action Allow -Protocol TCP -LocalPort 3000 -ErrorAction SilentlyContinue
    if ($?) {
        Write-Host "     ✓ Frontend port 3000 opened" -ForegroundColor Green
    } else {
        Write-Host "     ✗ Failed to add rule" -ForegroundColor Red
    }
}

# Add rule for Port 5000 (Backend)
Write-Host "[2/2] Adding rule for Backend Port 5000..." -ForegroundColor Yellow
$rule5000 = Get-NetFirewallRule -DisplayName "Travel App Backend" -ErrorAction SilentlyContinue
if ($rule5000) {
    Write-Host "     ✓ Backend rule already exists" -ForegroundColor Green
} else {
    New-NetFirewallRule -DisplayName "Travel App Backend" -Direction Inbound -Action Allow -Protocol TCP -LocalPort 5000 -ErrorAction SilentlyContinue
    if ($?) {
        Write-Host "     ✓ Backend port 5000 opened" -ForegroundColor Green
    } else {
        Write-Host "     ✗ Failed to add rule" -ForegroundColor Red
    }
}

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "  Firewall Configuration Complete!" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "`nYour ports are now open for LAN access.`n" -ForegroundColor Green
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Restart backend: cd backend && node server.js"
Write-Host "2. Restart frontend: cd myapp && npm start"
Write-Host "3. Test on mobile: http://192.168.29.167:3000`n"

Read-Host "Press Enter to exit"
