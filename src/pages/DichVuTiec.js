import React, { useState } from 'react';

export default function DichVuTiec({ handleChuyenTrang }) {
  const [tabDichVu, setTabDichVu] = useState('to-chuc');
  const [hienThiFormTiec, setHienThiFormTiec] = useState(false);

  return (
    <div className="py-4 text-white" style={{backgroundColor: '#1a1a1a', padding: '30px', borderRadius: '15px'}}>
      <div className="mb-4">
        <img src="/birthdaybanner.jpg" alt="Tiệc Vui Rộn Ràng KFC" className="w-100 img-fluid shadow-sm" style={{ borderRadius: '10px', objectFit: 'cover' }} />
      </div>

      {!hienThiFormTiec ? (
        <>
          <div className="party-tabs">
            <button className={`party-tab ${tabDichVu === 'to-chuc' ? 'active' : ''}`} onClick={() => setTabDichVu('to-chuc')}>Tổ Chức Tiệc</button>
            <button className={`party-tab ${tabDichVu === 'don-lon' ? 'active' : ''}`} onClick={() => setTabDichVu('don-lon')}>Đơn Lớn Giá Hời</button>
          </div>

          <div className="text-center mb-5">
            <h5 className="text-danger fw-bold mb-2">BUỔI TIỆC KHÓ QUÊN CÙNG NHỮNG MÓN NGON TỪ KFC</h5>
            <p className="text-light">Chúng tôi sẵn sàng phục vụ mọi buổi tiệc của bạn.</p>

            {tabDichVu === 'to-chuc' && (
              <div className="party-features">
                <div className="feature-item"><div className="feature-circle">💌</div><p className="fw-bold mt-3">Thiệp mời</p></div>
                <div className="feature-item"><div className="feature-circle">🎉</div><p className="fw-bold mt-3">Nón tiệc sinh nhật</p></div>
                <div className="feature-item"><div className="feature-circle">🎊</div><p className="fw-bold mt-3">Trang trí tiệc</p></div>
                <div className="feature-item"><div className="feature-circle">🎈</div><p className="fw-bold mt-3">Bong bóng</p></div>
                <div className="feature-item"><div className="feature-circle">🎁</div><p className="fw-bold mt-3">Quà tặng khách mời</p></div>
              </div>
            )}

            {tabDichVu === 'don-lon' && (
              <div className="party-features">
                <div className="feature-item"><div className="feature-circle">👥</div><p className="fw-bold mt-3">Phù hợp nhóm lớn từ 20-200 người</p></div>
                <div className="feature-item"><div className="feature-circle">🏷️</div><p className="fw-bold mt-3">Nhiều khuyến mãi hấp dẫn</p></div>
                <div className="feature-item"><div className="feature-circle">🍗</div><p className="fw-bold mt-3">Phục vụ món KFC tại nơi yêu cầu</p></div>
              </div>
            )}

            <button className="btn btn-danger px-5 py-2 fw-bold fs-5 mt-4" style={{borderRadius: '0'}} onClick={() => setHienThiFormTiec(true)}>
              ĐẶT NGAY!
            </button>
          </div>
        </>
      ) : (
        <div className="form-dark mt-4 border border-secondary border-opacity-50 p-4">
          <div className="row">
            <div className="col-md-6 pe-md-5">
              <h6 className="text-danger fw-bold mb-4 border-bottom border-secondary pb-3">THÔNG TIN LIÊN HỆ</h6>
              <input type="text" placeholder="Họ và tên bé" className="w-100 mb-3 p-2 bg-transparent text-white border-secondary" />
              <input type="text" placeholder="Họ và tên người đặt *" className="w-100 mb-3 p-2 bg-transparent text-white border-secondary" />
              <input type="tel" placeholder="Số điện thoại *" className="w-100 mb-3 p-2 bg-transparent text-white border-secondary" />
              <input type="email" placeholder="Email *" className="w-100 mb-3 p-2 bg-transparent text-white border-secondary" />
            </div>
            
            <div className="col-md-6 ps-md-5 mt-5 mt-md-0">
              <h6 className="text-danger fw-bold mb-4 border-bottom border-secondary pb-3">THÔNG TIN BUỔI TIỆC</h6>
              
              <div className="mb-4">
                <label className="d-block mb-2 fw-bold" style={{fontSize:'14px'}}>Địa điểm tổ chức</label>
                <select className="form-select bg-transparent text-white border-secondary mb-3"><option>Tỉnh/Thành phố *</option></select>
                <select className="form-select bg-transparent text-white border-secondary mb-3"><option>Nhà hàng KFC</option></select>
                <textarea placeholder="Yêu cầu khác" rows="3" className="w-100 bg-transparent text-white border border-secondary p-2 mt-2" style={{borderRadius:'4px'}}></textarea>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-5">
            <button 
              className="btn btn-outline-light px-5 py-2 fw-bold rounded-pill mb-3"
              onClick={() => { alert('Gửi thông tin đặt tiệc thành công!'); setHienThiFormTiec(false); handleChuyenTrang('trang-chu'); }}
            >
              XÁC NHẬN ĐẶT TIỆC
            </button>
            <br/>
            <button className="btn btn-link text-muted text-decoration-none" onClick={() => setHienThiFormTiec(false)}>
              Hủy & Quay lại
            </button>
          </div>
        </div>
      )}
    </div>
  );
}