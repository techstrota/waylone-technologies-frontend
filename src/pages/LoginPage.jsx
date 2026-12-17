import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageShell } from '../components/MotionPrimitives';
import { ArrowRightIcon, CheckIcon } from '../components/Icons';

export function LoginPage() {
  const [searchParams] = useSearchParams();
  const selectedItem = searchParams.get('item');

  const [mode, setMode] = useState('login'); // 'login' | 'register' | 'forgot'
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [keepSignedIn, setKeepSignedIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!identifier.trim() || !password.trim()) return;
    setStatusMessage(
      `Signed in as ${identifier}${selectedItem ? ` — ready to proceed with "${selectedItem}".` : '.'}`
    );
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !identifier.trim() || !password.trim()) return;
    setStatusMessage(`Account created for ${fullName} (${identifier}). You can now continue your order.`);
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    if (!identifier.trim()) return;
    setStatusMessage(`Password reset instructions prepared for ${identifier}.`);
  };

  const switchMode = (next) => {
    setMode(next);
    setStatusMessage('');
  };

  return (
    <PageShell>
      <section className="login-page-section">
        <div className="container login-center-wrap">
          <motion.div
            className="login-card"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="login-card-header">
              <span className="section-eyebrow" style={{ marginBottom: 10 }}>
                Waylone Client Portal
              </span>
              <h1 className="login-heading">
                {mode === 'login' && 'LOGIN'}
                {mode === 'register' && 'REGISTER'}
                {mode === 'forgot' && 'RESET PASSWORD'}
              </h1>
              {selectedItem && (
                <div className="login-item-banner">
                  Selected item: <strong>{selectedItem}</strong>
                </div>
              )}
            </div>

            {statusMessage ? (
              <div className="form-success-state" style={{ padding: '14px 4px' }}>
                <div className="success-badge">
                  <CheckIcon size={24} />
                </div>
                <h2 style={{ fontSize: '1.25rem', marginBottom: 8 }}>Success</h2>
                <p>{statusMessage}</p>
                <div className="success-actions">
                  <Link to="/products" className="btn btn-primary btn-sm">
                    Back to Products <ArrowRightIcon size={14} />
                  </Link>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setStatusMessage('')}
                  >
                    Continue
                  </button>
                </div>
              </div>
            ) : (
              <>
                {mode === 'login' && (
                  <form onSubmit={handleLoginSubmit} className="login-form">
                    <label className="form-field">
                      <span>Username or E-mail</span>
                      <input
                        type="text"
                        required
                        placeholder="Username or E-mail"
                        value={identifier}
                        onChange={(e) => setIdentifier(e.target.value)}
                      />
                    </label>

                    <label className="form-field">
                      <span>Password</span>
                      <div className="password-input-wrap">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          required
                          placeholder="Password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                        />
                        <button
                          type="button"
                          className="password-toggle-btn"
                          onClick={() => setShowPassword((prev) => !prev)}
                        >
                          {showPassword ? 'Hide' : 'Show'}
                        </button>
                      </div>
                    </label>

                    <label className="login-checkbox-row">
                      <input
                        type="checkbox"
                        checked={keepSignedIn}
                        onChange={(e) => setKeepSignedIn(e.target.checked)}
                      />
                      <span>Keep me signed in</span>
                    </label>

                    <div className="login-btn-pair">
                      <button type="submit" className="btn btn-primary">
                        Login
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => switchMode('register')}
                      >
                        Register
                      </button>
                    </div>

                    <div className="login-forgot-wrap">
                      <button
                        type="button"
                        className="login-text-link"
                        onClick={() => switchMode('forgot')}
                      >
                        Forgot your password?
                      </button>
                    </div>
                  </form>
                )}

                {mode === 'register' && (
                  <form onSubmit={handleRegisterSubmit} className="login-form">
                    <label className="form-field">
                      <span>Full Name</span>
                      <input
                        type="text"
                        required
                        placeholder="Full Name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                      />
                    </label>

                    <label className="form-field">
                      <span>Username or E-mail</span>
                      <input
                        type="email"
                        required
                        placeholder="name@company.com"
                        value={identifier}
                        onChange={(e) => setIdentifier(e.target.value)}
                      />
                    </label>

                    <label className="form-field">
                      <span>Password</span>
                      <input
                        type="password"
                        required
                        placeholder="Create Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </label>

                    <div className="login-btn-pair">
                      <button type="submit" className="btn btn-primary">
                        Register
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => switchMode('login')}
                      >
                        Back to Login
                      </button>
                    </div>
                  </form>
                )}

                {mode === 'forgot' && (
                  <form onSubmit={handleForgotSubmit} className="login-form">
                    <label className="form-field">
                      <span>Username or E-mail</span>
                      <input
                        type="text"
                        required
                        placeholder="Enter your Username or E-mail"
                        value={identifier}
                        onChange={(e) => setIdentifier(e.target.value)}
                      />
                    </label>

                    <div className="login-btn-pair">
                      <button type="submit" className="btn btn-primary">
                        Reset Password
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => switchMode('login')}
                      >
                        Back to Login
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}
          </motion.div>
        </div>
      </section>
    </PageShell>
  );
}
