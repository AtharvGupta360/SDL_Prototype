@echo off
echo Starting AI Fault Localization Tool - Demo Mode
echo.
echo This will run the frontend with simulated backend functionality.
echo No Python installation required for demo mode.
echo.
cd frontend
set REACT_APP_DEMO_MODE=true
npm install
npm start