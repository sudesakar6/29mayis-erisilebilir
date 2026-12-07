@echo off
chcp 65001 >nul
setlocal
title 29 Mayis - Yerel Baslatici
cd /d "%~dp0"

where npx >nul 2>&1
if errorlevel 1 (
    echo [HATA] Node.js bulunamadi. https://nodejs.org adresinden kurup tekrar deneyin.
    pause
    exit /b 1
)

rem Site sunucusu (port 5500) zaten calisiyorsa (or. VS Code Live Server) tekrar baslatma
netstat -ano | findstr /r /c:":5500 .*LISTENING" >nul
if errorlevel 1 (
    echo Site sunucusu baslatiliyor, ilk seferde paket indirilebilir...
    start "Site Sunucusu (kapatmayin)" /d "%~dp0" cmd /k "npx --yes http-server@14.1.1 . -a 127.0.0.1 -p 5500 -c-1"
    for /l %%i in (1,1,30) do (
        netstat -ano | findstr /r /c:":5500 .*LISTENING" >nul && goto hazir
        timeout /t 1 /nobreak >nul
    )
) else (
    echo Site sunucusu zaten calisiyor: http://localhost:5500
)

:hazir
start "" "http://localhost:5500/index.html"

echo.
echo Site tarayicida acildi: http://localhost:5500
echo Sesli komut icin sitede "Engelsiz Surum"u acin, sonra mikrofon dugmesine basin veya Alt+V.
echo Sesli komut Chrome veya Edge ile calisir.
echo Kapatmak icin "Site Sunucusu" penceresini kapatin.
echo.
pause
