import Link from 'next/link';
import { Logo } from '../components/Icons';
import { asset } from '../lib/content';

export const metadata = {
  title: 'Terms & Conditions — ASTROJOURNEY',
  description: 'Sample terms page for the AstroJourney concept demo.',
};

export default function Terms() {
  return (
    <main className="section">
      <div className="container" style={{ maxWidth: 760 }}>
        <Link className="brand" href={asset('/')} aria-label="Back to AstroJourney">
          <Logo />
          <span className="brand__text">
            <span className="brand__name">ASTROJOURNEY</span>
            <span className="brand__tag">Explore Beyond</span>
          </span>
        </Link>
        <p className="eyebrow" style={{ marginTop: 40 }}>
          Sample page
        </p>
        <h1 style={{ fontSize: 'clamp(30px, 4vw, 46px)' }}>Terms &amp; Conditions</h1>
        <p className="hero__lede" style={{ marginTop: 20 }}>
          AstroJourney is a fictional brand built from a design concept. This page exists so the footer links work, and it
          is not a real contract.
        </p>
        <div className="confirm" style={{ marginTop: 28 }}>
          <h4>Nothing on this site is for sale</h4>
          <p>
            No flights, seats, packages or services are offered. The prices, durations, mission counts and reviews shown
            on the landing page are sample content written for the demo. The booking form stores nothing and sends nothing.
          </p>
        </div>
        <p style={{ marginTop: 26, fontSize: 13, color: 'var(--muted)' }}>
          <Link href={asset('/')} style={{ color: 'var(--blue-soft)' }}>
            ← Back to the landing page
          </Link>
        </p>
      </div>
    </main>
  );
}
