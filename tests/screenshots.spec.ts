import { test, expect, type Page } from '@playwright/test';

const SCREENSHOT_ROUTES = [
  { route: '/', expectedCount: 1 },
  { route: '/features/', expectedCount: 10 },
  { route: '/label-printing/', expectedCount: 2 },
  { route: '/mobile/', expectedCount: 1 },
] as const;

async function assertScreenshots(
  page: Page,
  route: string,
  expectedCount: number,
  colorScheme: 'light' | 'dark'
) {
  await page.emulateMedia({ colorScheme });
  await page.goto(route);

  await expect(page.locator('img[src^="/docs/assets/"]')).toHaveCount(expectedCount);
  const imgs = page.locator('picture img[src^="/docs/assets/"]');
  await expect(imgs).toHaveCount(expectedCount);

  for (let i = 0; i < expectedCount; i++) {
    const img = imgs.nth(i);
    await img.scrollIntoViewIfNeeded();

    const lightSrc = await img.getAttribute('src');
    expect(lightSrc).toMatch(/^\/docs\/assets\/.+\.png$/);
    const expectedSuffix =
      colorScheme === 'dark' ? lightSrc!.replace(/\.png$/i, '-dark.png') : lightSrc!;

    await expect
      .poll(() =>
        img.evaluate((el: HTMLImageElement) => el.complete && el.currentSrc.length > 0)
      )
      .toBe(true);

    const state = await img.evaluate((el: HTMLImageElement) => {
      const parent = el.parentElement;
      const pictureDisplay = parent ? getComputedStyle(parent).display : '';
      const heightDiff = parent
        ? Math.abs(parent.getBoundingClientRect().height - el.getBoundingClientRect().height)
        : Infinity;
      return {
        complete: el.complete,
        naturalWidth: el.naturalWidth,
        currentSrc: el.currentSrc,
        pictureTag: parent?.tagName ?? '',
        pictureDisplay,
        heightDiff,
      };
    });

    expect(state.complete).toBe(true);
    expect(state.naturalWidth).toBeGreaterThan(0);
    expect(state.currentSrc.endsWith(expectedSuffix)).toBe(true);
    if (colorScheme === 'light') {
      expect(state.currentSrc).not.toMatch(/-dark\.png$/);
    }
    expect(state.pictureTag).toBe('PICTURE');
    expect(state.pictureDisplay).toBe('block');
    expect(state.heightDiff).toBeLessThanOrEqual(1);
  }
}

for (const { route, expectedCount } of SCREENSHOT_ROUTES) {
  test(`selects light screenshots: ${route}`, async ({ page }) => {
    await assertScreenshots(page, route, expectedCount, 'light');
  });

  test(`selects dark screenshots: ${route}`, async ({ page }) => {
    await assertScreenshots(page, route, expectedCount, 'dark');
  });
}

test('switches screenshot live on OS color scheme change', async ({ page }) => {
  await assertScreenshots(page, '/', 1, 'light');

  const img = page.locator('picture img[src^="/docs/assets/"]').first();

  await page.emulateMedia({ colorScheme: 'dark' });
  await expect
    .poll(() =>
      img.evaluate((el: HTMLImageElement) => ({
        ready: el.complete && el.naturalWidth > 0,
        currentSrc: el.currentSrc,
      }))
    )
    .toEqual({
      ready: true,
      currentSrc: expect.stringMatching(/\/docs\/assets\/inventory-dark\.png$/),
    });

  await page.emulateMedia({ colorScheme: 'light' });
  await expect
    .poll(() =>
      img.evaluate((el: HTMLImageElement) => ({
        ready: el.complete && el.naturalWidth > 0,
        currentSrc: el.currentSrc,
      }))
    )
    .toEqual({
      ready: true,
      currentSrc: expect.stringMatching(/\/docs\/assets\/inventory\.png$/),
    });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  for (const { route, expectedCount } of SCREENSHOT_ROUTES) {
    test(`selects light screenshots without JavaScript: ${route}`, async ({ page }) => {
      await assertScreenshots(page, route, expectedCount, 'light');
    });

    test(`selects dark screenshots without JavaScript: ${route}`, async ({ page }) => {
      await assertScreenshots(page, route, expectedCount, 'dark');
    });
  }
});
