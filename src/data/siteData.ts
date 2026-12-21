import data from './siteData.json';

/**
 * Central site/business data.
 * Edited via Decap CMS (src/data/siteData.json) or directly in JSON.
 * Keep this as the single source of truth for business/content data.
 */
export const siteData = data;
export type SiteData = typeof siteData;
