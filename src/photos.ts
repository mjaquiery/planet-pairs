import manifest from './photos.json';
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

/**
 * The same photo hosted on Wikimedia Commons (a 640px copy, like the bundled
 * one), or null if the file isn't one of ours.
 */
export function remotePhotoUrl(file: string): string | null {
  const source = SOURCES.get(file);
  const name = source?.split('/wiki/')[1]?.replace(/^File:/, '');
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
