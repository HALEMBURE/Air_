from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from pydantic import BaseModel
from app.database.session import get_db
from app.database import models
from app.schemas.notification import NotificationOut
from app.api.deps import get_current_user
from app.services.notification_svc import notification_service

router = APIRouter(prefix="/notifications", tags=["Notifications"])

class NotificationPreferenceUpdate(BaseModel):
    alert_threshold: int
    notification_enabled: bool

@router.get("", response_model=List[NotificationOut])
def get_user_notifications(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    notes = db.query(models.Notification)\
        .filter(models.Notification.user_id == current_user.id)\
        .order_by(models.Notification.created_at.desc()).all()
    return notes

@router.put("/mark-read/{note_id}")
def mark_notification_read(
    note_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    note = db.query(models.Notification).filter(
        models.Notification.id == note_id,
        models.Notification.user_id == current_user.id
    ).first()
    if note:
        note.is_read = True
        db.commit()
    return {"status": "success"}

@router.put("/preferences")
def update_notification_preferences(
    pref: NotificationPreferenceUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    if current_user.health_profile:
        current_user.health_profile.alert_threshold = pref.alert_threshold
        current_user.health_profile.notification_enabled = pref.notification_enabled
        db.commit()
    return {"status": "success", "message": "Notification preferences updated"}

@router.post("/test-trigger")
def trigger_test_notification(
    current_user: models.User = Depends(get_current_user)
):
    res = notification_service.send_push_notification(
        user_id=current_user.id,
        title="AQI Threshold Alert",
        message="Simulated Notification: Local PM2.5 levels crossed your sensitivity threshold (AQI 145).",
        notification_type="Threshold Breach"
    )
    return res
