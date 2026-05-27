import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { getDirectionsUrl } from '../utils/googleMaps';

// Fix Leaflet default marker icon issue with Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom icon cho marker đang được chọn
const selectedIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-gold.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Custom icon cho vị trí người dùng (sử dụng divIcon để tạo CSS animation)
const userIcon = L.divIcon({
  className: 'user-marker-container',
  html: '<div class="user-marker"></div>',
  iconSize: [20, 20],
  iconAnchor: [10, 10]
});

// Component hỗ trợ auto zoom/fitbounds khi data thay đổi
function MapController({ stations, selectedStationId, userLocation }) {
  const map = useMap();

  useEffect(() => {
    if (stations.length === 0 && !userLocation) return;

    const bounds = L.latLngBounds();
    
    stations.forEach(station => {
      bounds.extend([station.lat, station.lng]);
    });

    if (userLocation) {
      bounds.extend([userLocation.lat, userLocation.lng]);
    }

    if (stations.length === 1 && !userLocation) {
      map.setView([stations[0].lat, stations[0].lng], 15);
    } else if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [30, 30], maxZoom: 16 });
    }

    // Nếu có station đang được chọn, pan tới đó
    if (selectedStationId) {
      const selected = stations.find(s => s.id === selectedStationId);
      if (selected) {
        map.setView([selected.lat, selected.lng], 16, { animate: true });
      }
    }
  }, [stations, selectedStationId, userLocation, map]);

  return null;
}

export default function MapView({ stations, selectedStationId, userLocation }) {
  // Default center: Tây Ninh
  const defaultCenter = [11.3134, 106.0988];
  
  return (
    <div className="map-wrapper">
      <MapContainer 
        center={defaultCenter} 
        zoom={11} 
        scrollWheelZoom={false}
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://maps.google.com">Google Maps</a>'
          url="https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}"
          maxZoom={20}
        />
        
        {stations.map(station => (
          <Marker 
            key={station.id} 
            position={[station.lat, station.lng]}
            icon={station.id === selectedStationId ? selectedIcon : new L.Icon.Default()}
          >
            <Popup>
              <div className="popup-content">
                <div className="popup-name">{station.name}</div>
                <div className="popup-address">
                  <span aria-hidden="true">📍</span> {station.address}
                </div>
                {station.phone && (
                  <div className="popup-phone">
                    <span aria-hidden="true">📞</span> {station.phone}
                  </div>
                )}
                <a 
                  href={getDirectionsUrl(station.lat, station.lng)} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="popup-btn"
                >
                  🚀 Chỉ đường
                </a>
              </div>
            </Popup>
          </Marker>
        ))}

        {userLocation && (
          <Marker 
            position={[userLocation.lat, userLocation.lng]}
            icon={userIcon}
          >
            <Popup>Vị trí của bạn</Popup>
          </Marker>
        )}

        <MapController 
          stations={stations} 
          selectedStationId={selectedStationId} 
          userLocation={userLocation}
        />
      </MapContainer>
    </div>
  );
}
