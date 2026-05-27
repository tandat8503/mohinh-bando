export default function SearchFilter({ searchKeyword, setSearchKeyword, selectedType, setSelectedType }) {
  const types = ['Tất cả', 'Công an tỉnh', 'Công an huyện/thị xã/thành phố', 'Công an xã/phường', 'Khác'];

  return (
    <div className="search-filter">
      <div className="search-input-wrapper">
        <span className="search-icon" aria-hidden="true">🔍</span>
        <input 
          type="text" 
          className="search-input" 
          placeholder="Tìm tên, địa chỉ cơ quan..."
          value={searchKeyword}
          onChange={(e) => setSearchKeyword(e.target.value)}
        />
      </div>
      
      <div className="filter-tabs" role="tablist">
        {types.map((type) => (
          <button
            key={type}
            className={`filter-tab ${selectedType === type ? 'active' : ''}`}
            onClick={() => setSelectedType(type)}
            role="tab"
            aria-selected={selectedType === type}
          >
            {type}
          </button>
        ))}
      </div>
    </div>
  );
}
