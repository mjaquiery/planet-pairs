import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { defineConfig } from 'vitest/config';
import { serviceWorker } from './build/service-worker';

/**
 * Shown on the home screen so a new deploy is easy to spot: the package
 * version and the commit it was built from. CI passes the commit in
 * APP_COMMIT (for a pull request, its head rather than GitHub's merge commit).
 */
function appVersion(): string {
  const { version } = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')) as { version: string };
  let commit = process.env.APP_COMMIT?.slice(0, 7);
  if (!commit) {
    try {
      commit = execSync('git rev-parse --short=7 HEAD', {
        cwd: new URL('.', import.meta.url),
        stdio: ['ignore', 'pipe', 'ignore'],
      }).toString().trim();
    } catch {
      commit = 'dev';
    }
  }
  return `v${version} · ${commit}`;
}

export default defineConfig({
  // Relative paths so the same build works at the site root and in stage/.
  base: './',
  plugins: [serviceWorker()],
  define: {
    __APP_VERSION__: JSON.stringify(appVersion()),
  },
  build: {
    target: 'es2020',
    assetsInlineLimit: 0,
  },
  test: {
    include: ['tests/**/*.test.ts'],
    environment: 'jsdom',
  },
});
