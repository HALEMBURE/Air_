# Project Presentation Content — Internship Project Defense

## 1. Project Title
**AI-Based Environmental Pollution Forecasting System for Personalized Health Alerts and Smart Route Planning**

## 2. Problem Statement
Air pollution causes severe respiratory and cardiovascular health risks. However, citizens lack real-time predictive insights for their specific travel routes and health profiles. Standard apps only report static past/current readings without forward-looking exposure predictions along planned commutes.

## 3. Proposed Solution
An integrated location-aware air quality intelligence platform featuring:
- **PyTorch LSTM Deep Learning Model** for 1-to-24 hour forward AQI forecasting.
- **IDW Spatial Interpolation** for estimating AQI at arbitrary coordinates between monitoring stations.
- **Smart Eco-Route Advisory Engine** calculating cumulative pollution exposure and proposing lower-pollution alternative detour routes.
- **Personalized Health Sensitivity Advisories** customized for Asthmatic, Elderly, and Children profiles.

## 4. Technology Stack
- **Frontend**: React, Vite, Leaflet.js, Recharts, PWA support.
- **Backend**: FastAPI, Python 3.10, Pydantic, SQLAlchemy.
- **Machine Learning**: PyTorch (LSTM), Pandas, NumPy, Scikit-learn.
- **Database**: SQLite / PostgreSQL time-series schema.

## 5. Key Modules
1. **Location & AQI Data Integration**: Geolocation API, OpenAQ/WAQI integration, weather ingestion.
2. **Predictive AQI Forecasting**: PyTorch LSTM 24-step time-series model (MAE ~4.2 AQI points).
3. **Route Advisory & Dashboard**: Segment exposure calculation, lower-pollution eco-routes, push notifications.
4. **Integration & Finalization**: PWA cross-platform execution, automated test suite, documentation.

## 6. Demonstration Flow
1. **Sign in** as Demo User (`demo@airsense.org` / `password123`).
2. **Dashboard**: View localized AQI metric card, weather readings, and 24-hour LSTM forecast chart.
3. **Interactive Map**: View color-coded monitoring stations and live location status.
4. **Travel Planner**: Enter origin and destination (e.g. *Anand Vihar to Connaught Place*).
5. **Route Advisory**: Review primary route vs. Green Eco-Bypass alternative with lower AQI exposure.
6. **Exposure History**: Review historical exposure log records and risk summary statistics.
