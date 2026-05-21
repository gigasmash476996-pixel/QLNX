import React, {useState,useEffect} from 'react'

const ManagerDashboard = () => {
  const [staffList, setAllStaff] = useState([])
  const [salary, setSalary] = useState([]);
  const [status, setStatus] = useState({ Working: 0, "On Leave": 0, Resigned: 0 });

  const [selectedStaff, setSelectedStaff] = useState(null)
  const [assignSchedule, setAssignSchedule] = useState({})
  const [updateStaff, setUpdateStaff] = useState({})

  const [activeTab, setActiveTab] = useState('staff');
  
  useEffect(() => {
    fetch('http://localhost:8080/api/manager/staff-list')
      .then(res => res.json())
      .then(data => setAllStaff(data));

    fetch('http://localhost:8080/api/manager/status-statistics')
      .then(res => res.json())
      .then(data => setStatus(data));

    fetch('http://localhost:8080/api/manager/calculate-salaries')
      .then(res => res.json())
      .then(data => setSalary(data));
  }, []);

  const handleUpdate = (id) => {
    fetch(`http://localhost:8080/api/manager/update-staff/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updateStaff)
    })
    .then(() => {
      alert('Cập nhật nhân viên thành công!');
      setSelectedStaff(null); 
      fetch('http://localhost:8080/api/manager/staff-list').then(res => res.json()).then(data => setAllStaff(data));
      fetch('http://localhost:8080/api/manager/calculate-salaries').then(res => res.json()).then(data => setSalary(data));
      fetch('http://localhost:8080/api/manager/status-statistics').then(res => res.json()).then(data => setStatus(data));
    });
  };
  const handleAssignSchedule = (id) => {
    fetch(`http://localhost:8080/api/manager/assign-schedule/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(assignSchedule)
    })
    .then(() => {
      alert('Xếp lịch trực thành công!');
      setSelectedStaff(null);
      fetch('http://localhost:8080/api/manager/staff-list').then(res => res.json()).then(data => setAllStaff(data));
    });
  };
return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>Quản lý nhân viên nhà xe</h1>
      </div>
      
      <div className="tab-container">
        <button 
          onClick={() => setActiveTab('staff')} 
          className={`btn-tab ${activeTab === 'staff' ? 'active' : 'inactive'}`}
        >
          Quản lý nhân viên
        </button>
        <button 
          onClick={() => setActiveTab('salary')} 
          className={`btn-tab ${activeTab === 'salary' ? 'active' : 'inactive'}`}
        >
          Báo cáo lương
        </button>
      </div>

      {activeTab === 'staff' && (
        <div className="card">
          <h3>Trạng thái nhân viên</h3>
          <p className="text-muted" style={{ marginBottom: '1.5rem', fontSize: '0.9rem' }}>
            Đang làm việc: <strong>{status.Working}</strong> | Nghỉ phép: <strong>{status["On Leave"]}</strong> | Đã nghỉ việc: <strong>{status.Resigned}</strong>
          </p>
          
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Họ và Tên</th>
                <th>Vai trò</th>
                <th>Lương/Giờ</th>
                <th>Trạng thái</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {staffList.map(staff => (
                <tr key={staff.id}>
                  <td>#{staff.id}</td>
                  <td><strong>{staff.fullName}</strong></td>
                  <td><span className="badge badge-role">{staff.role}</span></td>
                  <td><strong>{staff.hourlyRate ? staff.hourlyRate.toLocaleString() : 0}</strong> VND/h</td>
                  <td>
                    <span className={`badge ${
                      staff.status === 'ACTIVE' ? 'badge-active' : staff.status === 'ON_LEAVE' ? 'badge-leave' : 'badge-resigned'
                    }`}>
                      {staff.status || 'ACTIVE'}
                    </span>
                  </td>
                  <td>
                    <button 
                      onClick={() => { 
                        setSelectedStaff(staff); 
                        setUpdateStaff(staff); 
                        setAssignSchedule({ shift: staff.workShift || '', days: staff.workDays || '' }); 
                      }} 
                      className="btn-action"
                    >
                      Cập nhật thông tin & ca trực nhân viên
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {selectedStaff && (
            <div className="config-popup">
              <h3>Cấu hình: {selectedStaff.fullName}</h3>
              
              <div className="config-grid">
                <div>
                  <h4 style={{ fontSize: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Sửa thông tin</h4>
                  <div className="form-group">
                    <label>Họ và tên:</label>
                    <input type="text" className="form-input" value={updateStaff.fullName || ''} onChange={e => setUpdateStaff({...updateStaff, fullName: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Lương theo giờ (VND/h):</label>
                    <input type="number" className="form-input" value={updateStaff.hourlyRate || 0} onChange={e => setUpdateStaff({...updateStaff, hourlyRate: parseFloat(e.target.value)})} />
                  </div>
                  <div className="form-group">
                    <label>Trạng thái:</label>
                    <select className="form-input" value={updateStaff.status || 'ACTIVE'} onChange={e => setUpdateStaff({...updateStaff, status: e.target.value})}>
                      <option value="ACTIVE">ACTIVE</option>
                      <option value="ON_LEAVE">ON_LEAVE</option>
                      <option value="RESIGNED">RESIGNED</option>
                    </select>
                  </div>
                  <button onClick={() => handleUpdate(selectedStaff.id)} className="btn-submit green">Lưu</button>
                </div>

                <div>
                  <h4 style={{ fontSize: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Xếp lịch trực ca</h4>
                  <div className="form-group">
                    <label>Ca trực:</label>
                    <input type="text" placeholder="Ví dụ: Ca Sáng (6h - 12h)" className="form-input" value={assignSchedule.shift || ''} onChange={e => setAssignSchedule({...assignSchedule, shift: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Ngày trực:</label>
                    <input type="text" placeholder="Ví dụ: Thứ 2 - Thứ 6" className="form-input" value={assignSchedule.days || ''} onChange={e => setAssignSchedule({...assignSchedule, days: e.target.value})} />
                  </div>
                  <button onClick={() => handleAssignSchedule(selectedStaff.id)} className="btn-submit blue">Xác nhận</button>
                </div>
              </div>
              <button onClick={() => setSelectedStaff(null)} className="btn-tab btn-close">Đóng</button>
            </div>
          )}
        </div>
      )}

      {activeTab === 'salary' && (
        <div className="card">
          <h3>Bảng quyết toán lương nhân viên</h3>
          
          <table>
            <thead>
              <tr>
                <th>Tên Nhân Viên</th>
                <th>Vắng ca</th>
                <th>Trễ ca</th>
                <th>Tổng giờ làm thật</th>
                <th>Thưởng nóng</th>
                <th>Tổng lương thực nhận</th>
              </tr>
            </thead>
            <tbody>
              {salary.map((item, index) => (
                <tr key={index}>
                  <td><strong>{item.name}</strong></td>
                  <td><span style={{ color: item.absentDays > 0 ? 'var(--error)' : 'var(--text-muted)', fontWeight: item.absentDays > 0 ? '600' : 'normal' }}>{item.absentDays} ca</span></td>
                 <td><span style={{ color: item.lateDays > 0 ? 'var(--warning)' : 'var(--text-muted)', fontWeight: item.lateDays > 0 ? '600' : 'normal' }}>{item.lateDays} ca</span></td>
                  <td><span style={{ color: 'var(--success)', fontWeight: '700' }}>{item.totalHours} giờ</span></td>
                  <td><span style={{ color: 'var(--primary)', fontWeight: '600' }}>{item.totalBonus ? item.totalBonus.toLocaleString() : 0} VND</span></td>
                  <td style={{ color: 'var(--primary)', fontWeight: '800', fontSize: '1.05rem' }}>
                    {item.totalPayment ? item.totalPayment.toLocaleString() : 0} VND
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
export default ManagerDashboard;

