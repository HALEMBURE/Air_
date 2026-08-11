import os
import sys

# Ensure backend directory is on Python path
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "../..")))

from datetime import datetime, timedelta
from app.database.session import SessionLocal, engine, Base
from app.database import models
from app.core.security import get_password_hash

def seed_database():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    try:
        # Check if already seeded
        if db.query(models.User).filter(models.User.email == "demo@airsense.org").first():
            print("Database already contains demo user.")
            return

        print("[SEED] Seeding Database with Initial Station Readings, Demo User, and Exposure History...")

        # 1. Create Demo User
        demo_user = models.User(
            name="Alex Johnson",
            email="demo@airsense.org",
            hashed_password=get_password_hash("password123")
        )
        db.add(demo_user)
        db.commit()
        db.refresh(demo_user)

        # 2. Health Profile
        health_profile = models.HealthProfile(
            user_id=demo_user.id,
            sensitivity_category="Asthmatic",
            alert_threshold=100,
            notification_enabled=True
        )
        db.add(health_profile)

        # 3. Seed Stations
        stations_data = [
            {"name": "Anand Vihar (Central)", "lat": 28.6469, "lng": 77.3160, "aqi": 215, "pm25": 118.5, "pm10": 185.0, "no2": 42.0, "o3": 35.0, "co": 1.2, "source": "WAQI Feed"},
            {"name": "Connaught Place", "lat": 28.6315, "lng": 77.2167, "aqi": 142, "pm25": 65.0, "pm10": 110.0, "no2": 28.0, "o3": 29.0, "co": 0.8, "source": "OpenAQ Feed"},
            {"name": "Bandra West (Coastal)", "lat": 19.0596, "lng": 72.8295, "aqi": 88, "pm25": 38.0, "pm10": 65.0, "no2": 18.0, "o3": 22.0, "co": 0.5, "source": "CPCB Feed"},
            {"name": "T Nagar (Urban)", "lat": 13.0418, "lng": 80.2341, "aqi": 62, "pm25": 28.0, "pm10": 45.0, "no2": 15.0, "o3": 25.0, "co": 0.4, "source": "CPCB Feed"},
            {"name": "Salt Lake (Suburban)", "lat": 22.5867, "lng": 88.4171, "aqi": 115, "pm25": 52.0, "pm10": 90.0, "no2": 24.0, "o3": 28.0, "co": 0.7, "source": "WAQI Feed"}
        ]

        for st in stations_data:
            reading = models.EnvironmentalReading(
                station_name=st["name"],
                latitude=st["lat"],
                longitude=st["lng"],
                aqi=st["aqi"],
                pm25=st["pm25"],
                pm10=st["pm10"],
                no2=st["no2"],
                o3=st["o3"],
                co=st["co"],
                source=st["source"]
            )
            db.add(reading)

        # 4. Exposure History
        past_days = [
            {"date": datetime.utcnow() - timedelta(days=1), "loc": "Commute: Anand Vihar to CP", "dur": 45, "avg": 178.0, "max": 215.0, "risk": "Unhealthy"},
            {"date": datetime.utcnow() - timedelta(days=2), "loc": "Morning Walk: Connaught Place", "dur": 30, "avg": 132.0, "max": 145.0, "risk": "Unhealthy for Sensitive Groups"},
            {"date": datetime.utcnow() - timedelta(days=3), "loc": "Coastal Drive: Bandra West", "dur": 60, "avg": 82.0, "max": 95.0, "risk": "Moderate"},
            {"date": datetime.utcnow() - timedelta(days=4), "loc": "City Route: T Nagar", "dur": 25, "avg": 58.0, "max": 65.0, "risk": "Moderate"}
        ]

        for p in past_days:
            exp = models.ExposureHistory(
                user_id=demo_user.id,
                date=p["date"],
                location_name=p["loc"],
                duration_minutes=p["dur"],
                avg_aqi=p["avg"],
                max_aqi=p["max"],
                exposure_classification=p["risk"]
            )
            db.add(exp)

        # 5. Notifications
        notes = [
            models.Notification(
                user_id=demo_user.id,
                notification_type="Threshold Breach",
                title="PM2.5 Threshold Alert",
                message="Local AQI in Anand Vihar reached 215. Sensitive health advisory active for Asthmatic profile.",
                is_read=False
            ),
            models.Notification(
                user_id=demo_user.id,
                notification_type="Route Risk",
                title="Commute Advisory",
                message="Green Eco-Bypass alternative recommended for your 5:30 PM travel plan.",
                is_read=True
            )
        ]
        for n in notes:
            db.add(n)

        db.commit()
        print("[SEED] Database successfully seeded with demo user and environmental station readings.")
        print("   Demo User: demo@airsense.org | Password: password123")

    except Exception as e:
        db.rollback()
        print(f"[ERROR] Error seeding database: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    seed_database()
