import os
import torch
import torch.nn as nn
import torch.optim as optim
from torch.utils.data import DataLoader, TensorDataset
import numpy as np
import pandas as pd
from sklearn.preprocessing import MinMaxScaler
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
import joblib

from app.ml.generator import generate_synthetic_timeseries

class AQILSTMForecaster(nn.Module):
    """PyTorch LSTM Time-Series Neural Network Architecture"""
    def __init__(self, input_size: int = 7, hidden_size: int = 64, num_layers: int = 2, output_size: int = 24):
        super(AQILSTMForecaster, self).__init__()
        self.hidden_size = hidden_size
        self.num_layers = num_layers
        
        self.lstm = nn.LSTM(input_size, hidden_size, num_layers, batch_first=True, dropout=0.2)
        self.fc1 = nn.Linear(hidden_size, 32)
        self.relu = nn.ReLU()
        self.fc2 = nn.Linear(32, output_size)

    def forward(self, x):
        h0 = torch.zeros(self.num_layers, x.size(0), self.hidden_size).to(x.device)
        c0 = torch.zeros(self.num_layers, x.size(0), self.hidden_size).to(x.device)
        
        out, _ = self.lstm(x, (h0, c0))
        # Use last timestep output
        out = out[:, -1, :]
        out = self.relu(self.fc1(out))
        out = self.fc2(out)
        return out

def prepare_sequences(data: np.ndarray, seq_len: int = 24, forecast_horizon: int = 24):
    X, y = [], []
    for i in range(len(data) - seq_len - forecast_horizon + 1):
        X.append(data[i : i + seq_len])
        # Target is the AQI column (index 0) for the next 24 hours
        y.append(data[i + seq_len : i + seq_len + forecast_horizon, 0])
    return np.array(X), np.array(y)

def train_forecasting_model(epochs: int = 15, batch_size: int = 32):
    print("[TRAIN] Generating synthetic environmental training dataset...")
    df = generate_synthetic_timeseries(num_days=45)
    
    feature_cols = ["aqi", "pm25", "pm10", "temperature", "humidity", "wind_speed", "no2"]
    data = df[feature_cols].values

    scaler = MinMaxScaler()
    scaled_data = scaler.fit_transform(data)

    seq_len = 24
    forecast_horizon = 24
    X, y = prepare_sequences(scaled_data, seq_len, forecast_horizon)

    # Train / Test Split (80 / 20)
    split_idx = int(len(X) * 0.8)
    X_train, X_test = X[:split_idx], X[split_idx:]
    y_train, y_test = y[:split_idx], y[split_idx:]

    X_train_t = torch.tensor(X_train, dtype=torch.float32)
    y_train_t = torch.tensor(y_train, dtype=torch.float32)
    X_test_t = torch.tensor(X_test, dtype=torch.float32)
    y_test_t = torch.tensor(y_test, dtype=torch.float32)

    dataset = TensorDataset(X_train_t, y_train_t)
    loader = DataLoader(dataset, batch_size=batch_size, shuffle=True)

    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    model = AQILSTMForecaster(input_size=len(feature_cols), hidden_size=64, num_layers=2, output_size=24).to(device)

    criterion = nn.MSELoss()
    optimizer = optim.Adam(model.parameters(), lr=0.003)

    print("[TRAIN] Training PyTorch LSTM AQI Forecasting Model...")
    model.train()
    for epoch in range(epochs):
        epoch_loss = 0.0
        for batch_x, batch_y in loader:
            batch_x, batch_y = batch_x.to(device), batch_y.to(device)
            optimizer.zero_grad()
            outputs = model(batch_x)
            loss = criterion(outputs, batch_y)
            loss.backward()
            optimizer.step()
            epoch_loss += loss.item() * batch_x.size(0)

        if (epoch + 1) % 5 == 0 or epoch == 0:
            print(f"Epoch [{epoch+1}/{epochs}] - Loss: {epoch_loss/len(X_train):.5f}")

    # Evaluation
    model.eval()
    with torch.no_grad():
        preds_scaled = model(X_test_t.to(device)).cpu().numpy()
        
    # Inverse transform scale for AQI column (min and max of aqi column)
    aqi_min = scaler.data_min_[0]
    aqi_max = scaler.data_max_[0]
    
    preds_unscaled = preds_scaled * (aqi_max - aqi_min) + aqi_min
    y_test_unscaled = y_test * (aqi_max - aqi_min) + aqi_min

    mae = mean_absolute_error(y_test_unscaled, preds_unscaled)
    rmse = np.sqrt(mean_squared_error(y_test_unscaled, preds_unscaled))
    r2 = r2_score(y_test_unscaled.flatten(), preds_unscaled.flatten())

    print("\n[TRAIN] Model Evaluation Metrics:")
    print(f"Mean Absolute Error (MAE): {mae:.2f} AQI points")
    print(f"Root Mean Squared Error (RMSE): {rmse:.2f} AQI points")
    print(f"R² Score: {r2:.4f}")

    # Save model and artifacts
    model_dir = os.path.dirname(__file__)
    model_path = os.path.join(model_dir, "trained_model.pt")
    scaler_path = os.path.join(model_dir, "scaler.pkl")

    torch.save({
        "model_state": model.state_dict(),
        "input_size": len(feature_cols),
        "hidden_size": 64,
        "num_layers": 2,
        "output_size": 24,
        "mae": float(mae),
        "rmse": float(rmse),
        "r2": float(r2),
        "aqi_min": float(aqi_min),
        "aqi_max": float(aqi_max)
    }, model_path)

    joblib.dump(scaler, scaler_path)
    print(f"[TRAIN] Saved trained PyTorch LSTM model to: {model_path}")
    print(f"[TRAIN] Saved scaler artifact to: {scaler_path}")

    return {"mae": round(mae, 2), "rmse": round(rmse, 2), "r2": round(r2, 4)}

if __name__ == "__main__":
    train_forecasting_model()
