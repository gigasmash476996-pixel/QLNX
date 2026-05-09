import React from 'react';

const StaffDashboard = () => {
  return (
    <div className="dashboard-page">
      <h1>Nhân Viên Trực Bãi</h1>
      <p className="text-muted">Quét thẻ và xác nhận xe vào/ra bãi.</p>
      
      <div className="card" style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '3rem' }}>
        <div style={{ width: '120px', height: '120px', background: 'rgba(79, 70, 229, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', marginBottom: '1.5rem' }}>
          📱
        </div>
        <h2>Quét Mã Vé / Thẻ Xe</h2>
        <p className="text-muted">Sẵn sàng quét thẻ cho sinh viên và giảng viên</p>
        
        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <button className="btn btn-primary" style={{ padding: '1rem 2rem' }}>Xác Nhận Vào</button>
          <button className="btn" style={{ padding: '1rem 2rem', background: 'white', border: '1px solid var(--border)' }}>Xác Nhận Ra</button>
        </div>
      </div>
      
      <div className="card" style={{ marginTop: '2rem' }}>
        <h3>Thông Tin Gần Nhất</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '1rem' }}>
          <div>
            <p className="text-muted">Biển số:</p>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>59-P2 888.88</p>
          </div>
          <div>
            <p className="text-muted">Chủ xe:</p>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Giảng viên</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffDashboard;
