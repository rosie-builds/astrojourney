export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const asset = (p) => `${BASE_PATH}${p}`;

export const nav = [
  { label: 'Home', href: '#home' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Packages', href: '#packages' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export const stats = [
  { value: 100, suffix: '%', label: 'Safety Focused' },
  { value: 50, suffix: '+', label: 'Missions Completed' },
  { value: 10000, suffix: '+', label: 'Happy Explorers' },
];

export const features = [
  {
    icon: 'rocket',
    title: 'Suborbital Flights',
    text: 'Experience weightlessness for a few unforgettable minutes.',
  },
  {
    icon: 'globe',
    title: 'Orbital Journeys',
    text: 'See Earth from space and beyond.',
  },
  {
    icon: 'shield',
    title: 'World-Class Safety',
    text: 'Advanced technology and expert crew.',
  },
  {
    icon: 'star',
    title: 'Unforgettable Memories',
    text: 'A once-in-a-lifetime adventure.',
  },
];

export const experiences = [
  {
    id: 'suborbital',
    name: 'Suborbital Flights',
    duration: '3-10 minutes',
    from: '$250,000',
    image: '/images/exp-suborbital.webp',
    alt: 'View of Earth from a spacecraft window at the edge of space',
    badge: 'Most Popular',
    pkg: 'explorer',
  },
  {
    id: 'orbital',
    name: 'Orbital Mission',
    duration: '3-7 days',
    from: '$1,500,000',
    image: '/images/exp-orbital.webp',
    alt: 'Astronaut floating on a tether above Earth',
    pkg: 'pioneer',
  },
  {
    id: 'station',
    name: 'Space Station Visit',
    duration: '7-14 days',
    from: '$3,000,000',
    image: '/images/exp-station.webp',
    alt: 'Space station with solar arrays orbiting above Earth',
    pkg: 'pioneer',
  },
  {
    id: 'lunar',
    name: 'Lunar Experience',
    duration: '14-21 days',
    from: '$5,000,000',
    image: '/images/exp-lunar.webp',
    alt: 'Astronaut standing on the lunar surface with Earth in the sky',
    pkg: 'visionary',
  },
];

export const packages = [
  {
    id: 'explorer',
    name: 'Explorer',
    subtitle: 'Suborbital Flight',
    duration: '3-10 minutes',
    price: '$250,000',
    image: '/images/pkg-explorer.webp',
    alt: 'Two astronauts looking at Earth through a capsule window',
  },
  {
    id: 'pioneer',
    name: 'Pioneer',
    subtitle: 'Orbital Mission',
    duration: '3-7 days',
    price: '$1,500,000',
    image: '/images/pkg-pioneer.webp',
    alt: 'Solar array of a space station with Earth behind it',
    badge: 'Best Value',
  },
  {
    id: 'visionary',
    name: 'Visionary',
    subtitle: 'Lunar Experience',
    duration: '14-21 days',
    price: '$5,000,000',
    image: '/images/pkg-visionary.webp',
    alt: 'Astronaut walking across the lunar surface',
  },
];

export const testimonials = [
  {
    name: 'Sarah M.',
    role: 'Explorer',
    quote:
      'The experience was beyond anything I imagined. Seeing Earth from space is something you have to feel to understand.',
    avatar: '/images/avatar-sarah.webp',
  },
  {
    name: 'James T.',
    role: 'Pioneer',
    quote:
      'Professional, safe and incredible from start to finish. The team made my dream come true.',
    avatar: '/images/avatar-james.webp',
  },
  {
    name: 'Elena R.',
    role: 'Lunar Explorer',
    quote:
      'A life-changing experience. I came back with a new perspective on our planet and our future.',
    avatar: '/images/avatar-elena.webp',
  },
];

export const extraTestimonials = [
  {
    name: 'Omar K.',
    role: 'Explorer',
    quote:
      'Four minutes of weightlessness and a year of thinking about it. Nothing prepares you for the silence.',
  },
  {
    name: 'Priya S.',
    role: 'Pioneer',
    quote:
      'I went in nervous and came out calm. The crew explained every step before it happened.',
  },
  {
    name: 'Lucas B.',
    role: 'Explorer',
    quote:
      'The window seat is worth every penny. Earth rises faster than you expect.',
  },
];

export const gallery = [
  { src: '/images/earth-cockpit.webp', alt: 'Pilot looking at Earth through a cockpit canopy' },
  { src: '/images/exp-orbital.webp', alt: 'Astronaut tethered in orbit above Earth' },
  { src: '/images/cta-earth.webp', alt: 'Sunrise over the limb of Earth' },
  { src: '/images/exp-lunar.webp', alt: 'Astronaut on the lunar surface' },
];
