'use client';

import { useEffect, useState } from 'react';
import Icon, { Logo } from './Icons';
import { nav } from '../lib/content';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className={`header${scrolled ? ' is-scrolled' : ''}`} data-header>
      <div className="container header__inner">
        <a className="brand" href="#home" aria-label="AstroJourney home">
          <Logo />
          <span className="brand__text">
            <span className="brand__name">ASTROJOURNEY</span>
            <span className="brand__tag">Explore Beyond</span>
          </span>
        </a>

        <nav className="nav" aria-label="Main">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <button className="icon-btn" data-open="search" aria-label="Search experiences and packages">
            <Icon name="search" size={19} />
          </button>
          <button className="btn btn--primary btn--sm" data-open="booking">
            Book Your Trip <Icon name="arrowRight" size={15} />
          </button>
          <button
            className="icon-btn menu-btn"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <Icon name={open ? 'close' : 'menu'} size={20} />
          </button>
        </div>
      </div>

      {open && (
        <nav className="mobile-nav" id="mobile-nav" aria-label="Mobile">
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <button className="btn btn--primary" data-open="booking" onClick={() => setOpen(false)}>
            Book Your Trip <Icon name="arrowRight" size={15} />
          </button>
        </nav>
      )}
    </header>
  );
}
