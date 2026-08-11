from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_current_aqi_and_weather():
    aqi_resp = client.get("/api/aqi/current?lat=28.6139&lng=77.2090")
    assert aqi_resp.status_code == 200
    data = aqi_resp.json()
    assert "aqi" in data
    assert "category" in data
    assert "pm25" in data

    weather_resp = client.get("/api/aqi/weather?lat=28.6139&lng=77.2090")
    assert weather_resp.status_code == 200
    w_data = weather_resp.json()
    assert "temperature" in w_data
    assert "humidity" in w_data

def test_map_stations():
    map_resp = client.get("/api/aqi/map")
    assert map_resp.status_code == 200
    stations = map_resp.json()
    assert isinstance(stations, list)
