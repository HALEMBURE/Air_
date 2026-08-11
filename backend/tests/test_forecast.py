from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_lstm_forecast_endpoint():
    resp = client.get("/api/forecast?lat=28.6139&lng=77.2090&location_name=Delhi")
    assert resp.status_code == 200
    data = resp.json()
    assert "forecasts" in data
    assert len(data["forecasts"]) == 24
    assert data["forecasts"][0]["forecast_hour"] == 1
    assert "predicted_aqi" in data["forecasts"][0]
