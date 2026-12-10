'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icons';
import { experiences, packages } from '../lib/content';

const searchIndex = [
  ...experiences.map((e) => ({
    id: `exp-${e.id}`,
    title: e.name,
    kind: 'Experience',
    meta: `${e.duration} · from ${e.from}`,
  })),
  ...packages.map((p) => ({
    id: `pkg-${p.id}`,
    title: `${p.name} package`,
    kind: 'Package',
    meta: `${p.subtitle} · ${p.price}`,
  })),
];

function makeRef() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 5; i += 1) out += chars[Math.floor(Math.random() * chars.length)];
  return `AJ-${out}`;
}

export default function Interactions() {
  const [open, setOpen] = useState(null);
  const [pkg, setPkg] = useState('explorer');
  const [query, setQuery] = useState('');
  const [sent, setSent] = useState(null);
  const dialogRef = useRef(null);
  const firstFieldRef = useRef(null);

  const close = useCallback(() => setOpen(null), []);

  useEffect(() => {
    const onClick = (event) => {
      const trigger = event.target instanceof Element ? event.target.closest('[data-open]') : null;
      if (!trigger) return;
      const kind = trigger.dataset.open;
      if (kind === 'reviews') {
        const panel = document.querySelector('[data-more-reviews]');
        if (panel) panel.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        trigger.disabled = true;
        trigger.textContent = 'All reviews shown';
        return;
      }
      if (kind === 'booking') {
        setSent(null);
        if (trigger.dataset.pkg) setPkg(trigger.dataset.pkg);
      }
      if (kind === 'search') setQuery('');
      setOpen(kind);
    };

    const onSubmit = (event) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement)) return;
      if (form.matches('[data-subscribe]')) {
        event.preventDefault();
        const msg = document.querySelector('[data-subscribe-msg]');
        if (msg) msg.textContent = 'Demo form: nothing was sent and no address was stored.';
        form.reset();
      }
    };

    document.addEventListener('click', onClick);
    document.addEventListener('submit', onSubmit);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('submit', onSubmit);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const target = firstFieldRef.current || dialogRef.current;
    if (target && typeof target.focus === 'function') {
      window.setTimeout(() => target.focus(), 40);
    }
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, close]);

  const submitBooking = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSent({
      ref: makeRef(),
      name: String(data.get('name') || '').trim(),
      date: String(data.get('date') || ''),
      seats: String(data.get('seats') || '1'),
      pkg: packages.find((p) => p.id === pkg) || packages[0],
    });
  };

  const results = query.trim()
    ? searchIndex.filter((item) =>
        `${item.title} ${item.meta} ${item.kind}`.toLowerCase().includes(query.trim().toLowerCase())
      )
    : searchIndex;

  const goTo = (id) => {
    close();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };


  return (
    <>
      {open === 'booking' && (
        <div
          className="overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="booking-title" ref={dialogRef} tabIndex={-1}>
            <div className="dialog__head">
              <div>
                <p className="eyebrow" style={{ marginBottom: 8 }}>Reserve a seat</p>
                <h3 id="booking-title">Request your flight</h3>
                <p className="dialog__sub">
                  Pick a package and a departure window. This page is a concept demo, so nothing is charged and no seat is held.
                </p>
              </div>
              <button className="dialog__close" onClick={close} aria-label="Close dialog">
                <Icon name="close" size={16} />
              </button>
            </div>

            {sent ? (
              <div className="confirm">
                <h4>Request noted</h4>
                <p>
                  {sent.name ? `${sent.name}, your` : 'Your'} demo request for the <strong>{sent.pkg.name}</strong> package
                  ({sent.pkg.subtitle}, {sent.pkg.price}) for {sent.seats} seat{sent.seats === '1' ? '' : 's'}
                  {sent.date ? ` around ${sent.date}` : ''} is recorded as <code>{sent.ref}</code>.
                </p>
                <p style={{ marginTop: 10 }}>
                  This is a concept demo: no seat was reserved, no payment was taken and nothing was sent to a booking system.
                </p>
                <button className="btn btn--ghost btn--sm" style={{ marginTop: 16 }} onClick={close}>
                  Back to the site
                </button>
              </div>
            ) : (
              <form className="form" onSubmit={submitBooking}>
                <div className="field">
                  <label htmlFor="booking-package">Package</label>
                  <select
                    id="booking-package"
                    ref={firstFieldRef}
                    value={pkg}
                    onChange={(event) => setPkg(event.target.value)}
                  >
                    {packages.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} — {p.subtitle} ({p.price})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form__row">
                  <div className="field">
                    <label htmlFor="booking-name">Full name</label>
                    <input id="booking-name" name="name" required autoComplete="name" placeholder="Your name" />
                  </div>
                  <div className="field">
                    <label htmlFor="booking-email">Email</label>
                    <input id="booking-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
                  </div>
                </div>
                <div className="form__row">
                  <div className="field">
                    <label htmlFor="booking-date">Departure window</label>
                    <input id="booking-date" name="date" type="date" required />
                  </div>
                  <div className="field">
                    <label htmlFor="booking-seats">Seats</label>
                    <select id="booking-seats" name="seats" defaultValue="1">
                      {[1, 2, 3, 4].map((n) => (
                        <option key={n} value={n}>{n}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <button className="btn btn--primary btn--block" type="submit">
                  Request seat <Icon name="arrowRight" size={16} />
                </button>
                <p className="form__note">
                  Demo only: the form is not connected to a booking system, and the prices shown are fictional sample data.
                </p>
              </form>
            )}
          </div>
        </div>
      )}

      {open === 'video' && (
        <div
          className="overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div className="dialog dialog--wide" role="dialog" aria-modal="true" aria-labelledby="video-title" ref={dialogRef} tabIndex={-1}>
            <div className="dialog__head">
              <div>
                <p className="eyebrow" style={{ marginBottom: 8 }}>Orbit preview</p>
                <h3 id="video-title">A quiet orbit, animated</h3>
                <p className="dialog__sub">
                  A short motion study built for this demo. No film is bundled with this page.
                </p>
              </div>
              <button className="dialog__close" onClick={close} aria-label="Close dialog">
                <Icon name="close" size={16} />
              </button>
            </div>
            <div className="orbit-demo" aria-hidden="true">
              <div className="orbit-demo__earth" />
              <div className="orbit-demo__ring">
                <span className="orbit-demo__craft" />
              </div>
              <p className="orbit-demo__caption">Concept animation · one orbit every nine seconds</p>
            </div>
          </div>
        </div>
      )}

      {open === 'search' && (
        <div
          className="overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="search-title" ref={dialogRef} tabIndex={-1}>
            <div className="dialog__head">
              <div>
                <p className="eyebrow" style={{ marginBottom: 8 }}>Search</p>
                <h3 id="search-title">Experiences and packages</h3>
              </div>
              <button className="dialog__close" onClick={close} aria-label="Close dialog">
                <Icon name="close" size={16} />
              </button>
            </div>
            <div className="search-field">
              <input
                ref={firstFieldRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Try orbital, lunar, minutes…"
                aria-label="Search experiences and packages"
              />
            </div>
            <div className="search-results">
              {results.length === 0 && <p className="search-empty">Nothing matches “{query}”. Try “orbital” or “lunar”.</p>}
              {results.map((item) => (
                <button key={item.id} className="search-result" onClick={() => goTo(item.id)}>
                  <span>
                    <strong>{item.title}</strong>
                    <span>{item.meta}</span>
                  </span>
                  <Icon name="arrowRight" size={16} />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
