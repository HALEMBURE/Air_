from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.database import models
from app.services.health_advisory import generate_health_advisory
from app.services.aqi_provider import get_aqi_service
from app.api.deps import get_current_user

router = APIRouter(prefix="/health", tags=["Health Advisories"])

@router.get("/advisory")
def get_personalized_advisory(
    lat: float = Query(28.6139),
    lng: float = Query(77.2090),
    current_user: models.User = Depends(get_current_user)
):
    aqi_svc = get_aqi_service()
    aqi_data = aqi_svc.get_current_aqi(lat, lng)

    sensitivity = current_user.health_profile.sensitivity_category if current_user.health_profile else "General"
    advisory = generate_health_advisory(aqi_data["aqi"], aqi_data["pm25"], sensitivity)
    return advisory
