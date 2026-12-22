/**
 * Brand configuration (single source for identity + font names).
 * Colors/radius live in src/styles/theme.css.
 */
export const brand = {
  name: 'AEST',
  tagline: 'Cleaner Cooking for Every Home',
  description:
    'Improved cookstoves and charcoal briquettes for homes, schools and businesses.',
  url: 'https://www.aestuganda.com',
  locale: 'en_US',
  fonts: {
    body: 'Inter',
    display: 'Oswald',
  },
} as const;

export type Brand = typeof brand;
