import { backImg, backUrl, PHOTO_BACKS } from './backs';
import { crayonImg } from './crayons';
import { fitText, h, html, onPress, onTap, reducedMotion, wait } from './dom';
import {
  canPlay,
  cardsForObject,
  createGame,
  flipCard,
  GAME_SIZES,
  isWon,
  restoreGame,
  settle,
  swapTwoDown,
  themeModes,
  type Card,
  type DeckMode,
  type GameSize,
  type GameState,
} from './game';
import { History } from './history';
import { ICONS } from './icons';
import { fitGrid, gameLayout } from './layout';
import { LETTER_FONT, letterSvg } from './letters';
import { numberSvg } from './numbers';
import { OBJECTS, THEME_IDS, THEMES, type ObjectId, type ThemeId } from './objects';
import { framePhoto } from './framing';
import { PHOTO_LIBRARY, PHOTOS, photoFocus, photoUrl } from './photos';
import { Sound } from './sound';
import { gameBody, statsBody } from './stats-view';
import { Store, type RunRecord } from './storage';

/** Timings (ms). Slow and calm on purpose. */
const T = {
  splash: 2400,
  flip: 650,
  lookAtMatch: 450,
  lookAtMismatch: 1400,
  celebrate: 600,
  fly: 950,
  swap: 1000,
  winButtons: 3600,
};

const CARD_ASPECT = 1.25;

export class App {
  private readonly store = new Store();
  private readonly history = new History(this.store);
  private readonly sound = new Sound(this.store.data.settings.muted);
  private screen: HTMLElement | null = null;
  private game: GameView | null = null;
  private wantFullscreen = false;

  constructor(private readonly root: HTMLElement) {
    // Audio and fullscreen can only start from a user gesture; on iOS a
    // touch only counts once it ends.
    for (const type of ['pointerdown', 'pointerup', 'touchend']) {
      window.addEventListener(type, () => this.sound.unlock(), { capture: true });
    }
    window.addEventListener(
      'pointerup',
      () => {
        if (this.wantFullscreen) requestFullscreen();
        this.wantFullscreen = false;
      },
      { capture: true },
    );
    window.addEventListener('resize', () => this.game?.layout());
  }

  start(): void {
    this.store.onRecord = () => void this.history.flush();
    void this.history.flush();
    this.showSplash();
  }

  private show(el: HTMLElement): void {
    const old = this.screen;
    this.screen = el;
    el.classList.add('screen', 'entering');
    this.root.append(el);
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('entering')));
    if (el.classList.contains('menu') && !el.classList.contains('credits')) this.scrollCue(el);
    if (old) {
      old.classList.add('leaving');
      setTimeout(() => old.remove(), 500);
    }
  }

  /**
   * Menus scroll when they don't fit (small phones). While more lies below,
   * the bottom edge fades and a bouncing arrow shows; tapping it scrolls.
   */
  private scrollCue(menu: HTMLElement): void {
    const arrow = h('button', { class: 'scroll-cue-btn', 'aria-label': 'Scroll down' });
    arrow.innerHTML = ICONS.down;
    onPress(arrow, () => menu.scrollBy({ top: menu.clientHeight * 0.7, behavior: 'smooth' }));
    menu.append(h('div', { class: 'scroll-cue' }, arrow));
    const update = () =>
      menu.classList.toggle('more-below', menu.scrollTop + menu.clientHeight < menu.scrollHeight - 8);
    menu.addEventListener('scroll', update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(menu);
    for (const child of menu.children) ro.observe(child);
    update();
  }

  private showSplash(): void {
    const orbit = (id: ObjectId, r: number, dur: number, size: number) => `
      <div class="orbit" style="--r:${r}vmin;--dur:${dur}s;--size:${size}vmin">
        <div class="orbiter">${crayonImg(id)}</div>
      </div>`;
    const el = html(`
      <div class="splash">
        <div class="solar">
          ${orbit('earth', 22, 7, 9)}
          ${orbit('saturn', 34, 11, 12)}
          ${orbit('moon', 13, 5, 6)}
          <div class="splash-sun">${crayonImg('sun')}</div>
        </div>
        <h1 class="title">Planet Pairs</h1>
      </div>`);
    this.show(el);
    const ready = Promise.all([wait(T.splash), preloadPhotos()]);
    void ready.then(() => this.showSizeMenu());
  }

  private header(back?: () => void): HTMLElement {
    const bar = h('div', { class: 'topbar' });
    if (back) {
      const b = h('button', { class: 'icon-btn', 'aria-label': 'Back' });
      b.innerHTML = ICONS.back;
      onPress(b, () => {
        this.sound.tap();
        back();
      });
      bar.append(b);
    } else {
      bar.append(h('span'));
    }
    const right = h('div', { class: 'topbar-right' });
    const mute = h('button', { class: 'icon-btn', 'aria-label': 'Sound on or off' });
    const paint = () => (mute.innerHTML = this.sound.muted ? ICONS.soundOff : ICONS.soundOn);
    paint();
    onPress(mute, () => {
      this.sound.muted = !this.sound.muted;
      this.store.setMuted(this.sound.muted);
      paint();
      this.sound.tap();
    });
    right.append(mute);
    if (!back) {
      const stats = h('button', { class: 'icon-btn', 'aria-label': 'Game stats' });
      stats.innerHTML = ICONS.stats;
      onPress(stats, () => {
        this.sound.tap();
        void this.showStats();
      });
      right.append(stats);
      const info = h('button', { class: 'icon-btn', 'aria-label': 'Picture credits' });
      info.innerHTML = ICONS.info;
      onPress(info, () => this.showCredits());
      right.append(info);
    }
    bar.append(right);
    return bar;
  }

  private showSizeMenu(): void {
    this.game?.destroy();
    this.game = null;
    const el = h('div', { class: 'menu' }, this.header());
    el.append(h('h1', { class: 'title small' }, 'Planet Pairs'));
    const choices = h('div', { class: 'choices sizes' });

    // Restoring finishes a turn that was cut short, which may have won the game.
    const saved = this.store.data.current && restoreGame(this.store.data.current);
    if (saved && isWon(saved)) {
      this.store.recordWin(saved);
    } else if (saved) {
      const resume = h('button', { class: 'choice resume', 'aria-label': 'Carry on playing' });
      resume.innerHTML = `<span class="choice-icon play">${ICONS.play}</span><span class="choice-label">Carry on</span>`;
      onPress(resume, () => {
        this.sound.tap();
        this.startGame(saved);
      });
      choices.append(resume);
    }

    for (const size of GAME_SIZES) {
      const btn = h('button', { class: 'choice size', 'aria-label': `${size} cards` });
      const fit = fitGrid(size, 400, 300, 8, CARD_ASPECT);
      const mini = h('span', { class: 'mini-grid', style: `--cols:${fit.cols};--rows:${fit.rows}` });
      for (let i = 0; i < size; i++) mini.append(h('span', { class: 'mini-card' }));
      btn.append(mini, h('span', { class: 'choice-label big-number' }, String(size)));
      onPress(btn, () => {
        this.sound.tap();
        this.showModeMenu(size);
      });
      choices.append(btn);
    }
    el.append(choices, this.hardToggle(), h('div', { class: 'app-version' }, __APP_VERSION__));
    this.show(el);
  }

  /** Hard mode: a mismatch also swaps two face-down cards. */
  private hardToggle(): HTMLElement {
    const input = h('input', { type: 'checkbox', class: 'hard-input' }) as HTMLInputElement;
    input.checked = !!this.store.data.settings.hard;
    input.addEventListener('change', () => {
      this.sound.tap();
      this.store.setHard(input.checked);
    });
    const label = h('label', { class: 'hard-toggle' }, input, h('span', { class: 'hard-box', 'aria-hidden': 'true' }));
    label.append(h('span', { class: 'hard-text' }, 'Hard mode'));
    return label;
  }

  private showModeMenu(size: GameSize): void {
    const el = h('div', { class: 'menu' }, this.header(() => this.showSizeMenu()));
    el.append(h('div', { class: 'menu-spacer' }));
    const choices = h('div', { class: 'choices decks' });
    // Cartoons on the top row, photos below, one column per picture theme;
    // the numbers and letters decks share a column at the end.
    for (const mode of ['cartoon', 'photo', 'sums', 'letters'] as const) {
      for (const theme of THEME_IDS) {
        if (themeModes(theme).includes(mode)) choices.append(this.deckButton(size, theme, mode));
      }
    }
    el.append(choices);
    this.show(el);
  }

  private deckButton(size: GameSize, theme: ThemeId, mode: DeckMode): HTMLElement {
    const { name } = THEMES[theme];
    const ok = canPlay(theme, mode, size, PHOTO_LIBRARY);
    const kind = { cartoon: ' cartoons', photo: ' photos', sums: '', letters: '' }[mode];
    const btn = h('button', {
      class: `choice mode mode-${mode}${ok ? '' : ' disabled'}`,
      'aria-label': `${name}${kind}`,
      'aria-disabled': !ok,
    });
    btn.innerHTML = `<span class="mode-pic">${backImg(theme, mode)}</span><span class="choice-label">${name}</span>`;
    onPress(btn, () => {
      if (!ok) return;
      this.sound.tap();
      const game = createGame(size, theme, mode, PHOTO_LIBRARY);
      game.hard = !!this.store.data.settings.hard;
      this.startGame(game);
    });
    return btn;
  }

  private showCredits(): void {
    const el = h('div', { class: 'menu credits' }, this.header(() => this.showSizeMenu()));
    const body = h('div', { class: 'credits-body' });
    body.append(
      h('h2', {}, 'Pictures'),
      h('p', {}, 'The crayon pictures were drawn for Planet Pairs.'),
      h('p', {}, 'The letters are in Playwrite GB S by TypeTogether, under the SIL Open Font License.'),
    );
    if (PHOTOS.length) {
      const list = h('ul');
      for (const b of PHOTO_BACKS) {
        const li = h('li');
        li.innerHTML = `<img src="${backUrl(b.theme, 'photo')}" alt=""><span><strong>${escapeHtml(
          THEMES[b.theme].name,
        )} card back</strong>: ${escapeHtml(b.title)} (cropped)<br>${escapeHtml(b.artist)} · ${escapeHtml(b.license)}<br><small>${escapeHtml(b.source)}</small></span>`;
        list.append(li);
      }
      for (const p of PHOTOS) {
        const li = h('li');
        li.innerHTML = `<img src="${photoUrl(p.file)}" alt=""><span><strong>${escapeHtml(
          OBJECTS[p.object].name,
        )}</strong>: ${escapeHtml(p.title)}<br>${escapeHtml(p.artist)} · ${escapeHtml(p.license)}<br><small>${escapeHtml(p.source)}</small></span>`;
        list.append(li);
      }
      body.append(list);
    }
    el.append(body);
    this.show(el);
  }

  /** For grown-ups: averages over all games, and a list of them to look into. */
  private async showStats(limit = 0, scrollTop = 0): Promise<void> {
    const el = h('div', { class: 'menu stats' }, this.header(() => this.showSizeMenu()));
    el.append(h('h1', { class: 'title small' }, 'Game stats'));
    const place = h('div', { class: 'stats-body' });
    el.append(place);
    this.show(el);
    const records = await this.history.all();
    place.replaceWith(
      statsBody(records, limit, (r, shown) => {
        // Come back to the same place in the list.
        const top = el.scrollTop;
        this.showGameStats(r, () => void this.showStats(shown, top));
      }),
    );
    el.scrollTop = scrollTop;
  }

  private showGameStats(record: RunRecord, back: () => void): void {
    this.show(h('div', { class: 'menu stats' }, this.header(back), gameBody(record)));
  }

  private startGame(game: GameState): void {
    // Stop the old game's clock before it can be put into the history.
    this.game?.destroy();
    this.store.setCurrent(game);
    this.wantFullscreen = true;
    const view = new GameView(game, this.store, this.sound, {
      home: () => this.showSizeMenu(),
      replay: () => {
        const next = createGame(game.size, game.theme, game.mode, PHOTO_LIBRARY);
        next.hard = game.hard;
        this.startGame(next);
      },
    });
    this.game = view;
    this.show(view.el);
    requestAnimationFrame(() => view.layout());
  }
}

interface GameActions {
  home: () => void;
  replay: () => void;
}

class GameView {
  readonly el: HTMLElement;
  private readonly board: HTMLElement;
  private readonly tray: HTMLElement;
  private readonly viewer: HTMLElement;
  private readonly slots: HTMLElement[] = [];
  private readonly cardEls = new Map<string, HTMLElement>();
  private _busy = false;
  private alive = true;
  /** When the play time was last added up; null while the page is hidden. */
  private clock: number | null = document.hidden ? null : performance.now();

  private get busy(): boolean {
    return this._busy;
  }

  private set busy(value: boolean) {
    this._busy = value;
    this.board.classList.toggle('busy', value);
  }

  constructor(
    private readonly game: GameState,
    private readonly store: Store,
    private readonly sound: Sound,
    private readonly actions: GameActions,
  ) {
    this.el = h('div', { class: `game mode-${game.mode}${game.hard ? ' hard' : ''}` });
    this.board = h('div', { class: 'board' });
    this.tray = h('div', { class: 'tray' });
    // The cards themselves already carry the names for screen readers.
    this.viewer = h('div', { class: 'viewer', 'aria-hidden': 'true' });
    for (let i = 0; i < game.size / 2; i++) {
      const slot = h('div', { class: 'slot' });
      this.slots.push(slot);
      this.tray.append(slot);
    }
    this.board.style.setProperty('--deal-step', `${Math.min(0.05, 0.8 / game.size)}s`);
    game.cards.forEach((card, i) => {
      const el = this.cardEl(card);
      el.style.setProperty('--i', String(i));
      // Board position; hard mode swaps cards by changing this, not the DOM
      // order (moving the element would replay its deal animation).
      el.style.order = String(i);
      this.cardEls.set(card.id, el);
      this.board.append(el);
    });
    game.matched.forEach((id, i) => this.slots[i].append(this.stackEl(id)));
    // The panel shows the tray, covered by the turned cards while they're up.
    const stage = h('div', { class: 'stage' }, this.tray, this.viewer);
    const panel = h('div', { class: 'panel' }, this.homeButton(), stage);
    this.el.append(h('div', { class: 'play-area' }, this.board, panel));
    document.addEventListener('visibilitychange', this.onVisibility);
  }

  destroy(): void {
    if (!this.alive) return;
    this.alive = false;
    document.removeEventListener('visibilitychange', this.onVisibility);
    this.addPlayTime();
    this.store.save();
  }

  /** Time with the page hidden (tablet asleep, another app) isn't playing. */
  private readonly onVisibility = () => {
    this.addPlayTime();
    this.clock = document.hidden ? null : performance.now();
    this.store.save();
  };

  private addPlayTime(): void {
    if (this.clock === null) return;
    const now = performance.now();
    if (this.game.stats) this.game.stats.playMs += now - this.clock;
    this.clock = now;
  }

  /** Size cards and tray slots to fill the screen. */
  layout(): void {
    if (!this.alive) return;
    const { width, height } = contentSize(this.el);
    const { landscape, gap, panel, fit } = gameLayout(this.game.size, width, height, CARD_ASPECT);
    this.el.classList.toggle('landscape', landscape);
    this.el.classList.toggle('portrait', !landscape);
    this.el.style.setProperty('--panel', `${panel}px`);
    this.el.style.setProperty('--play-gap', `${gap}px`);
    this.board.style.setProperty('--cols', String(fit.cols));
    if (this.game.stats && !this.game.flips) this.game.stats.cols = fit.cols;
    this.board.style.setProperty('--gap', `${gap}px`);
    this.board.style.setProperty('--card-w', `${fit.width}px`);

    const t = contentSize(this.tray);
    const tGap = Math.max(6, gap * 0.6);
    // A stack is a card plus its offset twin, so leave a little room.
    const tFit = fitGrid(this.slots.length, t.width, t.height, tGap * 1.6, CARD_ASPECT);
    const slotW = Math.min(tFit.width / 1.12, fit.width * 0.8);
    this.tray.style.setProperty('--cols', String(tFit.cols));
    this.tray.style.setProperty('--gap', `${tGap}px`);
    this.tray.style.setProperty('--slot-w', `${slotW}px`);
    this.fitLabels();
  }

  private homeButton(): HTMLElement {
    // Press and hold so stray toddler taps don't leave the game.
    const btn = h('button', { class: 'hold-home', 'aria-label': 'Hold to go home' });
    btn.innerHTML = `${ICONS.home}<svg class="ring" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21"/></svg>`;
    let timer = 0;
    const cancel = () => {
      clearTimeout(timer);
      btn.classList.remove('holding');
    };
    btn.addEventListener('pointerdown', (e) => {
      if (!e.isPrimary) return;
      e.preventDefault();
      btn.setPointerCapture?.(e.pointerId);
      btn.classList.add('holding');
      timer = window.setTimeout(() => {
        cancel();
        this.sound.tap();
        this.actions.home();
      }, 1000);
    });
    btn.addEventListener('pointerup', cancel);
    btn.addEventListener('pointercancel', cancel);
    btn.addEventListener('click', (e) => {
      if (e.detail === 0) this.actions.home();
    });
    return btn;
  }

  /**
   * A card's face: just the picture. The viewer shows its name, and the
   * whole of a photo, so there it isn't `framed` around its subject.
   */
  private faceEl(card: Pick<Card, 'objectId' | 'image'>, framed = true): HTMLElement {
    const obj = OBJECTS[card.objectId];
    const face = h('div', { class: 'face front' });
    if (this.game.mode === 'sums') {
      face.classList.add('sums');
      face.style.background = obj.colour;
      face.innerHTML = numberSvg(card.image);
      return face;
    }
    if (this.game.mode === 'letters') {
      face.classList.add('letters');
      face.style.background = obj.colour;
      face.innerHTML = letterSvg(card.image);
      return face;
    }
    if (this.game.mode === 'photo') {
      face.classList.add('photo');
      // Planets sit on black space; animal photos look better filling the card.
      if (this.game.theme !== 'space') face.classList.add('fill');
      const img = h('img', { src: photoUrl(card.image), alt: obj.name, draggable: 'false' });
      const focus = framed ? photoFocus(card.image) : null;
      if (focus) {
        // Show the whole subject, not just whatever is in the middle.
        const frame = framePhoto(focus, CARD_ASPECT);
        img.classList.add('framed');
        for (const side of ['left', 'top', 'width', 'height'] as const) img.style[side] = `${frame[side]}%`;
        if (!frame.covers && this.game.theme !== 'space') {
          const blur = h('div', { class: 'photo-blur' });
          blur.style.backgroundImage = `url("${photoUrl(card.image)}")`;
          face.append(blur);
        }
      }
      face.append(img);
    } else {
      face.style.background = obj.colour;
      face.innerHTML = crayonImg(card.objectId);
    }
    return face;
  }

  private cardEl(card: Card): HTMLElement {
    const el = h('button', {
      class: `card ${card.state}`,
      'data-id': card.id,
      'data-object': card.objectId,
      'aria-label': 'Card',
    });
    const back = h('div', { class: 'face back' });
    back.innerHTML = backImg(this.game.theme, this.game.mode);
    el.append(h('div', { class: 'card-inner' }, back, this.faceEl(card)));
    onTap(el, () => void this.tapCard(card.id));
    return el;
  }

  private stackEl(objectId: ObjectId): HTMLElement {
    const stack = h('div', { class: 'stack', 'data-object': objectId });
    for (const card of cardsForObject(this.game, objectId)) {
      stack.append(h('div', { class: 'stack-card', 'data-card': card.id }, this.faceEl(card)));
    }
    return stack;
  }

  /**
   * Show a turned card large in the panel: the first of a turn at the top
   * (left in portrait), the second below it (right in portrait).
   */
  private showInViewer(card: Card, place: 'first' | 'second'): void {
    const obj = OBJECTS[card.objectId];
    // A number card's picture is its text; showAnswer adds to a matched sum.
    const text = this.game.mode === 'sums' ? '' : obj.name;
    const face = this.faceEl(card, false);
    face.classList.remove('face', 'front');
    face.classList.add('view-face');
    // A letter speaks for itself, so it gets the whole view.
    if (this.game.mode !== 'letters') {
      face.append(h('div', { class: 'view-label' }, h('span', { class: 'view-text' }, text)));
    }
    this.viewer.append(h('div', { class: `view ${place}`, 'data-card': card.id }, face));
    this.tray.classList.add('dimmed');
    this.fitLabels();
  }

  /** Write the answer under the sum of a matched number pair. */
  private showAnswer(pair: Card[]): void {
    for (const card of pair) {
      if (card.image === card.objectId) continue;
      const text = this.viewer.querySelector(`[data-card="${card.id}"]:not(.leaving) .view-text`);
      if (text) text.textContent = `= ${OBJECTS[card.objectId].name}`;
    }
    this.fitLabels();
  }

  private clearViewer(): void {
    this.tray.classList.remove('dimmed');
    for (const view of this.viewer.children) {
      view.classList.add('leaving');
      setTimeout(() => view.remove(), 300);
    }
  }

  /** Names are small, so the picture gets the room; smaller still if they don't fit. */
  private fitLabels(): void {
    for (const text of this.viewer.querySelectorAll<HTMLElement>('.view-text')) {
      fitText(text, text.parentElement!, 24);
    }
  }

  private setState(card: Card): void {
    const el = this.cardEls.get(card.id)!;
    el.classList.remove('down', 'up', 'matched');
    el.classList.add(card.state);
    const isText = this.game.mode === 'sums' || this.game.mode === 'letters';
    const name = isText ? card.image : OBJECTS[card.objectId].name;
    el.setAttribute('aria-label', card.state === 'down' ? 'Card' : name);
  }

  private async tapCard(id: string): Promise<void> {
    if (this.busy || !this.alive) return;
    const result = flipCard(this.game, id);
    if (result === 'ignored') return;
    const card = this.game.cards.find((c) => c.id === id)!;
    this.addPlayTime();
    this.setState(card);
    this.sound.flip();
    this.store.setCurrent(this.game);
    this.showInViewer(card, result === 'first' ? 'first' : 'second');
    if (result === 'first') return;

    this.busy = true;
    const pair = this.game.flipped.map((fid) => this.game.cards.find((c) => c.id === fid)!);
    if (result === 'match') {
      if (this.game.mode === 'sums') this.showAnswer(pair);
      await wait(T.flip + T.lookAtMatch);
      if (!this.alive) return;
      this.sound.match();
      pair.forEach((c) => this.cardEls.get(c.id)!.classList.add('celebrate'));
      await wait(T.celebrate);
      if (!this.alive) return;
      const objectId = settle(this.game)!;
      pair.forEach((c) => this.setState(c));
      this.sound.say(OBJECTS[objectId].name);
      const won = isWon(this.game);
      if (won) this.store.recordWin(this.game);
      else this.store.setCurrent(this.game);
      this.clearViewer();
      await this.flyToTray(pair, objectId);
      if (!this.alive) return;
      if (won) await this.celebrateWin();
    } else {
      await wait(T.flip + T.lookAtMismatch);
      if (!this.alive) return;
      this.sound.mismatch();
      if (this.game.hard) {
        const swapped = swapTwoDown(this.game);
        if (swapped) {
          this.store.setCurrent(this.game);
          await this.animateSwap(swapped);
          if (!this.alive) return;
        }
      }
      settle(this.game);
      this.clearViewer();
      pair.forEach((c) => this.setState(c));
      this.store.setCurrent(this.game);
      await wait(T.flip);
    }
    this.busy = false;
  }

  /** Slide two cards into each other's places (they already swapped in the game). */
  private async animateSwap(ids: [string, string]): Promise<void> {
    const els = ids.map((id) => this.cardEls.get(id)!);
    const before = els.map((el) => el.getBoundingClientRect());
    for (const el of els) {
      el.style.order = String(this.game.cards.findIndex((c) => c.id === el.dataset.id));
    }
    this.sound.flip();
    const anims = els.map((el, i) => {
      const after = el.getBoundingClientRect();
      const dx = before[i].left - after.left;
      const dy = before[i].top - after.top;
      // One card arcs over the other, so they don't pass through each other.
      const lift = i ? -1 : 1;
      const len = Math.hypot(dx, dy) || 1;
      const px = (-dy / len) * after.width * 0.35 * lift;
      const py = (dx / len) * after.width * 0.35 * lift;
      el.classList.add('swapping');
      if (i === 0) el.classList.add('swapping-top');
      const anim = el.animate(
        [
          { transform: `translate(${dx}px, ${dy}px)` },
          { transform: `translate(${dx * 0.85}px, ${dy * 0.85}px) scale(1.12)`, offset: 0.12 },
          { transform: `translate(${dx / 2 + px}px, ${dy / 2 + py}px) scale(1.18) rotate(${lift * 6}deg)`, offset: 0.5 },
          { transform: 'translate(0, 0) scale(1.12)', offset: 0.88 },
          { transform: 'translate(0, 0) scale(1)' },
        ],
        { duration: reducedMotion() ? 1 : T.swap, easing: 'ease-in-out' },
      );
      return anim.finished.finally(() => el.classList.remove('swapping', 'swapping-top'));
    });
    await Promise.all(anims);
  }

  /**
   * Fly a matched pair into its tray slot. The tray cards themselves make
   * the flight (scaled up over the board at first, then shrinking into
   * place), so what lands is exactly what stays; a copy of each board card
   * rides on top for the first part of the trip and fades out, hiding the
   * change from the board card's look to the tray card's.
   */
  private async flyToTray(pair: Card[], objectId: ObjectId): Promise<void> {
    const slot = this.slots[this.game.matched.length - 1];
    const stack = this.stackEl(objectId);
    stack.classList.add('arriving');
    slot.append(stack);
    const duration = reducedMotion() ? 1 : T.fly;
    const easing = 'cubic-bezier(.45,.05,.35,1)';

    const flights = pair.map((card, i) => {
      const el = this.cardEls.get(card.id)!;
      const tray = stack.querySelector<HTMLElement>(`[data-card="${card.id}"]`)!;
      const from = el.getBoundingClientRect();
      // The tray card's own box without its resting tilt.
      const rest = getComputedStyle(tray).transform;
      tray.style.transform = 'none';
      const base = tray.getBoundingClientRect();
      tray.style.transform = '';
      const end = restingPose(rest, base);

      const fromBox: Pose = { x: from.left + from.width / 2, y: from.top + from.height / 2, w: from.width, r: 0 };
      const s = end.w / from.width;
      const mid: Pose = {
        x: fromBox.x + (end.x - fromBox.x) * 0.45,
        y: fromBox.y + (end.y - fromBox.y) * 0.45 - from.height * 0.35,
        w: from.width * ((1 + s) / 2 + 0.15),
        r: i ? 8 : -8,
      };
      const path = [fromBox, mid, end];
      const offsets = [0, 0.45, 1];
      const timing = { duration, delay: i * 120, easing, fill: 'both' as const };

      const trayAnim = tray.animate(
        path.map((p, k) => ({ transform: poseTransform(p, base), offset: offsets[k] })),
        timing,
      );

      // A card-sized box, so the face's percentage padding is of the card,
      // not of the whole screen.
      const ghost = h('div', { class: 'flying-card' }, this.faceEl(card));
      Object.assign(ghost.style, {
        left: `${from.left}px`,
        top: `${from.top}px`,
        width: `${from.width}px`,
        height: `${from.height}px`,
      });
      ghost.style.setProperty('--card-w', `${from.width}px`);
      document.body.append(ghost);
      el.classList.remove('celebrate');
      el.classList.add('gone');
      const ghostAnim = ghost.animate(
        path.map((p, k) => ({
          transform: poseTransform(p, from),
          opacity: k === 0 ? 1 : 0,
          offset: offsets[k],
        })),
        timing,
      );
      void ghostAnim.finished.finally(() => ghost.remove());
      return trayAnim.finished.then(() => trayAnim.cancel());
    });
    await Promise.all(flights);
    stack.classList.remove('arriving');
    stack.classList.add('landed');
  }

  private async celebrateWin(): Promise<void> {
    await wait(500);
    if (!this.alive) return;
    this.sound.win();
    this.sound.say('Well done!');
    const overlay = h('div', { class: 'win' });
    const stars = h('div', { class: 'stars' });
    for (let i = 0; i < 28; i++) {
      const s = h('span', {
        class: 'falling-star',
        style: `--x:${Math.random() * 100}vw;--d:${2.5 + Math.random() * 2.5}s;--delay:${Math.random() * 2}s;--hue:${Math.floor(Math.random() * 360)}`,
      });
      s.innerHTML = ICONS.star;
      stars.append(s);
    }
    // Fit every pair on screen above the buttons, leaving room to dance.
    const count = this.game.matched.length;
    const gap = Math.min(innerWidth, innerHeight) * 0.05;
    const fit = fitGrid(count, innerWidth * 0.9, innerHeight * 0.6, gap * 1.4, CARD_ASPECT);
    const slotW = Math.min(fit.width * 0.8, Math.max(70, Math.min(160, Math.min(innerWidth, innerHeight) * 0.15)));
    const dancers = h('div', {
      class: 'dancers',
      style: `--cols:${fit.cols};--slot-w:${slotW}px;--gap:${gap}px`,
    });
    this.game.matched.forEach((id, i) => {
      const d = h('div', { class: 'dancer', style: `--i:${i}` }, this.stackEl(id));
      dancers.append(d);
    });
    const buttons = h('div', { class: 'win-buttons' });
    const again = h('button', { class: 'big-btn again', 'aria-label': 'Play again' });
    again.innerHTML = ICONS.replay;
    const home = h('button', { class: 'big-btn home', 'aria-label': 'Main menu' });
    home.innerHTML = ICONS.home;
    onPress(again, () => {
      this.sound.tap();
      this.actions.replay();
    });
    onPress(home, () => {
      this.sound.tap();
      this.actions.home();
    });
    buttons.append(again, home);
    overlay.append(stars, dancers, buttons);
    this.el.append(overlay);
    this.tray.classList.add('emptied');
    await wait(T.winButtons);
    if (this.alive) buttons.classList.add('shown');
  }
}

/** Where a card sits on screen: centre, width and tilt (deg). */
interface Pose {
  x: number;
  y: number;
  w: number;
  r: number;
}

/** The transform that puts an element whose untransformed box is `box` at `pose` (origin: centre). */
function poseTransform(pose: Pose, box: DOMRect): string {
  const dx = pose.x - (box.left + box.width / 2);
  const dy = pose.y - (box.top + box.height / 2);
  return `translate(${dx}px, ${dy}px) scale(${pose.w / box.width}) rotate(${pose.r}deg)`;
}

/** The pose given by a resting CSS transform (a translate and a rotation) on `box`. */
function restingPose(transform: string, box: DOMRect): Pose {
  const m = transform === 'none' ? new DOMMatrix() : new DOMMatrix(transform);
  return {
    x: box.left + box.width / 2 + m.e,
    y: box.top + box.height / 2 + m.f,
    w: box.width,
    r: (Math.atan2(m.b, m.a) * 180) / Math.PI,
  };
}

function preloadPhotos(): Promise<unknown> {
  const backs = THEME_IDS.flatMap((theme) => themeModes(theme).map((mode) => backUrl(theme, mode)));
  // The letters deck's font, so that its first card doesn't start in another.
  const font = document.fonts.load(`100px ${LETTER_FONT}`).catch(() => {});
  const loads = [...backs, ...PHOTOS.map((p) => photoUrl(p.file))].map(
    (src) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = img.onerror = () => resolve();
        img.src = src;
      }),
  );
  // Don't hold the splash forever on a slow first load.
  return Promise.race([Promise.all([font, ...loads]), wait(6000)]);
}

function requestFullscreen(): void {
  const nav = navigator as Navigator & { standalone?: boolean };
  if (nav.standalone || matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches) {
    return;
  }
  const el = document.documentElement as HTMLElement & { webkitRequestFullscreen?: () => void };
  try {
    if (document.fullscreenElement) return;
    if (el.requestFullscreen) void el.requestFullscreen().catch(() => {});
    else el.webkitRequestFullscreen?.();
  } catch {
    // Not supported; play in the browser window.
  }
}

function contentSize(el: HTMLElement): { width: number; height: number } {
  const cs = getComputedStyle(el);
  const px = (v: string) => parseFloat(v) || 0;
  return {
    width: el.clientWidth - px(cs.paddingLeft) - px(cs.paddingRight),
    height: el.clientHeight - px(cs.paddingTop) - px(cs.paddingBottom),
  };
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}
