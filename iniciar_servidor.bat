@echo off
title Servidor ChefVoz - Puerto 3005
echo ===================================================
echo   Iniciando Servidor ChefVoz (Asistente de Voz)
echo   Puerto: 3005
echo ===================================================
echo.
node servidor.cjs
if errorlevel 1 (
    echo.
    echo Ocurrio un error al intentar iniciar el servidor.
    echo Asegurate de tener Node.js instalado y estar en la carpeta correcta.
)
pause
