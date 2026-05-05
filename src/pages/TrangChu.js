import React, { useState, useEffect } from 'react';
// Đã sửa thành '../data' để khớp với tên file thực tế
import { DANH_SACH_BANNER, DANH_SACH_COMBO, DANH_SACH_GOI_Y } from '../Data';

export default function TrangChu({ handleXemChiTiet, handleAddToCart }) {
  const [chiSoBanner, setChiSoBanner] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setChiSoBanner((prev) => (prev + 1) % DANH_SACH_BANNER.length);
    }, 10000); 
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* Banner chính */}
      <div className="mb-5 mt-2" style={{ overflow: 'hidden', borderRadius: '8px' }}>
        <img 
          src={DANH_SACH_BANNER[chiSoBanner]} 
          alt="Khuyến mãi KFC" 
          className="w-100 img-fluid shadow-sm" 
          style={{ transition: 'all 0.5s ease-in-out', objectFit: 'cover' }} 
        />
      </div>

      <h2 className="category-title">HOT DEAL</h2>
      <div className="product-grid">
        {DANH_SACH_COMBO.map((item) => (
          /* Thêm class reveal-card để kích hoạt hiệu ứng cuộn */
          <div 
            className="card reveal-card" 
            key={item.id} 
            onClick={() => handleXemChiTiet(item)} 
            style={{cursor: 'pointer'}}
          >
            <img src={item.img} alt={item.name} />
            <div className="card-content">
              <h3 className="product-name">{item.name}</h3>
              <div className="product-price">{item.price.toLocaleString('vi-VN')}₫</div>
              <p className="product-desc">{item.desc}</p>
              <button 
                className="btn-add mt-auto" 
                onClick={(e) => { 
                  e.stopPropagation(); 
                  handleAddToCart(item); 
                }}
              >
                Thêm
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 mb-5">
        <h2 className="category-title d-flex align-items-center">
          <img src="/images.png" alt="icon" style={{width: '35px', marginRight: '10px'}} /> 
          CÓ THỂ BẠN SẼ THÍCH MÓN NÀY
        </h2>
        <div className="horizontal-scroll-container">
          {DANH_SACH_GOI_Y.map((item) => (
            /* Thêm class reveal-card vào cả các thẻ cuộn ngang */
            <div 
              className="card horizontal-card reveal-card" 
              key={item.id} 
              onClick={() => handleXemChiTiet(item)} 
              style={{cursor: 'pointer'}}
            >
              <img src={item.img} alt={item.name} />
              <div className="card-content">
                <h3 className="product-name">{item.name}</h3>
                <div className="product-price">{item.price.toLocaleString('vi-VN')}₫</div>
                <p className="product-desc">{item.desc}</p>
                <button 
                  className="btn-add mt-auto" 
                  onClick={(e) => { 
                    e.stopPropagation(); 
                    handleAddToCart(item); 
                  }}
                >
                  Thêm
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}