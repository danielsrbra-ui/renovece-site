@echo off
rem Publica as alteracoes do site Renovece no GitHub Pages
cd /d "%~dp0"
set PATH=%PATH%;C:\Program Files\Git\cmd
git add -A
git commit -m "Atualiza site"
git push
echo.
echo Pronto! Em 1-2 minutos o site atualiza em https://danielsrbra-ui.github.io/renovece-site/
pause
