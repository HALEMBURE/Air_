from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.database import models
from app.schemas.user import UserOut, UserUpdate
from app.api.deps import get_current_user

router = APIRouter(prefix="/users", tags=["Users"])

@router.get("/me", response_model=UserOut)
def get_current_user_profile(current_user: models.User = Depends(get_current_user)):
    return current_user

@router.put("/me", response_model=UserOut)
def update_user_profile(
    user_in: UserUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    if user_in.name:
        current_user.name = user_in.name

    if current_user.health_profile:
        if user_in.sensitivity_category is not None:
            current_user.health_profile.sensitivity_category = user_in.sensitivity_category
        if user_in.alert_threshold is not None:
            current_user.health_profile.alert_threshold = user_in.alert_threshold
        if user_in.notification_enabled is not None:
            current_user.health_profile.notification_enabled = user_in.notification_enabled

    db.commit()
    db.refresh(current_user)
    return current_user
