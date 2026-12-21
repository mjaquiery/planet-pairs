// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { PHOTOS, photoUrl, remotePhotoUrl, useRemotePhotoFallback } from '../src/photos';

describe('remote photo fallback', () => {
  const photo = PHOTOS[0];

  it('points each bundled photo at its 640px copy on Commons', () => {
    const name = photo.source.split('/wiki/')[1].replace(/^File:/, '');
    expect(remotePhotoUrl(photo.file)).toBe(`https://commons.wikimedia.org/wiki/Special:FilePath/${name}?width=640`);
    expect(remotePhotoUrl('not-a-photo.jpg')).toBeNull();
  });

  it('swaps a photo that fails to load to Commons, once', () => {
    useRemotePhotoFallback(document);
    const img = document.createElement('img');
    img.src = photoUrl(photo.file);
    document.body.append(img);
    img.dispatchEvent(new Event('error'));
    expect(img.src).toBe(remotePhotoUrl(photo.file));
    img.dispatchEvent(new Event('error'));
    expect(img.src).toBe(remotePhotoUrl(photo.file));

    const other = document.createElement('img');
    other.src = '/icons/icon-192.png';
    document.body.append(other);
    other.dispatchEvent(new Event('error'));
    expect(other.src).toMatch(/icons\/icon-192\.png$/);
  });
});
