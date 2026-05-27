/**
 * Tạo URL chỉ đường Google Maps không cần API key.
 * @param {number} lat - Vĩ độ đích đến
 * @param {number} lng - Kinh độ đích đến
 * @returns {string} URL Google Maps directions
 */
export function getDirectionsUrl(lat, lng) {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=driving`;
}

/**
 * Mở chỉ đường trong Google Maps (tab mới hoặc app trên mobile).
 * @param {number} lat - Vĩ độ
 * @param {number} lng - Kinh độ
 */
export function openDirections(lat, lng) {
  const url = getDirectionsUrl(lat, lng);
  window.open(url, '_blank', 'noopener,noreferrer');
}

/**
 * Tạo URL Google Maps xem vị trí.
 * @param {number} lat - Vĩ độ
 * @param {number} lng - Kinh độ
 * @param {string} label - Tên địa điểm
 * @returns {string} URL Google Maps
 */
export function getMapUrl(lat, lng, label = '') {
  const encodedLabel = encodeURIComponent(label);
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}&query_place_id=${encodedLabel}`;
}
