@echo off
set "PATH=C:\Program Files\nodejs;%PATH%"

echo Creating temp app...
call npm create vite@latest _temp_app -- --template react

echo Moving files...
cd _temp_app
xcopy . .. /E /H /Y
cd ..

echo Cleaning up temp folder...
rmdir /S /Q _temp_app

echo Installing dependencies...
call npm install
call npm install react-router-dom zustand jspdf html2canvas
