import { test, expect, type Page } from '@playwright/test';

const WIDTHS = [320, 375, 390, 430, 768, 1024, 1440, 1920];
const NOTICE = 'Concept de site internet proposé par Mansour Technologies — Démonstration non officielle.';
const SECTIONS = ['professeur', 'methode', 'programme', 'videos', 'etudier', 'contact'];
const VERIFIED_HOSTS = ['www.youtube.com', 'mansourtechnologies.com'];
const PROD = 'https://mansour-technologies.github.io/hassan-mekouar-website-concept/';
const HERO_ID = '5KxpXeZQ6rA';

function watch(page: Page) {
  const errors: string[] = [];
  const failed: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (r) => { if (r.status() >= 400 && !/youtube|ytimg|google/.test(r.url())) failed.push(`${r.status()} ${r.url()}`); });
  page.on('requestfailed', (r) => { if (!/youtube|ytimg|google/.test(r.url())) failed.push(`failed ${r.url()}`); });
  return { errors, failed };
}

test('home: loads, notice, noindex, attribution, no console errors, no missing assets, no storage', async ({ page }) => {
  const w = watch(page);
  const res = await page.goto('./', { waitUntil: 'networkidle' });
  expect(res?.status()).toBe(200);
  await expect(page.locator('[data-demo-notice]')).toHaveText(NOTICE);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
  await expect(page.locator('footer a[href="https://mansourtechnologies.com/"]')).toContainText('Concept digital proposé par Mansour Technologies.');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveText(/Hassan\s*Mekouar/i);
  await expect(page.locator('.hero')).not.toContainText('Mansour');
  for (const id of SECTIONS) await expect(page.locator(`#${id}`)).toHaveCount(1);
  await expect(page.locator('.hero .poster__img')).toHaveAttribute('src', `https://i.ytimg.com/vi_webp/${HERO_ID}/maxresdefault.webp`);
  await expect(page.locator('.hero .poster__credit')).toHaveText('Image : vidéo officielle YouTube — Mekouar Maths');
  expect(await page.locator('.hero .poster__img').evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(400);
  expect(await page.locator('a[href="#"]').count()).toBe(0);
  // no profile portrait hotlinked (yt3 avatar/banner) anywhere
  expect(await page.content()).not.toMatch(/yt3\.googleusercontent|ggpht/);
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); } });
  expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
  expect(w.errors, w.errors.join('\n')).toEqual([]);
  expect(w.failed, w.failed.join('\n')).toEqual([]);
});

test('OG / Twitter tags hold absolute production URLs', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', `${PROD}og.png`);
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', PROD);
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', `${PROD}og.png`);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', PROD);
});

test('anchor navigation scrolls to each section', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  for (const id of SECTIONS) {
    await page.locator(`.nav a[data-spy="${id}"]`).click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect.poll(async () => page.locator(`#${id}`).evaluate((el) => Math.round(el.getBoundingClientRect().top)), { timeout: 4000 }).toBeLessThan(160);
  }
});

test('mobile menu: keyboard open, focus trap, Escape closes, focus returns; link navigates', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('./');
  const btn = page.locator('[data-menu-open]');
  await expect(page.locator('.nav')).toBeHidden();
  await btn.focus();
  await page.keyboard.press('Enter');
  const drawer = page.locator('[data-drawer]');
  await expect(drawer).toBeVisible();
  await expect(btn).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('[data-menu-close]')).toBeFocused();
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => !!document.activeElement?.closest('[data-drawer]'))).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(drawer).toBeHidden();
  await expect(btn).toBeFocused();
  await expect(btn).toHaveAttribute('aria-expanded', 'false');
  await btn.click();
  await drawer.getByRole('link', { name: /Contact/ }).click();
  await expect(drawer).toBeHidden();
  await expect(page).toHaveURL(/#contact$/);
  await expect.poll(async () => page.locator('#contact').evaluate((el) => Math.round(el.getBoundingClientRect().top)), { timeout: 4000 }).toBeLessThan(160);
});

test('contact & social links: https, verified domains, new tab, rel noopener; WhatsApp hidden', async ({ page }) => {
  await page.goto('./');
  const ext = await page.$$eval('a[href^="http"]', (as) => as.map((a) => ({ href: (a as HTMLAnchorElement).href, target: a.getAttribute('target'), rel: a.getAttribute('rel') || '' })));
  expect(ext.length).toBeGreaterThan(5);
  for (const l of ext) {
    const u = new URL(l.href);
    expect(u.protocol, l.href).toBe('https:');
    expect(VERIFIED_HOSTS, l.href).toContain(u.host);
    expect(l.target, l.href).toBe('_blank');
    expect(l.rel, l.href).toContain('noopener');
  }
  await expect(page.locator('[data-contact="youtube-comment"]')).toHaveAttribute('href', `https://www.youtube.com/watch?v=${HERO_ID}`);
  await expect(page.locator('[data-contact="youtube"]')).toHaveAttribute('href', 'https://www.youtube.com/@Mekouarmaths?sub_confirmation=1');
  await expect(page.locator('[data-contact="whatsapp"]')).toHaveCount(0);
  expect(await page.content()).not.toMatch(/0[5-7]\d{8}|\+212|wa\.me|mailto:|instagram\.com/);
});

test('hero poster is a button that loads the youtube-nocookie iframe of the same video only on click', async ({ page }) => {
  await page.goto('./');
  const btn = page.locator(`.hero [data-poster="${HERO_ID}"] button.poster__btn`);
  await expect(btn).toHaveAttribute('aria-label', /^Lire la vidéo officielle : 2 BAC : Limites et continuité/);
  await expect(page.locator('iframe')).toHaveCount(0);
  await btn.focus();
  await page.keyboard.press('Enter');
  const f = page.locator('.hero iframe');
  await expect(f).toHaveCount(1);
  await expect(f).toHaveAttribute('src', new RegExp(`^https://www\\.youtube-nocookie\\.com/embed/${HERO_ID}\\?autoplay=1`));
});

test('hero CTA “Voir son dernier cours” starts the hero video', async ({ page }) => {
  await page.goto('./');
  await page.locator(`.hero__cta [data-play="${HERO_ID}"]`).click();
  await expect(page.locator('.hero iframe')).toHaveAttribute('src', new RegExp(`youtube-nocookie\\.com/embed/${HERO_ID}`));
});

test('every official poster plays its own video, only on click', async ({ page }) => {
  await page.goto('./');
  const posters = page.locator('[data-poster]');
  await expect(posters).toHaveCount(9);
  await expect(page.locator('iframe')).toHaveCount(0);
  const ids = await posters.evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.poster!));
  for (const [i, id] of ids.entries()) {
    const p = posters.nth(i);
    await expect(p.locator('.poster__img')).toHaveAttribute('src', new RegExp(`^https://i\\.ytimg\\.com/vi(_webp)?/${id.replace(/-/g, '\\-')}/`));
    await expect(p.locator('button')).toHaveAttribute('aria-label', /^Lire la vidéo officielle : /);
  }
  // no image is used twice
  const srcs = await page.locator('.poster__img').evaluateAll((els) => els.map((e) => (e as HTMLImageElement).getAttribute('src')));
  expect(new Set(srcs).size).toBe(srcs.length);
  await page.locator('[data-poster="I8Z7RKH6Z7s"] button').click();
  await expect(page.locator('iframe')).toHaveCount(1);
  await expect(page.locator('iframe')).toHaveAttribute('src', /^https:\/\/www\.youtube-nocookie\.com\/embed\/I8Z7RKH6Z7s/);
});

test('poster fallback: if YouTube images fail, a typographic panel replaces them and still plays', async ({ page }) => {
  await page.route(/i\.ytimg\.com/, (r) => r.abort());
  await page.goto('./');
  const hero = page.locator('.hero [data-poster]');
  await expect(hero).toHaveClass(/is-fallback/);
  await expect(hero.locator('.poster__fallback')).toBeVisible();
  await expect(hero.locator('.poster__img')).toBeHidden();
  await hero.locator('button').click();
  await expect(page.locator('.hero iframe')).toHaveAttribute('src', new RegExp(`youtube-nocookie\\.com/embed/${HERO_ID}`));
});

test('no horizontal overflow at target widths', async ({ page }) => {
  test.setTimeout(120_000);
  const offenders: string[] = [];
  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ['./', 'page-inexistante/']) {
      await page.goto(path, { waitUntil: 'load' });
      const res = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const clipped = (el: Element) => { for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) if (getComputedStyle(p).overflowX !== 'visible') return true; return false; };
        const bad: string[] = [];
        document.querySelectorAll('body *').forEach((el) => {
          const r = el.getBoundingClientRect();
          if (!r.width) return;
          if ((r.right > vw + 1 || r.left < -1) && !clipped(el) && !el.closest('dialog:not([open]), .sr-only, .skip')) bad.push(`${el.tagName.toLowerCase()}.${el.getAttribute('class') || ''}`);
        });
        return { scroll: document.documentElement.scrollWidth - vw, bad: bad.slice(0, 3) };
      });
      if (res.scroll > 0 || res.bad.length) offenders.push(`${path} @${width}: +${res.scroll} ${res.bad.join(' | ')}`);
    }
  }
  expect(offenders, offenders.join('\n')).toEqual([]);
});

test('unknown routes return the 404 page with notice and noindex', async ({ page }) => {
  const res = await page.goto('cours/');
  expect(res?.status()).toBe(404);
  await expect(page.locator('[data-demo-notice]')).toHaveText(NOTICE);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
});

test('og image, favicon and robots.txt exist', async ({ request }) => {
  for (const p of ['og.png', 'favicon.svg', 'robots.txt']) expect((await request.get(p)).status(), p).toBe(200);
  expect(await (await request.get('robots.txt')).text()).toContain('Disallow: /');
});

test('keyboard: skip link and main navigation are reachable', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('.brand')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('.nav a[data-spy="professeur"]')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#professeur$/);
});
