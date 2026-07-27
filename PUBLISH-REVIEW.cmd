@echo off
cd /d "%~dp0"

for /f "delims=" %%B in ('git branch --show-current') do set BRANCH=%%B

if /I not "%BRANCH%"=="live-review" (
    echo.
    echo ERROR: Current branch is %BRANCH%
    echo First run: git switch live-review
    echo.
    pause
    exit /b 1
)

git add -A
git diff --cached --quiet

if %errorlevel%==0 (
    echo.
    echo No new changes found.
    echo.
    pause
    exit /b 0
)

git commit -m "Amtreol live review update"
git push

echo.
echo Changes uploaded successfully.
echo Wait until Vercel deployment becomes READY.
echo Then ask ChatGPT to refresh the same review link.
echo.
pause
