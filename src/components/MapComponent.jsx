import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import axios from 'axios';
import { useEffect, useState } from 'react';

// Icons
const greenIcon = new L.Icon({
  iconUrl: 'https://cdn.rawgit.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const redIcon = new L.Icon({
  iconUrl: 'https://cdn.rawgit.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const stations = [
  { _id: "1", lat: 28.6139, lng: 77.2090, name: "New Delhi Station", status: "active" },
  { _id: "2", lat: 19.0760, lng: 72.8777, name: "Mumbai Station", status: "inactive" },
  { _id: "3", lat: 13.0827, lng: 80.2707, name: "Chennai Station", status: "active" },
  { _id: "4", lat: 26.8697, lng: 81.0219, name: "Lucknow – Gomti Nagar", status: "active" },
];

const MapComponent = ({ darkMode }) => {
  const handleStationClick = async (stationId) => {
    try {
      await axios.post('/api/station/select', { stationId });
      console.log(`Selected station ID: ${stationId}`);
    } catch (error) {
      console.error('Failed to send station ID:', error);
    }
  };

  // Dark mode tile URL
  const lightTiles = 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';
  const darkTiles = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';

  return (
    <div className={`w-full h-[400px] md:h-[500px] rounded overflow-hidden shadow-lg transition-colors duration-300
      ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      
      <MapContainer
        center={[21.1458, 79.0882]}
        zoom={4}
        scrollWheelZoom={true}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; OpenStreetMap & Carto'
          url={darkMode ? darkTiles : lightTiles}
        />

        {stations.map((station) => (
          <Marker
            key={station._id}
            position={[station.lat, station.lng]}
            icon={station.status === 'active' ? greenIcon : redIcon}
            eventHandlers={{
              click: () => handleStationClick(station._id),
            }}
          >
            <Popup className="text-sm">
              <strong>{station.name}</strong><br />
              Status: <span style={{ color: station.status === 'active' ? 'green' : 'red' }}>{station.status}</span>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapComponent;
