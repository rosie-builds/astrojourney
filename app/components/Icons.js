const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

const shapes = {
  rocket: (
    <>
      <path d="M4.6 16.4c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.85.7-2.13-.1-2.92a2.18 2.18 0 0 0-2.9-.08Z" {...stroke} />
      <path d="M12.2 14.9 9.1 11.8a21 21 0 0 1 2-3.9A12.9 12.9 0 0 1 21.8 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-3.6 1.9Z" {...stroke} />
      <path d="M9 11.8H4.3s.6-3 2-4c1.6-1.1 5 0 5 0M12.2 15v4.7s3-.6 4-2c1.1-1.6 0-5 0-5" {...stroke} />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" {...stroke} />
      <path d="M3 12h18M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18" {...stroke} />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.2 19 6v5.2c0 4.5-2.9 8.1-7 9.9-4.1-1.8-7-5.4-7-9.9V6l7-2.8Z" {...stroke} />
      <path d="m9.2 12.1 2 2 3.6-4" {...stroke} />
    </>
  ),
  star: <path d="M12 3.4l2.72 5.62 6.14.9-4.45 4.3 1.05 6.1L12 17.4l-5.46 2.9 1.05-6.1L3.14 9.9l6.14-.9L12 3.4Z" {...stroke} />,
  clock: (
    <>
      <circle cx="12" cy="12" r="8.6" {...stroke} />
      <path d="M12 7.4V12l3.2 2" {...stroke} />
    </>
  ),
  arrowRight: <path d="M4.8 12h13.4M12.4 5.6 18.8 12l-6.4 6.4" {...stroke} />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.4" {...stroke} />
      <path d="m15.8 15.8 4.4 4.4" {...stroke} />
    </>
  ),
  play: <path d="M9.2 7.3 16.6 12l-7.4 4.7V7.3Z" fill="currentColor" />,
  close: <path d="M6.2 6.2l11.6 11.6M17.8 6.2 6.2 17.8" {...stroke} />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" {...stroke} />,
  views: (
    <>
      <circle cx="12" cy="8.4" r="3.1" {...stroke} />
      <path d="M5.6 19.4c.5-3.4 3.2-5.3 6.4-5.3s5.9 1.9 6.4 5.3" {...stroke} />
    </>
  ),
  gravity: (
    <>
      <circle cx="12" cy="12" r="3" {...stroke} />
      <ellipse cx="12" cy="12" rx="9" ry="4.6" transform="rotate(-28 12 12)" {...stroke} />
    </>
  ),
  adventure: <path d="M12 3.6l2.4 5 5.5.8-4 3.9.9 5.5-4.8-2.6-4.8 2.6.9-5.5-4-3.9 5.5-.8 2.4-5Z" {...stroke} />,
  check: <path d="m5 12.6 4.4 4.4L19 6.6" {...stroke} />,
  pin: (
    <>
      <path d="M12 21s6.4-5.6 6.4-10.2A6.4 6.4 0 0 0 5.6 10.8C5.6 15.4 12 21 12 21Z" {...stroke} />
      <circle cx="12" cy="10.6" r="2.3" {...stroke} />
    </>
  ),
  twitter: <path d="M4.6 4.6h3.3l4.2 5.6 4.9-5.6h2.6l-6.2 7 6.6 8.8h-3.3l-4.6-6.1-5.3 6.1H4.2l6.7-7.6L4.6 4.6Z" fill="currentColor" />,
  instagram: (
    <>
      <rect x="4.2" y="4.2" width="15.6" height="15.6" rx="4.4" {...stroke} />
      <circle cx="12" cy="12" r="3.7" {...stroke} />
      <circle cx="16.9" cy="7.1" r="1" fill="currentColor" />
    </>
  ),
  youtube: (
    <>
      <rect x="3.4" y="6.4" width="17.2" height="11.2" rx="3.4" {...stroke} />
      <path d="M10.6 9.8 14.8 12l-4.2 2.2V9.8Z" fill="currentColor" />
    </>
  ),
  linkedin: (
    <>
      <rect x="4.2" y="4.2" width="15.6" height="15.6" rx="3.4" {...stroke} />
      <path d="M8.2 10.4v5.4M8.2 7.9v.1M11.6 15.8v-5.4M11.6 13.1c0-1.5.9-2.7 2.4-2.7s2.2 1 2.2 2.7v2.7" {...stroke} />
    </>
  ),
};

export default function Icon({ name, size = 24, className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {shapes[name] || null}
    </svg>
  );
}

export function Logo({ className = '' }) {
  return (
    <svg viewBox="0 0 48 48" width="42" height="42" className={className} aria-hidden="true" focusable="false">
      <circle cx="24" cy="23.5" r="11" fill="#2E6BFF" />
      <path d="M16 18.4a9.6 9.6 0 0 1 11.9-1.2" stroke="#A8C8FF" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity=".9" />
      <path d="M15.4 27.2a9.6 9.6 0 0 0 12.6 4.6" stroke="#0B2B6B" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity=".6" />
      <ellipse
        cx="24"
        cy="23.5"
        rx="20.5"
        ry="6.8"
        transform="rotate(-24 24 23.5)"
        fill="none"
        stroke="#EAF1FF"
        strokeWidth="2.4"
      />
      <circle cx="41.5" cy="16.4" r="1.7" fill="#EAF1FF" />
    </svg>
  );
}

export function Stars({ count = 5 }) {
  return (
    <span className="stars" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
          <path d="M12 3.2l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.7l-5.7 3 1.1-6.3L2.8 9.9l6.4-.9L12 3.2Z" fill="currentColor" />
        </svg>
      ))}
    </span>
  );
}
