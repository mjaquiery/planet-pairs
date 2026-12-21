import './styles.css';
import { App } from './app';
import { useRemotePhotoFallback } from './photos';

// Stop pinch-zoom, double-tap zoom and page bounce on iPad.
for (const type of ['gesturestart', 'gesturechange', 'gestureend']) {
  document.addEventListener(type, (e) => e.preventDefault());
}
document.addEventListener(
  'touchmove',
  (e) => {
    // Only menus and the credits list are allowed to scroll.
    if (!(e.target as Element).closest?.('.menu, .credits-body')) e.preventDefault();
  },
  { passive: false },
);
document.addEventListener('contextmenu', (e) => e.preventDefault());

useRemotePhotoFallback();

new App(document.getElementById('app')!).start();

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Offline support is best-effort.
    });
  });
}
