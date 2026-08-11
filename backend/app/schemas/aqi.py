from pydantic import BaseModel
from datetime import datetime

class AQIReadingOut(BaseModel):
    station_name: str
    latitude: float
    longitude: float
    pm25: float
    pm10: float
    no2: float
    o3: float
    co: float
    aqi: int
    category: str
    source: str
    timestamp: datetime

    class Config:
        from_attributes = True

class WeatherReadingOut(BaseModel):
    location: str
    temperature: float
    humidity: float
    wind_speed: float
    pressure: float
    timestamp: datetime

    class Config:
        from_attributes = True

class MapStationOut(BaseModel):
    id: int
    name: str
    latitude: float
    longitude: float
    aqi: int
    pm25: float
    pm10: float
    category: str
    source: str
