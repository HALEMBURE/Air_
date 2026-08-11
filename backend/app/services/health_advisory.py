def generate_health_advisory(aqi: int, pm25: float, sensitivity_category: str = "General") -> dict:
    """
    Generates personalized, non-diagnostic health advisories tailored to sensitivity categories.
    """
    sensitivity = sensitivity_category.capitalize()
    
    if aqi <= 50:
        level = "Low Risk"
        badge_color = "emerald"
        general_advice = "Air quality is satisfactory and poses little or no health risk."
        personalized_advice = {
            "Asthmatic": "Air quality is clear. Great conditions for outdoor activities.",
            "Elderly": "Enjoy normal outdoor exercises and walks.",
            "Children": "Safe for outdoor sports and playtime.",
            "General": "Ideal air quality for all outdoor activities."
        }.get(sensitivity, "Safe air quality for all activities.")

    elif aqi <= 100:
        level = "Moderate Risk"
        badge_color = "amber"
        general_advice = "Air quality is acceptable; however, some pollutants may pose a moderate health concern."
        personalized_advice = {
            "Asthmatic": "Unusually sensitive individuals should consider keeping quick-relief inhalers nearby during prolonged outdoor exertion.",
            "Elderly": "Consider taking lighter outdoor walks if feeling sensitive.",
            "Children": "Normal outdoor activities are fine, monitor for cough or throat irritation.",
            "General": "Air quality is acceptable for most people."
        }.get(sensitivity, "Moderate air quality.")

    elif aqi <= 150:
        level = "Unhealthy for Sensitive Groups"
        badge_color = "orange"
        general_advice = "Members of sensitive groups may experience health effects. The general public is less likely to be affected."
        personalized_advice = {
            "Asthmatic": "High PM2.5 levels detected. Reduce strenuous outdoor exercise and keep rescue medication accessible.",
            "Elderly": "Limit outdoor strenuous activity. Plan morning walks when traffic pollution is lower.",
            "Children": "Limit prolonged outdoor physical play and sports matches.",
            "General": "General public should limit prolonged outdoor exertion."
        }.get(sensitivity, "Sensitive groups should reduce outdoor exertion.")

    elif aqi <= 200:
        level = "High Risk"
        badge_color = "rose"
        general_advice = "Everyone may begin to experience health effects; members of sensitive groups may experience more serious health effects."
        personalized_advice = {
            "Asthmatic": "WARNING: Significant respiratory risk. Wear an N95 mask outdoors, avoid outdoor exercise, and use indoor air purifiers.",
            "Elderly": "Avoid outdoor activities. Stay indoors in well-ventilated or air-filtered environments.",
            "Children": "Keep children indoors. Avoid outdoor playground activities.",
            "General": "Wear an N95 mask outside and minimize outdoor exposure."
        }.get(sensitivity, "High pollution levels. Avoid outdoor exposure.")

    else: # 200+
        level = "Severe Health Warning"
        badge_color = "purple"
        general_advice = "Health emergency alert: The entire population is more likely to be affected."
        personalized_advice = {
            "Asthmatic": "HAZARDOUS: Remain indoors with sealed windows and air purification active. Avoid all outdoor activity.",
            "Elderly": "HAZARDOUS: High risk of cardiovascular and respiratory stress. Stay strictly indoors.",
            "Children": "HAZARDOUS: Keep children completely indoors with indoor air filtration.",
            "General": "Avoid all outdoor activity. Use N95/N99 masks if outdoor travel is mandatory."
        }.get(sensitivity, "Hazardous conditions. Stay indoors.")

    return {
        "aqi": aqi,
        "pm25": pm25,
        "sensitivity_category": sensitivity,
        "risk_level": level,
        "badge_color": badge_color,
        "general_advice": general_advice,
        "personalized_advice": personalized_advice,
        "disclaimer": "Informational advisory only. Not a medical diagnosis."
    }
