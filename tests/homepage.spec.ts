import { test, expect } from '@playwright/test';

const pages = ['/', '/about/', '/products/', '/gallery/', '/news/', '/contact/'];

test.describe('Site smoke (optimised build)', () => {
  test('homepage renders key content', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/AEST/i);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /https:\/\/www\.aestuganda\.com/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /https:\/\/www\.aestuganda\.com\/og-image\.png/);
  });

  test('key pages respond and have metadata', async ({ page }) => {
    for (const path of pages) {
      const res = await page.goto(path);
      expect(res?.status(), `${path} status`).toBe(200);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /https:\/\/www\.aestuganda\.com/);
    }
  });

  test('contact success page is noindex', async ({ page }) => {
    const res = await page.goto('/contact/success/');
    expect(res?.status()).toBe(200);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/i);
  });

  test('news post page exposes article metadata', async ({ page }) => {
    await page.goto('/news/');
    const firstPost = page.locator('main a[href^="/news/"]').filter({ hasNotText: /^News$/ }).first();
    await expect(firstPost).toBeVisible();
    const href = await firstPost.getAttribute('href');
    expect(href).toBeTruthy();
    expect(href).not.toBe('/news/');
    const res = await page.goto(href!);
    expect(res?.status()).toBe(200);
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'article');
    const ld = await page.locator('script[type="application/ld+json"]').first().textContent();
    expect(ld || '').toContain('BlogPosting');
  });
});

test.describe('Navigation & responsive behaviour', () => {
  test('desktop nav links are visible', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name.includes('mobile'), 'desktop-only');
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: /primary/i });
    await expect(nav.getByRole('link', { name: 'About', exact: true })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Products', exact: true })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Contact', exact: true })).toBeVisible();
  });

  test('mobile menu opens and navigates', async ({ page }, testInfo) => {
    test.skip(!testInfo.project.name.includes('mobile'), 'mobile-only');
    await page.goto('/');
    const toggle = page.locator('#menu-toggle');
    await expect(toggle).toBeVisible();
    await toggle.click();
    const contactLink = page.locator('#mobile-menu nav a[href="/contact"]').first();
    await expect(contactLink).toBeVisible();
    await contactLink.click();
    await expect(page).toHaveURL(/\/contact\/?$/);
  });
});

test.describe('Gallery interactions', () => {
  test('gallery page photo lightbox opens and closes', async ({ page }) => {
    await page.goto('/gallery/');
    const firstPhoto = page.locator('[data-photo-item]').first();
    await expect(firstPhoto).toBeVisible();
    await firstPhoto.click();
    const dialog = page.locator('#gallery-lightbox');
    await expect(dialog).toBeVisible();
    await expect(page.locator('#gallery-lightbox-img')).toHaveAttribute('src', /.+/);
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('gallery page video opens in lightbox', async ({ page }) => {
    await page.goto('/gallery/');
    const firstVideo = page.locator('[data-video-embed]').first();
    await expect(firstVideo).toBeVisible();
    await firstVideo.click();
    const dialog = page.locator('#video-lightbox');
    await expect(dialog).toBeVisible();
    await expect(page.locator('#video-lightbox-frame')).toHaveAttribute('src', /youtube-nocookie\.com\/embed/);
    await page.locator('#video-close').click();
    await expect(dialog).toBeHidden();
  });
});

test.describe('Footer/contact', () => {
  test('footer has no empty social icons by default', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('footer a[aria-label="Facebook"]')).toHaveCount(0);
    await expect(page.locator('footer a[aria-label="X"]')).toHaveCount(0);
  });

  test('contact page shows form and contact details', async ({ page }) => {
    await page.goto('/contact/');
    await expect(page.getByRole('heading', { name: /contact/i }).first()).toBeVisible();
    await expect(page.locator('iframe[title="Send us a message"]')).toBeVisible();
    await expect(page.locator('a[href^="tel:"]').first()).toBeAttached();
  });
});
