@echo off
setlocal
cd /d "%~dp0"

set "PORT=%~1"
if "%PORT%"=="" set "PORT=8080"

title Speak Flow Website Server

where node >nul 2>&1
if %errorlevel%==0 (
  node "%~dp0scripts\server.js" %PORT%
  goto :end
)

where python >nul 2>&1
if %errorlevel%==0 (
  echo.
  echo   Speak Flow Website is running ^(Python HTTP Server^)
  echo   Local URL : http://127.0.0.1:%PORT%
  echo   Press Ctrl+C to stop the server.
  echo.
  start "" "http://127.0.0.1:%PORT%"
  python -m http.server %PORT% --bind 127.0.0.1
  goto :end
)

echo Node.js or Python was not found on PATH.
echo Opening index.html directly in your default browser...
start "" "%~dp0index.html"

:end
endlocal
