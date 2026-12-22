import manifest from './photos.json';
import focus from './photo-focus.json';
import type { Focus } from './framing';
import { OBJECT_IDS, type ObjectId } from './objects';
import type { PhotoLibrary } from './game';

export interface PhotoCredit {
  file: string;
  object: ObjectId;
  title: string;
  artist: string;
  license: string;
  source: string;
}

export const PHOTOS: PhotoCredit[] = (manifest.photos as PhotoCredit[]).filter((p) =>
  (OBJECT_IDS as readonly string[]).includes(p.object),
);

export const PHOTO_LIBRARY: PhotoLibrary = {};
for (const p of PHOTOS) (PHOTO_LIBRARY[p.object] ??= []).push(p.file);

export function photoUrl(file: string): string {
  return `${import.meta.env.BASE_URL}photos/${file}`;
}

const SOURCES = new Map(PHOTOS.map((p) => [p.file, p.source]));

/** The Commons file name in a photo's source link, still URL-encoded. */
const commonsName = (source?: string) => source?.split('/wiki/')[1]?.replace(/^File:/, '');

/** Where the subject is in a photo, if it has been marked in photo-focus.json. */
export function photoFocus(file: string): Focus | null {
  const name = commonsName(SOURCES.get(file));
  const entry = name && (focus as Record<string, number[]>)[decodeURIComponent(name)];
  if (!entry) return null;
  const [x0, y0, x1, y1, aspect] = entry as [number, number, number, number, number];
  return { box: [x0, y0, x1, y1], aspect };
}

/**
 * The same photo hosted on Wikimedia Commons (a 640px copy, like the bundled
 * one), or null if the file isn't one of ours.
 */
export function remotePhotoUrl(file: string): string | null {
  const name = commonsName(SOURCES.get(file));
  return name ? `https://commons.wikimedia.org/wiki/Special:FilePath/${name}?width=640` : null;
}

/**
 * If a bundled photo fails to load (say a download was cut short and it
 * isn't cached), show the Commons copy instead. One listener covers every
 * photo on the page; each image falls back once.
 */
export function useRemotePhotoFallback(doc: Document = document): void {
  const prefix = new URL(photoUrl(''), doc.baseURI).pathname;
  doc.addEventListener(
    'error',
    (e) => {
      const img = e.target;
      if (!(img instanceof HTMLImageElement) || img.dataset.fallback) return;
      const path = new URL(img.src, doc.baseURI).pathname;
      if (!path.startsWith(prefix)) return;
      const remote = remotePhotoUrl(decodeURIComponent(path.slice(prefix.length)));
      if (!remote) return;
      img.dataset.fallback = '1';
      img.src = remote;
    },
    true, // error events don't bubble, so listen on the way down
  );
}
