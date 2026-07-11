# Stop stray Node processes that may lock node_modules
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 1

Write-Host "Removing node_modules..." -ForegroundColor Yellow
if (Test-Path "node_modules") {
    Remove-Item -Recurse -Force "node_modules" -ErrorAction SilentlyContinue
    if (Test-Path "node_modules") {
        # Retry with rimraf if direct delete fails
        npx --yes rimraf node_modules
    }
}

Write-Host "Removing .next and package-lock.json..." -ForegroundColor Yellow
Remove-Item -Recurse -Force ".next" -ErrorAction SilentlyContinue
Remove-Item -Force "package-lock.json" -ErrorAction SilentlyContinue

Write-Host "Running npm install..." -ForegroundColor Green
npm install

if ($LASTEXITCODE -eq 0) {
    Write-Host "`nInstall complete. Run: npm run dev" -ForegroundColor Green
} else {
    Write-Host "`nInstall failed. Try running PowerShell as Administrator." -ForegroundColor Red
}
