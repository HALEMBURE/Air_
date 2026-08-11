import requests
import math
from datetime import datetime
from app.core.config import settings

class BaseWeatherProvider:
    is_live: bool = False

    def get_current_weather(self, lat: float, lng: float) -> dict:
        raise NotImplementedError

class DemoWeatherProvider(BaseWeatherProvider):
    def get_current_weather(self, lat: float, lng: float) -> dict:
        now = datetime.utcnow()
        temp = round(26.0 + math.sin(now.hour / 4.0) * 5.0, 1)
        humidity = round(60.0 + math.cos(now.hour / 4.0) * 15.0, 1)
        wind_speed = round(12.5 + (lat % 3), 1)
        pressure = round(1013.2 - (lng % 2), 1)
        return {
            "location": f"Location ({round(lat, 2)}, {round(lng, 2)})",
            "temperature": temp,
            "humidity": humidity,
            "wind_speed": wind_speed,
            "pressure": pressure,
            "timestamp": now
        }

class RealOpenWeatherProvider(BaseWeatherProvider):
    is_live: bool = True

    def get_current_weather(self, lat: float, lng: float) -> dict:
        url = f"https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lng}&appid={settings.OPENWEATHER_API_KEY}&units=metric"
        res = requests.get(url, timeout=5)
        data = res.json()
        if res.status_code == 200:
            return {
                "location": data.get("name", "OpenWeather Location"),
                "temperature": data["main"]["temp"],
                "humidity": data["main"]["humidity"],
                "wind_speed": data["wind"]["speed"],
                "pressure": data["main"]["pressure"],
                "timestamp": datetime.utcnow()
            }
        raise ValueError("OpenWeather API request failed")

def get_weather_service() -> BaseWeatherProvider:
    if settings.OPENWEATHER_API_KEY and settings.OPENWEATHER_API_KEY.strip():
        return RealOpenWeatherProvider()
    return DemoWeatherProvider()
