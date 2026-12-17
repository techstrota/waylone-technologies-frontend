import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { SERVICES_LIST } from '../data/wayloneData';
import { PageShell, Reveal, HoverCard } from '../components/MotionPrimitives';
import { ServiceIcon, ArrowRightIcon, CheckIcon } from '../components/Icons';

function ServiceDiagram({ slug, accent }) {
  if (slug === 'ultraviolet') {
    return (
      <svg viewBox="0 0 380 200" className="detail-diagram-svg" aria-label="UV Wavelength Diagram">
        <rect width="380" height="200" rx="14" fill="#0F172A" />
        <rect x="65" y="28" width="250" height="16" rx="4" fill="#1E293B" stroke="#7C3AED" strokeWidth="1.5" />
        {[90, 130, 170, 210, 250, 290].map((cx) => (
          <circle key={cx} cx={cx} cy="36" r="4" fill="#C4B5FD" />
        ))}
        <polygon points="75,44 305,44 345,140 35,140" fill="rgba(124,58,237,0.22)" />
        <rect x="45" y="146" width="290" height="10" rx="5" fill="#6D28D9" />
        <text x="50" y="176" fill="#C4B5FD" fontSize="10" fontFamily="monospace">UVC 254–280nm</text>
        <text x="158" y="176" fill="#93C5FD" fontSize="10" fontFamily="monospace">UVB 280–315nm</text>
        <text x="260" y="176" fill="#67E8F9" fontSize="10" fontFamily="monospace">UVA 365–405nm</text>
      </svg>
    );
  }

  if (slug === 'schematic-design' || slug === 'system-design') {
    return (
      <svg viewBox="0 0 380 200" className="detail-diagram-svg" aria-label="Circuit Schematic Diagram">
        <rect width="380" height="200" rx="14" fill="#0F172A" />
        <g stroke={accent} strokeWidth="2" fill="none">
          <path d="M35 60h55l12-16 14 32 14-32 12 16h58" />
          <path d="M200 60h45v80h-65" />
          <path d="M35 140h90" />
          <rect x="125" y="114" width="55" height="52" rx="6" fill="#1E293B" />
          <circle cx="245" cy="100" r="18" fill="#1E293B" />
          <path d="M263 100h82" stroke="#38BDF8" />
          <circle cx="345" cy="100" r="4" fill="#38BDF8" />
        </g>
        <text x="152" y="144" textAnchor="middle" fill="#F8FAFC" fontSize="9.5" fontFamily="monospace">IC-CTRL</text>
        <text x="245" y="103" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontFamily="monospace">AMP</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 380 200" className="detail-diagram-svg" aria-label="Engineering Architecture Diagram">
      <rect width="380" height="200" rx="14" fill="#0F172A" />
      <g stroke="#334155" strokeWidth="1" opacity="0.5">
        <path d="M0 50h380M0 100h380M0 150h380M95 0v200M190 0v200M285 0v200" />
      </g>
      <rect x="44" y="64" width="84" height="72" rx="8" fill="#1E293B" stroke={accent} strokeWidth="2" />
      <rect x="148" y="46" width="84" height="108" rx="8" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
      <rect x="252" y="64" width="84" height="72" rx="8" fill="#1E293B" stroke={accent} strokeWidth="2" />
      <path d="M128 100h20M232 100h20" stroke="#F59E0B" strokeWidth="2.5" />
      <text x="86" y="103" textAnchor="middle" fill="#F8FAFC" fontSize="9.5" fontFamily="monospace">INPUT</text>
      <text x="190" y="103" textAnchor="middle" fill="#38BDF8" fontSize="9.5" fontFamily="monospace">CORE</text>
      <text x="294" y="103" textAnchor="middle" fill="#F8FAFC" fontSize="9.5" fontFamily="monospace">OUTPUT</text>
    </svg>
  );
}

export function ServiceDetailPage({ onOpenQuote }) {
  const { slug } = useParams();
  const index = SERVICES_LIST.findIndex((s) => s.slug === slug);

  if (index === -1) {
    return <Navigate to="/services" replace />;
  }

  const service = SERVICES_LIST[index];
  const prevService = SERVICES_LIST[(index - 1 + SERVICES_LIST.length) % SERVICES_LIST.length];
  const nextService = SERVICES_LIST[(index + 1) % SERVICES_LIST.length];

  return (
    <PageShell>
      <section className="page-hero" style={{ borderBottom: `3px solid ${service.accent}` }}>
        <div className="container">
          <div className="subpage-hero-grid">
            <div>
              <span
                className="service-code-pill"
                style={{
                  color: service.accent,
                  borderColor: `${service.accent}45`,
                  background: `${service.accent}12`,
                }}
              >
                {service.code} · {service.heroEyebrow}
              </span>
              <h1 className="page-hero-title">{service.title}</h1>
              <p className="page-hero-sub" style={{ marginBottom: 22 }}>
                {service.summary}
              </p>
              <div className="hero-cta-row" style={{ marginBottom: 0 }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onOpenQuote(`Service Inquiry: ${service.title}`)}
                >
                  Quote {service.shortTitle} <ArrowRightIcon size={16} />
                </button>
                <Link to="/services" className="btn btn-secondary">
                  All Services
                </Link>
              </div>
            </div>

            <div>
              <ServiceDiagram slug={service.slug} accent={service.accent} />
            </div>
          </div>

          <div className="subpage-stats-bar">
            {service.stats.map((st) => (
              <div key={st.label} className="subpage-stat">
                <span className="subpage-stat-label">{st.label}</span>
                <span className="subpage-stat-val">{st.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-header">
            <span className="section-eyebrow">Key Capabilities</span>
            <h2 className="section-title">{service.headline}</h2>
          </Reveal>

          <div className="cards-grid-2">
            {service.pillars.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 0.05}>
                <HoverCard className="pillar-card-lg">
                  <span
                    className="pillar-check"
                    style={{ background: `${service.accent}18`, color: service.accent }}
                  >
                    <ServiceIcon id={service.slug} size={16} />
                  </span>
                  <div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.detail}</p>
                  </div>
                </HoverCard>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="deliverable-banner">
              <div>
                <div className="deliverables-label">Standard Deliverables</div>
                <div className="deliverables-chips">
                  {service.deliverables.map((d) => (
                    <span key={d} className="deliverable-chip">
                      <CheckIcon size={14} /> {d}
                    </span>
                  ))}
                </div>
              </div>
              <blockquote className="service-quote">“{service.quote}”</blockquote>
            </div>
          </Reveal>

          <div className="sibling-nav">
            <Link to={`/services/${prevService.slug}`} className="sibling-btn">
              <span className="sibling-dir">← Previous Service</span>
              <strong>{prevService.shortTitle}</strong>
            </Link>
            <Link to={`/services/${nextService.slug}`} className="sibling-btn align-right">
              <span className="sibling-dir">Next Service →</span>
              <strong>{nextService.shortTitle}</strong>
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
