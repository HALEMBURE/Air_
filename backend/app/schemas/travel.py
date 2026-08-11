from pydantic import BaseModel
from datetime import datetime
from typing import List, Optional

class TravelPlanCreate(BaseModel):
    source_name: str
    source_lat: float
    source_lng: float
    dest_name: str
    dest_lat: float
    dest_lng: float
    travel_time: datetime

class RouteSegment(BaseModel):
    segment_index: int
    lat: float
    lng: float
    aqi: int
    category: str

class RouteOption(BaseModel):
    name: str
    distance_km: float
    duration_mins: int
    average_aqi: float
    max_aqi: float
    risk_classification: str
    segments: List[RouteSegment]
    is_recommended: bool

class RouteExposureResponse(BaseModel):
    plan_id: int
    primary_route: RouteOption
    alternative_route: Optional[RouteOption] = None
    recommendation_reason: str
    health_advisory: str
