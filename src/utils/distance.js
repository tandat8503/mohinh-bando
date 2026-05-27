/**
 * Tính khoảng cách giữa 2 điểm địa lý bằng công thức Haversine.
 * @param {number} lat1 - Vĩ độ điểm 1
 * @param {number} lng1 - Kinh độ điểm 1
 * @param {number} lat2 - Vĩ độ điểm 2
 * @param {number} lng2 - Kinh độ điểm 2
 * @returns {number} Khoảng cách tính bằng km
 */
export function haversineDistance(lat1, lng1, lat2, lng2) {
  const R = 6371; // Bán kính Trái Đất (km)
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(deg) {
  return deg * (Math.PI / 180);
}

/**
 * Định dạng khoảng cách để hiển thị.
 * @param {number} km - Khoảng cách tính bằng km
 * @returns {string} Chuỗi khoảng cách đã định dạng
 */
export function formatDistance(km) {
  if (km < 1) {
    return `${Math.round(km * 1000)} m`;
  }
  return `${km.toFixed(1)} km`;
}

/**
 * Sắp xếp danh sách cơ quan theo khoảng cách từ vị trí người dùng.
 * @param {Array} stations - Danh sách cơ quan
 * @param {{ lat: number, lng: number }} userLocation - Vị trí người dùng
 * @returns {Array} Danh sách đã sắp xếp kèm khoảng cách
 */
export function sortByDistance(stations, userLocation) {
  return stations
    .map((station) => ({
      ...station,
      distance: haversineDistance(
        userLocation.lat,
        userLocation.lng,
        station.lat,
        station.lng
      ),
    }))
    .sort((a, b) => a.distance - b.distance);
}
