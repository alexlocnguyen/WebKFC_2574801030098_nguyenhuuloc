import React, { useState, useEffect } from 'react';

export default function ChiTiet({ monDangChon, handleAddToCart, handleChuyenTrang }) {
  const [soLuong, setSoLuong] = useState(1);

  useEffect(() => {
    setSoLuong(1);
  }, [monDangChon]);

  if (!monDangChon) return null;

  return (
    <div className="mt-4 mb-5">
      <div className="breadcrumb-kfc mb-4" onClick={() => handleChuyenTrang('trang-chu')} style={{cursor: 'pointer', color: '#666', fontWeight: 'bold'}}>
        {'<'} Quay lại Thực Đơn
      </div>
      
      <div className="row">
        {/* Đã thêm reveal-card vào cột chứa ảnh */}
        <div className="col-md-6 mb-4 text-center reveal-card">
          <img src={monDangChon.img} alt={monDangChon.name} className="img-fluid rounded shadow-sm" style={{maxHeight: '450px', objectFit: 'cover'}} />
        </div>
        
        {/* Đã thêm reveal-card vào cột chứa thông tin giá */}
        <div className="col-md-6 reveal-card">
          <div className="p-4 rounded shadow-sm" style={{backgroundColor: '#fff', border: '1px solid #eee'}}>
            <h2 className="fw-bold mb-3">{monDangChon.name.toUpperCase()}</h2>
            <p className="text-secondary mb-4" style={{lineHeight: '1.6'}}>{monDangChon.desc}</p>
            <h3 className="text-danger fw-bold mb-4">{monDangChon.price.toLocaleString('vi-VN')}₫</h3>
            
            <div className="d-flex align-items-center gap-3 mb-4">
              <button className="btn btn-outline-secondary d-flex justify-content-center align-items-center" style={{width: '40px', height: '40px', borderRadius: '50%', fontSize: '20px'}} onClick={() => setSoLuong(Math.max(1, soLuong - 1))}>-</button>
              <span className="fs-4 fw-bold">{soLuong}</span>
              <button className="btn btn-outline-secondary d-flex justify-content-center align-items-center" style={{width: '40px', height: '40px', borderRadius: '50%', fontSize: '20px'}} onClick={() => setSoLuong(soLuong + 1)}>+</button>
            </div>

            <button className="btn-add w-100 py-3 fs-5 d-flex justify-content-between px-4" onClick={() => handleAddToCart(monDangChon, soLuong)}>
              <span>Thêm vào giỏ</span>
              <span>{(monDangChon.price * soLuong).toLocaleString('vi-VN')}₫</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}