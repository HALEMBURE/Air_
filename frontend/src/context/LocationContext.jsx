import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const LocationContext = createContext();

export const LocationProvider = ({ children }) => {
  // Default location: New Delhi (28.6139, 77.2090)
  const [location, setLocation] = useState({
    lat: 28.6139,
    lng: 77.2090,
    name: 'New Delhi (Central)',
    isLive: false,
    permissionStatus: 'prompt' // 'granted', 'denied', 'prompt'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const requestLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const newLoc = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          name: `Current Location (${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)})`,
          isLive: true,
          permissionStatus: 'granted'
        };
        setLocation(newLoc);
        setLoading(false);

        // Optionally log location to backend
        axios.post('/api/location', {
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          location_name: newLoc.name
        }).catch(err => console.log('Location log notice:', err.message));
      },
      (err) => {
        setLoading(false);
        if (err.code === err.PERMISSION_DENIED) {
          setLocation(prev => ({ ...prev, permissionStatus: 'denied' }));
          setError('Location permission denied. Displaying default regional coordinates.');
        } else {
          setError('Unable to retrieve current location.');
        }
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  useEffect(() => {
    // Attempt automatic soft location prompt on startup
    requestLocation();
  }, []);

  return (
    <LocationContext.Provider value={{ location, setLocation, loading, error, requestLocation }}>
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => useContext(LocationContext);
