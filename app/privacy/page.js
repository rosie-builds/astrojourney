import Link from 'next/link';
import { Logo } from '../components/Icons';
import { asset } from '../lib/content';

export const metadata = {
  title: 'Privacy Policy — ASTROJOURNEY',
  description: 'Sample privacy page for the AstroJourney concept demo.',
};

export default function Privacy() {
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
        <h1 style={{ fontSize: 'clamp(30px, 4vw, 46px)' }}>Privacy Policy</h1>
        <p className="hero__lede" style={{ marginTop: 20 }}>
          This is a static concept page. There is no backend, no analytics script and no tracking pixel on this site.
        </p>
        <div className="confirm" style={{ marginTop: 28 }}>
          <h4>What happens to what you type</h4>
          <p>
            The booking form and the newsletter field are demo interactions. Their values stay in your browser, are never
            sent to a server, and disappear when you close or reload the page. No cookies are set by this site.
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
