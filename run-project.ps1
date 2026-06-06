# AI-Powered Data Analytics Dashboard Launcher
# Run this script with: .\run-project.ps1

Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "   AI-Powered Data Analytics Dashboard Launcher   " -ForegroundColor Cyan
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "1. Start Frontend Client (React + Vite)"
Write-Host "2. Start Backend Server (Express + Mongoose)"
Write-Host "3. Start AI Service (FastAPI)"
Write-Host "4. Start All Services Concurrently (Open in New Windows)"
Write-Host "5. Exit"
Write-Host "==================================================" -ForegroundColor Cyan

$choice = Read-Host "Select an option [1-5]"

switch ($choice) {
    "1" {
        Write-Host "Starting Frontend Client..." -ForegroundColor Green
        cd client
        npm run dev
    }
    "2" {
        Write-Host "Starting Backend Server..." -ForegroundColor Green
        cd server
        if (-not (Test-Path .env)) {
            Write-Host "Creating .env file from .env.example..." -ForegroundColor Yellow
            Copy-Item .env.example .env
        }
        npm run dev
    }
    "3" {
        Write-Host "Starting AI Service (FastAPI)..." -ForegroundColor Green
        cd ai-service
        
        # Check and create Virtual Environment if needed
        if (-not (Test-Path venv)) {
            Write-Host "Creating Python virtual environment..." -ForegroundColor Yellow
            python -m venv venv
        }
        
        # Activate and install dependencies
        Write-Host "Activating virtual environment & verifying requirements..." -ForegroundColor Yellow
        & .\venv\Scripts\Activate.ps1
        pip install -r requirements.txt
        
        if (-not (Test-Path .env)) {
            Write-Host "Creating .env file from .env.example..." -ForegroundColor Yellow
            Copy-Item .env.example .env
        }
        
        Write-Host "Starting FastAPI server..." -ForegroundColor Green
        uvicorn main:app --reload --port 8000
    }
    "4" {
        Write-Host "Launching all services concurrently..." -ForegroundColor Green
        
        # Launch Frontend
        Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd client; Write-Host 'Starting Client...'; npm run dev"
        
        # Launch Backend
        Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd server; if (-not (Test-Path .env)) { Copy-Item .env.example .env }; Write-Host 'Starting Express Server...'; npm run dev"
        
        # Launch AI Service
        Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd ai-service; if (-not (Test-Path venv)) { python -m venv venv }; & .\venv\Scripts\Activate.ps1; pip install -r requirements.txt; if (-not (Test-Path .env)) { Copy-Item .env.example .env }; Write-Host 'Starting FastAPI AI Service...'; uvicorn main:app --reload --port 8000"
        
        Write-Host "All services launched in separate windows!" -ForegroundColor Green
    }
    "5" {
        Write-Host "Exiting." -ForegroundColor Gray
        exit
    }
    default {
        Write-Host "Invalid option selected." -ForegroundColor Red
    }
}
