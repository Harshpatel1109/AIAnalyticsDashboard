from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import os
from dotenv import load_dotenv

# Load env variables
load_dotenv()

from api.endpoints import router as analytics_router

app = FastAPI(
    title="AI Analytics Service",
    description="Python FastAPI backend executing mathematical data operations",
    version="1.0.0"
)

# CORS configurations
allowed_origins = [
    "http://localhost:5000", # Server backend
    "http://localhost:5173", # Client web frontend
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Health Check Route
@app.get("/health")
async def health_check():
    return {
        "status": "UP",
        "service": "AI Analytics Service (FastAPI)"
    }

# Register Routers
app.include_router(analytics_router, prefix="/api/v1/analytics", tags=["analytics"])

if __name__ == "__main__":
    port = int(os.getenv("PORT", 8000))
    host = os.getenv("HOST", "0.0.0.0")
    debug = os.getenv("DEBUG", "True").lower() == "true"
    
    uvicorn.run("main:app", host=host, port=port, reload=debug)
