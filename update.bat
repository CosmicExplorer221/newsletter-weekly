@echo off
echo ================================================
echo Railway Newsletter Generator - Update Script
echo ================================================
echo.

REM Check if we're in the right directory
if not exist ".git\" (
    echo ERROR: Not a git repository!
    echo Please run this script from the newsletter-weekly directory.
    echo.
    pause
    exit /b 1
)

echo [1/3] Fetching latest changes from GitHub...
echo.
git fetch origin
if errorlevel 1 (
    echo.
    echo ERROR: Failed to fetch from GitHub!
    echo.
    pause
    exit /b 1
)

echo.
echo [2/3] Pulling latest changes...
echo.
git pull origin claude/railway-newsletter-generator-01Vn42s9Q7HjHvQonMirjWLT
if errorlevel 1 (
    echo.
    echo ERROR: Failed to pull changes!
    echo You may have local changes. Commit or stash them first.
    echo.
    pause
    exit /b 1
)

echo.
echo [3/3] Updating dependencies...
echo.
call npm install
if errorlevel 1 (
    echo.
    echo ERROR: npm install failed!
    echo.
    pause
    exit /b 1
)

echo.
echo ================================================
echo Update completed successfully!
echo Run start.bat to launch the application.
echo ================================================
echo.
pause
