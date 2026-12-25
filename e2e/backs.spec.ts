import { expect, test } from '@playwright/test';

for (const [deck, file] of [
  ['Space cartoons', 'space-crayon'],
  ['Birds photos', 'birds-photo'],
  ['Numbers', 'numbers-crayon'],
  ['Letters', 'letters-crayon'],
]) {
  test(`${deck} cards have the back shown in the deck menu`, async ({ page }) => {
    await page.goto('./');
    await page.getByRole('button', { name: '6 cards', exact: true }).click();
    const button = page.getByRole('button', { name: deck, exact: true });
    await expect(button.locator('img')).toHaveAttribute('src', new RegExp(`${file}\\.webp$`));
    await button.click();
    const backs = page.locator('.board .card .back-pic');
    await expect(backs).toHaveCount(6);
    for (const img of await backs.all()) {
      await expect(img).toHaveAttribute('src', new RegExp(`${file}\\.webp$`));
      await expect(img).toHaveJSProperty('naturalWidth', 640);
    }
  });
}
