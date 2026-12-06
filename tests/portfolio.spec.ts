import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('section links resolve and the CV is available', async ({ page, request }) => {
  const fragments = await page
    .locator('a[href^="#"]')
    .evaluateAll((links) => [...new Set(links.map((link) => link.getAttribute('href')!.slice(1)))]);
  for (const id of fragments) await expect(page.locator(`[id="${id}"]`)).toHaveCount(1);
  for (const id of ['home', 'experience', 'work', 'education', 'contact'])
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  const cvURL = await page.getByRole('link', { name: /Download CV/ }).getAttribute('href');
  expect(cvURL).toBeTruthy();
  const response = await request.get(cvURL!);
  expect(response.ok()).toBeTruthy();
  expect(response.headers()['content-type']).toContain('application/pdf');
  expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
});

test('the contact section lists email, profiles, city and time zone', async ({ page }) => {
  const contact = page.locator('#contact');
  await expect(contact.getByRole('link', { name: /hello@jaimesarmiento\.dev/ })).toHaveAttribute(
    'href',
    'mailto:hello@jaimesarmiento.dev',
  );
  await expect(contact.getByRole('link', { name: /romariosarmiento/ })).toBeVisible();
  await expect(contact.getByRole('link', { name: /@romariosc15/ })).toBeVisible();
  await expect(contact.getByText('Ilo, Peru')).toBeVisible();
  await expect(contact.getByText(/UTC−5/)).toBeVisible();
  await expect(contact.locator('[data-local-time]')).toHaveText(/\d{1,2}:\d{2}/);
});

test('scrolling through experience highlights the role being read', async ({ page }) => {
  const jobs = page.locator('[data-job]');
  await expect(jobs.first()).toHaveClass(/is-active/);
  // Bring each role's top just above the middle of the screen: that role must be the active
  // one, including the last, which an earlier version never reached.
  const count = await jobs.count();
  for (const index of [2, count - 1]) {
    await jobs.nth(index).evaluate((job) => {
      const top = job.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top - window.innerHeight * 0.45, behavior: 'instant' });
    });
    await expect(jobs.nth(index)).toHaveClass(/is-active/);
    await expect(page.locator('[data-job].is-active')).toHaveCount(1);
  }
});

test('project dialogs trap focus, close with Escape, and restore focus', async ({ page }) => {
  const trigger = page.getByRole('button', { name: /Chapa11/ });
  await trigger.click();
  const dialog = page.getByRole('dialog', { name: 'Chapa11' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Close project details' })).toBeFocused();
  await expect(dialog.getByRole('link', { name: /View repository/ })).toHaveAttribute(
    'href',
    'https://github.com/romariosc15/chapa-11',
  );
  // Chapa11 has no live demo, so only the repository link shows.
  await expect(dialog.getByText('View live demo')).toBeHidden();
  for (let step = 0; step < 4; step++) {
    await page.keyboard.press('Tab');
    expect(
      // Chromium can hand focus to browser chrome, represented as body in the DOM.
      await dialog.evaluate(
        (element) =>
          document.activeElement === document.body || element.contains(document.activeElement),
      ),
    ).toBeTruthy();
  }
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
  // Ranti Store links to its live demo as well as its repository.
  const ranti = page.getByRole('button', { name: /Ranti Store/ });
  await ranti.click();
  await expect(page.getByRole('link', { name: /View live demo/ })).toHaveAttribute(
    'href',
    'https://ranti.jaimesarmiento.dev',
  );
  await expect(page.getByRole('link', { name: /View repository/ })).toBeVisible();
  await page.keyboard.press('Escape');
  // Every current project has a repository, so drop one to cover a project without it.
  await ranti.evaluate((button) => button.removeAttribute('data-url'));
  await ranti.click();
  // Without a repository the anchor has no href, so match its text rather than the link role.
  await expect(page.getByRole('dialog').getByText('View repository')).toBeHidden();
  await page.getByRole('button', { name: 'Close project details' }).click();
  await expect(page.getByRole('dialog')).not.toBeVisible();
});

test('the project carousel moves between projects with its buttons', async ({ page }) => {
  const previous = page.getByRole('button', { name: 'Previous project' });
  const next = page.getByRole('button', { name: 'Next project' });
  const current = page.locator('[data-carousel-current]');
  const rail = page.locator('[data-carousel]');
  const railPosition = () => rail.evaluate((element) => element.scrollLeft);
  await previous.scrollIntoViewIfNeeded();
  await expect(previous).toBeDisabled();
  await expect(current).toHaveText('1');
  await next.click();
  // Wide screens fit most cards, so one step may already reach the end of the rail.
  await expect(current).not.toHaveText('1');
  await expect(previous).toBeEnabled();
  expect(await railPosition()).toBeGreaterThan(0);
  await previous.click();
  await expect(current).toHaveText('1');
  await expect(previous).toBeDisabled();
  expect(await railPosition()).toBe(0);
  // Swiping or scrolling the rail directly keeps the controls in sync.
  await rail.evaluate((element) => {
    element.scrollLeft = element.scrollWidth;
  });
  await expect(next).toBeDisabled();
  await expect(current).toHaveText(String(await page.locator('.project-list > li').count()));
});

test('short mouse drags move the project rail one project without opening it', async ({ page }) => {
  const rail = page.locator('[data-carousel]');
  const current = page.locator('[data-carousel-current]');
  await rail.scrollIntoViewIfNeeded();
  const box = (await rail.boundingBox())!;
  const y = box.y + box.height / 2;
  const drag = async (distance: number) => {
    const x = box.x + box.width / 2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + distance, y, { steps: 6 });
    await page.mouse.up();
  };
  // Far less than half a card: it must move on instead of springing back. On wide screens
  // one step can already reach the end of the rail.
  await drag(-80);
  await expect(current).not.toHaveText('1');
  await expect(page.getByRole('dialog')).toBeHidden();
  await drag(80);
  await expect(current).toHaveText('1');
  await expect.poll(() => rail.evaluate((element) => element.scrollLeft)).toBe(0);
  // A plain click after a drag still opens the project.
  await page.getByRole('button', { name: /Ranti Store/ }).click();
  await expect(page.getByRole('dialog', { name: 'Ranti Store' })).toBeVisible();
});

test('looping hero animations can be paused and the choice is remembered', async ({ page }) => {
  // The suite runs with reduced motion, where nothing moves and the control is hidden.
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.reload();
  const toggle = page.getByRole('button', { name: 'Pause animations' });
  const marqueeState = () =>
    page
      .locator('.marquee-track')
      .evaluate((element) => getComputedStyle(element).animationPlayState);
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  expect(await marqueeState()).toBe('running');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  expect(await marqueeState()).toBe('paused');
  await page.reload();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  expect(await marqueeState()).toBe('paused');
});

test('the navigation marks the section in view as current', async ({ page }) => {
  const link = (hash: string) => page.locator(`.header-nav a[href="${hash}"]`);
  await expect(page.locator('.header-nav a[aria-current]')).toHaveCount(0);
  for (const hash of ['#work', '#education']) {
    await page
      .locator(hash)
      .evaluate((section) =>
        window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY + 40 }),
      );
    await expect(link(hash)).toHaveAttribute('aria-current', 'true');
    await expect(page.locator('.header-nav a[aria-current]')).toHaveCount(1);
  }
});

test('section content fades in once when scrolled into view', async ({ page }) => {
  // The suite runs with reduced motion, where content is never hidden or animated.
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.reload();
  const card = page.locator('.contact-card').first();
  const opacity = () => card.evaluate((element) => Number(getComputedStyle(element).opacity));
  expect(await opacity()).toBe(0);
  await card.scrollIntoViewIfNeeded();
  await expect.poll(opacity).toBe(1);
  // Scrolling away and back does not hide it again.
  await page.evaluate(() => window.scrollTo(0, 0));
  expect(await opacity()).toBe(1);
});

test('content stays visible with reduced motion', async ({ page }) => {
  const card = page.locator('.contact-card').first();
  expect(await card.evaluate((element) => getComputedStyle(element).opacity)).toBe('1');
});

test('unknown addresses show a 404 page that leads back home', async ({ page }) => {
  const response = await page.goto('/this-page-does-not-exist');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('off-screen');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(results.violations).toEqual([]);
  await page.getByRole('link', { name: /Back to home/ }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('frontend developer');
});

test('the mobile menu opens, navigates and closes with Escape', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  // The label switches between "Open menu" and "Close menu" with the menu state.
  const toggle = page.getByRole('button', { name: /^(Open|Close) menu$/ });
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.getByRole('navigation').getByRole('link', { name: 'Education' }).click();
  await expect(page).toHaveURL(/#education$/);
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeFocused();
});

test('small screens keep the document within the viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.evaluate(() => document.fonts.ready);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  ).toBeTruthy();
});

test('the page and an open project dialog pass automated accessibility checks', async ({
  page,
}) => {
  const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
  const pageResults = await new AxeBuilder({ page }).withTags(tags).analyze();
  expect(pageResults.violations).toEqual([]);
  await page.getByRole('button', { name: /Chapa11/ }).click();
  const dialogResults = await new AxeBuilder({ page }).withTags(tags).analyze();
  expect(dialogResults.violations).toEqual([]);
});
