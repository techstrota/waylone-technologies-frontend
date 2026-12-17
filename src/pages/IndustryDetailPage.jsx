import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { INDUSTRIES_LIST } from '../data/wayloneData';
import { PageShell, Reveal, HoverCard } from '../components/MotionPrimitives';
import { ArrowRightIcon, CheckIcon } from '../components/Icons';

export function IndustryDetailPage({ onOpenQuote }) {
  const { slug } = useParams();
  const index = INDUSTRIES_LIST.findIndex((i) => i.slug === slug);

  if (index === -1) {
    return <Navigate to="/industry" replace />;
  }

  const industry = INDUSTRIES_LIST[index];
  const prevIndustry = INDUSTRIES_LIST[(index - 1 + INDUSTRIES_LIST.length) % INDUSTRIES_LIST.length];
  const nextIndustry = INDUSTRIES_LIST[(index + 1) % INDUSTRIES_LIST.length];

  return (
    <PageShell>
      <section className="page-hero" style={{ borderBottom: `3px solid ${industry.accent}` }}>
        <div className="container">
          <span
            className="service-code-pill"
            style={{
              color: industry.accent,
              borderColor: `${industry.accent}45`,
              background: `${industry.accent}12`,
            }}
          >
            {industry.code} · SECTOR OVERVIEW
          </span>
          <h1 className="page-hero-title">{industry.title}</h1>
          <p className="page-hero-sub" style={{ marginBottom: 22 }}>
            {industry.summary}
          </p>

          <div className="mini-chip-row" style={{ marginBottom: 24 }}>
            {industry.highlights.map((h) => (
              <span key={h} className="deliverable-chip">
                <CheckIcon size={14} /> {h}
              </span>
            ))}
          </div>

          <div className="hero-cta-row" style={{ marginBottom: 0 }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onOpenQuote(`Industry Inquiry: ${industry.title}`)}
            >
              Consult for {industry.title} <ArrowRightIcon size={16} />
            </button>
            <Link to="/industry" className="btn btn-secondary">
              All Industries
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-header">
            <span className="section-eyebrow">Domain Capabilities</span>
            <h2 className="section-title">{industry.headline}</h2>
          </Reveal>

          <div className="cards-grid-2">
            {industry.pillars.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 0.06}>
                <HoverCard className="pillar-card-lg">
                  <span
                    className="pillar-check"
                    style={{ background: `${industry.accent}18`, color: industry.accent }}
                  >
                    <CheckIcon size={16} />
                  </span>
                  <div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.detail}</p>
                  </div>
                </HoverCard>
              </Reveal>
            ))}
          </div>

          <div className="sibling-nav">
            <Link to={`/industry/${prevIndustry.slug}`} className="sibling-btn">
              <span className="sibling-dir">← Previous Sector</span>
              <strong>{prevIndustry.title}</strong>
            </Link>
            <Link to={`/industry/${nextIndustry.slug}`} className="sibling-btn align-right">
              <span className="sibling-dir">Next Sector →</span>
              <strong>{nextIndustry.title}</strong>
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
