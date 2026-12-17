import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Logo } from './Logo';
import { SERVICES_LIST, INDUSTRIES_LIST } from '../data/wayloneData';
import { MenuIcon, CloseIcon, ArrowRightIcon } from './Icons';

function ChevronDown({ rotated }) {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      style={{
        transform: rotated ? 'rotate(180deg)' : 'rotate(0deg)',
        transition: 'transform 0.2s ease',
      }}
    >
      <path d="M5 7.5l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Navbar({ onOpenQuote }) {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState(null);
  const closeTimerRef = useRef(null);
  const navRef = useRef(null);
  const location = useLocation();

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleOpenMenu = (name) => {
    clearCloseTimer();
    setOpenDropdown(name);
  };

  const handleScheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 160);
  };

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpenDropdown(null);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      clearCloseTimer();
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container nav-inner" ref={navRef}>
        <Logo />

        <nav className="desktop-nav" aria-label="Main navigation">
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}>
            Home
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}>
            About
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}>
            Products
          </NavLink>

          <div
            className="nav-dropdown-wrap"
            onMouseEnter={() => handleOpenMenu('services')}
            onMouseLeave={handleScheduleClose}
          >
            <div className="nav-dropdown-control">
              <NavLink
                to="/services"
                className={({ isActive }) => `nav-link nav-dropdown-trigger ${isActive ? 'is-active' : ''}`}
              >
                Services
              </NavLink>
              <button
                type="button"
                className="nav-caret-btn"
                aria-label="Toggle Services menu"
                aria-expanded={openDropdown === 'services'}
                onClick={() =>
                  setOpenDropdown((prev) => (prev === 'services' ? null : 'services'))
                }
              >
                <ChevronDown rotated={openDropdown === 'services'} />
              </button>
            </div>

            <AnimatePresence>
              {openDropdown === 'services' && (
                <motion.div
                  className="nav-mega-menu"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16 }}
                  onMouseEnter={() => handleOpenMenu('services')}
                  onMouseLeave={handleScheduleClose}
                >
                  <div className="mega-grid">
                    {SERVICES_LIST.map((srv) => (
                      <Link
                        key={srv.slug}
                        to={`/services/${srv.slug}`}
                        className="mega-item"
                        onClick={() => setOpenDropdown(null)}
                      >
                        <span className="mega-dot" style={{ background: srv.accent }} />
                        <div>
                          <div className="mega-title">{srv.shortTitle}</div>
                          <div className="mega-sub">{srv.heroEyebrow}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div
            className="nav-dropdown-wrap"
            onMouseEnter={() => handleOpenMenu('industry')}
            onMouseLeave={handleScheduleClose}
          >
            <div className="nav-dropdown-control">
              <NavLink
                to="/industry"
                className={({ isActive }) => `nav-link nav-dropdown-trigger ${isActive ? 'is-active' : ''}`}
              >
                Industry
              </NavLink>
              <button
                type="button"
                className="nav-caret-btn"
                aria-label="Toggle Industry menu"
                aria-expanded={openDropdown === 'industry'}
                onClick={() =>
                  setOpenDropdown((prev) => (prev === 'industry' ? null : 'industry'))
                }
              >
                <ChevronDown rotated={openDropdown === 'industry'} />
              </button>
            </div>

            <AnimatePresence>
              {openDropdown === 'industry' && (
                <motion.div
                  className="nav-mega-menu wide"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16 }}
                  onMouseEnter={() => handleOpenMenu('industry')}
                  onMouseLeave={handleScheduleClose}
                >
                  <div className="mega-grid cols-2">
                    {INDUSTRIES_LIST.map((ind) => (
                      <Link
                        key={ind.slug}
                        to={`/industry/${ind.slug}`}
                        className="mega-item"
                        onClick={() => setOpenDropdown(null)}
                      >
                        <span className="mega-dot" style={{ background: ind.accent }} />
                        <div>
                          <div className="mega-title">{ind.title}</div>
                          <div className="mega-sub">{ind.code}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink to="/gallery" className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}>
            Gallery
          </NavLink>
          <NavLink to="/career" className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}>
            Career
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}>
            Contact Us
          </NavLink>
        </nav>

        <div className="nav-actions">
          <Link to="/login" className="btn btn-secondary btn-sm nav-buy-btn">
            Buy Now
          </Link>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onOpenQuote('General Engineering Inquiry')}
          >
            Get Quote <ArrowRightIcon size={15} />
          </button>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
          >
            <div className="container mobile-drawer-inner">
              <Link to="/" className="mobile-nav-link">Home</Link>
              <Link to="/about" className="mobile-nav-link">About</Link>
              <Link to="/products" className="mobile-nav-link">Products</Link>

              <div className="mobile-acc">
                <div className="mobile-acc-head">
                  <Link to="/services" className="mobile-nav-link">Services</Link>
                  <button
                    type="button"
                    className="mobile-acc-btn"
                    onClick={() => setMobileAccordion(mobileAccordion === 'services' ? null : 'services')}
                  >
                    <ChevronDown rotated={mobileAccordion === 'services'} />
                  </button>
                </div>
                {mobileAccordion === 'services' && (
                  <div className="mobile-sublinks">
                    {SERVICES_LIST.map((srv) => (
                      <Link key={srv.slug} to={`/services/${srv.slug}`} className="mobile-sublink">
                        {srv.shortTitle}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="mobile-acc">
                <div className="mobile-acc-head">
                  <Link to="/industry" className="mobile-nav-link">Industry</Link>
                  <button
                    type="button"
                    className="mobile-acc-btn"
                    onClick={() => setMobileAccordion(mobileAccordion === 'industry' ? null : 'industry')}
                  >
                    <ChevronDown rotated={mobileAccordion === 'industry'} />
                  </button>
                </div>
                {mobileAccordion === 'industry' && (
                  <div className="mobile-sublinks">
                    {INDUSTRIES_LIST.map((ind) => (
                      <Link key={ind.slug} to={`/industry/${ind.slug}`} className="mobile-sublink">
                        {ind.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link to="/gallery" className="mobile-nav-link">Gallery</Link>
              <Link to="/career" className="mobile-nav-link">Career</Link>
              <Link to="/contact" className="mobile-nav-link">Contact Us</Link>
              <Link to="/login" className="btn btn-primary btn-sm" style={{ marginTop: 10 }}>
                Buy Now <ArrowRightIcon size={15} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
