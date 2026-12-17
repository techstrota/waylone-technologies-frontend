import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GALLERY_ITEMS } from '../data/wayloneData';
import { PageShell } from '../components/MotionPrimitives';
import { CloseIcon } from '../components/Icons';

const GROUPS = ['All', 'Services', 'Industries', 'UV Tech'];

const GROUP_FRAMES = {
  Services: { accent: '#E07A22', secondary: '#38BDF8', bg: '#0F172A' },
  Industries: { accent: '#0284C7', secondary: '#F59E0B', bg: '#0B1324' },
  'UV Tech': { accent: '#7C3AED', secondary: '#06B6D4', bg: '#140F2E' },
};

const FRAME_VARIANTS = ['is-tall tilt-left', 'is-wide tilt-right', 'is-medium tilt-soft-left', 'is-tall tilt-right'];

function GalleryGraphic({ group, index }) {
  const p = GROUP_FRAMES[group] || GROUP_FRAMES.Services;

  return (
    <svg
      viewBox="0 0 300 300"
      preserveAspectRatio="xMidYMid slice"
      className="gallery-tile-svg"
      aria-hidden="true"
    >
      <rect width="300" height="300" fill={p.bg} />
      <g opacity="0.2" stroke={p.secondary} strokeWidth="1">
        <path d="M0 50h300M0 100h300M0 150h300M0 200h300M0 250h300M50 0v300M100 0v300M150 0v300M200 0v300M250 0v300" />
      </g>
      {index % 3 === 0 && (
        <g stroke={p.accent} strokeWidth="2.5" fill="none">
          <path d="M24 190h68l26-44h68l26 44h64" />
          <path d="M24 120h52l20 26h108l20-26h52" stroke={p.secondary} opacity="0.7" />
          <circle cx="92" cy="190" r="5" fill={p.bg} />
          <circle cx="152" cy="146" r="6" fill={p.accent} />
          <circle cx="212" cy="190" r="5" fill={p.bg} />
        </g>
      )}
      {index % 3 === 1 && (
        <g>
          <rect x="84" y="84" width="132" height="132" rx="14" fill="none" stroke={p.accent} strokeWidth="2.5" />
          <circle cx="150" cy="150" r="34" fill="none" stroke={p.secondary} strokeWidth="2.2" />
          <circle cx="150" cy="150" r="8" fill={p.accent} />
          <path d="M40 150h44M216 150h44M150 40v44M150 216v44" stroke={p.secondary} strokeWidth="1.8" opacity="0.7" />
        </g>
      )}
      {index % 3 === 2 && (
        <g stroke={p.secondary} strokeWidth="2.2" fill="none">
          <polygon points="150,62 226,106 226,194 150,238 74,194 74,106" />
          <polygon points="150,94 198,122 198,178 150,206 102,178 102,122" stroke={p.accent} />
          <circle cx="150" cy="150" r="14" stroke={p.accent} fill={p.bg} />
        </g>
      )}
    </svg>
  );
}

function ZoomIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.35-4.35M11 8v6M8 11h6" />
    </svg>
  );
}

const DECK_CARD_IDS = ['g13', 'g2', 'g1'];

export function GalleryPage() {
  const [group, setGroup] = useState('All');
  const [activeIndex, setActiveIndex] = useState(null);
  const [deckHovered, setDeckHovered] = useState(false);

  const items =
    group === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.group === group);

  const deckItems = DECK_CARD_IDS.map((id) => GALLERY_ITEMS.find((g) => g.id === id)).filter(Boolean);

  const handleOpenDeckItem = (itemId) => {
    setGroup('All');
    const fullIdx = GALLERY_ITEMS.findIndex((g) => g.id === itemId);
    if (fullIdx !== -1) setActiveIndex(fullIdx);
  };

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  const handleClose = useCallback(() => setActiveIndex(null), []);
  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
  }, [items.length]);
  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, handleClose, handlePrev, handleNext]);

  return (
    <PageShell>
      <section className="page-hero">
        <div className="container">
          <div className="subpage-hero-grid">
            <div>
              <span className="section-eyebrow">Capability &amp; Sector Gallery</span>
              <h1 className="page-hero-title">Our Work Across Circuits, UV Tech &amp; Industry.</h1>
              <p className="page-hero-sub" style={{ marginBottom: 22 }}>
                Explore our capabilities in an odd-even Waylone frame showcase—click any card in the
                deck or grid below to inspect it in a full-size popup preview.
              </p>
              <div className="mini-chip-row" style={{ marginBottom: 0 }}>
                <span className="deliverable-chip">6 Engineering Services</span>
                <span className="deliverable-chip">8 Industry Verticals</span>
                <span className="deliverable-chip">4 UV &amp; Cable Tech</span>
              </div>
            </div>

            <div
              className="hero-photo-deck"
              onMouseEnter={() => setDeckHovered(true)}
              onMouseLeave={() => setDeckHovered(false)}
              aria-label="Featured gallery photo deck"
            >
              {deckItems.map((card, i) => {
                const palette = GROUP_FRAMES[card.group] || GROUP_FRAMES.Services;
                const poses = [
                  {
                    rest: { rotate: -8, x: -48, y: 12, scale: 0.92 },
                    hover: { rotate: -14, x: -82, y: 8, scale: 0.95 },
                  },
                  {
                    rest: { rotate: 8, x: 48, y: 14, scale: 0.92 },
                    hover: { rotate: 14, x: 82, y: 8, scale: 0.95 },
                  },
                  {
                    rest: { rotate: -1.5, x: 0, y: 0, scale: 1 },
                    hover: { rotate: 0, x: 0, y: -8, scale: 1.04 },
                  },
                ];
                const pose = poses[i] || poses[2];

                return (
                  <motion.button
                    key={card.id}
                    type="button"
                    className={`deck-card deck-pos-${i}`}
                    style={{ '--frame-accent': palette.accent }}
                    initial={pose.rest}
                    animate={deckHovered ? pose.hover : pose.rest}
                    whileHover={{ y: -12, scale: 1.05, zIndex: 10 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    onClick={() => handleOpenDeckItem(card.id)}
                    aria-label={`Preview ${card.title} from photo deck`}
                  >
                    <span className="frame-corner-pad tl" aria-hidden="true" />
                    <span className="frame-corner-pad tr" aria-hidden="true" />
                    <div className="deck-card-media">
                      <img
                        src={`${process.env.PUBLIC_URL}${card.image}`}
                        alt={card.title}
                        className="deck-card-img"
                      />
                      <span className="gallery-tag" style={{ background: palette.accent }}>
                        {card.tag}
                      </span>
                    </div>
                    <div className="deck-card-caption">
                      <span>{card.title}</span>
                      <span className="deck-card-code">{card.code}</span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="section gallery-light-stage">
        <div className="container">
          <div className="filter-pills">
            {GROUPS.map((g) => (
              <button
                key={g}
                type="button"
                className={`filter-pill ${group === g ? 'is-active' : ''}`}
                onClick={() => {
                  setGroup(g);
                  setActiveIndex(null);
                }}
              >
                {g}
              </button>
            ))}
          </div>

          <div className="gallery-masonry">
            {items.map((item, idx) => {
              const palette = GROUP_FRAMES[item.group] || GROUP_FRAMES.Services;
              const variantClass = FRAME_VARIANTS[idx % FRAME_VARIANTS.length];
              const parityClass = idx % 2 === 0 ? 'is-odd-slot' : 'is-even-slot';

              return (
                <motion.div
                  key={item.id}
                  className={`gallery-masonry-item ${parityClass}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.4, delay: (idx % 6) * 0.04 }}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`waylone-frame-card waylone-frame-btn ${variantClass}`}
                    style={{ '--frame-accent': palette.accent }}
                    aria-label={`Open ${item.title} image popup`}
                  >
                    <span className="frame-corner-pad tl" aria-hidden="true" />
                    <span className="frame-corner-pad tr" aria-hidden="true" />

                    <div className="waylone-frame-media">
                      {item.image ? (
                        <img
                          src={`${process.env.PUBLIC_URL}${item.image}`}
                          alt={item.title}
                          className="waylone-frame-img"
                        />
                      ) : (
                        <GalleryGraphic group={item.group} index={idx} />
                      )}
                      <span className="gallery-code">{item.code}</span>
                      <span className="gallery-tag" style={{ background: palette.accent }}>
                        {item.tag}
                      </span>
                    </div>

                    <div className="waylone-frame-footer">
                      <div>
                        <div className="waylone-frame-title">{item.title}</div>
                        <div className="waylone-frame-sub">{item.group}</div>
                      </div>
                      <span className="waylone-frame-arrow" style={{ color: palette.accent }}>
                        <ZoomIcon />
                      </span>
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {activeItem && (
          <motion.div
            className="gallery-lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeItem.title} image preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
          >
            <motion.div
              className="gallery-lightbox-card"
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="lightbox-close-btn"
                aria-label="Close image popup"
                onClick={handleClose}
              >
                <CloseIcon size={20} />
              </button>

              <div className="lightbox-media-wrap">
                {activeItem.image ? (
                  <img
                    src={`${process.env.PUBLIC_URL}${activeItem.image}`}
                    alt={activeItem.title}
                    className="lightbox-img"
                  />
                ) : (
                  <GalleryGraphic group={activeItem.group} index={activeIndex} />
                )}
              </div>

              <div className="lightbox-footer">
                <div>
                  <div className="lightbox-badges">
                    <span className="lightbox-code">{activeItem.code}</span>
                    <span className="lightbox-tag">{activeItem.tag}</span>
                    <span className="lightbox-group">{activeItem.group}</span>
                  </div>
                  <h2 className="lightbox-title">{activeItem.title}</h2>
                </div>

                <div className="lightbox-nav-btns">
                  <button
                    type="button"
                    className="lightbox-nav-btn"
                    onClick={handlePrev}
                    aria-label="Previous image"
                  >
                    ← Prev
                  </button>
                  <span className="lightbox-counter">
                    {activeIndex + 1} / {items.length}
                  </span>
                  <button
                    type="button"
                    className="lightbox-nav-btn"
                    onClick={handleNext}
                    aria-label="Next image"
                  >
                    Next →
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageShell>
  );
}
