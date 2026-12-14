@echo off
title CareerPilot AI - Live Demo Launcher
echo ============================================================
echo   Starting CareerPilot AI (Backend + Frontend) for Demo
echo ============================================================
echo.

echo [1/2] Launching FastAPI Backend on http://localhost:8000 ...
start "CareerPilot AI - Backend (8000)" cmd /k "cd /d %~dp0backend && py -3.12 -m uvicorn main:app --host 0.0.0.0 --port 8000"

timeout /t 3 /nobreak > nul

echo [2/2] Launching React Frontend on http://localhost:5173 ...
start "CareerPilot AI - Frontend (5173)" cmd /k "cd /d %~dp0frontend && npm run dev -- --port 5173"

timeout /t 4 /nobreak > nul
echo Opening http://localhost:5173 in your default browser...
start http://localhost:5173

echo.
echo Both servers are running! Keep the two terminal windows open during the demo.
pause
