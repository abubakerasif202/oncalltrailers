import { site } from './site';

/** Official On Call Trailers brand assets, derived from public/brand/oncall-trailers-original.jpg. */
export const brand = {
  logoAlt: `${site.name} logo`,
  /** Full circular logo, transparent PNG, 1024 × 1024. Crawlable for structured data. */
  logoPng: '/brand/oncall-trailers-logo.png',
  /** Open Graph / Twitter card, 1200 × 630. */
  social: {
    url: '/brand/oncall-trailers-social.jpg',
    width: 1200,
    height: 630,
    alt: `${site.name} logo: a silver car transport trailer in an electric blue ring`,
  },
  themeColor: '#050505',
  colors: {
    blue: '#009cfc',
    deepBlue: '#0070b8',
    carbon: '#050505',
    silver: '#c0c7ce',
    gunmetal: '#1c2229',
    white: '#ffffff',
  },
} as const;

/** Absolute URL of the logo, for JSON-LD. */
export const brandLogoUrl = `${site.url}${brand.logoPng}`;
