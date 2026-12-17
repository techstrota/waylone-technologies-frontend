import React from 'react';
import { Link } from 'react-router-dom';
import { INDUSTRIES_LIST } from '../data/wayloneData';
import { PageShell, Reveal, HoverCard } from '../components/MotionPrimitives';
import { CheckIcon, ArrowRightIcon } from '../components/Icons';

const CORE_VALUES = [
  {
    title: 'Integrity',
    detail: 'Transparent engineering, honest timelines, and dependable component quality on every commitment.',
  },
  {
    title: 'Innovation',
    detail: 'Advancing UV light-based products and smart automation that redefine industrial standards.',
  },
  {
    title: 'Creation',
    detail: 'Turning bold concepts into functional PCBs, schematics, custom hardware, and control panels.',
  },
  {
    title: 'Sustainability',
    detail: 'Designing energy-efficient, long-life, mercury-free UV and automated systems built for the future.',
  },
];

const EXPERTISE_PILLARS = [
  {
    title: 'PCB Design & Fabrication',
    detail: 'Multi-layer high-speed boards, MPCB LED cores, and precision fabrication built for industrial reliability.',
  },
  {
    title: 'Schematic & System Design',
    detail: 'Simulation-verified circuit blueprints and resilient hardware-to-software architectures.',
  },
  {
    title: 'Product Engineering',
    detail: 'Concept-to-scale hardware development backed by agile prototyping and rigorous QA testing.',
  },
  {
    title: 'Automation & Control Panels',
    detail: 'Industry-level PLC, HMI, and SCADA panels engineered for peak throughput and minimal downtime.',
  },
];

const MILESTONES = [
  { year: '2020', title: 'Founded in Vadodara', detail: 'Started our journey delivering electrical engineering services and UV light-based solutions.' },
  { year: '2022', title: 'UV LED & PCB Expansion', detail: 'Expanded into custom UVA/UVB/UVC exposure systems, MPCB boards, and multi-layer PCB design.' },
  { year: '2024', title: 'Turnkey Automation Panels', detail: 'Scaled industry-level PLC, HMI, and SCADA control panel fabrication across manufacturing sectors.' },
  { year: '2026', title: '8+ Industrial Verticals', detail: 'Serving Electronics, Healthcare, Semiconductors, Pharma, Chemical, Process & Media Printing.' },
];

export function AboutPage({ onOpenQuote }) {
  const heroBgSrc = `${process.env.PUBLIC_URL}/about-hero.jpg`;
  const apartWatermarkSrc = `${process.env.PUBLIC_URL}/gallery/pcb-design.jpg`;

  return (
    <PageShell>
      <section
        className="page-hero page-hero-bg"
        style={{ backgroundImage: `url(${heroBgSrc})` }}
      >
        <div className="page-hero-scrim" aria-hidden="true" />
        <div className="container page-hero-content">
          <span className="section-eyebrow">About Waylone Technologies</span>
          <h1 className="page-hero-title">
            Where innovation meets excellence in electrical engineering &amp; automation.
          </h1>
          <p className="page-hero-sub">
            Founded in 2020, Waylone Technologies is a leading provider of UV light-based products
            and comprehensive engineering services tailored to empower modern industries through
            cutting-edge solutions.
          </p>
        </div>
      </section>

      {/* Vision & Mission Cards */}
      <section className="section">
        <div className="container">
          <Reveal className="section-header">
            <span className="section-eyebrow">Purpose &amp; Direction</span>
            <h2 className="section-title">Our Vision &amp; Mission</h2>
          </Reveal>

          <div className="vision-mission-grid">
            <Reveal delay={0.04}>
              <HoverCard className="vm-card is-vision">
                <div className="vm-badge">OUR VISION</div>
                <h3>Empowering industries for a brighter, more efficient future.</h3>
                <p>
                  Our Vision empowers industries through cutting-edge solutions and fosters
                  technological advancements for a brighter, more efficient future. Our commitment to
                  this vision drives everything we do—developing UV light-based products and precision
                  electronics that redefine industry standards.
                </p>
              </HoverCard>
            </Reveal>

            <Reveal delay={0.1}>
              <HoverCard className="vm-card is-mission">
                <div className="vm-badge">OUR MISSION</div>
                <h3>Delivering sustainable, high-precision engineering &amp; impact.</h3>
                <p>
                  Our mission is to partner with customers, innovators, and communities to build
                  sustainable, effective UV systems, PCB &amp; schematic architectures, product
                  engineering, and industrial automation panels—tailored to elevate every sector we
                  serve and create measurable positive impact together.
                </p>
              </HoverCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart & Core Values */}
      <section className="section about-apart-section">
        <div
          className="about-apart-watermark"
          style={{ backgroundImage: `url(${apartWatermarkSrc})` }}
          aria-hidden="true"
        />
        <div className="container about-apart-content">
          <Reveal className="section-header">
            <span className="section-eyebrow">What Sets Us Apart</span>
            <h2 className="section-title">
              Seasoned expertise{' '}
              <span className="hero-accent">backed by enduring values.</span>
            </h2>
            <p className="section-subtitle">
              Backed by a team of seasoned professionals, we bring deep experience across PCB
              design and fabrication, Schematic Design, System Design, Product Engineering, and
              industry-level Automation &amp; Panels.
            </p>
          </Reveal>

          <div className="cards-grid-2" style={{ marginBottom: 44 }}>
            {EXPERTISE_PILLARS.map((p, idx) => (
              <Reveal key={p.title} delay={idx * 0.05}>
                <HoverCard className="pillar-card-lg">
                  <span className="pillar-check">
                    <CheckIcon size={16} />
                  </span>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.detail}</p>
                  </div>
                </HoverCard>
              </Reveal>
            ))}
          </div>

          <Reveal className="section-header" style={{ marginBottom: 24 }}>
            <span className="section-eyebrow">Our Core Values</span>
            <h3 className="gallery-title">Integrity, Innovation, Creation &amp; Sustainability</h3>
          </Reveal>

          <div className="cards-grid-4">
            {CORE_VALUES.map((val, idx) => (
              <Reveal key={val.title} delay={idx * 0.05}>
                <HoverCard className="value-card">
                  <span className="value-num">0{idx + 1}</span>
                  <h4>{val.title}</h4>
                  <p>{val.detail}</p>
                </HoverCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Industries & Passionate Team / Journey */}
      <section className="section">
        <div className="container">
          <Reveal className="section-header">
            <span className="section-eyebrow">Our People &amp; Reach</span>
            <h2 className="section-title">Passionate minds serving 8 specialized industries.</h2>
            <p className="section-subtitle">
              Our success is driven by the talented and passionate individuals behind Waylone
              Technologies—tailoring our offerings for Electronics, Industrial Automation, Healthcare,
              Process Industry, Semiconductors, Pharma, Chemical, and Media &amp; Printing.
            </p>
          </Reveal>

          <div className="about-industry-strip">
            {INDUSTRIES_LIST.map((ind) => (
              <Link key={ind.slug} to={`/industry/${ind.slug}`} className="about-industry-chip">
                <span className="tile-dot" style={{ background: ind.accent }} />
                <span>{ind.title}</span>
              </Link>
            ))}
          </div>

          <div className="timeline-grid" style={{ marginTop: 36 }}>
            {MILESTONES.map((m, idx) => (
              <Reveal key={m.year} delay={idx * 0.07}>
                <div className="timeline-card">
                  <div className="timeline-year">{m.year}</div>
                  <h3>{m.title}</h3>
                  <p>{m.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="cta-banner" style={{ marginTop: 48 }}>
              <div>
                <span className="section-eyebrow">Join Our Journey</span>
                <h2 className="cta-title">Elevate your business with Waylone Technologies.</h2>
                <p className="cta-sub">
                  Whether you are a customer, partner, or part of our engineering community—let’s build
                  meaningful technological excellence together.
                </p>
              </div>
              <div className="cta-actions">
                <Link to="/services" className="btn btn-primary">
                  Explore Services <ArrowRightIcon size={16} />
                </Link>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => onOpenQuote('Partnership Inquiry')}
                >
                  Partner With Us
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
