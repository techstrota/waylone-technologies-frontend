import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import './App.css';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { QuoteModal } from './components/QuoteModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProductsPage } from './pages/ProductsPage';
import { ServicesIndexPage } from './pages/ServicesIndexPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { IndustryIndexPage } from './pages/IndustryIndexPage';
import { IndustryDetailPage } from './pages/IndustryDetailPage';
import { GalleryPage } from './pages/GalleryPage';
import { CareerPage } from './pages/CareerPage';
import { ContactPage } from './pages/ContactPage';
import { LoginPage } from './pages/LoginPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function AnimatedRoutes({ onOpenQuote }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage onOpenQuote={onOpenQuote} />} />
        <Route path="/about" element={<AboutPage onOpenQuote={onOpenQuote} />} />
        <Route path="/products" element={<ProductsPage onOpenQuote={onOpenQuote} />} />
        <Route path="/services" element={<ServicesIndexPage onOpenQuote={onOpenQuote} />} />
        <Route path="/services/:slug" element={<ServiceDetailPage onOpenQuote={onOpenQuote} />} />
        <Route path="/industry" element={<IndustryIndexPage />} />
        <Route path="/industry/:slug" element={<IndustryDetailPage onOpenQuote={onOpenQuote} />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/career" element={<CareerPage onOpenQuote={onOpenQuote} />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  const [quoteModal, setQuoteModal] = useState({ open: false, topic: 'General Inquiry' });

  const handleOpenQuote = (topic) => {
    setQuoteModal({ open: true, topic });
  };

  const handleCloseQuote = () => {
    setQuoteModal((prev) => ({ ...prev, open: false }));
  };

  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ScrollToTop />
      <div className="app-shell">
        <Navbar onOpenQuote={handleOpenQuote} />
        <main>
          <AnimatedRoutes onOpenQuote={handleOpenQuote} />
        </main>
        <Footer />
        <QuoteModal
          isOpen={quoteModal.open}
          initialTopic={quoteModal.topic}
          onClose={handleCloseQuote}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
