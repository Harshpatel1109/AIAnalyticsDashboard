import pandas as pd
import numpy as np
from typing import List, Dict, Any

class AnalyticsEngine:
    @staticmethod
    def calculate_summary(data_points: List[Dict[str, Any]]) -> Dict[str, Any]:
        """
        Computes standard statistics (mean, median, std dev, min, max) for given dataset points.
        """
        if not data_points:
            return {"count": 0, "mean": 0, "median": 0, "std": 0, "min": 0, "max": 0}
        
        df = pd.DataFrame(data_points)
        values = df['value'].astype(float)
        
        return {
            "count": int(values.count()),
            "mean": float(values.mean()),
            "median": float(values.median()),
            "std": float(values.std()) if len(values) > 1 else 0.0,
            "min": float(values.min()),
            "max": float(values.max()),
        }

    @staticmethod
    def generate_predictions(data_points: List[Dict[str, Any]], steps: int = 3) -> List[Dict[str, Any]]:
        """
        Calculates simple linear trend projections as dummy prediction models.
        """
        if len(data_points) < 2:
            return []
            
        df = pd.DataFrame(data_points)
        y = df['value'].astype(float).values
        x = np.arange(len(y))
        
        # Simple linear fit
        slope, intercept = np.polyfit(x, y, 1)
        
        predictions = []
        last_index = len(y) - 1
        for i in range(1, steps + 1):
            next_x = last_index + i
            pred_val = slope * next_x + intercept
            predictions.append({
                "label": f"Projected {i}",
                "value": float(pred_val)
            })
            
        return predictions
