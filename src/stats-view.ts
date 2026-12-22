import { h, onPress } from './dom';
import {
  deckName,
  firstFlipStats,
  formatCount,
  formatTime,
  isComplete,
  playTime,
  statsByDeck,
  statsBySize,
} from './stats';
import type { RunRecord } from './storage';

/** How many more games each press of "Show more" lists. */
const PAGE = 20;

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

function formatDate(ms: number): string {
  return new Date(ms).toLocaleString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function section(title: string, ...content: (Node | string)[]): HTMLElement {
  return h('section', { class: 'stats-section' }, h('h2', {}, title), ...content);
}

const note = (text: string) => h('p', { class: 'stats-note' }, text);

/** A picture of the board, one cell per place, tinted by `shade` (0–1). */
function boardMap(cols: number, label: string, cells: { text: string; small?: string; shade: number }[]): HTMLElement {
  const grid = h('div', { class: 'board-map', style: `--cols:${cols}`, role: 'group', 'aria-label': label });
  for (const { text, small, shade } of cells) {
    const cell = h('div', { class: 'board-cell', style: `--shade:${Math.round(shade * 60)}%` }, text);
    if (small) cell.append(h('small', {}, small));
    grid.append(cell);
  }
  return grid;
}

/** Averages and counts over every game, then the games themselves. */
export function statsBody(records: RunRecord[], limit: number, open: (r: RunRecord, limit: number) => void): HTMLElement {
  const body = h('div', { class: 'stats-body' });
  if (!records.length) {
    body.append(note('No games yet. Play one and it will show up here.'));
    return body;
  }

  const head = h('tr');
  for (const name of ['Cards', 'Games', 'Finished', 'Time', 'Flips', 'Mistakes']) {
    head.append(h('th', { scope: 'col' }, name));
  }
  const rows = h('tbody');
  for (const s of statsBySize(records)) {
    const row = h('tr', {}, h('th', { scope: 'row' }, String(s.size)));
    for (const value of [
      String(s.games),
      String(s.finished),
      formatTime(s.time),
      formatCount(s.flips),
      formatCount(s.mistakes),
    ]) {
      row.append(h('td', {}, value));
    }
    rows.append(row);
  }
  body.append(
    section(
      'By game size',
      h('table', { class: 'stats-table' }, h('thead', {}, head), rows),
      note(
        'Time, flips and mistakes are averages for finished games. A mistake is turning over a card that has been seen before without finding its pair.',
      ),
    ),
  );

  const decks = statsByDeck(records);
  const bars = h('ul', { class: 'deck-bars' });
  for (const { name, games } of decks) {
    const bar = h('span', { class: 'deck-bar', style: `--share:${(games / decks[0].games) * 100}%` });
    bars.append(h('li', {}, h('span', {}, name), h('span', { class: 'deck-track' }, bar), h('span', {}, String(games))));
  }
  body.append(section('Games with each deck', bars));

  const firsts = firstFlipStats(records);
  if (firsts.length) {
    const maps = h('div', { class: 'board-maps' });
    for (const { size, cols, games, counts } of firsts) {
      const most = Math.max(...counts);
      maps.append(
        h(
          'figure',
          {},
          boardMap(
            cols,
            `${size} cards`,
            counts.map((n) => ({ text: n ? String(n) : '', shade: n / most })),
          ),
          h('figcaption', {}, `${size} cards (${plural(games, 'game')})`),
        ),
      );
    }
    body.append(section('First card turned over', note('How many games began with each place on the board.'), maps));
  }

  const list = h('ul', { class: 'game-list' });
  const more = h('button', { class: 'more-games' }, 'Show more');
  let shown = 0;
  const showUpTo = (count: number) => {
    for (const r of records.slice(shown, count)) list.append(h('li', {}, gameRow(r, () => open(r, shown))));
    shown = count;
    more.hidden = shown >= records.length;
  };
  showUpTo(Math.max(PAGE, limit));
  onPress(more, () => showUpTo(shown + PAGE));
  body.append(section('Games', list, more));
  return body;
}

function gameRow(r: RunRecord, open: () => void): HTMLElement {
  const facts = [
    isComplete(r) ? formatTime(playTime(r)) : 'Not finished',
    plural(r.flips, 'flip'),
    ...(r.mistakes === undefined ? [] : [plural(r.mistakes, 'mistake')]),
  ];
  const row = h(
    'button',
    { class: 'game-row' },
    h('strong', {}, `${r.size} cards · ${deckName(r.theme, r.mode)}${r.hard ? ' · Hard' : ''}`),
    h('span', {}, facts.join(' · ')),
    h('small', {}, formatDate(r.startedAt)),
  );
  onPress(row, open);
  return row;
}

/** Everything recorded about one game. */
export function gameBody(r: RunRecord): HTMLElement {
  const pairs = r.size / 2;
  const facts: [string, string][] = [
    ['Played', formatDate(r.startedAt)],
    ['Finished', isComplete(r) ? 'Yes' : `No, found ${r.objects.length} of ${pairs} pairs`],
    ['Hard mode', r.hard ? 'Yes' : 'No'],
    ['Time playing', formatTime(playTime(r))],
    ['Cards turned over', String(r.flips)],
    ['Mistakes', formatCount(r.mistakes)],
  ];
  const list = h('dl', { class: 'game-facts' });
  for (const [name, value] of facts) list.append(h('div', {}, h('dt', {}, name), h('dd', {}, value)));
  const body = h('div', { class: 'stats-body' }, section(`${r.size} cards · ${deckName(r.theme, r.mode)}`, list));

  const { firstFlips, flipsAt, cols } = r;
  if (firstFlips && flipsAt && cols) {
    const most = Math.max(...flipsAt, 1);
    body.append(
      section(
        'The board',
        note(
          'The big number is the flip that first turned over each place, so 1 is where the game began. Below it, and in the colour, is how many times that place was turned over.',
        ),
        boardMap(
          cols,
          'The board',
          firstFlips.map((first, i) => ({
            text: first ? String(first) : '–',
            small: first ? `×${flipsAt[i]}` : '',
            shade: flipsAt[i] / most,
          })),
        ),
      ),
    );
  } else {
    body.append(note('This game was played before mistakes and card positions were recorded.'));
  }
  return body;
}
