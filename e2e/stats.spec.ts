import { expect, test, type Page } from '@playwright/test';

const localHistory = (page: Page) =>
  page.evaluate(() => JSON.parse(localStorage.getItem('planet-pairs:v1')!).history.length);

test('played games show up in the stats, with a breakdown of each', async ({ page }) => {
  // A game logged by an older version, in local storage.
  await page.addInitScript(() => {
    if (localStorage.getItem('planet-pairs:v1')) return;
    const old = { size: 6, theme: 'birds', mode: 'photo', objects: ['owl'], flips: 9, startedAt: 1e12, finishedAt: 1e12 + 5e4 };
    localStorage.setItem(
      'planet-pairs:v1',
      JSON.stringify({ version: 1, settings: { muted: true }, current: null, history: [old] }),
    );
  });
  await page.goto('./');
  await page.getByRole('button', { name: '4 cards', exact: true }).click();
  await page.getByRole('button', { name: 'Sea cartoons' }).click();
  const cards = page.locator('.board .card');
  await expect(cards).toHaveCount(4);
  const all = await cards.evaluateAll((els) => els.map((e) => ({ id: e.dataset.id!, object: e.dataset.object! })));
  const first = all[0];
  const other = all.find((c) => c.object !== first.object)!;
  const idle = () => expect(page.locator('.board.busy')).toHaveCount(0, { timeout: 10_000 });
  for (let i = 0; i < 2; i++) {
    await page.click(`[data-id="${first.id}"]`);
    await page.click(`[data-id="${other.id}"]`);
    await idle();
  }
  for (const object of [first.object, other.object]) {
    for (const c of all.filter((c) => c.object === object)) await page.click(`[data-id="${c.id}"]`);
    await idle();
  }
  await page.getByRole('button', { name: 'Main menu' }).click({ timeout: 8000 });

  await page.getByRole('button', { name: 'Game stats' }).click();
  await expect(page.locator('.stats-table tbody tr')).toHaveText([/^411\d+s82$/, /^61150s9–$/]);
  await expect(page.locator('.deck-bars li')).toHaveCount(2);
  // They were moved to IndexedDB, and are still there after a reload.
  expect(await localHistory(page)).toBe(0);
  await page.reload();
  await page.getByRole('button', { name: 'Game stats' }).click();
  await page.locator('.game-row').last().scrollIntoViewIfNeeded();
  await page.locator('.game-row').first().click();
  await expect(page.locator('.game-facts')).toContainText('Mistakes2');
  await expect(page.locator('.board-cell').first()).toHaveText('1×3');
  await page.getByRole('button', { name: 'Back' }).last().click();
  await expect(page.locator('.game-row')).toHaveCount(2);
  // Back at the same place in the list.
  expect(await page.locator('.stats').last().evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
});

test('stats are kept in local storage when IndexedDB is unavailable', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, 'indexedDB', { value: undefined }));
  await page.goto('./');
  await page.evaluate(() => {
    const run = { size: 4, theme: 'sea', mode: 'cartoon', objects: [], flips: 4, startedAt: 1e12, finishedAt: 1e12 + 5e4 };
    localStorage.setItem(
      'planet-pairs:v1',
      JSON.stringify({ version: 1, settings: { muted: true }, current: null, history: [run] }),
    );
  });
  await page.reload();
  await page.getByRole('button', { name: 'Game stats' }).click();
  await expect(page.locator('.game-row')).toHaveCount(1);
  expect(await localHistory(page)).toBe(1);
});
