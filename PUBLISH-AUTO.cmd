@echo off
setlocal enabledelayedexpansion

:: Amtreol Permanent Auto-Refresh Solution
:: This script automatically updates the Vercel deployment when you make changes

:start
cls
echo Amtreol Permanent Auto-Refresh Solution
echo ======================================
echo.
echo 1. Make changes to app/website-controller.tsx
echo 2. Save the file
echo 3. This script will automatically update the Vercel deployment
echo 4. View changes at: https://amtreol-web2026.vercel.app

echo Current status: Monitoring for changes...
echo.

:: Get initial file hash
for /f "delims=" %%F in ('certutil -hashfile "app\website-controller.tsx" SHA256 ^| findstr /v "hash"') do set "oldhash=%%F"

:monitor
:: Check for file changes
timeout /t 2 >nul
for /f "delims=" %%F in ('certutil -hashfile "app\website-controller.tsx" SHA256 ^| findstr /v "hash"') do set "newhash=%%F"

:: If file changed, trigger deployment
if not "!oldhash!"=="!newhash!" (
    echo File changed! Updating Vercel deployment...

    :: Commit changes
    git add app/website-controller.tsx
    git commit -m "Auto-update: Website configuration changes"

    :: Push to Vercel
    git push origin live-review

    echo.
echo Deployment triggered! View changes at:
echo https://amtreol-web2026.vercel.app
    echo.

    :: Update hash for next comparison
    set "oldhash=!newhash!"
)

goto monitor