from pydantic import BaseModel
from datetime import datetime
from typing import List

class ForecastItem(BaseModel):
    forecast_hour: int
    forecast_time: datetime
    predicted_aqi: int
    predicted_pm25: float
    predicted_pm10: float
    category: str
    confidence_score: float

class AQIForecastResponse(BaseModel):
    location: str
    latitude: float
    longitude: float
    model_name: str = "LSTM-GRU Time Series Model"
    is_demo: bool = False
    forecasts: List[ForecastItem]
