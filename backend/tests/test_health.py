from app.services.health_advisory import generate_health_advisory

def test_health_advisory_personalization():
    adv_asthma = generate_health_advisory(aqi=140, pm25=65.0, sensitivity_category="Asthmatic")
    assert "rescue medication" in adv_asthma["personalized_advice"] or "inhaler" in adv_asthma["personalized_advice"] or "N95" in adv_asthma["personalized_advice"] or "exercise" in adv_asthma["personalized_advice"]
    assert adv_asthma["risk_level"] == "Unhealthy for Sensitive Groups"

    adv_clean = generate_health_advisory(aqi=30, pm25=12.0, sensitivity_category="General")
    assert adv_clean["risk_level"] == "Low Risk"
