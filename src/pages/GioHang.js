import React from 'react';

export default function GioHang({ cart, setCart, handleChuyenTrang }) {
  const tongTien = cart.reduce((sum, item) => sum + item.price, 0);

  const handleRemoveItem = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className="row mt-4 mb-5">
      <div className="col-md-8 mx-auto">
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center mb-4 gap-3">
          <h2 className="fw-bold mb-0 text-dark">Giỏ hàng của bạn</h2>
          
          <div className="d-flex gap-2 w-100 w-sm-auto">
            {cart.length > 0 && (
              <button 
                className="btn btn-outline-danger flex-fill text-nowrap" 
                onClick={() => {
                  if (window.confirm('Bạn có chắc chắn muốn xóa sạch giỏ hàng?')) {
                    setCart([]);
                  }
                }}
              >
                🗑️ Xóa tất cả
              </button>
            )}
            <button className="btn btn-outline-dark flex-fill text-nowrap" onClick={() => handleChuyenTrang('trang-chu')}>
              ← Tiếp tục mua sắm
            </button>
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="alert alert-warning text-center shadow-sm">
            Giỏ hàng đang trống. Hãy thêm món ăn nhé!
          </div>
        ) : (
          <div className="card shadow-sm p-4 border-0" style={{backgroundColor: '#fff'}}>
            <ul className="list-group list-group-flush mb-4">
              {cart.map((item, index) => (
                <li key={index} className="list-group-item d-flex justify-content-between align-items-center px-0 py-3 reveal-card">
                  <div className="d-flex align-items-center">
                    <img src={item.img} alt={item.name} style={{width: '70px', height: '70px', objectFit: 'cover', borderRadius: '8px', marginRight: '15px'}} />
                    <span className="fw-bold" style={{fontSize: '16px'}}>{item.name}</span>
                  </div>
                  <div className="d-flex align-items-center">
                    <span className="text-danger fw-bold me-4 fs-5">{item.price.toLocaleString('vi-VN')}₫</span>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleRemoveItem(index)}>Xóa</button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-top pt-4 text-end">
              <h4 className="mb-0">
                Tổng tiền: <span className="text-danger fw-bold ms-2" style={{fontSize: '28px'}}>{tongTien.toLocaleString('vi-VN')}₫</span>
              </h4>
            </div>
            <button className="btn btn-success w-100 py-3 mt-4 fw-bold fs-5 shadow-sm">
              TIẾN HÀNH THANH TOÁN
            </button>
          </div>
        )}
      </div>
    </div>
  );
}