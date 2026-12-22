import type { ObjectId } from './objects';

/**
 * The cartoon deck's pictures: the SVG drawings in `cartoons.ts`, coloured
 * in with crayon by `scripts/make-crayons.mjs`. They are saved as images
 * because the crayon filters are too slow to run on a table full of cards.
 */
export function crayonImg(id: ObjectId): string {
  return `<img class="cartoon" src="${import.meta.env.BASE_URL}crayons/${id}.webp" alt="" draggable="false">`;
}
