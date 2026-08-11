from app.services.spatial_service import idw_interpolation

def test_idw_interpolation_accuracy():
    stations = [
        {"latitude": 28.0, "longitude": 77.0, "aqi": 100},
        {"latitude": 30.0, "longitude": 77.0, "aqi": 200}
    ]
    # Midpoint should interpolate to ~150 AQI
    mid_aqi = idw_interpolation(29.0, 77.0, stations)
    assert 140 <= mid_aqi <= 160

    # Exact station match
    exact_aqi = idw_interpolation(28.0, 77.0, stations)
    assert exact_aqi == 100
