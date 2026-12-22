import { readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { backUrl, PHOTO_BACKS } from '../src/backs';
import { themeModes } from '../src/game';
import { THEME_IDS } from '../src/objects';

const DECKS = THEME_IDS.flatMap((theme) => themeModes(theme).map((mode) => ({ theme, mode })));

describe('card backs', () => {
  it('has a different picture for every deck, and no spares', () => {
    const used = DECKS.map(({ theme, mode }) => backUrl(theme, mode).split('/').pop()!);
    expect(new Set(used).size).toBe(DECKS.length);
    expect(readdirSync('public/backs').sort()).toEqual(used.sort());
  });

  it('credits every photo back', () => {
    const photoDecks = DECKS.filter((d) => d.mode === 'photo').map((d) => d.theme);
    expect(PHOTO_BACKS.map((b) => b.theme).sort()).toEqual(photoDecks.sort());
    for (const b of PHOTO_BACKS) {
      expect(b.license).toMatch(/^(public domain|cc)/i);
      expect(b.artist && b.title && b.source).toBeTruthy();
    }
  });
});
