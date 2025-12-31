@echo off
echo.
echo ========================================
echo   COLECTIVA - Iniciando Sistema Completo
echo ========================================
echo.

REM Verificar si Node.js está instalado
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js no esta instalado!
    echo Por favor instala Node.js desde https://nodejs.org
    pause
    exit /b 1
)

echo [INFO] Node.js detectado: 
node --version
echo.

REM ==================== BACKEND ====================
echo [1/2] Iniciando Backend...
echo.

cd backend

REM Instalar dependencias si no existen
if not exist "node_modules\" (
    echo [INFO] Instalando dependencias del backend...
    call npm install
    echo.
)

echo [INFO] Backend corriendo en http://localhost:3001
start "Colectiva Backend" cmd /k "npm run dev"

cd ..

timeout /t 3 /nobreak >nul

REM ==================== FRONTEND ====================
echo.
echo [2/2] Iniciando Frontend...
echo.

cd frontend

REM Instalar dependencias si no existen
if not exist "node_modules\" (
    echo [INFO] Instalando dependencias del frontend...
    call npm install
    echo.
)

echo [INFO] Frontend corriendo en http://localhost:5173
start "Colectiva Frontend" cmd /k "npm run dev"

cd ..

echo.
echo ========================================
echo   COLECTIVA - Sistema Iniciado!
echo ========================================
echo.
echo Backend:  http://localhost:3001
echo Frontend: http://localhost:5173
echo Health:   http://localhost:3001/health
echo.
echo Presiona Ctrl+C en cada ventana para detener
echo.
pause

