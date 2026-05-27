import { useState, useMemo } from 'react';
import { getUniqueWards, filterWards } from '../utils/area';

export default function AreaSelector({ stations, onSelectWard }) {
  const [search, setSearch] = useState('');
  
  const uniqueWards = useMemo(() => getUniqueWards(stations), [stations]);
  const filteredWards = useMemo(() => filterWards(uniqueWards, search), [uniqueWards, search]);

  return (
    <div className="section-card">
      <div className="area-selector-title">
        <span className="icon" aria-hidden="true">📍</span> Chọn địa điểm tiếp công dân mà bạn muốn tìm
      </div>
      
      <div className="search-input-wrapper">
        <span className="search-icon" aria-hidden="true">🔍</span>
        <input 
          type="text" 
          className="search-input" 
          placeholder="Nhập tên xã, phường, thị trấn..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Tìm kiếm khu vực"
        />
      </div>

      <div className="ward-list" role="listbox">
        {filteredWards.length > 0 ? (
          filteredWards.map(({ ward, count }) => (
            <button
              key={ward}
              className="ward-btn"
              onClick={() => onSelectWard(ward)}
              role="option"
              aria-selected="false"
            >
              <span className="ward-icon" aria-hidden="true">🏢</span>
              <span className="ward-name">{ward}</span>
              <span className="ward-count" aria-label={`${count} cơ quan`}>{count}</span>
            </button>
          ))
        ) : (
          <div className="no-ward-results">
            Không tìm thấy khu vực nào phù hợp với "{search}"
          </div>
        )}
      </div>
    </div>
  );
}
