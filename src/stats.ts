import type { DeckMode, GameSize } from './game';
import { THEMES, type ThemeId } from './objects';
import type { RunRecord } from './storage';

/** Older records only have wall-clock times; longer than this, the game was left and resumed. */
const MAX_WALL_CLOCK = 30 * 60_000;

export const isComplete = (r: RunRecord): boolean => r.complete !== false;

/** Time spent playing (ms), or null if it isn't known. */
export function playTime(r: RunRecord): number | null {
  if (r.playMs !== undefined) return r.playMs;
  const wall = r.finishedAt - r.startedAt;
  return isComplete(r) && wall >= 0 && wall <= MAX_WALL_CLOCK ? wall : null;
}

export function deckName(theme: ThemeId | undefined, mode: DeckMode): string {
  const { name } = THEMES[theme ?? 'space'] ?? THEMES.space;
  return name + { cartoon: ' cartoons', photo: ' photos', sums: '', letters: '' }[mode];
}

export interface SizeStats {
  size: GameSize;
  games: number;
  finished: number;
  /** Averages over finished games that recorded the figure; null if none did. */
  time: number | null;
  flips: number | null;
  mistakes: number | null;
}

export interface DeckStats {
  name: string;
  games: number;
}

/** How often each place on the board was the first one turned over in a game. */
export interface FirstFlipStats {
  size: GameSize;
  /** The same size is laid out differently on tall and wide screens. */
  cols: number;
  games: number;
  counts: number[];
}

function mean(values: (number | null | undefined)[]): number | null {
  const known = values.filter((v): v is number => typeof v === 'number');
  return known.length ? known.reduce((a, b) => a + b, 0) / known.length : null;
}

function groupBy<K>(records: readonly RunRecord[], key: (r: RunRecord) => K): Map<K, RunRecord[]> {
  const groups = new Map<K, RunRecord[]>();
  for (const r of records) {
    const k = key(r);
    const group = groups.get(k);
    if (group) group.push(r);
    else groups.set(k, [r]);
  }
  return groups;
}

export function statsBySize(records: readonly RunRecord[]): SizeStats[] {
  return [...groupBy(records, (r) => r.size)]
    .sort(([a], [b]) => a - b)
    .map(([size, games]) => {
      const finished = games.filter(isComplete);
      return {
        size,
        games: games.length,
        finished: finished.length,
        time: mean(finished.map(playTime)),
        flips: mean(finished.map((r) => r.flips)),
        mistakes: mean(finished.map((r) => r.mistakes)),
      };
    });
}

export function statsByDeck(records: readonly RunRecord[]): DeckStats[] {
  return [...groupBy(records, (r) => deckName(r.theme, r.mode))]
    .map(([name, games]) => ({ name, games: games.length }))
    .sort((a, b) => b.games - a.games || a.name.localeCompare(b.name));
}

export function firstFlipStats(records: readonly RunRecord[]): FirstFlipStats[] {
  const known = records.filter((r) => r.cols && r.firstFlips?.includes(1));
  return [...groupBy(known, (r) => `${r.size}/${r.cols}`).values()]
    .map((games) => {
      const { size, cols } = games[0];
      const counts = Array<number>(size).fill(0);
      for (const r of games) counts[r.firstFlips!.indexOf(1)]++;
      return { size, cols: cols!, games: games.length, counts };
    })
    .sort((a, b) => a.size - b.size || a.cols - b.cols);
}

export function formatTime(ms: number | null): string {
  if (ms === null) return '–';
  const s = Math.round(ms / 1000);
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  return m < 60 ? `${m}m ${s % 60}s` : `${Math.floor(m / 60)}h ${m % 60}m`;
}

/** An average, to one decimal place at most. */
export function formatCount(n: number | null | undefined): string {
  return n === null || n === undefined ? '–' : String(Math.round(n * 10) / 10);
}
