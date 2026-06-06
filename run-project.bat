@echo off
title AI-Powered Data Analytics Dashboard Launcher
echo ==================================================
echo    AI-Powered Data Analytics Dashboard Launcher   
echo ==================================================
echo 1. Start Frontend Client (React + Vite)
echo 2. Start Backend Server (Express + Mongoose)
echo 3. Start AI Service (FastAPI)
echo 4. Start All Services Concurrently
echo 5. Exit
echo ==================================================
set /p choice="Select an option [1-5]: "

if "%choice%"=="1" (
    echo Starting Frontend Client...
    cd client
    npm run dev
)
if "%choice%"=="2" (
    echo Starting Backend Server...
    cd server
    if not exist .env (
        echo Creating .env file from .env.example...
        copy .env.example .env
    )
    npm run dev
)
if "%choice%"=="3" (
    echo Starting AI Service...
    cd ai-service
    if not exist venv (
        echo Creating Python virtual environment...
        python -m venv venv
    )
    call venv\Scripts\activate
    pip install -r requirements.txt
    if not exist .env (
        echo Creating .env file from .env.example...
        copy .env.example .env
    )
    uvicorn main:app --reload --port 8000
)
if "%choice%"=="4" (
    echo Launching all services concurrently in separate CMD windows...
    start cmd /k "cd client && npm run dev"
    start cmd /k "cd server && (if not exist .env copy .env.example .env) && npm run dev"
    start cmd /k "cd ai-service && (if not exist venv python -m venv venv) && call venv\Scripts\activate && pip install -r requirements.txt && (if not exist .env copy .env.example .env) && uvicorn main:app --reload --port 8000"
)
if "%choice%"=="5" (
    exit
)
pause
