import { describe, expect, it } from 'vitest';
import { DRAWINGS } from '../src/cartoons';
import { THEME_OBJECTS } from '../src/objects';

describe('cartoons', () => {
  it.each(['space', 'sea', 'birds'] as const)('draws every %s object', (theme) => {
    const missing = THEME_OBJECTS[theme].filter((id) => !DRAWINGS[id]);
    expect(missing).toEqual([]);
  });

  it('has about 50 sea creatures and 50 birds', () => {
    expect(THEME_OBJECTS.sea.length).toBeGreaterThanOrEqual(45);
    expect(THEME_OBJECTS.birds.length).toBeGreaterThanOrEqual(45);
  });
});
