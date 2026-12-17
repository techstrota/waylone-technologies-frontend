import React, { useState } from 'react';
import { COMPANY_INFO, SERVICES_LIST } from '../data/wayloneData';
import { PageShell, Reveal } from '../components/MotionPrimitives';
import { PhoneIcon, MailIcon, MapPinIcon, ClockIcon, CheckIcon, ArrowRightIcon } from '../components/Icons';

export function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    topic: SERVICES_LIST[0].title,
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <PageShell>
      <section className="page-hero">
        <div className="container">
          <span className="section-eyebrow">Contact Us</span>
          <h1 className="page-hero-title">Start a conversation with Waylone Technologies.</h1>
          <p className="page-hero-sub">
            Reach our Vadodara engineering desk for PCB fabrication quotes, UV LED specs, control
            panels, or career inquiries.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">
          <Reveal className="contact-cards">
            <a href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`} className="contact-detail-card">
              <span className="contact-icon-wrap"><PhoneIcon /></span>
              <div>
                <div className="contact-label">Phone</div>
                <div className="contact-value">{COMPANY_INFO.phone}</div>
              </div>
            </a>

            <a href={`mailto:${COMPANY_INFO.email}`} className="contact-detail-card">
              <span className="contact-icon-wrap"><MailIcon /></span>
              <div>
                <div className="contact-label">Email</div>
                <div className="contact-value">{COMPANY_INFO.email}</div>
              </div>
            </a>

            <div className="contact-detail-card">
              <span className="contact-icon-wrap"><MapPinIcon /></span>
              <div>
                <div className="contact-label">Office Address</div>
                <div className="contact-value">{COMPANY_INFO.address}</div>
              </div>
            </div>

            <div className="contact-detail-card">
              <span className="contact-icon-wrap"><ClockIcon /></span>
              <div>
                <div className="contact-label">Working Hours</div>
                <div className="contact-value">{COMPANY_INFO.hours}</div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="contact-form-card">
            {submitted ? (
              <div className="form-success-state">
                <div className="success-badge"><CheckIcon size={24} /></div>
                <h3>Inquiry Ready to Send</h3>
                <p>
                  Thank you, <strong>{form.name}</strong>. Your message regarding{' '}
                  <strong>{form.topic}</strong> is ready for <code>{COMPANY_INFO.email}</code>.
                </p>
                <div className="success-actions">
                  <a
                    href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                      `[Waylone Inquiry] ${form.topic} - ${form.name}`
                    )}&body=${encodeURIComponent(
                      `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nTopic: ${form.topic}\n\nDetails:\n${form.message}`
                    )}`}
                    className="btn btn-primary"
                  >
                    Open Email Client <ArrowRightIcon size={15} />
                  </a>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="rfq-form">
                <h3>Request a Quote / Consultation</h3>
                <p className="form-helper">Share your project specs and our engineers will reply promptly.</p>

                <div className="form-row-2">
                  <label className="form-field">
                    <span>Full Name *</span>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </label>
                  <label className="form-field">
                    <span>Phone</span>
                    <input
                      type="tel"
                      placeholder="+91 ..."
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </label>
                </div>

                <div className="form-row-2">
                  <label className="form-field">
                    <span>Email *</span>
                    <input
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </label>
                  <label className="form-field">
                    <span>Department / Service</span>
                    <select
                      value={form.topic}
                      onChange={(e) => setForm({ ...form, topic: e.target.value })}
                    >
                      {SERVICES_LIST.map((s) => (
                        <option key={s.slug} value={s.title}>{s.title}</option>
                      ))}
                      <option value="Products & Components">Products &amp; Components</option>
                      <option value="Industry Consultation">Industry Consultation</option>
                    </select>
                  </label>
                </div>

                <label className="form-field">
                  <span>Project Specifications</span>
                  <textarea
                    rows={4}
                    placeholder="Board layers, UV wavelength, automation panel specs, or component quantities..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </label>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Submit Inquiry <ArrowRightIcon size={16} />
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
