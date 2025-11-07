@echo off
echo Starting Digital Wellness Application...
echo.
echo Starting Backend and Frontend servers...
echo.

cd backend
start "Backend Server" cmd /k "npm start"

cd ../frontend
start "Frontend Server" cmd /k "npm run dev"

cd ..

echo.
echo ============================================
echo Both servers are starting!
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo ============================================
echo.
echo Press any key to exit this window...
echo (Servers will continue running in separate windows)
pause > nul

