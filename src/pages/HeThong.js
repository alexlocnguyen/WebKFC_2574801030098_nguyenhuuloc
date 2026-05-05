import React from 'react';

export default function HeThong() {
  return (
    <div className="py-4 text-black">
      <h2 className="fw-bold mb-4 fs-3">HỆ THỐNG NHÀ HÀNG KFC</h2>
      <div className="position-relative shadow-sm" style={{ height: '75vh', width: '100%', borderRadius: '12px', overflow: 'hidden' }}>
        <div className="position-absolute" style={{ top: '20px', left: '20px', zIndex: 10, width: '350px', maxWidth: '90%' }}>
          <div className="p-3" style={{ backgroundColor: '#1a1a1a', borderRadius: '8px', border: '1px solid #333' }}>
            <input type="text" className="form-control bg-dark text-white border-secondary" placeholder="Nhập địa chỉ của bạn" style={{boxShadow: 'none'}} />
          </div>
        </div>
        <iframe title="map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.424167419728!2d106.68739181462243!3d10.778788492319985!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f3a9d8d1e1f%3A0x2224da1c72f1025a!2zS0ZD!5e0!3m2!1svi!2s!4v1680000000000!5m2!1svi!2s" width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
      </div>
    </div>
  );
}