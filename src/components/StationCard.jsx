import { formatDistance } from '../utils/distance';
import { openDirections, getMapUrl } from '../utils/googleMaps';

export default function StationCard({ station, isNearest, isSelected, onClick }) {
  
  // Ánh xạ class theo loại cơ quan để hiện màu nền
  const getTypeClass = (type) => {
    if (type === 'Công an tỉnh') return 'type-tinh';
    if (type === 'Công an huyện/thị xã/thành phố') return 'type-huyen';
    if (type === 'Công an xã/phường') return 'type-xa';
    return 'type-khac';
  };

  const handleCall = (e) => {
    e.stopPropagation();
    if (station.phone) {
      window.location.href = `tel:${station.phone.replace(/\./g, '')}`;
    }
  };

  const handleDirections = (e) => {
    e.stopPropagation();
    openDirections(station.lat, station.lng);
  };

  const handleViewMap = (e) => {
    e.stopPropagation();
    // Chuyển sang Google Maps xem vị trí thay vì chỉ focus trên web map
    window.open(getMapUrl(station.lat, station.lng, station.name), '_blank');
  };

  return (
    <div 
      className={`station-card ${isNearest ? 'nearest' : ''} ${isSelected ? 'selected' : ''}`}
      onClick={() => onClick(station)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick(station);
        }
      }}
    >
      {isNearest && (
        <div className="nearest-badge">
          <span aria-hidden="true">⭐</span> Gần bạn nhất
        </div>
      )}
      
      <div className={`station-type-badge ${getTypeClass(station.type)}`}>
        {station.type}
      </div>

      <h3 className="station-name">{station.name}</h3>
      
      <div className="station-meta">
        <div className="station-meta-item">
          <span className="meta-icon" aria-hidden="true">📍</span>
          <span>{station.address}</span>
        </div>
        
        {station.phone && (
          <div className="station-meta-item phone-item">
            <span className="meta-icon" aria-hidden="true">📞</span>
            <span>{station.phone}</span>
          </div>
        )}
        
        {station.distance !== undefined && (
          <div className="station-meta-item distance-item">
            <span className="meta-icon" aria-hidden="true">📏</span>
            <span>Cách bạn: {formatDistance(station.distance)}</span>
          </div>
        )}
      </div>

      {station.note && (
        <div className="station-note">
          <strong>Lưu ý:</strong> {station.note}
        </div>
      )}

      <div className="station-actions">
        <button className="btn-action btn-view-map" onClick={handleViewMap}>
          <span aria-hidden="true">🗺️</span> Bản đồ
        </button>
        <button className="btn-action btn-directions" onClick={handleDirections}>
          <span aria-hidden="true">🚀</span> Chỉ đường
        </button>
        {station.phone && (
          <button className="btn-action btn-call" onClick={handleCall}>
            <span aria-hidden="true">📞</span> Gọi
          </button>
        )}
      </div>
    </div>
  );
}
