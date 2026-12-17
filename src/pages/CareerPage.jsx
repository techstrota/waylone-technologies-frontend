import React from 'react';
import { motion } from 'framer-motion';
import { CAREERS_OPENINGS } from '../data/wayloneData';
import { PageShell, Reveal, HoverCard } from '../components/MotionPrimitives';
import { ArrowRightIcon, CheckIcon } from '../components/Icons';

const BENEFITS = [
  'Hands-on hardware prototyping & real lab equipment',
  'Cross-disciplinary work across PCBs, UV optics & PLC panels',
  'Collaborative engineering culture in Vadodara, Gujarat',
  'Growth paths for both full-time engineers & interns',
];

export function CareerPage({ onOpenQuote }) {
  const heroImageSrc = `${process.env.PUBLIC_URL}/career-hero.jpg`;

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
              <span className="section-eyebrow">Careers at Waylone · Vadodara HQ</span>
              <h1 className="page-hero-title">
                Build hardware, UV systems &amp; factory automation with us.
              </h1>
              <div className="career-tagline-highlight">
                <span className="career-tagline-dot" aria-hidden="true" />
                <p>
                  <strong>Waylone Technologies</strong> is at the forefront of revolutionizing
                  electronics and UV tech. If you&apos;re passionate about designing products that
                  improve lives and push the limits of innovation,{' '}
                  <span className="career-tagline-accent">we want you with us.</span>
                </p>
              </div>

              <div className="mini-chip-row" style={{ marginBottom: 22 }}>
                <span className="deliverable-chip">4 Active Roles</span>
                <span className="deliverable-chip">Full-Time &amp; Internships</span>
                <span className="deliverable-chip">Vadodara, Gujarat</span>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onOpenQuote('General Career Application')}
              >
                Submit Open Application <ArrowRightIcon size={16} />
              </button>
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
                    alt="Waylone Technologies hardware and UV engineering team collaborating in the lab"
                    className="hero-main-img"
                  />
                  <div className="hero-img-overlay" />
                  <div className="hero-floating-badge">
                    <span className="pill-dot" />
                    <span>Vadodara R&amp;D &amp; Prototyping Team</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="career-perks-strip">
            {BENEFITS.map((b) => (
              <div key={b} className="perk-pill">
                <CheckIcon size={15} /> <span>{b}</span>
              </div>
            ))}
          </div>

          <div className="cards-grid-2" style={{ marginTop: 32 }}>
            {CAREERS_OPENINGS.map((job, idx) => (
              <Reveal key={job.id} delay={idx * 0.06}>
                <HoverCard className="career-card-lg">
                  <div className="career-card-top">
                    <span className="card-code">{job.department}</span>
                    <span className="career-meta-pill">{job.type}</span>
                  </div>
                  <h2 className="card-title">{job.role}</h2>
                  <p className="card-desc">{job.summary}</p>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onOpenQuote(`Career Application: ${job.role}`)}
                  >
                    Apply for Role <ArrowRightIcon size={14} />
                  </button>
                </HoverCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
