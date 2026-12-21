/**
 * Brand configuration (single source for identity + font names).
 * Colors/radius live in src/styles/theme.css.
 */
export const brand = {
  name: 'AEST',
  tagline: 'Website template variant (content TBD)',
  description:
    'AEST website variant based on Small Business Starter v2. Replace placeholder business details before production use.',
  url: 'https://example.com',
  locale: 'en_US',
  fonts: {
    body: 'Inter',
    display: 'Oswald',
  },
} as const;

export type Brand = typeof brand;
