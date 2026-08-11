from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List
from app.database.session import get_db
from app.database import models
from app.api.deps import get_current_user

router = APIRouter(prefix="/location", tags=["Location"])

class LocationLog(BaseModel):
    latitude: float
    longitude: float
    location_name: str | None = None

@router.post("")
def log_user_location(
    loc: LocationLog,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    history_item = models.LocationHistory(
        user_id=current_user.id,
        latitude=loc.latitude,
        longitude=loc.longitude,
        location_name=loc.location_name or f"Lat: {round(loc.latitude, 3)}, Lng: {round(loc.longitude, 3)}"
    )
    db.add(history_item)
    db.commit()
    return {"status": "success", "message": "Location logged successfully"}

@router.get("/history")
def get_location_history(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    history = db.query(models.LocationHistory)\
        .filter(models.LocationHistory.user_id == current_user.id)\
        .order_by(models.LocationHistory.timestamp.desc())\
        .limit(20).all()
    return history
