from pydantic import BaseModel, Field
from typing import List, Dict, Optional, Any

class DataPoint(BaseModel):
    label: str
    value: float

class AnalysisRequest(BaseModel):
    data_points: List[DataPoint] = Field(..., description="List of visual data points to analyze")
    parameters: Optional[Dict[str, Any]] = Field(default=None, description="Optional calculation or algorithm parameters")

class AnalysisResponse(BaseModel):
    status: str
    summary: Dict[str, Any]
    predictions: Optional[List[Dict[str, Any]]] = None
