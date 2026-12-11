@echo off
echo ============================================
echo   RABI'S LABEL - Setup Script
echo ============================================
echo.
echo [1/2] Installing packages...
call npm install
if %errorlevel% neq 0 (
  echo ERROR: npm install failed. Make sure Node.js is installed.
  pause
  exit /b 1
)
echo.
echo ============================================
echo   SETUP COMPLETE!
echo ============================================
echo.
echo   NEXT STEPS:
echo.
echo   1. Open .env.local and add your MongoDB URI
echo      Get it free from: https://cloud.mongodb.com
echo.
echo   2. Run the dev server:
echo      npm run dev
echo.
echo   3. Open browser and go to:
echo      http://localhost:3000/api/setup
echo      (This creates your admin account)
echo.
echo   4. Login at:
echo      http://localhost:3000/admin/login
echo      Email:    admin@rabislabel.com
echo      Password: RabiAdmin@2024
echo.
pause
