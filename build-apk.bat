@echo off
setlocal
cd /d "%~dp0"
echo ============================================================
echo   Portugues com Metin - Gerador Local de APK (sem GitHub)
echo ============================================================
where node >nul 2>nul
if errorlevel 1 (
  echo [ERRO] Node.js 20+ nao encontrado. Instala Node.js primeiro.
  pause
  exit /b 1
)
node scripts\build-local-apk.js
if errorlevel 1 (
  echo.
  echo Ocorreu um erro ao gerar o APK. Verifica as mensagens acima.
  pause
  exit /b 1
)
echo.
echo Concluido! Procura o ficheiro portugues-com-metin.apk nesta pasta.
pause
