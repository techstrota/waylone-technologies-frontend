import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SERVICES_LIST } from '../data/wayloneData';
import { PageShell, Reveal, HoverCard } from '../components/MotionPrimitives';
import { ServiceIcon, ArrowRightIcon } from '../components/Icons';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & Schematic',
    detail: 'Circuit topology planning, component selection, and SPICE-verified electrical blueprints.',
    accent: '#0284C7',
  },
  {
    step: '02',
    title: 'PCB & UV Prototyping',
    detail: 'Signal-integrity routing, thermal MPCB cores, and rapid functional hardware builds.',
    accent: '#E07A22',
  },
  {
    step: '03',
    title: 'Testing & Validation',
    detail: 'Electrical, thermal, EMI/EMC, and radiometric QA under real operating loads.',
    accent: '#7C3AED',
  },
  {
    step: '04',
    title: 'Automation & Scale',
    detail: 'Turnkey PLC/HMI panels, manufacturing handoff, and full lifecycle support.',
    accent: '#059669',
  },
];

export function ServicesIndexPage({ onOpenQuote }) {
  const heroImageSrc = `${process.env.PUBLIC_URL}/services-hero.jpg`;

  return (
    <PageShell>
      <section className="page-hero">
        <div className="container">
          <div className="subpage-hero-grid">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="section-eyebrow">Engineering Services · 6 Disciplines</span>
              <h1 className="page-hero-title">End-to-end electronics, UV &amp; automation services.</h1>
              <p className="page-hero-sub" style={{ marginBottom: 22 }}>
                From simulation-verified schematics and multi-layer PCBs to custom UV LED curing
                arrays and PLC control panels—select any discipline below to view technical specs
                and deliverables.
              </p>

              <div className="hero-cta-row" style={{ marginBottom: 0 }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onOpenQuote('Multi-Service Engineering Project')}
                >
                  Discuss a Custom Scope <ArrowRightIcon size={16} />
                </button>
                <Link to="/contact" className="btn btn-secondary">
                  Contact Engineers
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="hero-image-card">
                <div className="hero-image-frame">
                  <img
                    src={heroImageSrc}
                    alt="Isometric 3D hardware engineering illustration showing PCB layout, schematic layer, UV LED curing head, and PLC panel"
                    className="hero-main-img"
                  />
                  <div className="hero-img-overlay" />
                  <div className="hero-floating-badge">
                    <span className="pill-dot" />
                    <span>Schematic · PCB · UV · PLC Panel</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cards-grid-3">
            {SERVICES_LIST.map((srv, idx) => (
              <Reveal key={srv.slug} delay={idx * 0.06}>
                <HoverCard className="feature-card">
                  <div
                    className="feature-icon-box"
                    style={{ background: `${srv.accent}15`, color: srv.accent }}
                  >
                    <ServiceIcon id={srv.slug} size={22} />
                  </div>
                  <span className="card-code">{srv.code}</span>
                  <h2 className="card-title">{srv.title}</h2>
                  <p className="card-desc">{srv.summary}</p>
                  <div className="mini-chip-row">
                    {srv.deliverables.slice(0, 2).map((d) => (
                      <span key={d} className="mini-chip">{d}</span>
                    ))}
                  </div>
                  <Link to={`/services/${srv.slug}`} className="card-link">
                    Open {srv.shortTitle} Page <ArrowRightIcon size={14} />
                  </Link>
                </HoverCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Engineering Process Section with Fine-Line Side PCB Watermarks */}
      <section className="section services-process-section">
        <svg
          className="services-lineart-bg is-left"
          viewBox="0 0 280 420"
          fill="none"
          aria-hidden="true"
        >
          <g stroke="#64748B" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 420 V295 L58 255 V165 L98 125 V52" />
            <path d="M44 420 V330 L82 292 H132 L160 264" />
            <path d="M18 245 L58 205 H108 L138 175 V112" />
            <path d="M58 165 L24 131 V72" />
            <path d="M82 292 V355 L112 385" />
            <circle cx="98" cy="44" r="7" />
            <circle cx="165" cy="259" r="6" />
            <circle cx="138" cy="105" r="6" />
            <circle cx="24" cy="64" r="6" />
            <circle cx="117" cy="390" r="6" />
            <rect x="86" y="158" width="38" height="38" rx="6" />
            <path d="M62 205 h10 l4 -7 l6 14 l6 -14 l6 14 l4 -7 h10" />
          </g>
        </svg>

        <svg
          className="services-lineart-bg is-right"
          viewBox="0 0 280 420"
          fill="none"
          aria-hidden="true"
        >
          <g stroke="#64748B" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M262 0 V125 L222 165 V255 L182 295 V368" />
            <path d="M236 0 V90 L198 128 H148 L120 156" />
            <path d="M262 175 L222 215 H172 L142 245 V308" />
            <path d="M222 255 L256 289 V348" />
            <path d="M198 128 V65 L168 35" />
            <circle cx="182" cy="376" r="7" />
            <circle cx="115" cy="161" r="6" />
            <circle cx="142" cy="315" r="6" />
            <circle cx="256" cy="356" r="6" />
            <circle cx="163" cy="30" r="6" />
            <rect x="156" y="224" width="38" height="38" rx="6" />
            <path d="M170 215 h10 l4 -7 l6 14 l6 -14 l6 14 l4 -7 h10" />
          </g>
        </svg>

        <div className="container services-process-content">
          <Reveal className="services-process-header">
            <span className="section-eyebrow">End-to-End Workflow</span>
            <h2 className="section-title">How We Deliver Precision</h2>
            <p className="section-subtitle">
              Every Waylone engagement follows a disciplined engineering sequence—taking your
              concept cleanly from schematic capture to production-ready hardware and panels.
            </p>
          </Reveal>

          <div className="cards-grid-4">
            {PROCESS_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.06}>
                <HoverCard className="process-step-card">
                  <span
                    className="process-step-badge"
                    style={{ background: `${item.accent}15`, color: item.accent }}
                  >
                    STEP {item.step}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </HoverCard>
              </Reveal>
            ))}
          </div>

          <div className="center-cta-row">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onOpenQuote('Custom Engineering Workflow')}
            >
              Start Your Project <ArrowRightIcon size={16} />
            </button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
