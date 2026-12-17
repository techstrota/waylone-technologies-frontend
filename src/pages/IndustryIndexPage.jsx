import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { INDUSTRIES_LIST } from '../data/wayloneData';
import { PageShell, Reveal, HoverCard } from '../components/MotionPrimitives';
import { ArrowRightIcon } from '../components/Icons';

export function IndustryIndexPage() {
  const heroBgSrc = `${process.env.PUBLIC_URL}/industry-hero.jpg`;

  return (
    <PageShell>
      <section
        className="page-hero page-hero-bg industry-pano-hero"
        style={{ backgroundImage: `url(${heroBgSrc})` }}
      >
        <div className="page-hero-scrim industry-scrim" aria-hidden="true" />
        <div className="container page-hero-content">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="section-eyebrow">Industries We Serve · 8 Verticals</span>
            <h1 className="page-hero-title">
              Engineering precision across 8 specialized industries.
            </h1>
            <p className="page-hero-sub">
              From cleanroom semiconductor &amp; pharma environments to heavy process plants and
              high-speed UV printing lines—jump straight to your sector below.
            </p>
          </motion.div>

          <motion.div
            className="industry-quick-bar"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Quick jump to industry pages"
          >
            {INDUSTRIES_LIST.map((ind) => (
              <Link key={ind.slug} to={`/industry/${ind.slug}`} className="industry-quick-pill">
                <span className="tile-dot" style={{ background: ind.accent }} />
                <span>{ind.title}</span>
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cards-grid-4">
            {INDUSTRIES_LIST.map((ind, idx) => (
              <Reveal key={ind.slug} delay={idx * 0.04}>
                <HoverCard
                  className="feature-card"
                  style={{ borderTop: `3px solid ${ind.accent}` }}
                >
                  <div className="industry-card-top">
                    <span className="card-code">{ind.code}</span>
                    <span className="tile-dot" style={{ background: ind.accent }} />
                  </div>
                  <h2 className="card-title">{ind.title}</h2>
                  <p className="card-desc">{ind.summary}</p>
                  <div className="mini-chip-row">
                    {ind.highlights.slice(0, 2).map((h) => (
                      <span key={h} className="mini-chip">{h}</span>
                    ))}
                  </div>
                  <Link to={`/industry/${ind.slug}`} className="card-link">
                    Explore {ind.title} <ArrowRightIcon size={14} />
                  </Link>
                </HoverCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
