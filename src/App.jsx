import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import './App.css'
import { HelmetProvider } from "react-helmet-async";

import Navbar from './Component/Navbar.jsx'
import Home from './Home/Home.jsx'
import AdminPanel from './admin/AdminPenal.jsx';
import Footer from './Component/Footer.jsx';
import OrderSection from './Pages/Orderkese.jsx';
import AllCategories from './Pages/AllCetegories.jsx';
import MainContact from './Pages/MainContactpage.jsx';
import AboutUs from './Pages/AboutUs.jsx';
import BlogsPage from './Home/Blog.jsx';
import BlogDetail from './Pages/BlogDetail.jsx';
import ScrollToTop from './ScrollTop.jsx';


function App() {


  return (
    <>
      <HelmetProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Navbar />
          <Routes>
            {/* Main Pages */}
            <Route path="/" element={<Home />} />
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/order" element={<OrderSection />} />
            <Route path="/categories" element={<AllCategories />} />
            <Route path="/categories/:category" element={<AllCategories />} />
            <Route path="/contact" element={<MainContact />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/blog" element={<BlogsPage />} />
            <Route path="/blog/:id" element={<BlogDetail />} />

            {/* Redirects for SEO-friendly aliases */}
            <Route path="/bihar-chunav-2025" element={<Navigate to="/blog" replace />} />
            <Route path="/bihar-chunav-marketing-tips" element={<Navigate to="/blog" replace />} />

            {/* OPTIONAL: category redirects */}
            <Route path="/banners-posters" element={<Navigate to="/categories/banners-posters" replace />} />
            <Route path="/flags-caps" element={<Navigate to="/categories/flags-caps" replace />} />
            <Route path="/stickers-badges" element={<Navigate to="/categories/stickers-badges" replace />} />
          </Routes>
          <Footer />
        </BrowserRouter>
      </HelmetProvider>
    </>
  )
}

export default App
