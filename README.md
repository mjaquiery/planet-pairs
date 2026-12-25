# Planet Pairs

A gentle card-matching game for toddlers. There are three themes (space,
sea creatures and birds), each with a cartoon deck and a photo deck, plus a
numbers deck and a letters deck. Space has the planets, dwarf planets, a few moons, comets,
nebulae, galaxies and famous spacecraft; the sea and bird themes have
over 100 creatures each, chosen from the ones British children are most
likely to know. A fish theme deals only the fish-shaped sea creatures
(fish, sharks, rays, whales and dolphins). Every game deals a random handful of them. Built to be played full
screen on an iPad, and it works offline once it has loaded.

- Pick **4, 6, 12, 20 or 30** cards, then a deck: space, sea, fish or birds, as
  **cartoons** (top row) or **photos** (bottom row), or **numbers** or **letters**.
- Tap a card to turn it over, then tap another. Each turned card is also
  shown large with its name in the side panel, the first at the top and the
  second below (left and right, under the board, in portrait). A matching
  pair flies to the tray in the same panel; a mismatch turns back over.
- In the photo deck the two cards of a pair are *different* photos of the
  same object, so the match is on the object, not the picture.
- In the numbers deck each pair is a number from 1 to 20 written plainly
  and a sum that makes it, using numbers from 1 to 20 and one of
  + − × ÷, so `20` goes with `10×2`. The sums are made up fresh for every
  game. Additions, subtractions, multiplications and divisions come up
  roughly 6 : 3 : 1 : 1.
- In the letters deck each pair is a capital and its small letter, `G` with
  `g`. They are in school-style handwriting on ruled lines, which show how
  tall each letter is and which ones have tails below the line.
- Each deck has its own card back (stars, waves, fish scales or feathers,
  squared paper for the numbers and handwriting patterns for the letters), which is also its picture in the deck
  menu.
- When every pair is found they dance, then you can play again or go home.

Grown-up details:

- The home screen shows the version and the commit it was built from
  (e.g. `v1.0.0 · 1ee4df0`, bottom right), so a new deploy is easy to spot.
- The home button in a game needs a one-second press and hold, so stray
  taps don't end the game.
- A game in progress is saved in the browser and can be carried on after a
  reload.
- The bar chart button on the home screen shows stats: average time, flips
  and mistakes for each game size, how many games were played with each deck,
  which place on the board gets turned first, and a breakdown of any game. A
  mistake is a flip of an already seen card in a turn that doesn't make a
  pair. Only time with the game on screen counts. A game left unfinished is
  added once another is started. Stats stay on the device, in IndexedDB
  (local storage if that isn't available).
- Object names are spoken on a match using the device's built-in voice.
  The speaker button mutes all sound.
- To install on an iPad: open the site in Safari → Share → **Add to Home
  Screen**. Launching from the home screen runs it full screen and offline.

## Development

```sh
npm install
npm run dev          # local dev server
npm test             # unit tests (Vitest)
npm run build        # type-check and build to dist/
npm run test:e2e     # Playwright smoke tests against the built app
```

Plain TypeScript and CSS with Vite; no runtime dependencies. A small build
plugin (`build/service-worker.ts`) writes a service worker that precaches
every built file for offline play.

### Photos

The photo decks come from Wikimedia Commons (space mostly NASA and ESA;
animals a mix of public domain and Creative Commons).
`scripts/photo-sources.json` lists the Commons files for each object;
an object listed with fewer than two files is topped up from its search
in `scripts/photo-search.json` (skipping anything in
`scripts/photo-rejects.json`), and the picks are written back to the
source list for review;
`npm run fetch-photos` downloads them into `public/photos/` (reusing
photos it already has) and writes the attribution into `src/photos.json`, which the in-app credits screen (ⓘ)
shows. Only public-domain and Creative Commons files are accepted. If a
bundled photo fails to load (and isn't cached), the game shows the same
photo from Commons instead. An
object needs at least two photos to be in a photo deck, so a few creatures
(such as the dodo, and the far-off dwarf planets, which have only been
seen as dots) are in the cartoon deck only, where Commons has no photos
suitable for small children.

`src/photo-focus.json` marks where the subject is in each photo, so that a
card shows all of it (`src/framing.ts`). Each entry is a Commons file name and
`[left, top, right, bottom, aspect]`: the box around the subject as
percentages of the photo, and the photo's width ÷ height. Add an entry when
adding a photo; without one, animal photos are cropped around their middle
and space photos are shown whole.

The **Fetch photos** workflow runs the same script on GitHub whenever the
source list changes on a branch and commits the result back.

### Cartoons

The cartoon artwork (`src/cartoons.ts` and `src/drawings/`) is original SVG drawn for this
project and is covered by the MIT licence with the rest of the code.

The game shows them as crayon drawings, wobbly lines and all.
`npm run make-crayons` colours in every drawing and saves it to
`public/crayons/`; run it after changing a drawing (or
`npm run make-crayons -- robin` for just one) and commit the result.

### Letters

The letters are in [Playwrite GB S](https://github.com/TypeTogether/Playwrite),
based on the handwriting taught in British schools. It is bundled in
`src/fonts/` under the SIL Open Font License (`src/fonts/OFL.txt`), and the
ruled lines in `src/letters.ts` are placed from its measurements.

### Card backs

The crayon backs, and the numbers and letters ones, are drawn in `src/drawings/backs.ts`;
run `npm run make-crayons -- backs` after changing one. The photo backs are
cropped from full-size Commons photos: `src/photo-backs.json` has each one's
credit and `crop` (left, top and height, as percentages of the photo), and
`npm run make-photo-backs` downloads the photos and cuts them out (add theme
names to do just those). Both save to `public/backs/`. Backs show places and
textures, not whole objects, so they aren't mistaken for fronts.

## Deployment

`.github/workflows/deploy.yml` publishes to GitHub Pages via the
`gh-pages` branch:

| Trigger | Published at |
| --- | --- |
| push to `main` | site root, e.g. `https://<owner>.github.io/planet-pairs/` |
| pull request into `main` | `/stage/`, e.g. `https://<owner>.github.io/planet-pairs/stage/` |

Releases keep the `stage/` folder; each pull request run replaces it, so
`/stage/` always shows the most recently updated PR.

One-time setup: **Settings → Pages → Build and deployment → Source: Deploy
from a branch → `gh-pages` / `(root)`**. The branch is created by the
first workflow run.
