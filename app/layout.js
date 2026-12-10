import localFont from 'next/font/local';
import './globals.css';
import { asset } from './lib/content';

const display = localFont({
  src: './fonts/manrope-latin-wght-normal.woff2',
  weight: '200 800',
  variable: '--font-display',
  display: 'swap',
});

const body = localFont({
  src: './fonts/inter-latin-wght-normal.woff2',
  weight: '100 900',
  variable: '--font-body',
  display: 'swap',
});

export const metadata = {
  title: 'ASTROJOURNEY — Visit Space. Live the Impossible.',
  description:
    'AstroJourney is a concept demo for a space tourism brand: suborbital flights, orbital missions, space station visits and lunar experiences.',
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: '#050914',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <head>
        <link
          rel="preload"
          as="image"
          href={asset('/images/hero-astronaut-1920.webp')}
          imageSrcSet={`${asset('/images/hero-astronaut-1280.webp')} 1280w, ${asset('/images/hero-astronaut-1920.webp')} 1920w`}
          imageSizes="100vw"
          fetchPriority="high"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
