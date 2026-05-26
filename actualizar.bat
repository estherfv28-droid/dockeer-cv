@echo off
echo Actualizando CV en Docker...
docker stop cv-servidoor
docker rm cv-servidoor
docker build -t mii-cv .
docker run --name cv-servidoor -p 8080:80 -d mii-cv
echo.
echo Listo! Abre http://localhost:8080 en tu navegador
pause