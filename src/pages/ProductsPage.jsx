import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS_CATALOG } from '../data/wayloneData';
import { PageShell, Reveal, HoverCard } from '../components/MotionPrimitives';
import { ArrowRightIcon } from '../components/Icons';

const PRODUCT_CATEGORIES = [
  'All',
  'UV LED Systems',
  'LED & PCB Assemblies',
  'HMI & Keypads',
  'Electronic Components',
  'Cables & Enclosures',
];

export function ProductsPage({ onOpenQuote }) {
  const [filter, setFilter] = useState('All');
  const heroImageSrc = `${process.env.PUBLIC_URL}/products-hero.jpg`;

  const items =
    filter === 'All'
      ? PRODUCTS_CATALOG
      : PRODUCTS_CATALOG.filter((p) => p.category === filter);

  return (
    <PageShell>
      <section className="page-hero">
        <div className="container">
          <div className="subpage-hero-grid">
            <div>
              <span className="section-eyebrow">Products &amp; Wholesale Supply</span>
              <h1 className="page-hero-title">UV LEDs, PCB assemblies &amp; industrial components.</h1>
              <p className="page-hero-sub" style={{ marginBottom: 22 }}>
                Source tested UV diodes, metal-core PCBs, membrane keypads, passive components, and
                custom control panels directly from Waylone Technologies.
              </p>
              <div className="hero-cta-row" style={{ marginBottom: 0 }}>
                <Link to="/login" className="btn btn-primary">
                  Buy Now <ArrowRightIcon size={16} />
                </Link>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => onOpenQuote('Bulk / OEM Product Inquiry')}
                >
                  Request Bulk Quote
                </button>
              </div>
            </div>

            <div className="hero-image-card">
              <div className="hero-image-frame">
                <img
                  src={heroImageSrc}
                  alt="Waylone Technologies UV LED arrays, Star LEDs, silicone keypad, passives, and industrial cables"
                  className="hero-main-img"
                />
                <div className="hero-img-overlay" />
                <div className="hero-floating-badge">
                  <span className="pill-dot" />
                  <span>OEM &amp; Wholesale Component Supply</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="product-catalog" className="section">
        <div className="container">
          <div className="filter-pills">
            {PRODUCT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${filter === cat ? 'is-active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="cards-grid-3">
            {items.map((product, idx) => (
              <Reveal key={product.id} delay={idx * 0.05}>
                <HoverCard className="product-card">
                  <div className="product-cat">{product.category}</div>
                  <h2 className="product-name">{product.name}</h2>
                  <div className="product-specs">{product.specs}</div>
                  <p className="product-desc">{product.description}</p>
                  <div className="product-actions-row">
                    <Link
                      to={`/login?item=${encodeURIComponent(product.name)}`}
                      className="btn btn-primary btn-sm"
                    >
                      Buy Now <ArrowRightIcon size={14} />
                    </Link>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => onOpenQuote(`Product Inquiry: ${product.name}`)}
                    >
                      Get Quote
                    </button>
                  </div>
                </HoverCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
