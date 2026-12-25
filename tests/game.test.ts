import { describe, expect, it } from 'vitest';
import {
  canPlay,
  createGame,
  flipCard,
  GAME_SIZES,
  isWon,
  playableObjects,
  restoreGame,
  settle,
  swapTwoDown,
  themeModes,
  type GameState,
  type PhotoLibrary,
} from '../src/game';
import { evaluate } from '../src/numbers';
import { OBJECT_IDS, THEME_IDS, THEME_OBJECTS } from '../src/objects';

function seeded(seed = 1) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

const photos: PhotoLibrary = Object.fromEntries(
  OBJECT_IDS.map((id) => [id, [`${id}-a.jpg`, `${id}-b.jpg`, `${id}-c.jpg`]]),
);

function pairOf(game: GameState, cardId: string) {
  const card = game.cards.find((c) => c.id === cardId)!;
  return game.cards.find((c) => c.objectId === card.objectId && c.id !== cardId)!;
}

describe('createGame', () => {
  it.each(GAME_SIZES)('deals %i cards as pairs of distinct objects', (size) => {
    const game = createGame(size, 'space', 'cartoon', {}, seeded());
    expect(game.cards).toHaveLength(size);
    const counts = new Map<string, number>();
    for (const c of game.cards) counts.set(c.objectId, (counts.get(c.objectId) ?? 0) + 1);
    expect(counts.size).toBe(size / 2);
    expect([...counts.values()].every((n) => n === 2)).toBe(true);
    expect(new Set(game.cards.map((c) => c.id)).size).toBe(size);
    expect(game.cards.every((c) => c.state === 'down')).toBe(true);
  });

  it('uses two different photos of the same object in photo mode', () => {
    const game = createGame(12, 'space', 'photo', photos, seeded(7));
    for (const card of game.cards) {
      const twin = pairOf(game, card.id);
      expect(twin.image).not.toBe(card.image);
      expect(card.image.startsWith(card.objectId)).toBe(true);
    }
  });

  it('only uses objects with at least two photos', () => {
    const sparse: PhotoLibrary = { sun: ['a', 'b'], moon: ['c', 'd'], mars: ['e'] };
    expect(playableObjects('space', 'photo', sparse)).toEqual(['sun', 'moon']);
    expect(canPlay('space', 'photo', 4, sparse)).toBe(true);
    expect(canPlay('space', 'photo', 6, sparse)).toBe(false);
    expect(() => createGame(6, 'space', 'photo', sparse)).toThrow();
  });

  it.each(THEME_IDS)('deals only %s objects for that theme', (theme) => {
    for (const mode of themeModes(theme)) {
      const game = createGame(12, theme, mode, photos, seeded(3));
      expect(game.theme).toBe(theme);
      for (const c of game.cards) expect(THEME_OBJECTS[theme]).toContain(c.objectId);
    }
  });

  it('offers numbers only as sums, and pictures never as sums', () => {
    expect(canPlay('numbers', 'sums', 12, photos)).toBe(true);
    expect(canPlay('numbers', 'cartoon', 4, photos)).toBe(false);
    expect(canPlay('numbers', 'photo', 4, photos)).toBe(false);
    expect(canPlay('space', 'sums', 4, photos)).toBe(false);
  });

  it('deals number pairs as the plain number and a sum that comes to it', () => {
    for (let seed = 1; seed < 200; seed++) {
      const game = createGame(12, 'numbers', 'sums', {}, seeded(seed));
      for (const card of game.cards) {
        expect(evaluate(card.image)).toBe(Number(card.objectId));
        const images = [card.image, pairOf(game, card.id).image];
        expect(images.filter((i) => i === card.objectId)).toHaveLength(1);
      }
    }
  });

  it('deals letter pairs as the capital and the small letter', () => {
    expect(canPlay('letters', 'letters', 30, {})).toBe(true);
    expect(canPlay('letters', 'cartoon', 4, photos)).toBe(false);
    expect(canPlay('space', 'letters', 4, photos)).toBe(false);
    for (let seed = 1; seed < 50; seed++) {
      const game = createGame(30, 'letters', 'letters', {}, seeded(seed));
      for (const card of game.cards) {
        const images = [card.image, pairOf(game, card.id).image].sort();
        expect(images).toEqual([card.objectId.toUpperCase(), card.objectId]);
      }
    }
  });

  it('shuffles differently with different seeds', () => {
    const a = createGame(12, 'space', 'cartoon', {}, seeded(1)).cards.map((c) => c.id);
    const b = createGame(12, 'space', 'cartoon', {}, seeded(99)).cards.map((c) => c.id);
    expect(a).not.toEqual(b);
  });
});

describe('turns', () => {
  it('keeps a matching pair', () => {
    const game = createGame(4, 'space', 'cartoon', {}, seeded());
    const first = game.cards[0];
    expect(flipCard(game, first.id)).toBe('first');
    expect(flipCard(game, pairOf(game, first.id).id)).toBe('match');
    expect(settle(game)).toBe(first.objectId);
    expect(game.matched).toEqual([first.objectId]);
    expect(game.cards.filter((c) => c.state === 'matched')).toHaveLength(2);
  });

  it('turns a mismatch back face down', () => {
    const game = createGame(4, 'space', 'cartoon', {}, seeded());
    const first = game.cards[0];
    const other = game.cards.find((c) => c.objectId !== first.objectId)!;
    flipCard(game, first.id);
    expect(flipCard(game, other.id)).toBe('mismatch');
    expect(settle(game)).toBeNull();
    expect(game.cards.every((c) => c.state === 'down')).toBe(true);
    expect(game.flips).toBe(2);
  });

  it('ignores taps on face-up cards and a third card', () => {
    const game = createGame(6, 'space', 'cartoon', {}, seeded());
    const [a, b, c] = game.cards;
    flipCard(game, a.id);
    expect(flipCard(game, a.id)).toBe('ignored');
    flipCard(game, b.id);
    expect(flipCard(game, c.id)).toBe('ignored');
    expect(game.flips).toBe(2);
  });

  it('is won once every pair is matched', () => {
    const game = createGame(6, 'space', 'cartoon', {}, seeded());
    while (!isWon(game)) {
      const card = game.cards.find((c) => c.state === 'down')!;
      flipCard(game, card.id);
      flipCard(game, pairOf(game, card.id).id);
      settle(game);
    }
    expect(game.matched).toHaveLength(3);
  });
});

describe('restoreGame', () => {
  it('settles a half-finished turn so play can resume', () => {
    const game = createGame(4, 'space', 'cartoon', {}, seeded());
    const first = game.cards[0];
    flipCard(game, first.id);
    flipCard(game, pairOf(game, first.id).id);
    const restored = restoreGame(JSON.parse(JSON.stringify(game)));
    expect(restored.flipped).toEqual([]);
    expect(restored.matched).toEqual([first.objectId]);

    const single = createGame(4, 'space', 'cartoon', {}, seeded());
    flipCard(single, single.cards[0].id);
    expect(restoreGame(single).cards.every((c) => c.state === 'down')).toBe(true);
  });
});

describe('swapTwoDown (hard mode)', () => {
  it('swaps two face-down cards, never the ones being looked at', () => {
    for (let seed = 1; seed < 100; seed++) {
      const game = createGame(12, 'sea', 'cartoon', {}, seeded(seed));
      const [a, b] = game.cards;
      flipCard(game, a.id);
      flipCard(game, b.objectId === a.objectId ? game.cards[2].id : b.id);
      const before = game.cards.map((c) => c.id);
      const swapped = swapTwoDown(game, seeded(seed + 1))!;
      expect(swapped).toHaveLength(2);
      for (const id of swapped) {
        expect(game.flipped).not.toContain(id);
        expect(game.cards.find((c) => c.id === id)!.state).toBe('down');
      }
      const after = game.cards.map((c) => c.id);
      expect(after.indexOf(swapped[0])).toBe(before.indexOf(swapped[1]));
      expect(after.indexOf(swapped[1])).toBe(before.indexOf(swapped[0]));
      expect(after.filter((id, i) => id !== before[i])).toHaveLength(2);
    }
  });

  it('does nothing when fewer than two face-down cards are left', () => {
    const game = createGame(4, 'space', 'cartoon', {}, seeded());
    const [a] = game.cards;
    flipCard(game, a.id);
    flipCard(game, pairOf(game, a.id).id);
    settle(game);
    const [c, d] = game.cards.filter((x) => x.state === 'down');
    flipCard(game, c.id);
    flipCard(game, d.id);
    expect(swapTwoDown(game)).toBeNull();
  });
});
