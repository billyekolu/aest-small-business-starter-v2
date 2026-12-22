import { test, expect } from '@playwright/test';

/**
 * Performance / Web Vitals tests using the Navigation Timing API
 * and PerformanceObserver (LCP, CLS, FCP).
 *
 * Thresholds target "Good" Core Web Vitals for a static image-rich site.
 */

const THRESHOLDS = {
  lcp: 3000,
  cls: 0.1,
  ttfb: 1500,
  fcp: 2000,
  domInteractive: 4000,
};

test.describe('Performance / Speed Score', () => {
  test('TTFB and FCP are within budget', async ({ page }) => {
    await page.goto('/');

    const metrics = await page.evaluate(() => {
      const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      const fcp = performance.getEntriesByName('first-contentful-paint')[0];
      return {
        ttfb: nav.responseStart - nav.requestStart,
        fcp: fcp ? fcp.startTime : null,
        domInteractive: nav.domInteractive,
      };
    });

    console.log('TTFB:', metrics.ttfb.toFixed(0), 'ms');
    console.log('FCP:', metrics.fcp?.toFixed(0) ?? 'n/a', 'ms');
    console.log('DOM Interactive:', metrics.domInteractive.toFixed(0), 'ms');

    expect(metrics.ttfb).toBeLessThan(THRESHOLDS.ttfb);
    if (metrics.fcp !== null) {
      expect(metrics.fcp).toBeLessThan(THRESHOLDS.fcp);
    }
    expect(metrics.domInteractive).toBeLessThan(THRESHOLDS.domInteractive);
  });

  test('LCP is within budget', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(500);
    const lcp = await page.evaluate(
      () =>
        new Promise<number>((resolve) => {
          let value = 0;
          const observer = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
              value = entry.startTime;
            }
          });
          observer.observe({ type: 'largest-contentful-paint', buffered: true });
          setTimeout(() => {
            observer.disconnect();
            resolve(value);
          }, 500);
        }),
    );

    console.log('LCP:', lcp.toFixed(0), 'ms');
    expect(lcp).toBeGreaterThan(0);
    expect(lcp).toBeLessThan(THRESHOLDS.lcp);
  });

  test('CLS is within budget', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(1500);

    const cls = await page.evaluate(
      () =>
        new Promise<number>((resolve) => {
          let value = 0;
          const observer = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
              // @ts-ignore
              if (!(entry as any).hadRecentInput) value += (entry as any).value || 0;
            }
          });
          observer.observe({ type: 'layout-shift', buffered: true });
          setTimeout(() => {
            observer.disconnect();
            resolve(value);
          }, 200);
        }),
    );

    console.log('CLS:', cls.toFixed(4));
    expect(cls).toBeLessThan(THRESHOLDS.cls);
  });

  test('total transfer size is reasonable for homepage', async ({ page }) => {
    let totalBytes = 0;
    page.on('response', async (response) => {
      try {
        const headers = response.headers();
        const contentLength = headers['content-length'];
        if (contentLength) totalBytes += parseInt(contentLength, 10);
      } catch {
        // ignore
      }
    });

    await page.goto('/', { waitUntil: 'load' });
    await page.waitForTimeout(500);
    const totalKb = totalBytes / 1024;
    console.log('Total page weight (content-length sum):', totalKb.toFixed(1), 'KB');
    // Image-rich static homepage; keep a sane upper bound.
    expect(totalKb).toBeLessThan(3000);
  });
});
