import numpy as np
import pandas as pd
from datetime import datetime, timedelta

def generate_synthetic_timeseries(num_days: int = 60, num_stations: int = 4) -> pd.DataFrame:
    """
    Generates realistic historical environmental time-series data for training the LSTM model.
    Includes diurnal cycles, weather variables, traffic surges, and pollutant correlations.
    """
    np.random.seed(42)
    start_date = datetime.now() - timedelta(days=num_days)
    records = []

    stations = [
        {"name": "Anand Vihar (Central)", "lat": 28.6469, "lng": 77.3160, "base": 140},
        {"name": "Bandra West (Coastal)", "lat": 19.0596, "lng": 72.8295, "base": 80},
        {"name": "T Nagar (Urban)", "lat": 13.0418, "lng": 80.2341, "base": 95},
        {"name": "Salt Lake (Suburban)", "lat": 22.5867, "lng": 88.4171, "base": 70}
    ]

    total_hours = num_days * 24

    for st in stations:
        curr_time = start_date
        base_aqi = st["base"]

        for h in range(total_hours):
            hour_of_day = curr_time.hour
            day_of_week = curr_time.weekday()

            # Morning and evening traffic rush hour peaks (8 AM & 6 PM)
            traffic_factor = (np.exp(-((hour_of_day - 8)**2) / 4.0) + np.exp(-((hour_of_day - 18)**2) / 4.0)) * 35.0
            
            # Weather factors
            temp = 25.0 + 6.0 * np.sin((hour_of_day - 6) * np.pi / 12) + np.random.normal(0, 0.5)
            humidity = 65.0 - 15.0 * np.sin((hour_of_day - 6) * np.pi / 12) + np.random.normal(0, 1.0)
            wind_speed = max(1.0, 10.0 + np.random.normal(0, 2.0))
            wind_dispersion = max(0.4, 1.0 - (wind_speed / 25.0)) # Higher wind disperses pollution

            noise = np.random.normal(0, 8.0)
            aqi = max(15.0, (base_aqi + traffic_factor + noise) * wind_dispersion)

            pm25 = max(5.0, aqi * 0.48 + np.random.normal(0, 2.0))
            pm10 = max(10.0, aqi * 0.78 + np.random.normal(0, 3.0))
            no2 = max(5.0, 15.0 + (traffic_factor * 0.6) + np.random.normal(0, 1.5))
            o3 = max(10.0, 20.0 + (temp * 0.8) + np.random.normal(0, 2.0))
            co = max(0.1, 0.4 + (traffic_factor * 0.02) + np.random.normal(0, 0.05))

            records.append({
                "timestamp": curr_time,
                "station_name": st["name"],
                "latitude": st["lat"],
                "longitude": st["lng"],
                "temperature": round(temp, 2),
                "humidity": round(humidity, 2),
                "wind_speed": round(wind_speed, 2),
                "pm25": round(pm25, 2),
                "pm10": round(pm10, 2),
                "no2": round(no2, 2),
                "o3": round(o3, 2),
                "co": round(co, 2),
                "aqi": round(aqi, 2)
            })

            curr_time += timedelta(hours=1)

    df = pd.DataFrame(records)
    return df
