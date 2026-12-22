import type { DeckMode } from './game';
import type { ThemeId } from './objects';
import credits from './photo-backs.json';

/** Where a photo deck's back came from, and the part of the photo it shows. */
export interface PhotoBack {
  theme: ThemeId;
  title: string;
  artist: string;
  license: string;
  source: string;
  /** Left, top and height of the 4:5 crop, as percentages of the photo. */
  crop: number[];
}

export const PHOTO_BACKS = credits as PhotoBack[];

/** The picture on the back of a deck's cards, also shown in the deck menu. */
export function backUrl(theme: ThemeId, mode: DeckMode): string {
  return `${import.meta.env.BASE_URL}backs/${theme}-${mode === 'photo' ? 'photo' : 'crayon'}.webp`;
}

export function backImg(theme: ThemeId, mode: DeckMode): string {
  return `<img class="back-pic" src="${backUrl(theme, mode)}" alt="" draggable="false">`;
}
