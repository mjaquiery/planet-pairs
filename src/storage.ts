import { isWon, type DeckMode, type GameSize, type GameState } from './game';
import type { ObjectId, ThemeId } from './objects';

const KEY = 'planet-pairs:v1';
/** Only reached when games can't be moved to IndexedDB (see history.ts). */
const MAX_HISTORY = 1000;

export interface RunRecord {
  size: GameSize;
  theme: ThemeId;
  mode: DeckMode;
  /** Missing in records from before hard mode existed. */
  hard?: boolean;
  objects: ObjectId[];
  flips: number;
  startedAt: number;
  /** When it was won, or for an unfinished game, replaced by another. */
  finishedAt: number;
  /** False if the game was given up. Missing (so true) in older records. */
  complete?: boolean;
  // The rest is copied from GameStats, and missing in older records.
  playMs?: number;
  cols?: number;
  firstFlips?: number[];
  flipsAt?: number[];
  mistakes?: number;
}

export interface SavedData {
  version: 1;
  settings: { muted: boolean; hard?: boolean };
  /** A game in progress, kept so play can resume after a reload. */
  current: GameState | null;
  /** Games not (yet) moved to IndexedDB. */
  history: RunRecord[];
}

export function emptyData(): SavedData {
  return { version: 1, settings: { muted: false }, current: null, history: [] };
}

function isSavedData(value: unknown): value is SavedData {
  const v = value as SavedData;
  return (
    !!v &&
    v.version === 1 &&
    typeof v.settings === 'object' &&
    Array.isArray(v.history) &&
    (v.current === null || Array.isArray(v.current?.cards))
  );
}

export class Store {
  data: SavedData;
  /** Called when a game is added to the history. */
  onRecord: (() => void) | null = null;

  constructor(private readonly storage: Storage | null = safeLocalStorage()) {
    this.data = this.load();
  }

  private load(): SavedData {
    try {
      const raw = this.storage?.getItem(KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (isSavedData(parsed)) return parsed;
      }
    } catch {
      // Unreadable or blocked storage: start fresh.
    }
    return emptyData();
  }

  save(): void {
    try {
      this.storage?.setItem(KEY, JSON.stringify(this.data));
    } catch {
      // Storage full or unavailable; the game still works without it.
    }
  }

  /** Save the game being played. A different, started game it replaces goes into the history. */
  setCurrent(game: GameState): void {
    const old = this.data.current;
    if (old && old.startedAt !== game.startedAt && old.flips > 0) this.record(old);
    this.data.current = game;
    this.save();
  }

  recordWin(game: GameState, now: number = Date.now()): void {
    this.data.current = null;
    this.record(game, now);
  }

  /** Drop games that have been saved elsewhere. */
  forget(records: readonly RunRecord[]): void {
    this.data.history = this.data.history.filter((r) => !records.includes(r));
    this.save();
  }

  private record(game: GameState, now: number = Date.now()): void {
    const { stats } = game;
    this.data.history.push({
      size: game.size,
      theme: game.theme,
      mode: game.mode,
      hard: !!game.hard,
      objects: [...game.matched],
      flips: game.flips,
      startedAt: game.startedAt,
      finishedAt: now,
      complete: isWon(game),
      ...(stats && {
        playMs: Math.round(stats.playMs),
        cols: stats.cols,
        firstFlips: [...stats.firstFlips],
        flipsAt: [...stats.flipsAt],
        mistakes: stats.mistakes,
      }),
    });
    if (this.data.history.length > MAX_HISTORY) {
      this.data.history.splice(0, this.data.history.length - MAX_HISTORY);
    }
    this.save();
    this.onRecord?.();
  }

  setHard(hard: boolean): void {
    this.data.settings.hard = hard;
    this.save();
  }

  setMuted(muted: boolean): void {
    this.data.settings.muted = muted;
    this.save();
  }
}

function safeLocalStorage(): Storage | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch {
    return null;
  }
}
