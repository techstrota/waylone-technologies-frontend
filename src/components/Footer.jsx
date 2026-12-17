import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { COMPANY_INFO } from '../data/wayloneData';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <Logo light />
          <p className="footer-about">
            Waylone Technologies offers cutting-edge electronics engineering, PCB design, automation
            panels, and wholesale Light Emitting Diode &amp; UV LED solutions since 2020.
          </p>
        </div>

        <div>
          <h4 className="footer-heading">Useful Links</h4>
          <ul className="footer-links">
            <li><Link to="/services/pcb-designing-fabrication">PCB Design &amp; Fabrication</Link></li>
            <li><Link to="/services/ultraviolet">UV LED Solutions</Link></li>
            <li><Link to="/services/schematic-design">Schematic Design</Link></li>
            <li><Link to="/services/product-engineering">Product Engineering</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/about">About</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/industry">Industries</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/career">Career</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="footer-heading">Contact Us</h4>
          <ul className="footer-contact-list">
            <li><a href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}>{COMPANY_INFO.phone}</a></li>
            <li><a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a></li>
            <li>{COMPANY_INFO.address}</li>
            <li>{COMPANY_INFO.hours}</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>Copyright &copy; {new Date().getFullYear()} Waylone Technologies | Vadodara, Gujarat.</span>
          <Link to="/contact" className="back-to-top">
            Request Quote →
          </Link>
        </div>
      </div>
    </footer>
  );
}
