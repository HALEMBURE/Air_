import requests
import math
import random
from datetime import datetime
from app.core.config import settings

def get_aqi_category(aqi: int) -> str:
    if aqi <= 50:
        return "Good"
    elif aqi <= 100:
        return "Moderate"
    elif aqi <= 150:
        return "Unhealthy for Sensitive Groups"
    elif aqi <= 200:
        return "Unhealthy"
    elif aqi <= 300:
        return "Very Unhealthy"
    else:
        return "Hazardous"

class BaseAQIProvider:
    is_live: bool = False

    def get_current_aqi(self, lat: float, lng: float) -> dict:
        raise NotImplementedError

class DemoAQIProvider(BaseAQIProvider):
    """Deterministic, smooth demo AQI provider based on geographical location & time of day"""
    def get_current_aqi(self, lat: float, lng: float) -> dict:
        now = datetime.utcnow()
        hour_factor = math.sin((now.hour - 8) * math.pi / 12) * 25
        base_aqi = 85 + (abs(math.sin(lat * 10 + lng * 5)) * 60) + hour_factor
        aqi = max(20, min(350, int(base_aqi)))
        
        pm25 = round(aqi * 0.45 + (lat % 2), 1)
        pm10 = round(aqi * 0.75 + (lng % 2), 1)
        no2 = round(15.0 + (aqi * 0.12), 1)
        o3 = round(25.0 + (aqi * 0.18), 1)
        co = round(0.5 + (aqi * 0.008), 2)
        
        return {
            "station_name": f"Station ({round(lat, 2)}, {round(lng, 2)})",
            "latitude": lat,
            "longitude": lng,
            "pm25": pm25,
            "pm10": pm10,
            "no2": no2,
            "o3": o3,
            "co": co,
            "aqi": aqi,
            "category": get_aqi_category(aqi),
            "source": "DemoAQIProvider (Simulated Sensor)",
            "timestamp": now
        }

class RealWAQIProvider(BaseAQIProvider):
    is_live: bool = True

    def get_current_aqi(self, lat: float, lng: float) -> dict:
        url = f"https://api.waqi.info/feed/geo:{lat};{lng}/?token={settings.WAQI_API_KEY}"
        res = requests.get(url, timeout=5)
        data = res.json()
        if data.get("status") == "ok":
            iaqi = data["data"].get("iaqi", {})
            aqi = int(data["data"].get("aqi", 75))
            return {
                "station_name": data["data"].get("city", {}).get("name", "WAQI Station"),
                "latitude": lat,
                "longitude": lng,
                "pm25": iaqi.get("pm25", {}).get("v", round(aqi * 0.45, 1)),
                "pm10": iaqi.get("pm10", {}).get("v", round(aqi * 0.75, 1)),
                "no2": iaqi.get("no2", {}).get("v", 22.0),
                "o3": iaqi.get("o3", {}).get("v", 30.0),
                "co": iaqi.get("co", {}).get("v", 0.8),
                "aqi": aqi,
                "category": get_aqi_category(aqi),
                "source": "WAQI API",
                "timestamp": datetime.utcnow()
            }
        raise ValueError("WAQI API request failed")

def get_aqi_service() -> BaseAQIProvider:
    if settings.WAQI_API_KEY and settings.WAQI_API_KEY.strip():
        return RealWAQIProvider()
    return DemoAQIProvider()
