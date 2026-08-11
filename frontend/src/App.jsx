import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LocationProvider } from './context/LocationContext';
import { NotificationProvider } from './context/NotificationContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ToastContainer } from './components/Toast';

import { Home } from './pages/Home';
import { Register } from './pages/Register';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { AQIMap } from './pages/AQIMap';
import { AQIForecast } from './pages/AQIForecast';
import { TravelPlanner } from './pages/TravelPlanner';
import { RouteAdvisory } from './pages/RouteAdvisory';
import { ExposureHistory } from './pages/ExposureHistory';
import { HealthProfile } from './pages/HealthProfile';
import { NotificationSettings } from './pages/NotificationSettings';
import { ProjectAbout } from './pages/ProjectAbout';

export function App() {
  return (
    <Router>
      <AuthProvider>
        <LocationProvider>
          <NotificationProvider>
            <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 selection:bg-cyan-500 selection:text-white">
              <Navbar />
              <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/map" element={<AQIMap />} />
                  <Route path="/forecast" element={<AQIForecast />} />
                  <Route path="/travel" element={<TravelPlanner />} />
                  <Route path="/route-advisory" element={<RouteAdvisory />} />
                  <Route path="/exposure" element={<ExposureHistory />} />
                  <Route path="/profile" element={<HealthProfile />} />
                  <Route path="/notifications" element={<NotificationSettings />} />
                  <Route path="/about" element={<ProjectAbout />} />
                </Routes>
              </main>
              <Footer />
              <ToastContainer />
            </div>
          </NotificationProvider>
        </LocationProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
