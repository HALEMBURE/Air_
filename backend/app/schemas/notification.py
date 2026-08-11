from pydantic import BaseModel
from datetime import datetime

class NotificationOut(BaseModel):
    id: int
    notification_type: str
    title: str
    message: str
    is_read: bool
    created_at: datetime

    class Config:
        from_attributes = True

class ExposureHistoryOut(BaseModel):
    id: int
    date: datetime
    location_name: str
    duration_minutes: int
    avg_aqi: float
    max_aqi: float
    exposure_classification: str

    class Config:
        from_attributes = True
