import { expect, test, type Page } from '@playwright/test';

async function chooseGame(page: Page, size: number, deck: string) {
  await page.goto('./');
  await page.getByRole('button', { name: `${size} cards`, exact: true }).click();
  await page.getByRole('button', { name: deck }).click();
  await expect(page.locator('.board .card')).toHaveCount(size);
}

async function cardPairs(page: Page) {
  const cards = await page.$$eval('.board .card', (els) =>
    els.map((e) => ({ id: e.dataset.id!, object: e.dataset.object! })),
  );
  const byObject = new Map<string, string[]>();
  for (const c of cards) byObject.set(c.object, [...(byObject.get(c.object) ?? []), c.id]);
  return [...byObject.values()];
}

test('a mismatch turns back over and a full game reaches the win screen', async ({ page }) => {
  await chooseGame(page, 4, 'Sea cartoons');
  const pairs = await cardPairs(page);

  await page.click(`[data-id="${pairs[0][0]}"]`);
  await page.click(`[data-id="${pairs[1][0]}"]`);
  await expect(page.locator('.board .card.up')).toHaveCount(2);
  await expect(page.locator('.board .card.up')).toHaveCount(0, { timeout: 5000 });
  await expect(page.locator('.board.busy')).toHaveCount(0);

  for (const [a, b] of pairs) {
    await page.click(`[data-id="${a}"]`);
    await page.click(`[data-id="${b}"]`);
    await expect(page.locator(`[data-id="${a}"]`)).toHaveClass(/matched/, { timeout: 5000 });
    await expect(page.locator('.board.busy')).toHaveCount(0, { timeout: 10_000 });
  }
  await expect(page.locator('.tray .stack')).toHaveCount(2);
  await expect(page.locator('.win .dancer')).toHaveCount(2, { timeout: 5000 });
  await page.getByRole('button', { name: 'Play again' }).click({ timeout: 8000 });
  await expect(page.locator('.board .card.down')).toHaveCount(4);
});

test('a game in progress can be resumed after reload', async ({ page }) => {
  await chooseGame(page, 6, 'Space cartoons');
  const [a, b] = (await cardPairs(page))[0];
  await page.click(`[data-id="${a}"]`);
  await page.click(`[data-id="${b}"]`);
  await expect(page.locator(`[data-id="${a}"]`)).toHaveClass(/matched/, { timeout: 5000 });
  await page.reload();
  await page.getByRole('button', { name: 'Carry on playing' }).click();
  await expect(page.locator('.tray .stack')).toHaveCount(1);
  await expect(page.locator('.board .card.down')).toHaveCount(4);
});

for (const theme of ['Space', 'Sea', 'Fish', 'Birds']) test(`${theme} photo pairs match on the object, not the picture`, async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: '12 cards', exact: true }).click();
  const photos = page.getByRole('button', { name: `${theme} photos` });
  test.skip((await photos.getAttribute('aria-disabled')) !== null, 'photo deck not bundled');
  await photos.click();
  for (const [a, b] of await cardPairs(page)) {
    const srcA = await page.locator(`[data-id="${a}"] .front img`).getAttribute('src');
    const srcB = await page.locator(`[data-id="${b}"] .front img`).getAttribute('src');
    expect(srcA).not.toBe(srcB);
  }
});

test('a letters game matches capitals with small letters', async ({ page }) => {
  await chooseGame(page, 6, 'Letters');
  expect(await page.evaluate(() => document.fonts.check('100px "Playwrite GB S"'))).toBe(true);
  for (const [a, b] of await cardPairs(page)) {
    const texts = await page.$$eval(`[data-id="${a}"] .front text, [data-id="${b}"] .front text`, (els) =>
      els.map((e) => e.textContent!),
    );
    const [small, capital] = [texts[0].toLowerCase(), texts[0].toUpperCase()];
    expect(texts.sort()).toEqual([capital, small]);
    await page.click(`[data-id="${a}"]`);
    await page.click(`[data-id="${b}"]`);
    await expect(page.locator(`[data-id="${a}"]`)).toHaveClass(/matched/, { timeout: 5000 });
    await expect(page.locator('.board.busy')).toHaveCount(0, { timeout: 10_000 });
  }
  await expect(page.locator('.win .dancer')).toHaveCount(3, { timeout: 5000 });
});

test('a numbers game matches sums on their value', async ({ page }) => {
  await chooseGame(page, 12, 'Numbers');
  const pairs = await cardPairs(page);
  for (const [a, b] of pairs) {
    await page.click(`[data-id="${a}"]`);
    await page.click(`[data-id="${b}"]`);
    // Whichever card came first, the sum gets its answer.
    await expect(page.locator('.viewer')).toHaveText(/= \d+$/);
    await expect(page.locator(`[data-id="${a}"]`)).toHaveClass(/matched/, { timeout: 5000 });
    await expect(page.locator('.board.busy')).toHaveCount(0, { timeout: 10_000 });
  }
  await expect(page.locator('.win .dancer')).toHaveCount(6, { timeout: 5000 });
});
