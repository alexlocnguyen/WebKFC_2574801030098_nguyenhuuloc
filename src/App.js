import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css'; 

// --- IMPORT -
import Header from './components/Header';
import Footer from './components/Footer';
import Toast from './components/Toast';
import TrangChu from './pages/TrangChu';
import KhuyenMai from './pages/KhuyenMai';
import HeThong from './pages/HeThong';
import ChiTiet from './pages/ChiTiet';
import DichVuTiec from './pages/DichVuTiec';
import GioHang from './pages/GioHang';

export default function App() {
  const [trangHienTai, setTrangHienTai] = useState('trang-chu');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [monDangChon, setMonDangChon] = useState(null);
  
  const [isAnimating, setIsAnimating] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // --- HÀM TIỆN ÍCH ---

useEffect(() => {
  const handleScroll = () => {
    const cards = document.querySelectorAll('.reveal-card');
    const windowHeight = window.innerHeight;
    const triggerPoint = 100; 

    cards.forEach((card) => {
      const cardTop = card.getBoundingClientRect().top;

      if (cardTop < windowHeight - triggerPoint) {
        card.classList.add('show'); // Thêm class 'show' để CSS thực hiện hiệu ứng
      }
    });
  };

  handleScroll();

  // Gắn "trạm gác" vào sự kiện cuộn chuột
  window.addEventListener('scroll', handleScroll);

  // Khi chuyển trang hoặc đóng trang thì dọn dẹp trạm gác đi
  return () => window.removeEventListener('scroll', handleScroll);
}, [trangHienTai]); 
  const handleChuyenTrang = (trang) => {
    setTrangHienTai(trang);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const handleXemChiTiet = (product) => {
    setMonDangChon(product);
    handleChuyenTrang('chi-tiet');
  };

  console.log("Kiểm tra lỗi:", { Header, Footer, Toast, TrangChu, KhuyenMai, HeThong, ChiTiet, DichVuTiec, GioHang });
  const handleAddToCart = (product, qty = 1) => {
    const itemsToAdd = Array(qty).fill(product);
    setCart([...cart, ...itemsToAdd]);
    
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 500);

    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  return (
    <>
      <Header 
        isMenuOpen={isMenuOpen} 
        setIsMenuOpen={setIsMenuOpen} 
        handleChuyenTrang={handleChuyenTrang} 
        cartLength={cart.length} 
        isAnimating={isAnimating} 
      />

      <main className="container main-content">
        {trangHienTai === 'trang-chu' && (
          <TrangChu handleXemChiTiet={handleXemChiTiet} handleAddToCart={handleAddToCart} />
        )}

        {trangHienTai === 'khuyen-mai' && (
          <KhuyenMai handleXemChiTiet={handleXemChiTiet} handleAddToCart={handleAddToCart} />
        )}

        {trangHienTai === 'he-thong' && <HeThong />}

        {trangHienTai === 'chi-tiet' && (
          <ChiTiet 
            monDangChon={monDangChon} 
            handleAddToCart={handleAddToCart} 
            handleChuyenTrang={handleChuyenTrang} 
          />
        )}

        {trangHienTai === 'dich-vu-tiec' && (
          <DichVuTiec handleChuyenTrang={handleChuyenTrang} />
        )}

        {trangHienTai === 'gio-hang' && (
          <GioHang cart={cart} setCart={setCart} handleChuyenTrang={handleChuyenTrang} />
        )}
      </main>

      <Toast showToast={showToast} setShowToast={setShowToast} />
      
      <Footer />
    </>
  );
}