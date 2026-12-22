import { readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { DRAWINGS } from '../src/cartoons';
import { THEME_OBJECTS } from '../src/objects';

describe('cartoons', () => {
  it.each(['space', 'sea', 'fish', 'birds'] as const)('draws every %s object', (theme) => {
    const missing = THEME_OBJECTS[theme].filter((id) => !DRAWINGS[id]);
    expect(missing).toEqual([]);
  });

  it('has a crayon picture for every drawing (npm run make-crayons)', () => {
    const files = readdirSync('public/crayons').sort();
    expect(files).toEqual(Object.keys(DRAWINGS).map((id) => `${id}.webp`).sort());
  });

  it('has at least 100 sea creatures, 100 birds and enough space objects for the biggest game', () => {
    expect(THEME_OBJECTS.sea.length).toBeGreaterThanOrEqual(100);
    expect(THEME_OBJECTS.birds).toHaveLength(100);
    expect(THEME_OBJECTS.space.length).toBeGreaterThanOrEqual(16);
  });

  it('has no duplicate objects within a theme, or across themes apart from fish', () => {
    for (const ids of Object.values(THEME_OBJECTS)) expect(new Set(ids).size).toBe(ids.length);
    const { fish: _fish, ...rest } = THEME_OBJECTS;
    const all = Object.values(rest).flat();
    expect(new Set(all).size).toBe(all.length);
  });

  it('has a fish deck made only of sea creatures, big enough for the biggest game', () => {
    const sea: readonly string[] = THEME_OBJECTS.sea;
    expect(THEME_OBJECTS.fish.filter((id) => !sea.includes(id))).toEqual([]);
    expect(THEME_OBJECTS.fish.length).toBeGreaterThanOrEqual(60);
  });
});
