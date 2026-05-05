import React, { useState } from 'react';
import { DANH_SACH_KHUYEN_MAI } from '../Data';

export default function KhuyenMai({ handleXemChiTiet, handleAddToCart }) {
  const [tabKhuyenMai, setTabKhuyenMai] = useState('uu-dai');

  return (
    <div className="py-4">
      <div className="sub-nav-khuyen-mai">
        <button className={`sub-nav-btn ${tabKhuyenMai === 'uu-dai' ? 'active' : ''}`} onClick={() => setTabKhuyenMai('uu-dai')}>ƯU ĐÃI</button>
        <button className={`sub-nav-btn ${tabKhuyenMai === 'mon-moi' ? 'active' : ''}`} onClick={() => setTabKhuyenMai('mon-moi')}>MÓN MỚI</button>
        <button className={`sub-nav-btn ${tabKhuyenMai === 'combo-1' ? 'active' : ''}`} onClick={() => setTabKhuyenMai('combo-1')}>COMBO 1 NGƯỜI</button>
        <button className={`sub-nav-btn ${tabKhuyenMai === 'combo-nhom' ? 'active' : ''}`} onClick={() => setTabKhuyenMai('combo-nhom')}>COMBO NHÓM</button>
        <button className={`sub-nav-btn ${tabKhuyenMai === 'ga-ran' ? 'active' : ''}`} onClick={() => setTabKhuyenMai('ga-ran')}>GÀ RÁN - GÀ QUAY</button>
      </div>

      <h2 className="fw-bold mb-4 fs-3 text-black">CHƯƠNG TRÌNH KHUYẾN MÃI</h2>

      <div className="product-grid">
        {DANH_SACH_KHUYEN_MAI.filter(item => item.category === tabKhuyenMai).map((item) => (
          <div className="card position-relative reveal-card" key={item.id} onClick={() => handleXemChiTiet(item)} style={{cursor: 'pointer', marginTop: '10px'}}>
            {item.badge && <div className="badge-khuyen-mai">{item.badge}</div>}
            <img src={item.img} alt={item.name} style={{borderTopLeftRadius: '8px', borderTopRightRadius: '8px'}} />
            <div className="card-content">
              <h3 className="product-name">{item.name}</h3>
              <div className="d-flex align-items-end mb-2 mt-2">
                  {item.oldPrice && <span className="old-price">{item.oldPrice.toLocaleString('vi-VN')}₫</span>}
                  <span className="product-price mb-0">{item.price.toLocaleString('vi-VN')}₫</span>
              </div>
              <p className="product-desc">{item.desc}</p>
              <button className="btn-add mt-auto" onClick={(e) => { e.stopPropagation(); handleAddToCart(item); }}>Thêm</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}