import React, { useState, useEffect } from 'react';
import { COMPANY_INFO } from '../data/wayloneData';
import { CloseIcon, CheckIcon, ArrowRightIcon } from './Icons';

export function QuoteModal({ isOpen, initialTopic, onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(initialTopic || 'General Inquiry');
  const [notes, setNotes] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    setTopic(initialTopic || 'General Inquiry');
    setDone(false);
  }, [initialTopic, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isBuyNow = topic.startsWith('Buy Now:');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setDone(true);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="quote-modal-title" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" aria-label="Close modal" onClick={onClose}>
          <CloseIcon size={20} />
        </button>

        {done ? (
          <div className="form-success-state" style={{ padding: '16px 0' }}>
            <div className="success-badge">
              <CheckIcon size={24} />
            </div>
            <h3 id="quote-modal-title">Request Ready</h3>
            <p>
              Thanks, <strong>{name}</strong>! Click below to send your brief directly to{' '}
              <code>{COMPANY_INFO.email}</code> or call us at <strong>{COMPANY_INFO.phone}</strong>.
            </p>
            <div className="success-actions">
              <a
                href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                  `[${topic}] Inquiry from ${name}`
                )}&body=${encodeURIComponent(
                  `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nTopic: ${topic}\n\nNotes:\n${notes}`
                )}`}
                className="btn btn-primary"
              >
                Send via Email <ArrowRightIcon size={15} />
              </a>
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="rfq-form">
            <span className="section-eyebrow" style={{ marginBottom: 10 }}>
              {isBuyNow ? 'Direct Order' : 'Quick Inquiry'}
            </span>
            <h3 id="quote-modal-title" style={{ marginBottom: 6 }}>{topic}</h3>
            <p className="form-helper">
              {isBuyNow
                ? 'Share your quantity and shipping details—our Vadodara dispatch desk will confirm pricing & availability.'
                : 'Fast response from our Vadodara engineering desk.'}
            </p>

            <label className="form-field">
              <span>Your Name *</span>
              <input
                type="text"
                required
                placeholder="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>

            <div className="form-row-2">
              <label className="form-field">
                <span>Email *</span>
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>
              <label className="form-field">
                <span>Phone</span>
                <input
                  type="tel"
                  placeholder="+91 ..."
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </label>
            </div>

            <label className="form-field">
              <span>{isBuyNow ? 'Order Quantity & Delivery Details' : 'Requirements / Notes'}</span>
              <textarea
                rows={3}
                placeholder={
                  isBuyNow
                    ? 'Required quantity, specs (wavelength/voltage), and delivery city...'
                    : 'Share brief specs, quantities, or timeline...'
                }
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </label>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              {isBuyNow ? 'Confirm Order Request' : 'Prepare Inquiry'} <ArrowRightIcon size={16} />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
