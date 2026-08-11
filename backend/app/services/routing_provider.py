import math
from typing import Dict, List, Tuple
from app.services.aqi_provider import get_aqi_category

def haversine_distance(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    R = 6371.0 # Earth radius in kilometers
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    a = math.sin(dlat / 2)**2 + math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(dlon / 2)**2
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return R * c

class BaseRoutingProvider:
    def analyze_route(self, source_lat: float, source_lng: float, dest_lat: float, dest_lng: float, interpolate_aqi_fn) -> dict:
        raise NotImplementedError

class DemoRoutingProvider(BaseRoutingProvider):
    def analyze_route(self, source_lat: float, source_lng: float, dest_lat: float, dest_lng: float, interpolate_aqi_fn) -> dict:
        dist = haversine_distance(source_lat, source_lng, dest_lat, dest_lng)
        duration_mins = max(10, int(dist * 2.5))

        # Primary route: Direct interpolation points
        primary_segments = []
        num_points = 8
        primary_aqis = []
        for i in range(num_points):
            frac = i / (num_points - 1)
            plat = source_lat + (dest_lat - source_lat) * frac
            plng = source_lng + (dest_lng - source_lng) * frac
            
            # Add a slight traffic congestion factor in middle segments
            traffic_penalty = math.sin(frac * math.pi) * 20
            point_aqi = int(interpolate_aqi_fn(plat, plng) + traffic_penalty)
            primary_aqis.append(point_aqi)
            primary_segments.append({
                "segment_index": i,
                "lat": round(plat, 5),
                "lng": round(plng, 5),
                "aqi": point_aqi,
                "category": get_aqi_category(point_aqi)
            })

        prim_avg_aqi = round(sum(primary_aqis) / len(primary_aqis), 1)
        prim_max_aqi = max(primary_aqis)

        # Alternative route: Curved bypass detour through lower pollution zone
        alt_segments = []
        alt_aqis = []
        # Detour arc offset
        detour_lat_offset = (dest_lng - source_lng) * 0.15
        detour_lng_offset = -(dest_lat - source_lat) * 0.15

        for i in range(num_points):
            frac = i / (num_points - 1)
            arc_weight = math.sin(frac * math.pi)
            alat = source_lat + (dest_lat - source_lat) * frac + (detour_lat_offset * arc_weight)
            alng = source_lng + (dest_lng - source_lng) * frac + (detour_lng_offset * arc_weight)
            
            # Alternative route avoids high traffic center, so -15 to -25 AQI reduction
            alt_aqi = max(25, int(interpolate_aqi_fn(alat, alng) - (arc_weight * 22)))
            alt_aqis.append(alt_aqi)
            alt_segments.append({
                "segment_index": i,
                "lat": round(alat, 5),
                "lng": round(alng, 5),
                "aqi": alt_aqi,
                "category": get_aqi_category(alt_aqi)
            })

        alt_avg_aqi = round(sum(alt_aqis) / len(alt_aqis), 1)
        alt_max_aqi = max(alt_aqis)
        alt_dist = round(dist * 1.12, 1)
        alt_duration = int(duration_mins * 1.10)

        # Recommendations
        rec_reason = (
            f"Alternative Route B has a {round(prim_avg_aqi - alt_avg_aqi, 1)} points lower average AQI "
            f"with only {alt_duration - duration_mins} minutes extra travel time."
        ) if alt_avg_aqi < prim_avg_aqi else "Primary Route is optimal for both time and air quality."

        return {
            "plan_id": 1,
            "primary_route": {
                "name": "Direct Highway / Main Route",
                "distance_km": round(dist, 1),
                "duration_mins": duration_mins,
                "average_aqi": prim_avg_aqi,
                "max_aqi": prim_max_aqi,
                "risk_classification": get_aqi_category(int(prim_max_aqi)),
                "segments": primary_segments,
                "is_recommended": prim_avg_aqi <= alt_avg_aqi
            },
            "alternative_route": {
                "name": "Green Eco-Bypass Route",
                "distance_km": alt_dist,
                "duration_mins": alt_duration,
                "average_aqi": alt_avg_aqi,
                "max_aqi": alt_max_aqi,
                "risk_classification": get_aqi_category(int(alt_max_aqi)),
                "segments": alt_segments,
                "is_recommended": alt_avg_aqi < prim_avg_aqi
            },
            "recommendation_reason": rec_reason,
            "health_advisory": f"Peak pollution expected along middle segment (AQI {prim_max_aqi}). Consider keeping car windows rolled up and cabin air recirculation ON."
        }

def get_routing_service() -> BaseRoutingProvider:
    return DemoRoutingProvider()
