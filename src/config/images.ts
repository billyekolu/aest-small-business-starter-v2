/**
 * ─────────────────────────────────────────────────────────────────────────────
 * IMAGE CONFIGURATION
 * ─────────────────────────────────────────────────────────────────────────────
 * Gallery photos/videos and key page images are CMS-managed.
 *
 * CMS-managed:
 *   - Gallery:     src/data/gallery.json      (/admin -> Gallery & Videos)
 *   - Videos:      src/data/videos.json
 *   - Page images: src/data/pageContent.json  (/admin -> Site Content -> Page Images & Copy)
 *
 * CMS uploads are stored in public/images/uploads/ and referenced by public URL.
 * Local imported images below are used as fallbacks when CMS image is empty.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import type { ImageMetadata } from 'astro';
import galleryData from '../data/gallery.json';
import pageContent from '../data/pageContent.json';

// ── Hero ──────────────────────────────────────────────────────────────────────
// Local fallback (optimized by Astro). CMS image (pageContent.hero.image) takes priority when set.
import heroImageFallback from '../assets/images/hero/hero.jpg';
export const heroImage: ImageMetadata | string = pageContent.hero?.image || heroImageFallback;
export const heroImageAlt: string = pageContent.hero?.imageAlt || 'AEST clean cooking products';

// ── About (home section) ──────────────────────────────────────────────────────
export const aboutImage: ImageMetadata | string | undefined =
  pageContent.home?.aboutImage || undefined;
export const aboutImageAlt: string = pageContent.home?.aboutImageAlt || 'AEST team and products';

// ── About page full-width images ──────────────────────────────────────────────
export const aboutFullWidthImage1: ImageMetadata | string =
  pageContent.aboutPage?.fullWidthImage1 || 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1600&q=80';
export const aboutFullWidthImage2: ImageMetadata | string =
  pageContent.aboutPage?.fullWidthImage2 || 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=80';
export const aboutFullWidthImage1Alt: string = pageContent.aboutPage?.fullWidthImage1Alt || 'The AEST team at work';
export const aboutFullWidthImage2Alt: string = pageContent.aboutPage?.fullWidthImage2Alt || 'AEST team collaboration';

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
