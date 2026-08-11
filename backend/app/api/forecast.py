from fastapi import APIRouter, Query
from app.schemas.forecast import AQIForecastResponse
from app.ml.predictor import ml_predictor
from app.services.aqi_provider import DemoAQIProvider, get_aqi_service

router = APIRouter(prefix="/forecast", tags=["ML Forecasting"])

@router.get("", response_model=AQIForecastResponse)
def get_aqi_forecast(
    lat: float = Query(28.6139, description="Latitude"),
    lng: float = Query(77.2090, description="Longitude"),
    location_name: str = Query("Current Location")
):
    aqi_svc = get_aqi_service()
    current_data = aqi_svc.get_current_aqi(lat, lng)
    base_aqi = current_data["aqi"]

    forecasts = ml_predictor.predict_next_24_hours(base_aqi, lat, lng)
    is_demo = isinstance(aqi_svc, DemoAQIProvider)

    return {
        "location": location_name,
        "latitude": lat,
        "longitude": lng,
        "model_name": "PyTorch LSTM Neural Network (Time Series)",
        "is_demo": is_demo,
        "forecasts": forecasts
    }
