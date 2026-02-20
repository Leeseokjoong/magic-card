@echo off
set "PATH=C:\Program Files\nodejs;%PATH%"
echo Building app for production...
call npm run build
echo.
echo Build complete! Files are in the "dist" folder.
pause
