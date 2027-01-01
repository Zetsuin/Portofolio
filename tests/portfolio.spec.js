import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const ROUTES = [
  { path: '/', name: 'title' },
  { path: '/menu', name: 'command' },
  { path: '/about', name: 'status' },
  { path: '/projects', name: 'datasave' },
  { path: '/skills', name: 'skill' },
  { path: '/journey', name: 'calendar' },
  { path: '/contact', name: 'talk' },
  { path: '/random-404', name: 'notfound' },
];

const VIEWPORTS = [
  { width: 1920, height: 1080, tag: '1920' },
  { width: 1366, height: 768, tag: '1366' },
  { width: 390, height: 844, tag: '390' },
];

test.describe('Portfolio Persona 5 Checklist', () => {
  test('semua rute ter-render tanpa error dan bebas overflow horizontal', async ({ page }) => {
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));

    fs.mkdirSync(path.join(process.cwd(), 'screenshots'), { recursive: true });

    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      for (const r of ROUTES) {
        await page.goto(r.path, { waitUntil: 'networkidle' });
        await page.waitForTimeout(350);

        const metrics = await page.evaluate(() => {
          const doc = document.documentElement;
          return {
            overflowX: doc.scrollWidth > doc.clientWidth,
            scrollWidth: doc.scrollWidth,
            clientWidth: doc.clientWidth,
          };
        });
        expect(metrics.overflowX, `${r.path} @ ${vp.tag}: ${metrics.scrollWidth} > ${metrics.clientWidth}`).toBe(false);

        if (vp.tag === '1920' || vp.tag === '390') {
          await page.screenshot({ path: `screenshots/${r.name}-${vp.tag}.png` });
        }
      }
    }

    expect(errors).toEqual([]);
  });

  test('navigasi keyboard lengkap dari TITLE -> COMMAND -> subhalaman -> DATA SAVE detail -> TALK', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto('/', { waitUntil: 'networkidle' });

    // Enter di TITLE -> /menu
    await page.keyboard.press('Enter');
    await page.waitForURL('**/menu', { timeout: 5000 });
    await page.waitForTimeout(450);

    // Pindah item di COMMAND lalu Enter -> /projects
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await page.waitForURL('**/projects', { timeout: 5000 });
    await page.waitForTimeout(450);

    // Enter di DATA SAVE buka panel detail, Esc menutup
    await page.keyboard.press('Enter');
    await expect(page.getByRole('complementary')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('complementary')).toBeHidden();

    // Esc lagi kembali ke /menu
    await page.keyboard.press('Escape');
    await page.waitForURL('**/menu', { timeout: 5000 });
    await page.waitForTimeout(450);

    // Toggle sound bisa diklik
    const soundBtn = page.getByRole('button', { name: /efek suara/i });
    await expect(soundBtn).toHaveAttribute('aria-pressed', 'false');
    await soundBtn.click();
    await expect(soundBtn).toHaveAttribute('aria-pressed', 'true');
  });

  test('audit CSS: tidak ada border-radius atau box-shadow blur pada panel', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    for (const r of ROUTES) {
      await page.goto(r.path, { waitUntil: 'networkidle' });
      const violations = await page.evaluate(() => {
        const bad = [];
        for (const el of document.querySelectorAll('section, aside, button, a, form, div')) {
          const cs = getComputedStyle(el);
          if (cs.borderRadius && cs.borderRadius !== '0px') {
            bad.push(`${el.tagName}.${el.className} borderRadius=${cs.borderRadius}`);
          }
          if (cs.boxShadow && cs.boxShadow !== 'none') {
            bad.push(`${el.tagName}.${el.className} boxShadow=${cs.boxShadow}`);
          }
        }
        return bad;
      });
      expect(violations, `${r.path} melanggar style`).toEqual([]);
    }
  });
});
