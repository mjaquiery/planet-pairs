import { beforeEach, describe, expect, it } from 'vitest';
import { createGame, flipCard, restoreGame, settle, type GameState } from '../src/game';
import { History } from '../src/history';
import { firstFlipStats, formatTime, playTime, statsByDeck, statsBySize } from '../src/stats';
import { Store, type RunRecord } from '../src/storage';

const run = (over: Partial<RunRecord>): RunRecord => ({
  size: 4,
  theme: 'sea',
  mode: 'cartoon',
  objects: [],
  flips: 4,
  startedAt: 0,
  finishedAt: 10_000,
  ...over,
});

/** Turn over cards by position, two to a turn. */
function play(game: GameState, ...places: number[]) {
  for (const i of places) {
    flipCard(game, game.cards[i].id);
    settle(game);
  }
}

/** A 4 card game dealt as A B A B. */
function deal(now = 1): GameState {
  const game = createGame(4, 'sea', 'cartoon', {}, () => 0.5, now);
  const [a] = game.cards;
  const twin = game.cards.find((c) => c !== a && c.objectId === a.objectId)!;
  const [b, c] = game.cards.filter((x) => x !== a && x !== twin);
  game.cards = [a, b, twin, c];
  return game;
}

describe('game stats', () => {
  it('counts only seen cards that miss as mistakes', () => {
    const game = deal();
    play(game, 3, 0); // both new
    expect(game.stats!.mistakes).toBe(0);
    play(game, 3, 2); // 3 seen, 2 new
    expect(game.stats!.mistakes).toBe(1);
    play(game, 3, 0); // both seen
    expect(game.stats!.mistakes).toBe(3);
    play(game, 0, 2, 1, 3); // pairs
    expect(game.stats).toMatchObject({ mistakes: 3, firstFlips: [2, 7 + 2, 4, 1], flipsAt: [3, 1, 2, 4] });
  });
});

describe('recording games', () => {
  beforeEach(() => localStorage.clear());

  it('records a started game as unfinished once another replaces it', async () => {
    const store = new Store(localStorage);
    const untouched = deal(1);
    const started = deal(2);
    store.setCurrent(untouched);
    store.setCurrent(started);
    play(started, 0, 1);
    store.setCurrent(started);
    store.setCurrent(deal(3));
    expect(store.data.history).toHaveLength(1);
    expect(store.data.history[0]).toMatchObject({ startedAt: 2, complete: false, flips: 2 });
  });

  it('knows a game was won if it closed on the last flip', () => {
    const store = new Store(localStorage);
    const game = deal();
    play(game, 0, 2, 1);
    flipCard(game, game.cards[3].id);
    store.setCurrent(game);
    store.recordWin(restoreGame(new Store(localStorage).data.current!));
    expect(store.data.history[0]).toMatchObject({ complete: true, flips: 4, mistakes: 0 });
  });

  it('keeps games in local storage without IndexedDB', async () => {
    const store = new Store(localStorage);
    store.recordWin(deal(1));
    store.recordWin(deal(2));
    const games = await new History(new Store(localStorage), null).all();
    expect(games.map((g) => g.startedAt)).toEqual([2, 1]);
  });
});

describe('summaries', () => {
  it('averages finished games by size, skipping figures older records lack', () => {
    const stats = statsBySize([
      run({ size: 6, flips: 8 }),
      run({ flips: 4 }),
      run({ flips: 8, playMs: 20_000, mistakes: 3 }),
      run({ flips: 100, playMs: 1, mistakes: 50, complete: false }),
    ]);
    expect(stats).toEqual([
      { size: 4, games: 3, finished: 2, time: 15_000, flips: 6, mistakes: 3 },
      { size: 6, games: 1, finished: 1, time: 10_000, flips: 8, mistakes: null },
    ]);
  });

  it('counts games by deck, most played first', () => {
    const decks = statsByDeck([run({}), run({ mode: 'photo' }), run({ mode: 'photo' })]);
    expect(decks).toEqual([
      { name: 'Sea photos', games: 2 },
      { name: 'Sea cartoons', games: 1 },
    ]);
  });

  it('counts where games began, separately for each layout', () => {
    const firsts = firstFlipStats([
      run({ cols: 2, firstFlips: [0, 1, 2, 0] }),
      run({ cols: 2, firstFlips: [3, 1, 2, 4] }),
      run({ cols: 4, firstFlips: [1, 2, 3, 4] }),
      run({}),
    ]);
    expect(firsts).toEqual([
      { size: 4, cols: 2, games: 2, counts: [0, 2, 0, 0] },
      { size: 4, cols: 4, games: 1, counts: [1, 0, 0, 0] },
    ]);
  });

  it('ignores the wall-clock time of old games that were left and resumed', () => {
    expect(playTime(run({ finishedAt: 86_400_000 }))).toBeNull();
  });

  it('formats times', () => {
    expect([null, 59_400, 59_600, 3_700_000].map(formatTime)).toEqual(['–', '59s', '1m 0s', '1h 1m']);
  });
});
