from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.database import models
from app.schemas.travel import TravelPlanCreate, RouteExposureResponse
from app.services.routing_provider import get_routing_service
from app.services.spatial_service import idw_interpolation
from app.services.health_advisory import generate_health_advisory
from app.api.deps import get_current_user

router = APIRouter(prefix="/travel", tags=["Travel & Route Advisory"])

@router.post("/analyze", response_model=RouteExposureResponse)
def analyze_travel_route(
    plan_in: TravelPlanCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    # Save travel plan
    travel_plan = models.TravelPlan(
        user_id=current_user.id,
        source_name=plan_in.source_name,
        source_lat=plan_in.source_lat,
        source_lng=plan_in.source_lng,
        dest_name=plan_in.dest_name,
        dest_lat=plan_in.dest_lat,
        dest_lng=plan_in.dest_lng,
        travel_time=plan_in.travel_time
    )
    db.add(travel_plan)
    db.commit()
    db.refresh(travel_plan)

    # Fetch station dicts for spatial interpolation
    stations = db.query(models.EnvironmentalReading).limit(20).all()
    station_dicts = [
        {"latitude": st.latitude, "longitude": st.longitude, "aqi": st.aqi}
        for st in stations
    ] if stations else [
        {"latitude": 28.6469, "longitude": 77.3160, "aqi": 215},
        {"latitude": 28.6315, "longitude": 77.2167, "aqi": 142},
        {"latitude": 19.0596, "longitude": 72.8295, "aqi": 88}
    ]

    def interpolate_fn(lat, lng):
        return idw_interpolation(lat, lng, station_dicts)

    routing_svc = get_routing_service()
    analysis = routing_svc.analyze_route(
        plan_in.source_lat, plan_in.source_lng,
        plan_in.dest_lat, plan_in.dest_lng,
        interpolate_fn
    )

    prim = analysis["primary_route"]
    alt = analysis.get("alternative_route")

    # Save Route Exposure in DB
    exposure_db = models.RouteExposure(
        travel_plan_id=travel_plan.id,
        route_name=prim["name"],
        estimated_exposure=round(prim["average_aqi"] * (prim["duration_mins"] / 60.0), 2),
        average_aqi=prim["average_aqi"],
        max_aqi=prim["max_aqi"],
        risk_classification=prim["risk_classification"],
        alt_route_name=alt["name"] if alt else None,
        alt_avg_aqi=alt["average_aqi"] if alt else None,
        alt_max_aqi=alt["max_aqi"] if alt else None,
        recommendation_reason=analysis["recommendation_reason"]
    )
    db.add(exposure_db)

    # Generate user health advisory based on user profile sensitivity
    sensitivity = current_user.health_profile.sensitivity_category if current_user.health_profile else "General"
    health_info = generate_health_advisory(int(prim["max_aqi"]), prim["max_aqi"] * 0.48, sensitivity)

    # Create notification event if route AQI exceeds alert threshold
    threshold = current_user.health_profile.alert_threshold if current_user.health_profile else 100
    if prim["max_aqi"] >= threshold:
        route_alert = models.Notification(
            user_id=current_user.id,
            notification_type="Route Risk Alert",
            title=f"High Pollution Alert: {plan_in.source_name} to {plan_in.dest_name}",
            message=f"Planned route passes through high pollution zones (Peak AQI: {int(prim['max_aqi'])}). {analysis['recommendation_reason']}"
        )
        db.add(route_alert)

    # Add to exposure history
    exp_history = models.ExposureHistory(
        user_id=current_user.id,
        location_name=f"Travel: {plan_in.source_name} → {plan_in.dest_name}",
        duration_minutes=prim["duration_mins"],
        avg_aqi=prim["average_aqi"],
        max_aqi=prim["max_aqi"],
        exposure_classification=prim["risk_classification"]
    )
    db.add(exp_history)
    db.commit()

    return {
        "plan_id": travel_plan.id,
        "primary_route": prim,
        "alternative_route": alt,
        "recommendation_reason": analysis["recommendation_reason"],
        "health_advisory": f"{health_info['personalized_advice']} ({health_info['general_advice']})"
    }
