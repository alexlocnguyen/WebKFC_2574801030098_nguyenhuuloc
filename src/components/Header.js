import React from 'react';

export default function Header({ isMenuOpen, setIsMenuOpen, handleChuyenTrang, cartLength, isAnimating }) {
  return (
    <header className="header">
      <div className="container header-content d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center">
          <button className="btn-mobile-menu me-3" onClick={() => setIsMenuOpen(!isMenuOpen)}>☰</button>
          <img src="/images.png" alt="KFC Logo" className="logo m-0" style={{cursor: 'pointer'}} onClick={() => handleChuyenTrang('trang-chu')} />
        </div>
        
        <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
          <a href="#" onClick={() => handleChuyenTrang('trang-chu')}>Thực Đơn</a>
          <a href="#" onClick={() => handleChuyenTrang('khuyen-mai')}>Khuyến Mãi</a>
          <a href="#" onClick={() => handleChuyenTrang('dich-vu-tiec')}>Dịch Vụ Tiệc</a>
          <a href="#" onClick={() => handleChuyenTrang('he-thong')}>Hệ Thống</a>
        </nav>
        
        <button className={`btn-cart ${isAnimating ? 'cart-animating' : ''}`} onClick={() => handleChuyenTrang('gio-hang')}>
          🛒 <span className="d-none d-md-inline">Giỏ Hàng</span>
          {cartLength > 0 && <span className="cart-badge">{cartLength}</span>}
        </button>
      </div>
    </header>
  );
}