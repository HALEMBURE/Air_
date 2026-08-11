# AI-Based Environmental Pollution Forecasting System for Personalized Health Alerts and Smart Route Planning

An integrated, full-stack AI platform built to deliver location-aware air quality intelligence, 24-hour predictive AQI forecasts using PyTorch LSTM neural networks, personalized health advisories tailored to sensitivity profiles (Asthmatic, Elderly, Children), travel route exposure calculations, and lower-pollution alternative route recommendations.

---

## 🌟 Key Features

1. **Location-Aware AQI & Weather Integration**:
   - Captures GPS coordinates via browser Geolocation API with consent workflows.
   - Modular AQI Provider system (`WAQI`, `OpenAQ`, `CPCB`, `DemoAQIProvider`).
   - Pollutant collection: PM2.5, PM10, NO2, O3, CO.

2. **24-Hour PyTorch LSTM Time-Series Forecasting**:
   - Deep 2-layer LSTM neural network trained on multi-station environmental time series.
   - Predicts 1-to-24 hour future AQI levels, PM2.5, PM10, and model confidence scores.
   - Includes evaluation metrics: MAE, RMSE, R².

3. **Spatial Interpolation**:
   - Inverse Distance Weighting (IDW) estimates AQI at arbitrary map coordinates between monitoring stations.

4. **Smart Eco-Route Planning & Alternative Suggestions**:
   - Route pollution exposure estimator (divides travel routes into segments).
   - Generates lower-pollution alternative detour routes to avoid high traffic/pollution spikes.

5. **Personalized Health Advisories**:
   - Categorized by user sensitivity profiles: **Asthmatic**, **Elderly**, **Children**, **General**.
   - Generates actionable, non-diagnostic guidance based on exposure levels.

6. **Notification Engine & Exposure Log**:
   - Firebase Cloud Messaging push notification architecture with dev logging simulator.
   - Personal exposure history tracking and risk summary statistics.

---

## 🚀 Quick Start Guide

### Prerequisites
- Python 3.10+ (with pip)
- Node.js 18+ (with npm)
- Git

### ⚡ Complete Setup & Running (All-in-One)

#### Windows PowerShell:
```powershell
# 1. Backend Setup
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python -m app.database.seed
python -m app.ml.train
uvicorn app.main:app --reload --port 8000
```

#### In a NEW PowerShell window (keep backend running):
```powershell
# 2. Frontend Setup
cd frontend
npm install
npm run dev
```

### Step-by-Step Details

#### 1️⃣ Backend Setup & Local Server

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate (Windows PowerShell)
.\venv\Scripts\Activate.ps1

# Activate (Linux/Mac)
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Initialize database with demo stations & seed user
python -m app.database.seed

# Train the PyTorch LSTM forecasting model
python -m app.ml.train

# Start FastAPI backend server
uvicorn app.main:app --reload --port 8000
```

**Backend is ready!** → `http://localhost:8000/docs` (Swagger API docs)

#### 2️⃣ Frontend Setup & Vite Dev Server

```bash
# In a NEW terminal window
cd frontend

# Install Node dependencies
npm install

# Start Vite development server
npm run dev
```

**Frontend is ready!** → `http://localhost:5173` or `http://localhost:3001` (depending on your Vite config)

---

## 🔄 Demo vs. Live Mode

**Current Status: Demo Mode** (Simulated Data)
- App displays synthetic AQI forecasts using built-in demo providers
- No external API calls required; works offline
- Perfect for testing UI and workflows

**To Activate Live Mode** (Real Data):
1. Get free API keys:
   - **AQI Data**: https://waqi.info/api-doc/ (WAQI_API_KEY)
   - **Weather Data**: https://openweathermap.org/api (OPENWEATHER_API_KEY)

2. Add keys to `backend/.env`:
   ```ini
   WAQI_API_KEY=your_actual_key_here
   OPENWEATHER_API_KEY=your_actual_key_here
   ```

3. Restart backend server—app will automatically switch to "Live / Real-time" mode
4. Watch the AQIForecast page for the mode indicator badge

---

## 🔑 Environment Variables (`.env`)

Create `.env` in `backend/` (refer to `.env.example`):

```ini
DATABASE_URL=sqlite:///./pollution_forecast.db
JWT_SECRET=super-secret-key-change-in-production-32-chars-long
JWT_ALGORITHM=HS256

# Optional External API Keys (Demo fallback providers active if omitted)
WAQI_API_KEY=
OPENAQ_API_KEY=
OPENWEATHER_API_KEY=
GOOGLE_MAPS_API_KEY=
FIREBASE_PROJECT_ID=
```

---

## 🧪 Running Pytest Tests

```bash
cd backend
pytest -v
```

---

## 📄 Documentation & Presentation Support

Detailed project documentation is available in `docs/`:
- `docs/system_architecture.md`: Architectural design & diagrams.
- `docs/data_flow.md`: End-to-end data ingestion & prediction workflow.
- `docs/api_reference.md`: Comprehensive REST API endpoints.
- `docs/model_evaluation.md`: PyTorch LSTM model evaluation report.
- `docs/deployment_guide.md`: Production deployment instructions.
- `docs/presentation-content.md`: Structured presentation content for project defense / PPT slides.
