@echo off
echo ================================================
echo Railway Newsletter Generator - Startup Script
echo ================================================
echo.

REM Check if we're in the right directory
if not exist "package.json" (
    echo ERROR: package.json not found!
    echo Please run this script from the newsletter-weekly directory.
    echo.
    pause
    exit /b 1
)

REM Check if node_modules exists, if not run npm install
if not exist "node_modules\" (
    echo [1/2] Installing dependencies...
    echo This may take a few minutes on first run.
    echo.
    call npm install
    if errorlevel 1 (
        echo.
        echo ERROR: npm install failed!
        echo Please make sure Node.js is installed.
        echo.
        pause
        exit /b 1
    )
    echo.
    echo Dependencies installed successfully!
    echo.
) else (
    echo [1/2] Dependencies already installed, skipping...
    echo.
)

echo [2/2] Starting development server...
echo.
echo The application will open in your browser at http://localhost:3000
echo.
echo IMPORTANT:
echo - Don't forget to add your Claude API key in Settings!
echo - Get it from: https://console.anthropic.com/
echo.
echo Press Ctrl+C to stop the server when done.
echo ================================================
echo.

REM Start the dev server (this will block until Ctrl+C)
call npm run dev

REM This only runs after Ctrl+C
echo.
echo Server stopped. Goodbye!
pause
