from sqlalchemy import Column, Integer, String, Float, DateTime, Boolean, ForeignKey, Text
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database.session import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    health_profile = relationship("HealthProfile", back_populates="user", uselist=False)
    location_history = relationship("LocationHistory", back_populates="user")
    travel_plans = relationship("TravelPlan", back_populates="user")
    notifications = relationship("Notification", back_populates="user")
    exposure_history = relationship("ExposureHistory", back_populates="user")


class HealthProfile(Base):
    __tablename__ = "health_profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, unique=True)
    sensitivity_category = Column(String, default="General") # General, Asthmatic, Elderly, Children
    alert_threshold = Column(Integer, default=100) # AQI value threshold
    notification_enabled = Column(Boolean, default=True)

    user = relationship("User", back_populates="health_profile")


class LocationHistory(Base):
    __tablename__ = "location_history"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    location_name = Column(String, nullable=True)
    timestamp = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="location_history")


class EnvironmentalReading(Base):
    __tablename__ = "environmental_readings"

    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.utcnow, index=True)
    station_name = Column(String, nullable=False, default="Station-1")
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    pm25 = Column(Float, nullable=False)
    pm10 = Column(Float, nullable=False)
    no2 = Column(Float, nullable=False)
    o3 = Column(Float, nullable=False)
    co = Column(Float, nullable=False)
    aqi = Column(Integer, nullable=False)
    source = Column(String, default="Demo/WAQI")


class WeatherReading(Base):
    __tablename__ = "weather_readings"

    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.utcnow, index=True)
    location = Column(String, nullable=False)
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    temperature = Column(Float, nullable=False)
    humidity = Column(Float, nullable=False)
    wind_speed = Column(Float, nullable=False)
    pressure = Column(Float, nullable=False)


class Forecast(Base):
    __tablename__ = "forecasts"

    id = Column(Integer, primary_key=True, index=True)
    location = Column(String, nullable=False)
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    forecast_time = Column(DateTime, nullable=False, index=True)
    predicted_aqi = Column(Integer, nullable=False)
    predicted_pm25 = Column(Float, nullable=False)
    predicted_pm10 = Column(Float, nullable=False)
    confidence_score = Column(Float, default=0.92)
    created_at = Column(DateTime, default=datetime.utcnow)


class TravelPlan(Base):
    __tablename__ = "travel_plans"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    source_name = Column(String, nullable=False)
    source_lat = Column(Float, nullable=False)
    source_lng = Column(Float, nullable=False)
    dest_name = Column(String, nullable=False)
    dest_lat = Column(Float, nullable=False)
    dest_lng = Column(Float, nullable=False)
    travel_time = Column(DateTime, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="travel_plans")
    route_exposure = relationship("RouteExposure", back_populates="travel_plan", uselist=False)


class RouteExposure(Base):
    __tablename__ = "route_exposures"

    id = Column(Integer, primary_key=True, index=True)
    travel_plan_id = Column(Integer, ForeignKey("travel_plans.id"), nullable=False, unique=True)
    route_name = Column(String, nullable=False, default="Primary Route")
    estimated_exposure = Column(Float, nullable=False)
    average_aqi = Column(Float, nullable=False)
    max_aqi = Column(Float, nullable=False)
    risk_classification = Column(String, nullable=False) # Good, Moderate, Unhealthy, Hazardous
    alt_route_name = Column(String, nullable=True)
    alt_avg_aqi = Column(Float, nullable=True)
    alt_max_aqi = Column(Float, nullable=True)
    recommendation_reason = Column(Text, nullable=True)

    travel_plan = relationship("TravelPlan", back_populates="route_exposure")


class Notification(Base):
    __tablename__ = "notifications"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    notification_type = Column(String, nullable=False) # Threshold Breach, Route Risk, System Alert
    title = Column(String, nullable=False)
    message = Column(Text, nullable=False)
    is_read = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="notifications")


class ExposureHistory(Base):
    __tablename__ = "exposure_histories"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    date = Column(DateTime, default=datetime.utcnow)
    location_name = Column(String, nullable=False)
    duration_minutes = Column(Integer, default=30)
    avg_aqi = Column(Float, nullable=False)
    max_aqi = Column(Float, nullable=False)
    exposure_classification = Column(String, nullable=False)

    user = relationship("User", back_populates="exposure_history")
