import { expect, test } from '@playwright/test';
import { GAME_SIZES } from '../src/game';
import { letterPair, letterSvg, RULES } from '../src/letters';
import { expressionsFor, MAX, MIN, numberSvg } from '../src/numbers';
import { OBJECTS, THEME_OBJECTS } from '../src/objects';

const NAMES = [...new Set(Object.values(OBJECTS).map((o) => o.name))];

const SCREENS = [
  { name: 'iPad landscape', width: 1194, height: 834 },
  { name: 'iPad portrait', width: 834, height: 1194 },
  { name: 'phone landscape', width: 844, height: 390 },
  { name: 'phone portrait', width: 390, height: 844 },
];

for (const { name, width, height } of SCREENS) {
  for (const size of GAME_SIZES) {
    test(`every name fits: ${name}, ${size} cards`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto('./');
      await page.getByRole('button', { name: `${size} cards`, exact: true }).click();
      await page.getByRole('button', { name: 'Space cartoons' }).click();
      const cards = page.locator('.board .card');
      await expect(cards).toHaveCount(size);
      await cards.first().click();
      // Not the first card's twin, so that both stay on show for a while.
      const object = await cards.first().getAttribute('data-object');
      await page.locator(`.board .card:not([data-object="${object}"])`).first().click();
      await expect(page.locator('.viewer .view')).toHaveCount(2);

      // Names are only in the viewer, first card above (or left of) the second.
      await expect(page.locator('.board')).toHaveText('');
      const first = (await page.locator('.view.first').boundingBox())!;
      const second = (await page.locator('.view.second').boundingBox())!;
      if (width > height) expect(second.y).toBeGreaterThan(first.y);
      else expect(second.x).toBeGreaterThan(first.x);

      // Put every name in turn into the real labels and let the game's
      // resize handling size it, all before the cards turn back.
      const bad = await page.evaluate((names) => {
        const problems: string[] = [];
        const texts = [...document.querySelectorAll<HTMLElement>('.view-text')];
        if (texts.length !== 2) return ['the viewer closed too soon'];
        for (const n of names) {
          for (const t of texts) t.textContent = n;
          window.dispatchEvent(new Event('resize'));
          for (const t of texts) {
            const box = t.parentElement!;
            const view = t.closest('.view')!;
            // The name keeps to its share, leaving the rest for the picture.
            const share = (box.clientWidth * box.clientHeight) / (view.clientWidth * view.clientHeight);
            if (share > 0.36) problems.push(`${n} squashes the picture`);
            const font = parseFloat(t.style.fontSize);
            if (t.scrollWidth > box.clientWidth || t.offsetHeight > box.clientHeight) problems.push(`${n} overflows`);
            if (font < 14) problems.push(`${n} is only ${font}px`);
          }
        }
        return problems;
      }, NAMES);
      expect(bad).toEqual([]);

      // Cards and views stay on the screen.
      const outside = await page.$$eval('.board .card, .view', (els) =>
        els.filter((el) => {
          // offset* ignores the deal and pop-in animations.
          let x = 0;
          let y = 0;
          for (let e: HTMLElement | null = el as HTMLElement; e; e = e.offsetParent as HTMLElement | null) {
            x += e.offsetLeft;
            y += e.offsetTop;
          }
          const { offsetWidth: w, offsetHeight: h } = el as HTMLElement;
          return x < 0 || y < 0 || x + w > innerWidth || y + h > innerHeight;
        }).length,
      );
      expect(outside).toBe(0);
    });
  }
}

// The game's own font, and a wide one that some devices fall back to.
for (const font of ['', 'DejaVu Sans, sans-serif']) test(`every number and sum fits its card (${font || 'default font'})`, async ({ page }) => {
  const exprs = new Set<string>();
  for (let n = MIN; n <= MAX; n++) {
    exprs.add(String(n));
    for (const list of Object.values(expressionsFor(n))) for (const e of list) exprs.add(e);
  }
  await page.goto('./');
  const bad = await page.evaluate(
    ([cards, font]) =>
      cards
        .filter(([, svg]) => {
          const div = document.createElement('div');
          div.style.width = '200px';
          div.style.fontFamily = font;
          div.innerHTML = svg;
          document.body.append(div);
          const box = div.querySelector('text')!.getBBox();
          div.remove();
          return box.x < 0 || box.x + box.width > 200;
        })
        .map(([expr]) => expr),
    [[...exprs].map((e) => [e, numberSvg(e)] as const), font] as const,
  );
  expect(bad).toEqual([]);
});

test('every letter fits its card and sits on the ruled lines', async ({ page }) => {
  await page.goto('./');
  const letters = THEME_OBJECTS.letters.flatMap(letterPair);
  const ink = await page.evaluate(async (cards) => {
    await document.fonts.load('100px "Playwrite GB S"');
    const div = document.createElement('div');
    const ctx = document.createElement('canvas').getContext('2d')!;
    document.body.append(div);
    return cards.map(([letter, svg]) => {
      div.innerHTML = svg;
      const text = div.querySelector('text')!;
      const { fontFamily, fontSize } = getComputedStyle(text);
      ctx.font = `${fontSize} ${fontFamily}`;
      ctx.textAlign = 'center';
      const m = ctx.measureText(letter);
      const [x, y] = [Number(text.getAttribute('x')), Number(text.getAttribute('y'))];
      return {
        letter,
        left: x - m.actualBoundingBoxLeft,
        right: x + m.actualBoundingBoxRight,
        top: y - m.actualBoundingBoxAscent,
        bottom: y + m.actualBoundingBoxDescent,
      };
    });
  }, letters.map((l) => [l, letterSvg(l)] as const));

  expect(ink).toHaveLength(52);
  const near = (y: number, rule: number) => Math.abs(y - rule) < 5;
  for (const { letter, left, right, top, bottom } of ink) {
    expect(left, letter).toBeGreaterThan(0);
    expect(right, letter).toBeLessThan(200);
    // Q's little tail only dips below the line; i, j and t stop short of the top.
    if (letter !== 'Q') expect(near(bottom, 'fgjpqy'.includes(letter) ? RULES.tail : RULES.base), letter).toBe(true);
    if (!'ijt'.includes(letter)) {
      const tall = letter < 'a' || 'bdfhkl'.includes(letter);
      expect(near(top, tall ? RULES.tall : RULES.small), letter).toBe(true);
    }
  }
});
