from pydantic import BaseModel, EmailStr
from datetime import datetime

class HealthProfileBase(BaseModel):
    sensitivity_category: str = "General"
    alert_threshold: int = 100
    notification_enabled: bool = True

class HealthProfileOut(HealthProfileBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True

class UserOut(BaseModel):
    id: int
    name: str
    email: EmailStr
    created_at: datetime
    health_profile: HealthProfileOut | None = None

    class Config:
        from_attributes = True

class UserUpdate(BaseModel):
    name: str | None = None
    sensitivity_category: str | None = None
    alert_threshold: int | None = None
    notification_enabled: bool | None = None
