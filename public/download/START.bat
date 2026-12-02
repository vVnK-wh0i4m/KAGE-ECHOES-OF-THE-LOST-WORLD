@echo off
title KAGE: Echoes of the Lost World - Launcher
setlocal

echo ================================================================
echo   KAGE: ECHOES OF THE LOST WORLD
echo   starting local server and opening the game...
echo ================================================================

cd /d "%~dp0"

where bun >nul 2>nul
if %errorlevel%==0 (
  set RUNNER=bun
  goto :run
)
where node >nul 2>nul
if %errorlevel%==0 (
  set RUNNER=npm
  goto :run
)

echo [ERROR] Neither bun nor node was found on this machine.
echo.
echo Install ONE of the following, then run START.bat again:
echo   - Node.js LTS  https://nodejs.org  ^(with npm, included^)
echo   - Bun          https://bun.sh
echo.
pause
exit /b 1

:run
echo [INFO] Checking dependencies...
if not exist "node_modules" (
  echo [INFO] Installing dependencies ^(first run, may take a few minutes^)...
  if "%RUNNER%"=="bun" (
    bun install
  ) else (
    call npm install --no-fund --no-audit
  )
  if errorlevel 1 (
    echo [ERROR] Dependency installation failed. Check your internet connection.
    pause
    exit /b 1
  )
)

echo [INFO] Starting the dev server on port 3000...
start "" cmd /c "timeout /t 12 >nul & start http://localhost:3000"
if "%RUNNER%"=="bun" (
  bun run dev
) else (
  call npm run dev
)

endlocal
