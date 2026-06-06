from fastapi import APIRouter, HTTPException
from models.analysis import AnalysisRequest, AnalysisResponse
from services.analytics import AnalyticsEngine

router = APIRouter()

@router.post("/analyze", response_model=AnalysisResponse)
async def analyze_data(payload: AnalysisRequest):
    try:
        points = [dp.model_dump() for dp in payload.data_points]
        
        # Calculate stats
        summary = AnalyticsEngine.calculate_summary(points)
        
        # Calculate projections
        steps = 3
        if payload.parameters and "steps" in payload.parameters:
            steps = int(payload.parameters["steps"])
            
        predictions = AnalyticsEngine.generate_predictions(points, steps)
        
        return AnalysisResponse(
            status="success",
            summary=summary,
            predictions=predictions
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
