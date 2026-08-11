import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_register_and_login():
    email = f"testuser_{pytest.importorskip('time').time()}@example.com"
    # 1. Register
    reg_resp = client.post("/api/auth/register", json={
        "name": "Test User",
        "email": email,
        "password": "testpassword123",
        "sensitivity_category": "Asthmatic"
    })
    assert reg_resp.status_code == 201
    assert "access_token" in reg_resp.json()

    # 2. Login
    login_resp = client.post("/api/auth/login", json={
        "email": email,
        "password": "testpassword123"
    })
    assert login_resp.status_code == 200
    token = login_resp.json()["access_token"]

    # 3. Get User Profile
    me_resp = client.get("/api/users/me", headers={"Authorization": f"Bearer {token}"})
    assert me_resp.status_code == 200
    user_data = me_resp.json()
    assert user_data["email"] == email
    assert user_data["health_profile"]["sensitivity_category"] == "Asthmatic"
