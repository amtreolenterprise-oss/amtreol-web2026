@echo off
setlocal enabledelayedexpansion

:: Check current branch
for /f "delims=" %%b in ('git rev-parse --abbrev-ref HEAD') do set CURRENT_BRANCH=%%b

if "!CURRENT_BRANCH!" neq "live-review" (
    echo ERROR: You must be on the live-review branch to publish.
    echo Current branch: !CURRENT_BRANCH!
    echo Run: git checkout live-review
    pause
    exit /b 1
)

echo Publishing live-review branch to Vercel...

git add -A

:: Check for changes
git diff --quiet --cached && git diff --quiet
if !ERRORLEVEL! equ 0 (
    echo No changes to commit.
    goto PUSH
)

:: Create timestamped commit
set TIMESTAMP=%DATE:~-4%-%DATE:~4,2%-%DATE:~7,2% %TIME:~0,2%:%TIME:~3,2%:%TIME:~6,2%
set COMMIT_MSG=Review update: !TIMESTAMP!

git commit -m "!COMMIT_MSG!"
if !ERRORLEVEL! neq 0 (
    echo ERROR: Commit failed.
    pause
    exit /b 1
)

:PUSH
git push origin live-review
if !ERRORLEVEL! neq 0 (
    echo ERROR: Push failed.
    pause
    exit /b 1
)

echo.
echo Successfully pushed to live-review branch.
echo.
echo STABLE REVIEW URL: https://amtreol-web2026.vercel.app

echo Wait for Vercel deployment to become READY...
echo You can check deployment status at: https://vercel.com/amtreolenterprise-oss/amtreol-web2026/deployments

echo.
pause
