/**
 * Where the subject is in a photo: left, top, right and bottom as
 * percentages of the photo, and the photo's width / height.
 */
export interface Focus {
  box: [number, number, number, number];
  aspect: number;
}

/** Where to put a photo on a card, as percentages of the card's width and height. */
export interface Frame {
  left: number;
  top: number;
  width: number;
  height: number;
  /** Whether the photo covers the whole card, leaving no bars. */
  covers: boolean;
}

/** Keep the subject this far from the card's edges (fractions of the card). */
const SIDE = 0.03;
const TOP = 0.03;
/** The name is written across the bottom. */
const BOTTOM = 0.15;
/** Don't enlarge a photo more than this beyond filling the card, or it looks blurry. */
const MAX_ZOOM = 2.5;

/**
 * Place a photo on a card (`cardAspect` is height / width) so that the whole
 * subject shows, as large as it will go. Where that leaves the photo smaller
 * than the card (a long fish on a tall card), it's centred with bars.
 */
export function framePhoto({ box, aspect }: Focus, cardAspect: number): Frame {
  const [x0, y0, x1, y1] = box.map((v) => v / 100) as Focus['box'];
  // Work in card widths: the card is 1 × cardAspect, the photo w × w / aspect.
  const cover = Math.max(1, cardAspect * aspect);
  const fit = Math.min(
    (1 - 2 * SIDE) / (x1 - x0),
    ((1 - TOP - BOTTOM) * cardAspect * aspect) / (y1 - y0),
  );
  // The margins are only for looks: give them up if that lets the photo fill
  // the card, and don't shrink a photo that already fits whole.
  const tightest = Math.min(1 / (x1 - x0), (cardAspect * aspect) / (y1 - y0));
  const least = tightest >= cover ? cover : Math.min(1, cardAspect * aspect);
  const w = Math.min(Math.max(fit, least), cover * MAX_ZOOM);
  const h = w / aspect / cardAspect; // now as a fraction of the card's height

  // Aim the subject's middle at `target`, but keep all of it on the card and
  // leave no gap at the photo's edges.
  const place = (size: number, from: number, to: number, target: number) => {
    if (size <= 1) return (1 - size) / 2;
    const aim = target - ((from + to) / 2) * size;
    const onCard = Math.max(-from * size, Math.min(1 - to * size, aim));
    return Math.min(0, Math.max(1 - size, onCard));
  };
  return {
    left: place(w, x0, x1, 0.5) * 100,
    top: place(h, y0, y1, (TOP + 1 - BOTTOM) / 2) * 100,
    width: w * 100,
    height: h * 100,
    covers: w >= 0.999 && h >= 0.999,
  };
}
