@echo off
echo.
echo ========================================
echo   COLECTIVA - Backend Iniciando
echo ========================================
echo.

REM Verificar si node_modules existe
if not exist "node_modules\" (
    echo [INFO] Instalando dependencias...
    call npm install
    echo.
)

echo [INFO] Iniciando servidor en modo desarrollo...
echo.
call npm run dev

