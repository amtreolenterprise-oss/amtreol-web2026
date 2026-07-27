# Requires -RunAsAdministrator

# Check current branch
$currentBranch = git rev-parse --abbrev-ref HEAD
if ($currentBranch -ne "live-review") {
    Write-Host ""
    Write-Host "ERROR: You must be on the live-review branch to publish."
    Write-Host "Current branch: $currentBranch"
    Write-Host "Run: git checkout live-review"
    Write-Host ""
    pause
    exit 1
}

Write-Host "Publishing live-review branch to Vercel..."

# Stage all changes
git add -A

# Check for changes
$hasChanges = git diff --quiet --cached; if ($LASTEXITCODE -ne 0) { $hasChanges = $true }
$hasChanges = $hasChanges -or (git diff --quiet; if ($LASTEXITCODE -ne 0) { $true })

if (-not $hasChanges) {
    Write-Host "No changes to commit."
    goto Push
}

# Create timestamped commit
$timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
$commitMsg = "Review update: $timestamp"

git commit -m $commitMsg
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Commit failed."
    pause
    exit 1
}

:Push
# Push to origin
Write-Host "Pushing to origin/live-review..."
git push origin live-review
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Push failed."
    pause
    exit 1
}

Write-Host ""
Write-Host "Successfully pushed to live-review branch."
Write-Host ""
Write-Host "STABLE REVIEW URL: https://amtreol-web2026.vercel.app"
Write-Host ""
Write-Host "Wait for Vercel deployment to become READY..."
Write-Host "You can check deployment status at: https://vercel.com/amtreolenterprise-oss/amtreol-web2026/deployments"
Write-Host ""
pause