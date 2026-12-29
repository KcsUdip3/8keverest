/** Facts used in more than one place. Change them here only. */
export const site = {
  name: '8K Everest',
  legalName: '8K Everest Motion Pictures (P) Ltd.',
  /** The live domain redirects the bare host to www, so canonicals use www. */
  url: 'https://www.8keverest.com',
  email: 'info@8keverest.com',
  phone: '+977 985-1061954',
  phoneHref: 'tel:+9779851061954',
  location: 'Kathmandu, Nepal',
  instagram: 'https://www.instagram.com/8keverest',
  youtube: 'https://www.youtube.com/@8keverest',
} as const;

export const navLinks = [
  { name: 'Artists', href: '/artists' },
  { name: 'Services', href: '/services' },
  { name: 'Distribution', href: '/distribution' },
  { name: 'Platforms', href: '/platforms' },
  { name: 'How it works', href: '/how-it-works' },
] as const;
