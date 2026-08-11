from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.database import models
from app.schemas.auth import UserRegister, UserLogin, Token
from app.core import security

router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/register", response_model=Token, status_code=status.HTTP_201_CREATED)
def register_user(user_in: UserRegister, db: Session = Depends(get_db)):
    existing_user = db.query(models.User).filter(models.User.email == user_in.email).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="Email is already registered")

    hashed_pw = security.get_password_hash(user_in.password)
    new_user = models.User(
        name=user_in.name,
        email=user_in.email,
        hashed_password=hashed_pw
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    # Create associated Health Profile
    health_profile = models.HealthProfile(
        user_id=new_user.id,
        sensitivity_category=user_in.sensitivity_category,
        alert_threshold=100,
        notification_enabled=True
    )
    db.add(health_profile)
    
    # Create sample notification
    welcome_note = models.Notification(
        user_id=new_user.id,
        notification_type="System Alert",
        title="Welcome to AirSense",
        message="Your personalized pollution forecasting and health alert engine is now active."
    )
    db.add(welcome_note)
    db.commit()

    token = security.create_access_token(subject=new_user.id)
    return {"access_token": token, "token_type": "bearer"}

@router.post("/login", response_model=Token)
def login_user(user_in: UserLogin, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.email == user_in.email).first()
    if not user or not security.verify_password(user_in.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    token = security.create_access_token(subject=user.id)
    return {"access_token": token, "token_type": "bearer"}
