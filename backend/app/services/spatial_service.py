import math
from typing import List, Dict

def idw_interpolation(target_lat: float, target_lng: float, stations: List[Dict], power: float = 2.0) -> float:
    """
    Inverse Distance Weighting (IDW) algorithm.
    Estimates AQI at target_lat, target_lng from a list of monitoring stations:
    each station has {"latitude": float, "longitude": float, "aqi": int/float}
    """
    if not stations:
        return 75.0

    weighted_sum = 0.0
    weight_sum = 0.0

    for st in stations:
        dlat = math.radians(target_lat - st["latitude"])
        dlng = math.radians(target_lng - st["longitude"])
        # Approximate euclidean distance in meters/km
        dist = math.sqrt(dlat**2 + dlng**2) * 6371.0

        if dist < 0.001: # Exact match at station location
            return float(st["aqi"])

        w = 1.0 / (dist ** power)
        weighted_sum += w * st["aqi"]
        weight_sum += w

    if weight_sum == 0:
        return 75.0

    return weighted_sum / weight_sum
