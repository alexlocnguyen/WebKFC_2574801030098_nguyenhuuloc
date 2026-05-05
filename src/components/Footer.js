import React from 'react';

export default function Footer() {
  return (
    <>
      {/* PHẦN BANNER TRÊN FOOTER CÓ LINK TẢI APP */}
      <div className="footer-banner-container mt-5">
        <img src="/footer.jpg" alt="KFC Delivery" className="w-100 img-fluid" />
        <div className="app-download-overlay">
          <a href="https://play.google.com/store" target="_blank" rel="noreferrer" className="app-btn">
            <img src="/chplay.png" alt="Get it on Google Play" />
          </a>
          <a href="https://www.apple.com/app-store/" target="_blank" rel="noreferrer" className="app-btn">
            <img src="/appstore.png" alt="Download on the App Store" />
          </a>
        </div>
      </div>

      {/* PHẦN FOOTER LINKS */}
      <div className="footer-links">
        <div className="container">
          <div className="row">
            {/* Cột 1 */}
            <div className="col-md-2 mb-4">
              <h5>Danh Mục Món Ăn</h5>
              <ul>
                <li><a href="#">Ưu Đãi</a></li>
                <li><a href="#">Món Mới</a></li>
                <li><a href="#">Combo 1 Người</a></li>
                <li><a href="#">Combo Nhóm</a></li>
                <li><a href="#">Gà Rán - Gà Quay</a></li>
                <li><a href="#">Burger - Cơm - Mì Ý</a></li>
                <li><a href="#">Thức Ăn Nhẹ</a></li>
                <li><a href="#">Thức Uống & Tráng Miệng</a></li>
              </ul>
            </div>
            
            {/* Cột 2 */}
            <div className="col-md-2 mb-4">
              <h5>Về KFC</h5>
              <ul>
                <li><a href="#">Câu Chuyện Của Chúng Tôi</a></li>
                <li><a href="#">Tin Khuyến Mãi</a></li>
                <li><a href="#">Tin tức KFC</a></li>
                <li><a href="#">Tuyển dụng</a></li>
                <li><a href="#">Đặt tiệc Sinh nhật</a></li>
                <li><a href="#">Đơn Lớn Giá Hời</a></li>
              </ul>
            </div>

            {/* Cột 3 */}
            <div className="col-md-2 mb-4">
              <h5>Liên hệ KFC</h5>
              <ul>
                <li><a href="#">Theo dõi đơn hàng</a></li>
                <li><a href="#">Hệ Thống Nhà Hàng</a></li>
                <li><a href="#">Liên hệ KFC</a></li>
              </ul>
            </div>

            {/* Cột 4 */}
            <div className="col-md-3 mb-4">
              <h5>Chính sách</h5>
              <ul>
                <li><a href="#">Chính sách hoạt động</a></li>
                <li><a href="#">Chính sách và quy định</a></li>
                <li><a href="#">Chính sách bảo mật thông tin</a></li>
              </ul>
            </div>

            {/* Cột 5: Tải App */}
            <div className="col-md-3 mb-4">
              <h5>Download App</h5>
              <div className="d-flex gap-2 mb-4">
                <a href="#"><img src="/appstore.png" alt="App Store" style={{height: '35px'}}/></a>
                <a href="#"><img src="/chplay.png" alt="Google Play" style={{height: '35px'}}/></a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER BẢN QUYỀN VÀ MẠNG XÃ HỘI */}
      <footer className="footer mt-auto" style={{background: '#1a1a1a', borderTop: '1px solid #333', padding: '20px 0'}}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
               <p className="mb-0 text-white" style={{fontSize: '14px'}}>Copyright © 2026 KFC Vietnam</p>
            </div>
            <div className="col-md-6 text-center text-md-end">
              <div className="social-icons justify-content-center justify-content-md-end">
                <a href="https://www.facebook.com/KFCVietnam/" className="social-icon">f</a>
                <a href="https://www.instagram.com/kfc_vietnam/" className="social-icon">in</a>
                <a href="https://www.youtube.com/user/KFCVietnam2011" className="social-icon">y</a>
                <a href="https://x.com/kfc_vietnam" className="social-icon">X</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}