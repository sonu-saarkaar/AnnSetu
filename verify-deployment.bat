@echo off
REM AnnSetu Production Deployment Verification Script (Windows)
REM Run this before demo to verify everything is working

echo.
echo ========================================
echo. AnnSetu Production Verification
echo ========================================
echo.

REM Configuration
set BACKEND_URL=https://annsetu-backend-xxx.onrender.com
set FRONTEND_URL=https://annsetu.vercel.app

if not "%1"=="" set BACKEND_URL=%1
if not "%2"=="" set FRONTEND_URL=%2

echo Backend URL:  %BACKEND_URL%
echo Frontend URL: %FRONTEND_URL%
echo.

REM Test 1: Backend Health Check
echo Checking Backend Health...
powershell -Command "try { $response = Invoke-WebRequest -Uri '%BACKEND_URL%/health' -UseBasicParsing; if ($response.StatusCode -eq 200) { Write-Host '[PASS] Backend responding' -ForegroundColor Green } else { Write-Host '[FAIL] Backend not responding' -ForegroundColor Red } } catch { Write-Host '[FAIL] Backend unreachable' -ForegroundColor Red }"

REM Test 2: Frontend Accessible
echo Checking Frontend...
powershell -Command "try { $response = Invoke-WebRequest -Uri '%FRONTEND_URL%' -UseBasicParsing; if ($response.StatusCode -eq 200) { Write-Host '[PASS] Frontend accessible' -ForegroundColor Green } else { Write-Host '[FAIL] Frontend not accessible' -ForegroundColor Red } } catch { Write-Host '[FAIL] Frontend unreachable' -ForegroundColor Red }"

echo.
echo ========================================
echo VERIFICATION COMPLETE
echo ========================================
echo.
echo Demo Credentials:
echo   Admin:     admin@annsetu.com / Admin@123
echo   Donor:     donor@annsetu.com / Donor@123
echo   Receiver:  receiver@annsetu.com / Receiver@123
echo   Volunteer: volunteer@annsetu.com / Volunteer@123
echo.
echo Need help? See DEPLOYMENT_GUIDE.md
echo.
pause
