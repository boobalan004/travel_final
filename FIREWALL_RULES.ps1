# Firewall Rules for Travel App
# Run this as Administrator

Write-Host "`n=====================================" -ForegroundColor Cyan
Write-Host "Setting up Firewall Rules" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan

# Check if running as Administrator
$isAdmin = ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole] "Administrator")
if (-not $isAdmin) {
    Write-Host "`n[ERROR] This script requires Administrator privileges!" -ForegroundColor Red
    Write-Host "Please right-click PowerShell and select 'Run as Administrator'" -ForegroundColor Yellow
    pause
    exit
}

# Remove existing rules if they exist
Write-Host "`n[1] Cleaning up existing rules..." -ForegroundColor Yellow
Remove-NetFirewallRule -DisplayName "Node.js Port 3000 (Frontend)" -ErrorAction SilentlyContinue
Remove-NetFirewallRule -DisplayName "Node.js Port 5000 (Backend)" -ErrorAction SilentlyContinue

# Add rule for Port 3000 (Frontend)
Write-Host "[2] Adding rule for Port 3000 (Frontend)..." -ForegroundColor Yellow
New-NetFirewallRule `
    -DisplayName "Node.js Port 3000 (Frontend)" `
    -Direction Inbound `
    -Action Allow `
    -Protocol TCP `
    -LocalPort 3000 `
    -Program "C:\Program Files\nodejs\node.exe" `
    -ErrorAction SilentlyContinue | Out-Null

if ($?) {
    Write-Host "     ✓ Port 3000 rule added successfully" -ForegroundColor Green
} else {
    Write-Host "     ✗ Failed to add port 3000 rule" -ForegroundColor Red
}

# Add rule for Port 5000 (Backend)
Write-Host "[3] Adding rule for Port 5000 (Backend)..." -ForegroundColor Yellow
New-NetFirewallRule `
    -DisplayName "Node.js Port 5000 (Backend)" `
    -Direction Inbound `
    -Action Allow `
    -Protocol TCP `
    -LocalPort 5000 `
    -Program "C:\Program Files\nodejs\node.exe" `
    -ErrorAction SilentlyContinue | Out-Null

if ($?) {
    Write-Host "     ✓ Port 5000 rule added successfully" -ForegroundColor Green
} else {
    Write-Host "     ✗ Failed to add port 5000 rule" -ForegroundColor Red
}

# Verify rules were created
Write-Host "`n[4] Verifying firewall rules..." -ForegroundColor Yellow
$rule3000 = Get-NetFirewallRule -DisplayName "Node.js Port 3000 (Frontend)" -ErrorAction SilentlyContinue
$rule5000 = Get-NetFirewallRule -DisplayName "Node.js Port 5000 (Backend)" -ErrorAction SilentlyContinue

if ($rule3000) {
    Write-Host "     ✓ Port 3000 rule is active" -ForegroundColor Green
} else {
    Write-Host "     ✗ Port 3000 rule not found" -ForegroundColor Red
}

if ($rule5000) {
    Write-Host "     ✓ Port 5000 rule is active" -ForegroundColor Green
} else {
    Write-Host "     ✗ Port 5000 rule not found" -ForegroundColor Red
}

Write-Host "`n=====================================" -ForegroundColor Cyan
Write-Host "Firewall setup complete!" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Cyan

Write-Host "`nYou can now access:" -ForegroundColor Cyan
Write-Host "  • Frontend: http://192.168.29.167:3000" -ForegroundColor White
Write-Host "  • Backend:  http://192.168.29.167:5000" -ForegroundColor White
Write-Host "`nFrom your mobile device on the same network.`n" -ForegroundColor Cyan

pause
