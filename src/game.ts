import { letterPair } from './letters';
import { expressionPair } from './numbers';
import { THEME_OBJECTS, type ObjectId, type ThemeId } from './objects';

/** Pictures as cartoons or photos; numbers as numerals and sums; letters as capital and small. */
export type DeckMode = 'cartoon' | 'photo' | 'sums' | 'letters';

/** The decks each theme offers. */
export function themeModes(theme: ThemeId): DeckMode[] {
  if (theme === 'numbers') return ['sums'];
  if (theme === 'letters') return ['letters'];
  return ['cartoon', 'photo'];
}
/**
 * Sizes whose grids (2×2, 3×2, 4×3, 5×4, 6×5) fill the board next to the
 * panel. Games saved by older versions may have other sizes (8, 24, 32).
 */
export type GameSize = 4 | 6 | 12 | 20 | 30;
export const GAME_SIZES: readonly GameSize[] = [4, 6, 12, 20, 30];

export type CardState = 'down' | 'up' | 'matched';

export interface Card {
  id: string;
  objectId: ObjectId;
  /** What to show: a cartoon id, a photo file name, a sum such as `4×5` or a letter. */
  image: string;
  state: CardState;
}

export interface GameState {
  size: GameSize;
  /** Missing in games saved before themes existed; treat as 'space'. */
  theme: ThemeId;
  mode: DeckMode;
  cards: Card[];
  /** Ids of face-up cards that have not been resolved yet (0–2). */
  flipped: string[];
  /** Objects in the order they were matched. */
  matched: ObjectId[];
  flips: number;
  startedAt: number;
  /** Hard mode: after a mismatch two face-down cards swap places. */
  hard?: boolean;
  /** Missing in games saved before stats were kept. */
  stats?: GameStats;
}

/** What happened during a game, kept for the stats screen. */
export interface GameStats {
  /** Time spent with the game on screen (ms), up to the last flip or pause. */
  playMs: number;
  /** Columns the board was laid out in, to make sense of positions. */
  cols?: number;
  /** By board position: which flip of the game (from 1) first turned it over; 0 for never. */
  firstFlips: number[];
  /** By board position: how many times it was turned over. */
  flipsAt: number[];
  /** By card id: how many times it was turned over. */
  turned: Record<string, number>;
  /** Flips of an already seen card in a turn that didn't make a pair. */
  mistakes: number;
}

export type Rng = () => number;

/** Pictures available per object for photo mode. */
export type PhotoLibrary = Partial<Record<ObjectId, string[]>>;

export function shuffle<T>(items: readonly T[], rng: Rng): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Objects that can be used for the given mode. */
export function playableObjects(theme: ThemeId, mode: DeckMode, photos: PhotoLibrary): ObjectId[] {
  const ids: readonly ObjectId[] = THEME_OBJECTS[theme];
  if (!themeModes(theme).includes(mode)) return [];
  if (mode !== 'photo') return [...ids];
  return ids.filter((id) => (photos[id]?.length ?? 0) >= 2);
}

export function canPlay(theme: ThemeId, mode: DeckMode, size: GameSize, photos: PhotoLibrary): boolean {
  return playableObjects(theme, mode, photos).length >= size / 2;
}

export function createGame(
  size: GameSize,
  theme: ThemeId,
  mode: DeckMode,
  photos: PhotoLibrary,
  rng: Rng = Math.random,
  now: number = Date.now(),
): GameState {
  const pool = playableObjects(theme, mode, photos);
  const pairs = size / 2;
  if (pool.length < pairs) {
    throw new Error(`Not enough ${mode} pictures for ${size} cards`);
  }
  const chosen = shuffle(pool, rng).slice(0, pairs);
  const cards: Card[] = [];
  for (const objectId of chosen) {
    // Photo pairs use two different pictures of the same object,
    // number pairs two different ways of writing the number, and letter
    // pairs the capital and the small letter.
    const images =
      mode === 'photo'
        ? shuffle(photos[objectId]!, rng).slice(0, 2)
        : mode === 'sums'
          ? expressionPair(Number(objectId), rng)
          : mode === 'letters'
            ? letterPair(objectId)
            : [objectId, objectId];
    images.forEach((image, i) => {
      cards.push({ id: `${objectId}-${i}`, objectId, image, state: 'down' });
    });
  }
  return {
    size,
    theme,
    mode,
    cards: shuffle(cards, rng),
    flipped: [],
    matched: [],
    flips: 0,
    startedAt: now,
    stats: {
      playMs: 0,
      firstFlips: Array<number>(size).fill(0),
      flipsAt: Array<number>(size).fill(0),
      turned: {},
      mistakes: 0,
    },
  };
}

export type FlipResult = 'ignored' | 'first' | 'match' | 'mismatch';

/**
 * Turn a card face up. Returns the outcome without resolving a pair;
 * call `settle` once the player has had time to see both cards.
 */
export function flipCard(game: GameState, cardId: string): FlipResult {
  if (game.flipped.length >= 2) return 'ignored';
  const card = game.cards.find((c) => c.id === cardId);
  if (!card || card.state !== 'down') return 'ignored';
  card.state = 'up';
  game.flipped.push(card.id);
  game.flips++;
  const { stats } = game;
  if (stats) {
    const place = game.cards.indexOf(card);
    stats.firstFlips[place] ||= game.flips;
    stats.flipsAt[place]++;
    stats.turned[card.id] = (stats.turned[card.id] ?? 0) + 1;
  }
  if (game.flipped.length === 1) return 'first';
  const [a, b] = game.flipped.map((id) => game.cards.find((c) => c.id === id)!);
  if (a.objectId === b.objectId) return 'match';
  if (stats) stats.mistakes += [a, b].filter((c) => stats.turned[c.id] > 1).length;
  return 'mismatch';
}

/** Resolve the two face-up cards: keep a match, turn a mismatch back down. */
export function settle(game: GameState): ObjectId | null {
  if (game.flipped.length < 2) return null;
  const pair = game.flipped.map((id) => game.cards.find((c) => c.id === id)!);
  game.flipped = [];
  if (pair[0].objectId === pair[1].objectId) {
    pair.forEach((c) => (c.state = 'matched'));
    game.matched.push(pair[0].objectId);
    return pair[0].objectId;
  }
  pair.forEach((c) => (c.state = 'down'));
  return null;
}

export function isWon(game: GameState): boolean {
  return game.cards.every((c) => c.state === 'matched');
}

/** Make a saved game safe to continue: settle anything left mid-turn. */
export function restoreGame(game: GameState): GameState {
  if (game.flipped.length === 2) settle(game);
  for (const c of game.cards) if (c.state === 'up') c.state = 'down';
  game.flipped = [];
  game.theme ??= 'space';
  return game;
}

/**
 * Hard mode: pick two face-down cards (not the ones being looked at) and
 * swap their places on the board. Returns their ids, or null if there
 * aren't two to swap.
 */
export function swapTwoDown(game: GameState, rng: Rng = Math.random): [string, string] | null {
  const down = game.cards
    .map((c, i) => ({ c, i }))
    .filter(({ c }) => c.state === 'down' && !game.flipped.includes(c.id));
  if (down.length < 2) return null;
  const [a, b] = shuffle(down, rng);
  [game.cards[a.i], game.cards[b.i]] = [game.cards[b.i], game.cards[a.i]];
  return [a.c.id, b.c.id];
}

export function cardsForObject(game: GameState, objectId: ObjectId): Card[] {
  return game.cards.filter((c) => c.objectId === objectId);
}
