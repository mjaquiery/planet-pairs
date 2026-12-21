import { describe, expect, it } from 'vitest';
import { DRAWINGS } from '../src/cartoons';
import { THEME_OBJECTS } from '../src/objects';

describe('cartoons', () => {
  it.each(['space', 'sea', 'birds'] as const)('draws every %s object', (theme) => {
    const missing = THEME_OBJECTS[theme].filter((id) => !DRAWINGS[id]);
    expect(missing).toEqual([]);
  });

  it('has 100 sea creatures, 100 birds and enough space objects for the biggest game', () => {
    expect(THEME_OBJECTS.sea).toHaveLength(100);
    expect(THEME_OBJECTS.birds).toHaveLength(100);
    expect(THEME_OBJECTS.space.length).toBeGreaterThanOrEqual(16);
  });

  it('has no duplicate objects', () => {
    const all = Object.values(THEME_OBJECTS).flat();
    expect(new Set(all).size).toBe(all.length);
  });
});
