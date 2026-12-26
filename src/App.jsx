import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import { HelmetProvider } from "react-helmet-async";

import Navbar from './Component/Navbar.jsx';
import Home from './Home/Home.jsx';
import Footer from './Component/Footer.jsx';
import ScrollToTop from './ScrollTop.jsx';
import { SiteMediaProvider } from './context/SiteMediaContext.jsx';

const AdminRoute = lazy(() => import('./admin/AdminRoute.jsx'));
const OrderSection = lazy(() => import('./Pages/Orderkese.jsx'));
const AllCategories = lazy(() => import('./Pages/AllCetegories.jsx'));
const MainContact = lazy(() => import('./Pages/MainContactpage.jsx'));
const AboutUs = lazy(() => import('./Pages/AboutUs.jsx'));
const BlogsPage = lazy(() => import('./Home/Blog.jsx'));
const BlogDetail = lazy(() => import('./Pages/BlogDetail.jsx'));

const RouteLoader = () => (
  <div className="min-h-[85vh] flex items-center justify-center bg-[#FDFBF7]">
    <div className="w-10 h-10 rounded-full border-4 border-[#0A2D62]/20 border-t-[#FF5A00] animate-spin" />
  </div>
);

function App() {
  return (
    <>
      <HelmetProvider>
        <SiteMediaProvider>
          <BrowserRouter>
          <ScrollToTop />
          <Navbar />
          <Suspense fallback={<RouteLoader />}>
            <Routes>
              {/* Main Pages */}
              <Route path="/" element={<Home />} />
              <Route path="/admin" element={<AdminRoute />} />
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
          </Suspense>
          <Footer />
        </BrowserRouter>
        </SiteMediaProvider>
      </HelmetProvider>
    </>
  );
}

export default App;
