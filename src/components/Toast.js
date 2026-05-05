import React from 'react';

export default function Toast({ showToast, setShowToast }) {
  if (!showToast) return null; // Nếu showToast là false thì không hiển thị gì cả

  return (
    <div className="toast-thong-bao">
      <div style={{ fontSize: '24px' }}>✅</div>
      <div style={{ flexGrow: 1 }}>
        <strong style={{ display: 'block', color: '#000' }}>Thành công!</strong>
        <span style={{ fontSize: '14px', color: '#666' }}>Món ăn đã được thêm vào giỏ.</span>
      </div>
      <button className="btn-close-toast" onClick={() => setShowToast(false)}>
        ×
      </button>
    </div>
  );
}