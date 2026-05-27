/**
 * Lấy danh sách khu vực (ward) duy nhất từ dữ liệu JSON, sắp xếp theo alphabet.
 * @param {Array} stations - Danh sách cơ quan công an
 * @returns {Array<{ ward: string, count: number }>} Danh sách khu vực đã sắp xếp
 */
export function getUniqueWards(stations) {
  const wardMap = {};
  stations.forEach((station) => {
    if (station.ward) {
      if (!wardMap[station.ward]) {
        wardMap[station.ward] = 0;
      }
      wardMap[station.ward]++;
    }
  });

  return Object.entries(wardMap)
    .map(([ward, count]) => ({ ward, count }))
    .sort((a, b) =>
      a.ward.localeCompare(b.ward, 'vi', { sensitivity: 'base' })
    );
}

/**
 * Lọc danh sách khu vực theo từ khóa tìm kiếm.
 * @param {Array<{ ward: string, count: number }>} wards - Danh sách khu vực
 * @param {string} keyword - Từ khóa tìm kiếm
 * @returns {Array<{ ward: string, count: number }>}
 */
export function filterWards(wards, keyword) {
  if (!keyword || !keyword.trim()) return wards;
  const normalized = removeVietnameseTones(keyword.trim().toLowerCase());
  return wards.filter((w) =>
    removeVietnameseTones(w.ward.toLowerCase()).includes(normalized)
  );
}

/**
 * Lọc danh sách cơ quan trong khu vực đã chọn.
 * @param {Array} stations - Tất cả cơ quan
 * @param {string} ward - Khu vực đã chọn
 * @param {string} keyword - Từ khóa tìm kiếm
 * @param {string} type - Loại cơ quan
 * @returns {Array}
 */
export function filterStations(stations, ward, keyword, type) {
  let result = stations;

  // Lọc theo khu vực
  if (ward) {
    result = result.filter((s) => s.ward === ward);
  }

  // Lọc theo loại
  if (type && type !== 'Tất cả') {
    result = result.filter((s) => s.type === type);
  }

  // Lọc theo từ khóa
  if (keyword && keyword.trim()) {
    const normalized = removeVietnameseTones(keyword.trim().toLowerCase());
    result = result.filter(
      (s) =>
        removeVietnameseTones(s.name.toLowerCase()).includes(normalized) ||
        removeVietnameseTones(s.address.toLowerCase()).includes(normalized) ||
        removeVietnameseTones(s.type.toLowerCase()).includes(normalized)
    );
  }

  return result;
}

/**
 * Xóa dấu tiếng Việt để hỗ trợ tìm kiếm không phân biệt dấu.
 * @param {string} str
 * @returns {string}
 */
export function removeVietnameseTones(str) {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D');
}
