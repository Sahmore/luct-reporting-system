# Build frontend and run backend in production for local smoke testing
# Usage: .\scripts\build-and-run-prod.ps1

Set-StrictMode -Version Latest

$repoRoot = Split-Path -Parent $MyInvocation.MyCommand.Definition
Write-Host "Repository root: $repoRoot"

# 1. Install root/frontend deps and build
Write-Host "Installing frontend dependencies..."
pm install

Write-Host "Building frontend (production)..."
npm run build

# 2. Install backend deps (optional) and start backend with NODE_ENV=production
Write-Host "Installing backend dependencies..."
Push-Location (Join-Path $repoRoot 'backend')
npm install

Write-Host "Starting backend in production (PORT=5000)..."
$env:NODE_ENV = 'production'
$env:PORT = $env:PORT -or '5000'
# Use npm run start:prod which sets NODE_ENV via cross-env; ensure cross-env available
npm run start:prod

Pop-Location
