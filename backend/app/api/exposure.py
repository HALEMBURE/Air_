from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app.database.session import get_db
from app.database import models
from app.schemas.notification import ExposureHistoryOut
from app.api.deps import get_current_user

router = APIRouter(prefix="/exposure", tags=["Exposure History"])

@router.get("/history", response_model=List[ExposureHistoryOut])
def get_exposure_history(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    history = db.query(models.ExposureHistory)\
        .filter(models.ExposureHistory.user_id == current_user.id)\
        .order_by(models.ExposureHistory.date.desc()).all()
    return history

@router.get("/summary")
def get_exposure_summary(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    history = db.query(models.ExposureHistory)\
        .filter(models.ExposureHistory.user_id == current_user.id).all()

    if not history:
        return {
            "total_trips": 0,
            "avg_aqi_exposure": 0.0,
            "max_aqi_encountered": 0.0,
            "risk_breakdown": {"Good": 0, "Moderate": 0, "Unhealthy": 0, "Hazardous": 0}
        }

    total_aqi = sum(h.avg_aqi for h in history)
    max_aqi = max(h.max_aqi for h in history)
    breakdown = {}
    for h in history:
        breakdown[h.exposure_classification] = breakdown.get(h.exposure_classification, 0) + 1

    return {
        "total_trips": len(history),
        "avg_aqi_exposure": round(total_aqi / len(history), 1),
        "max_aqi_encountered": max_aqi,
        "risk_breakdown": breakdown
    }
