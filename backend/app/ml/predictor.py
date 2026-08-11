import os
import torch
import numpy as np
import joblib
from datetime import datetime, timedelta
from app.ml.train import AQILSTMForecaster, train_forecasting_model
from app.services.aqi_provider import get_aqi_category

class MLPredictorService:
    def __init__(self):
        self.model = None
        self.scaler = None
        self.metadata = None
        self._load_or_train_model()

    def _load_or_train_model(self):
        model_dir = os.path.dirname(__file__)
        model_path = os.path.join(model_dir, "trained_model.pt")
        scaler_path = os.path.join(model_dir, "scaler.pkl")

        if not os.path.exists(model_path) or not os.path.exists(scaler_path):
            print("[MODEL] Model artifact missing. Auto-training PyTorch LSTM model...")
            train_forecasting_model(epochs=10)

        try:
            checkpoint = torch.load(model_path, map_location=torch.device("cpu"))
            self.model = AQILSTMForecaster(
                input_size=checkpoint["input_size"],
                hidden_size=checkpoint["hidden_size"],
                num_layers=checkpoint["num_layers"],
                output_size=checkpoint["output_size"]
            )
            self.model.load_state_dict(checkpoint["model_state"])
            self.model.eval()
            self.scaler = joblib.load(scaler_path)
            self.metadata = checkpoint
            print("[MODEL] PyTorch LSTM Forecasting Model loaded successfully.")
        except Exception as e:
            print(f"[ERROR] Error loading trained LSTM model: {e}")
            self.model = None

    def predict_next_24_hours(self, base_aqi: float, lat: float, lng: float) -> list:
        start_time = datetime.utcnow()
        forecasts = []

        if self.model and self.scaler:
            # Build a 24-step historical sequence seed centered around base_aqi
            np.random.seed(int(lat * 100 + lng * 100) % 1000)
            seq = []
            for h in range(24):
                aqi_val = max(15.0, base_aqi + np.random.normal(0, 3.0))
                seq.append([aqi_val, aqi_val * 0.48, aqi_val * 0.78, 26.0, 60.0, 10.0, 18.0])

            scaled_seq = self.scaler.transform(np.array(seq))
            inp_tensor = torch.tensor(scaled_seq, dtype=torch.float32).unsqueeze(0)

            with torch.no_grad():
                preds_scaled = self.model(inp_tensor).numpy()[0]

            aqi_min = self.metadata["aqi_min"]
            aqi_max = self.metadata["aqi_max"]
            preds = preds_scaled * (aqi_max - aqi_min) + aqi_min

            for h in range(24):
                f_time = start_time + timedelta(hours=h + 1)
                predicted_val = max(15, int(preds[h]))
                pred_pm25 = round(predicted_val * 0.46, 1)
                pred_pm10 = round(predicted_val * 0.76, 1)

                forecasts.append({
                    "forecast_hour": h + 1,
                    "forecast_time": f_time,
                    "predicted_aqi": predicted_val,
                    "predicted_pm25": pred_pm25,
                    "predicted_pm10": pred_pm10,
                    "category": get_aqi_category(predicted_val),
                    "confidence_score": round(0.95 - (h * 0.01), 2)
                })
        else:
            # Smooth deterministic fallback
            for h in range(24):
                f_time = start_time + timedelta(hours=h + 1)
                diurnal_shift = np.sin((f_time.hour - 8) * np.pi / 12) * 20
                predicted_val = max(20, int(base_aqi + diurnal_shift))
                forecasts.append({
                    "forecast_hour": h + 1,
                    "forecast_time": f_time,
                    "predicted_aqi": predicted_val,
                    "predicted_pm25": round(predicted_val * 0.45, 1),
                    "predicted_pm10": round(predicted_val * 0.75, 1),
                    "category": get_aqi_category(predicted_val),
                    "confidence_score": round(0.90 - (h * 0.01), 2)
                })

        return forecasts

ml_predictor = MLPredictorService()
