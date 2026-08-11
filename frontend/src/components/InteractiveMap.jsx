import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, CircleMarker } from 'react-leaflet';
import L from 'leaflet';
import { MapPin, Navigation, Info } from 'lucide-react';

// Custom Leaflet Marker Icons
const createColorIcon = (color) => {
  return L.divIcon({
    className: 'custom-leaflet-marker',
    html: `<div style="background-color: ${color}; width: 22px; height: 22px; border-radius: 50%; border: 3px solid #0f172a; box-shadow: 0 0 12px ${color};"></div>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11]
  });
};

const getStationColor = (aqi) => {
  if (aqi <= 50) return '#10b981';
  if (aqi <= 100) return '#f59e0b';
  if (aqi <= 150) return '#f97316';
  if (aqi <= 200) return '#f43f5e';
  return '#a855f7';
};

export const InteractiveMap = ({ stations = [], userLocation, primaryRoute, altRoute }) => {
  const centerLat = userLocation?.lat || 28.6139;
  const centerLng = userLocation?.lng || 77.2090;

  const primaryPolyline = primaryRoute?.segments?.map(s => [s.lat, s.lng]) || [];
  const altPolyline = altRoute?.segments?.map(s => [s.lat, s.lng]) || [];

  return (
    <div className="glass-panel overflow-hidden relative">
      <div className="p-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-cyan-400" />
          <h3 className="font-bold text-white text-base">Interactive Pollution Map</h3>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Good</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Moderate</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span> Unhealthy</span>
        </div>
      </div>

      <div className="h-[420px] w-full">
        <MapContainer center={[centerLat, centerLng]} zoom={11} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* User Location Marker */}
          {userLocation && (
            <CircleMarker center={[userLocation.lat, userLocation.lng]} radius={10} pathOptions={{ color: '#06b6d4', fillColor: '#06b6d4', fillOpacity: 0.8 }}>
              <Popup>
                <div className="p-1 text-xs">
                  <strong className="text-cyan-600 block">Your Location</strong>
                  <span>{userLocation.name}</span>
                </div>
              </Popup>
            </CircleMarker>
          )}

          {/* Monitoring Stations */}
          {stations.map(st => (
            <Marker key={st.id} position={[st.latitude, st.longitude]} icon={createColorIcon(getStationColor(st.aqi))}>
              <Popup>
                <div className="p-2 space-y-1 text-slate-800 text-xs">
                  <strong className="block text-sm font-bold">{st.name}</strong>
                  <p>AQI Index: <strong style={{ color: getStationColor(st.aqi) }}>{st.aqi} ({st.category})</strong></p>
                  <p>PM2.5: {st.pm25} µg/m³ | PM10: {st.pm10} µg/m³</p>
                  <p className="text-[10px] text-slate-500">Source: {st.source}</p>
                </div>
              </Popup>
            </Marker>
          ))}

          {/* Route Overlays */}
          {primaryPolyline.length > 0 && (
            <Polyline positions={primaryPolyline} pathOptions={{ color: '#f43f5e', weight: 5, opacity: 0.8 }} />
          )}

          {altPolyline.length > 0 && (
            <Polyline positions={altPolyline} pathOptions={{ color: '#10b981', weight: 4, dashArray: '8, 8', opacity: 0.9 }} />
          )}
        </MapContainer>
      </div>

      {(primaryRoute || altRoute) && (
        <div className="p-3 bg-slate-900/90 border-t border-slate-800 flex items-center justify-around text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <span className="w-4 h-1 bg-rose-500 rounded"></span>
            <span>Primary Route (Avg AQI: {primaryRoute?.average_aqi})</span>
          </div>
          {altRoute && (
            <div className="flex items-center gap-2">
              <span className="w-4 h-1 bg-emerald-500 rounded border-dashed"></span>
              <span>Green Bypass Route (Avg AQI: {altRoute?.average_aqi})</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
