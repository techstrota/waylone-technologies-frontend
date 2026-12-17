import React from 'react';
import { Link } from 'react-router-dom';

export function Logo({ light = false }) {
  const logoSrc = `${process.env.PUBLIC_URL}/logo.png`;

  return (
    <Link
      to="/"
      className={`brand-logo ${light ? 'is-light' : ''}`}
      aria-label="Waylone Technologies Home"
    >
      <span className="brand-logo-img-wrap">
        <img src={logoSrc} alt="Waylone Technologies Logo" className="brand-logo-img" />
      </span>
    </Link>
  );
}
