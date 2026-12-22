/**
 * ─────────────────────────────────────────────────────────────────────────────
 * IMAGE CONFIGURATION
 * ─────────────────────────────────────────────────────────────────────────────
 * This is the single file to edit when swapping placeholder images for a
 * client's real photos. Astro will automatically optimize local imported
 * images at build time (WebP/AVIF conversion, srcset generation, CLS-safe dimensions).
 *
 * Gallery photos and videos are CMS-managed:
 *   - Gallery: src/data/gallery.json (via /admin -> Media -> Gallery Photos)
 *   - Videos:  src/data/videos.json  (via /admin -> Media -> Videos)
 *
 * CMS uploads are stored in public/images/uploads/ and referenced by public URL.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import type { ImageMetadata } from 'astro';
import galleryData from '../data/gallery.json';

// ── Hero ──────────────────────────────────────────────────────────────────────
// Recommended: landscape, at least 1600 × 1200 px
// To swap: replace the file in src/assets/images/hero/ and update the filename.
import heroImage from '../assets/images/hero/hero.jpg';
export { heroImage };

// ── About ─────────────────────────────────────────────────────────────────────
// Recommended: portrait or square, at least 900 × 700 px
// To use: drop your file into src/assets/images/about/, then uncomment the
// import below, update the filename, and change the export to: export { aboutImage };
//
// import aboutImage from '../assets/images/about/team.jpg';
export const aboutImage: ImageMetadata | undefined = undefined;
//comment out above and uncomment below to use your own image
// export { aboutImage };

// ── About page full-width images ──────────────────────────────────────────────
// Two stacked, full-container-width images shown after the team section.
// Recommended: landscape, at least 1600 × 900 px.
// To use local files: drop into src/assets/images/about/, then uncomment imports.
//
// import aboutFullWidthImage1 from '../assets/images/about/about-wide-1.jpg';
// import aboutFullWidthImage2 from '../assets/images/about/about-wide-2.jpg';
export const aboutFullWidthImage1: ImageMetadata | string =
  'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1600&q=80';
export const aboutFullWidthImage2: ImageMetadata | string =
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=80';

// ── Gallery — CMS-managed ─────────────────────────────────────────────────────
// Managed via /admin -> Media -> Gallery Photos (src/data/gallery.json).
// Uploads go to public/images/uploads/gallery/.
// Recommended: landscape images, at least 800 × 600 px each (4:3 works best).

export interface GalleryImage {
  src: ImageMetadata | string;
  alt: string;
}

const cmsGalleryImages: GalleryImage[] = (galleryData.items ?? [])
  .filter((item): item is { src: string; alt: string } => Boolean(item?.src))
  .map((item) => ({
    src: item.src,
    alt: item.alt || 'Gallery image',
  }));

// Unsplash placeholders used when no CMS gallery images are configured.
const placeholders: GalleryImage[] = [
  { src: 'https://images.unsplash.com/photo-1772567732969-c1506edf80a0?w=600&q=80', alt: 'Completed kitchen renovation' },
  { src: 'https://images.unsplash.com/photo-1523413363574-c30aa1c2a516?w=600&q=80', alt: 'Bathroom remodel with modern fixtures' },
  { src: 'https://images.unsplash.com/photo-1761166518480-49279513d65f?w=600&q=80', alt: 'Fresh landscaping and walkway installation' },
  { src: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&q=80', alt: 'Interior painting and trim work' },
  { src: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80', alt: 'Electrical panel upgrade' },
  { src: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80', alt: 'Deck construction and staining' },
];

export const galleryImages: GalleryImage[] = cmsGalleryImages.length > 0 ? cmsGalleryImages : placeholders;
