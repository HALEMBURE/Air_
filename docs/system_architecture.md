# System Architecture Documentation

```
                        +------------------------------------+
                        |           React + Vite             |
                        |      (PWA Frontend Dashboard)      |
                        +-----------------+------------------+
                                          |
                                    REST API (JSON)
                                          |
                        +-----------------v------------------+
                        |          FastAPI Backend           |
                        |    (Routers, Auth, Middleware)    |
                        +--------+------------------+--------+
                                 |                  |
           +---------------------+                  +----------------------+
           |                                                               |
+----------v----------+                                         +----------v----------+
|  Services Layer     |                                         |  PyTorch LSTM ML    |
| - AQIProvider       |                                         |  Forecasting Engine |
| - WeatherProvider   |                                         | - Model Artifact    |
| - RoutingProvider   |                                         | - Data Scaler       |
| - IDW Interpolation |                                         | - Inference Pipeline|
| - Health Advisories |                                         +---------------------+
+----------+----------+
           |
+----------v----------+
| SQLAlchemy ORM DB   |
| (SQLite/PostgreSQL) |
+---------------------+
```
