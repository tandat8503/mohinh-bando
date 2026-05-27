import { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import AreaSelector from './components/AreaSelector';
import SearchFilter from './components/SearchFilter';
import MapView from './components/MapView';
import StationList from './components/StationList';
import EmptyState from './components/EmptyState';
import { filterStations } from './utils/area';
import { sortByDistance } from './utils/distance';

export default function App() {
  const [stations, setStations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // States
  const [selectedWard, setSelectedWard] = useState(null);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedType, setSelectedType] = useState('Tất cả');
  
  const [userLocation, setUserLocation] = useState(null);
  const [locationError, setLocationError] = useState(null);
  const [isLocating, setIsLocating] = useState(false);
  
  const [selectedStation, setSelectedStation] = useState(null);

  // 1. Load data
  useEffect(() => {
    fetch('/data/police_stations.json')
      .then(res => {
        if (!res.ok) throw new Error('Không thể tải dữ liệu');
        return res.json();
      })
      .then(data => {
        setStations(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError('Đã xảy ra lỗi khi tải dữ liệu cơ quan công an. Vui lòng thử lại sau.');
        setLoading(false);
      });
  }, []);

  // 2. Xử lý logic lọc
  const filteredStations = useMemo(() => {
    let result = filterStations(stations, selectedWard, searchKeyword, selectedType);
    
    // Nếu có vị trí người dùng, tính khoảng cách và sắp xếp
    if (userLocation) {
      result = sortByDistance(result, userLocation);
    }
    
    return result;
  }, [stations, selectedWard, searchKeyword, selectedType, userLocation]);

  // 3. Xử lý sự kiện
  const handleSelectWard = (ward) => {
    setSelectedWard(ward);
    setSearchKeyword(''); // Reset search khi đổi khu vực
    setSelectedStation(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectStation = (station) => {
    setSelectedStation(station);
    // Cuộn bản đồ vào view nếu đang trên mobile
    const mapEl = document.querySelector('.map-wrapper');
    if (mapEl) {
      mapEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleChangeWard = () => {
    setSelectedWard(null);
    setUserLocation(null);
    setLocationError(null);
    setSelectedStation(null);
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setLocationError("Trình duyệt của bạn không hỗ trợ định vị.");
      return;
    }

    setIsLocating(true);
    setLocationError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
        setIsLocating(false);
      },
      (error) => {
        console.error("Lỗi lấy vị trí:", error);
        setIsLocating(false);
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setLocationError("Bạn đã từ chối quyền truy cập vị trí.");
            break;
          case error.POSITION_UNAVAILABLE:
            setLocationError("Thông tin vị trí không khả dụng.");
            break;
          case error.TIMEOUT:
            setLocationError("Yêu cầu lấy vị trí quá thời gian.");
            break;
          default:
            setLocationError("Đã xảy ra lỗi không xác định khi lấy vị trí.");
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  };

  // 4. Render Loading / Error
  if (loading) {
    return (
      <div className="app-container">
        <Header />
        <div className="loading-screen">
          <div className="spinner"></div>
          <p>Đang tải dữ liệu...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-container">
        <Header />
        <div className="error-screen">
          <div className="error-icon" aria-hidden="true">⚠️</div>
          <h3>Lỗi Tải Dữ Liệu</h3>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  // 5. Render Main App
  return (
    <div className="app-container">
      <Header />
      
      <main className="main-content">
        {!selectedWard ? (
          <>
            <AreaSelector stations={stations} onSelectWard={handleSelectWard} />
            <EmptyState type="welcome" />
          </>
        ) : (
          <>
            {/* Bar hiển thị khu vực đang chọn */}
            <div className="selected-ward-bar">
              <div className="ward-name">
                <div className="ward-name-label">Khu vực đang chọn</div>
                <div className="ward-name-value">{selectedWard}</div>
              </div>
              <button className="btn-change-ward" onClick={handleChangeWard}>
                Đổi khu vực
              </button>
            </div>

            {/* Các nút hành động */}
            <div className="action-bar">
              <button 
                className={`btn-location ${userLocation ? 'active' : ''} ${isLocating ? 'loading' : ''}`}
                onClick={handleGetLocation}
                disabled={isLocating}
              >
                <span aria-hidden="true">{isLocating ? '⏳' : '📍'}</span>
                {isLocating ? 'Đang định vị...' : userLocation ? 'Đã lấy vị trí' : 'Dùng vị trí của tôi'}
              </button>
            </div>

            {locationError && (
              <div className="location-error">
                <span aria-hidden="true">⚠️</span> {locationError}
              </div>
            )}

            {/* Bộ lọc */}
            <SearchFilter 
              searchKeyword={searchKeyword}
              setSearchKeyword={setSearchKeyword}
              selectedType={selectedType}
              setSelectedType={setSelectedType}
            />

            {/* Header kết quả */}
            <div className="results-header">
              <div className="results-count">
                Tìm thấy <strong>{filteredStations.length}</strong> cơ quan
              </div>
            </div>

            {/* Bản đồ */}
            {filteredStations.length > 0 && (
              <MapView 
                stations={filteredStations}
                selectedStationId={selectedStation?.id}
                userLocation={userLocation}
              />
            )}

            {/* Danh sách */}
            <StationList 
              stations={filteredStations}
              selectedStationId={selectedStation?.id}
              onSelectStation={handleSelectStation}
            />
          </>
        )}
      </main>

      <footer className="app-footer">
        <p>Bản đồ chỉ dẫn cơ quan Công an tỉnh Tây Ninh.</p>
        <p>Dữ liệu cần được cập nhật và xác minh trước khi sử dụng chính thức.</p>
      </footer>
    </div>
  );
}
