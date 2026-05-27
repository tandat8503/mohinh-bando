export default function EmptyState({ type = 'welcome' }) {
  if (type === 'no-results') {
    return (
      <div className="empty-state">
        <span className="empty-icon" aria-hidden="true">📭</span>
        <h3>Không tìm thấy cơ quan nào</h3>
        <p>Thử thay đổi từ khóa hoặc loại cơ quan để tìm kiếm lại.</p>
      </div>
    );
  }

  return (
    <div className="welcome-card">
      <span className="welcome-emoji" aria-hidden="true">👋</span>
      <h2>Chào mừng bạn đến với Bản đồ CA Tây Ninh</h2>
      <p>Hệ thống giúp bạn tìm nhanh cơ quan công an gần nhất hoặc tại khu vực bạn quan tâm.</p>
      
      <div className="welcome-steps">
        <div className="welcome-step">
          <div className="step-num">1</div>
          <div className="step-text">Chọn xã, phường, thị trấn ở phía trên</div>
        </div>
        <div className="welcome-step">
          <div className="step-num">2</div>
          <div className="step-text">Bật vị trí để tìm cơ quan gần nhất</div>
        </div>
        <div className="welcome-step">
          <div className="step-num">3</div>
          <div className="step-text">Nhấn "Chỉ đường" để mở Google Maps</div>
        </div>
      </div>
    </div>
  );
}
