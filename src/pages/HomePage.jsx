import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SERVICES_LIST, INDUSTRIES_LIST } from '../data/wayloneData';
import { PageShell, Reveal, HoverCard } from '../components/MotionPrimitives';
import { ServiceIcon, ArrowRightIcon } from '../components/Icons';

export function HomePage({ onOpenQuote }) {
  const heroVideoSrc = `${process.env.PUBLIC_URL}/home-video.mp4`;

  return (
    <PageShell>
      <section className="hero-section hero-video-section">
        <video
          className="hero-bg-video"
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
        >
          <source src={heroVideoSrc} type="video/mp4" />
        </video>
        <div className="hero-video-scrim" aria-hidden="true" />
        <div className="container hero-container">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-pill">
              <span className="pill-dot" />
              <span>Vadodara, Gujarat · Engineering Since 2020</span>
            </div>

            <h1 className="hero-title">
              Precision Electronics,{' '}
              <span className="hero-accent">PCB Engineering</span> &amp; Custom UV LED Systems.
            </h1>

            <p className="hero-lead">
              Waylone Technologies turns complex hardware ideas into production-ready reality—combining
              schematic &amp; PCB design, industrial automation panels, and specialized UV LED solutions.
            </p>

            <div className="hero-cta-row">
              <Link to="/services" className="btn btn-primary">
                Explore Services <ArrowRightIcon size={16} />
              </Link>
              <button
                type="button"
                className="btn btn-ghost-dark"
                onClick={() => onOpenQuote('Custom Engineering Project')}
              >
                Request a Quote
              </button>
            </div>

            <div className="hero-stats-grid">
              <div>
                <div className="hero-stat-value">Since 2020</div>
                <div className="hero-stat-label">Vadodara HQ</div>
              </div>
              <div>
                <div className="hero-stat-value">6 Core</div>
                <div className="hero-stat-label">Service Divisions</div>
              </div>
              <div>
                <div className="hero-stat-value">8 Sectors</div>
                <div className="hero-stat-label">Industries Served</div>
              </div>
              <div>
                <div className="hero-stat-value">24 Hours</div>
                <div className="hero-stat-label">Client Support</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Quick Hub */}
      <section className="section">
        <div className="container">
          <Reveal className="section-header-flex">
            <div className="section-header" style={{ marginBottom: 0 }}>
              <span className="section-eyebrow">Core Engineering Services</span>
              <h2 className="section-title">Six dedicated disciplines under one roof.</h2>
              <p className="section-subtitle">
                Jump directly into any Waylone engineering service page for specs, deliverables, and workflows.
              </p>
            </div>
            <Link to="/services" className="btn btn-secondary">
              View All Services <ArrowRightIcon size={15} />
            </Link>
          </Reveal>

          <div className="cards-grid-3" style={{ marginTop: 36 }}>
            {SERVICES_LIST.map((srv, idx) => (
              <Reveal key={srv.slug} delay={idx * 0.05}>
                <HoverCard className="feature-card">
                  <div
                    className="feature-icon-box"
                    style={{ background: `${srv.accent}15`, color: srv.accent }}
                  >
                    <ServiceIcon id={srv.slug} size={22} />
                  </div>
                  <span className="card-code">{srv.code}</span>
                  <h3 className="card-title">{srv.title}</h3>
                  <p className="card-desc">{srv.summary}</p>
                  <Link to={`/services/${srv.slug}`} className="card-link">
                    Explore {srv.shortTitle} <ArrowRightIcon size={14} />
                  </Link>
                </HoverCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Band */}
      <section className="section dark-band">
        <div className="container">
          <Reveal className="section-header-flex">
            <div className="section-header" style={{ marginBottom: 0 }}>
              <span className="uv-eyebrow">Industries We Power</span>
              <h2 className="section-title" style={{ color: '#fff' }}>
                Tailored engineering across 8 industrial sectors.
              </h2>
            </div>
            <Link to="/industry" className="btn btn-ghost-dark">
              Explore All Industries <ArrowRightIcon size={15} />
            </Link>
          </Reveal>

          <div className="industry-chips-grid" style={{ marginTop: 34 }}>
            {INDUSTRIES_LIST.map((ind, idx) => (
              <Reveal key={ind.slug} delay={idx * 0.04}>
                <Link to={`/industry/${ind.slug}`} className="dark-industry-tile">
                  <span className="tile-dot" style={{ background: ind.accent }} />
                  <div className="tile-content">
                    <span className="tile-code">{ind.code}</span>
                    <h4>{ind.title}</h4>
                  </div>
                  <ArrowRightIcon size={15} />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="cta-banner">
              {/* Soft schematic watermark behind left copy */}
              <svg
                className="cta-watermark"
                viewBox="0 0 360 220"
                fill="none"
                aria-hidden="true"
              >
                <g stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M20 60h70l24-28h72l26 28h110" />
                  <path d="M40 120h55l22 24h92l24-24h95" />
                  <path d="M10 175h110l28-30h65l30 30h90" />
                  <rect x="148" y="76" width="68" height="68" rx="10" />
                  <circle cx="90" cy="60" r="6" />
                  <circle cx="212" cy="60" r="6" />
                  <circle cx="95" cy="120" r="6" />
                  <circle cx="233" cy="120" r="6" />
                  <circle cx="120" cy="175" r="6" />
                </g>
              </svg>

              {/* Bottom-left copper PCB corner accent */}
              <svg
                className="cta-corner-pcb"
                viewBox="0 0 110 110"
                fill="none"
                aria-hidden="true"
              >
                <g transform="rotate(-12 55 55)">
                  <rect x="14" y="20" width="76" height="72" rx="12" fill="#0F172A" stroke="#E07A22" strokeWidth="2.5" />
                  <path d="M28 42h24l10 10h16M28 60h18l10 12h22M28 76h34" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" />
                  <rect x="44" y="42" width="22" height="22" rx="4" fill="#1E293B" stroke="#FBBF24" strokeWidth="1.8" />
                  <circle cx="28" cy="42" r="3" fill="#F59E0B" />
                  <circle cx="28" cy="60" r="3" fill="#F59E0B" />
                  <circle cx="28" cy="76" r="3" fill="#38BDF8" />
                </g>
              </svg>

              {/* Top-right UV LED cluster corner accent */}
              <svg
                className="cta-corner-uv"
                viewBox="0 0 110 110"
                fill="none"
                aria-hidden="true"
              >
                <g transform="rotate(14 55 55)">
                  <polygon points="55,14 90,34 90,74 55,94 20,74 20,34" fill="#1E1B4B" stroke="#7C3AED" strokeWidth="2.5" />
                  <circle cx="55" cy="54" r="18" fill="#4F46E5" opacity="0.45" />
                  <circle cx="55" cy="54" r="10" fill="#C4B5FD" stroke="#06B6D4" strokeWidth="2" />
                  <path d="M55 24v10M55 74v10M27 54h10M73 54h10" stroke="#67E8F9" strokeWidth="2" strokeLinecap="round" />
                </g>
              </svg>

              <div className="cta-main-col">
                <span className="section-eyebrow">Ready to Build?</span>
                <h2 className="cta-title">Turn your hardware or UV LED specification into reality.</h2>
                <p className="cta-sub">
                  Speak directly with our Vadodara engineering team for PCB quotes, UV modules, or custom control panels.
                </p>
                <div className="cta-actions">
                  <Link to="/contact" className="btn btn-primary">
                    Contact Us <ArrowRightIcon size={16} />
                  </Link>
                  <Link to="/products" className="btn btn-secondary">
                    Browse Products
                  </Link>
                </div>
              </div>

              <div className="cta-trust-grid">
                <div className="cta-trust-item">
                  <span className="cta-trust-icon" style={{ color: '#E07A22' }}>
                    <ServiceIcon id="pcb-designing-fabrication" size={18} />
                  </span>
                  <div>
                    <strong>Custom PCB &amp; Schematics</strong>
                    <span>DFM &amp; Multi-Layer</span>
                  </div>
                </div>
                <div className="cta-trust-item">
                  <span className="cta-trust-icon" style={{ color: '#7C3AED' }}>
                    <ServiceIcon id="ultraviolet" size={18} />
                  </span>
                  <div>
                    <strong>254–405 nm UV LED Tech</strong>
                    <span>Curing &amp; Sterilization</span>
                  </div>
                </div>
                <div className="cta-trust-item">
                  <span className="cta-trust-icon" style={{ color: '#0284C7' }}>
                    <ServiceIcon id="automation-panel" size={18} />
                  </span>
                  <div>
                    <strong>Turnkey PLC Panels</strong>
                    <span>HMI &amp; SCADA Ready</span>
                  </div>
                </div>
                <div className="cta-trust-item">
                  <span className="cta-trust-icon" style={{ color: '#10B981' }}>
                    <ServiceIcon id="system-design" size={18} />
                  </span>
                  <div>
                    <strong>24h Vadodara Support</strong>
                    <span>Direct Engineers</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
