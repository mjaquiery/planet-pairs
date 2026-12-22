import type { RunRecord, Store } from './storage';

const DB_NAME = 'planet-pairs';
const GAMES = 'games';
/** Some browsers never answer an open request; don't wait for them forever. */
const TIMEOUT = 4000;

/**
 * The record of every game played. Games are written to local storage first,
 * which is immediate, then moved to IndexedDB, which has room for all of them
 * and which the browser can be asked not to clear. Where IndexedDB isn't
 * available they stay in local storage.
 */
export class History {
  constructor(
    private readonly store: Store,
    private readonly idb: IDBFactory | null = safeIndexedDB(),
  ) {}

  /** Move finished-with games out of local storage. Safe to repeat. */
  async flush(): Promise<void> {
    const waiting = this.store.data.history.filter((r) => Number.isFinite(r.startedAt));
    if (!waiting.length) return;
    try {
      await this.transact('readwrite', (games) => {
        // The start time is the key, so moving a game twice doesn't duplicate it.
        for (const r of waiting) games.put(r);
      });
    } catch {
      return; // They stay in local storage.
    }
    this.store.forget(waiting);
    void askToPersist();
  }

  /** Every recorded game, newest first. */
  async all(): Promise<RunRecord[]> {
    await this.flush();
    let saved: RunRecord[] = [];
    try {
      saved = (await this.transact('readonly', (games) => games.getAll())) as RunRecord[];
    } catch {
      // Only local storage to go on.
    }
    const byStart = new Map([...saved, ...this.store.data.history].map((r) => [r.startedAt, r]));
    return [...byStart.values()].sort((a, b) => b.startedAt - a.startedAt);
  }

  private transact(
    mode: IDBTransactionMode,
    run: (games: IDBObjectStore) => IDBRequest | void,
  ): Promise<unknown> {
    return new Promise((resolve, reject) => {
      if (!this.idb) throw new Error('No IndexedDB');
      setTimeout(() => reject(new Error('IndexedDB timed out')), TIMEOUT);
      const open = this.idb.open(DB_NAME, 1);
      open.onupgradeneeded = () => open.result.createObjectStore(GAMES, { keyPath: 'startedAt' });
      open.onerror = () => reject(open.error);
      open.onsuccess = () => {
        // Opened afresh each time: iOS drops connections held in the background.
        const db = open.result;
        try {
          const tx = db.transaction(GAMES, mode);
          const request = run(tx.objectStore(GAMES));
          tx.oncomplete = () => {
            db.close();
            resolve(request?.result);
          };
          tx.onabort = () => {
            db.close();
            reject(tx.error);
          };
        } catch (e) {
          db.close();
          reject(e);
        }
      };
    });
  }
}

/** Ask the browser not to clear our data when it runs short of space. */
async function askToPersist(): Promise<void> {
  try {
    if (!(await navigator.storage.persisted())) await navigator.storage.persist();
  } catch {
    // Not supported; the data is still saved, just not guaranteed.
  }
}

function safeIndexedDB(): IDBFactory | null {
  try {
    return typeof indexedDB === 'undefined' ? null : indexedDB;
  } catch {
    return null;
  }
}
