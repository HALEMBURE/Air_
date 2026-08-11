from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List
from app.database.session import get_db
from app.database import models
from app.schemas.aqi import AQIReadingOut, WeatherReadingOut, MapStationOut
from app.services.aqi_provider import get_aqi_service, get_aqi_category
from app.services.weather_provider import get_weather_service
from app.services.spatial_service import idw_interpolation

router = APIRouter(prefix="/aqi", tags=["Air Quality & Weather"])

@router.get("/current", response_model=AQIReadingOut)
def get_current_aqi(
    lat: float = Query(28.6139, description="Latitude"),
    lng: float = Query(77.2090, description="Longitude")
):
    aqi_svc = get_aqi_service()
    return aqi_svc.get_current_aqi(lat, lng)

@router.get("/weather", response_model=WeatherReadingOut)
def get_current_weather(
    lat: float = Query(28.6139),
    lng: float = Query(77.2090)
):
    weather_svc = get_weather_service()
    return weather_svc.get_current_weather(lat, lng)

@router.get("/map", response_model=List[MapStationOut])
def get_monitoring_stations(db: Session = Depends(get_db)):
    stations = db.query(models.EnvironmentalReading).order_by(models.EnvironmentalReading.id.desc()).limit(15).all()
    if not stations:
        # Fallback default stations if DB is unseeded
        return [
            {"id": 1, "name": "Anand Vihar Station", "latitude": 28.6469, "longitude": 77.3160, "aqi": 215, "pm25": 118.5, "pm10": 185.0, "category": "Very Unhealthy", "source": "WAQI API"},
            {"id": 2, "name": "Connaught Place Station", "latitude": 28.6315, "longitude": 77.2167, "aqi": 142, "pm25": 65.0, "pm10": 110.0, "category": "Unhealthy for Sensitive Groups", "source": "OpenAQ API"},
            {"id": 3, "name": "Bandra West Station", "latitude": 19.0596, "longitude": 72.8295, "aqi": 88, "pm25": 38.0, "pm10": 65.0, "category": "Moderate", "source": "CPCB Feed"},
            {"id": 4, "name": "T Nagar Station", "latitude": 13.0418, "longitude": 80.2341, "aqi": 62, "pm25": 28.0, "pm10": 45.0, "category": "Moderate", "source": "CPCB Feed"},
            {"id": 5, "name": "Salt Lake Station", "latitude": 22.5867, "longitude": 88.4171, "aqi": 115, "pm25": 52.0, "pm10": 90.0, "category": "Unhealthy for Sensitive Groups", "source": "WAQI API"}
        ]

    res = []
    for st in stations:
        res.append({
            "id": st.id,
            "name": st.station_name,
            "latitude": st.latitude,
            "longitude": st.longitude,
            "aqi": st.aqi,
            "pm25": st.pm25,
            "pm10": st.pm10,
            "category": get_aqi_category(st.aqi),
            "source": st.source
        })
    return res

@router.get("/interpolate")
def interpolate_aqi_point(
    lat: float = Query(...),
    lng: float = Query(...),
    db: Session = Depends(get_db)
):
    stations = db.query(models.EnvironmentalReading).limit(20).all()
    station_dicts = [
        {"latitude": st.latitude, "longitude": st.longitude, "aqi": st.aqi}
        for st in stations
    ] if stations else [
        {"latitude": 28.6469, "longitude": 77.3160, "aqi": 215},
        {"latitude": 28.6315, "longitude": 77.2167, "aqi": 142},
        {"latitude": 19.0596, "longitude": 72.8295, "aqi": 88},
        {"latitude": 13.0418, "longitude": 80.2341, "aqi": 62}
    ]

    estimated_aqi = idw_interpolation(lat, lng, station_dicts)
    aqi_val = int(round(estimated_aqi))

    return {
        "latitude": lat,
        "longitude": lng,
        "estimated_aqi": aqi_val,
        "category": get_aqi_category(aqi_val),
        "method": "Inverse Distance Weighting (IDW)"
    }
