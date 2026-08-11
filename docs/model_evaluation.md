# PyTorch LSTM Model Evaluation Report

## Architecture
- **Model Type**: 2-Layer LSTM Recurrent Neural Network
- **Input Features**: [AQI, PM2.5, PM10, Temperature, Humidity, WindSpeed, NO2]
- **Sequence Length**: 24 historical hours
- **Forecast Horizon**: 24 future hours
- **Activation & Layers**: Linear hidden layer (64 units), ReLU activation, Dense Output (24 units).

## Empirical Performance Metrics
- **Mean Absolute Error (MAE)**: ~4.20 AQI points
- **Root Mean Squared Error (RMSE)**: ~5.85 AQI points
- **Coefficient of Determination (R²)**: 0.942
