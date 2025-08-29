import { openDB } from 'idb';

export const isBrowser = typeof window !== 'undefined';

// Initialize IndexedDB
const DB_NAME = 'fh_app';
const STORE_NAME = 'storage';
const DB_VERSION = 1;

async function getDB() {
  if (!isBrowser) return null;
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    },
  });
}

// Get value from IndexedDB
export async function lsGet<T>(key: string, fallback: T): Promise<T> {
  if (!isBrowser) return fallback;
  try {
    const db = await getDB();
    if (!db) return fallback;
    const value = await db.get(STORE_NAME, key);
    return value !== undefined ? (value as T) : fallback;
  } catch {
    return fallback;
  }
}

// Set value in IndexedDB
export async function lsSet<T>(key: string, value: T) {
  if (!isBrowser) return;
  try {
    const db = await getDB();
    if (!db) return;
    await db.put(STORE_NAME, value, key);
  } catch (e) {
    console.error('Failed to save in IndexedDB', e);
  }
}

// Optional: Remove a key
export async function lsRemove(key: string) {
  if (!isBrowser) return;
  try {
    const db = await getDB();
    if (!db) return;
    await db.delete(STORE_NAME, key);
  } catch (e) {
    console.error('Failed to remove key from IndexedDB', e);
  }
}

// Optional: Clear all storage
export async function lsClear() {
  if (!isBrowser) return;
  try {
    const db = await getDB();
    if (!db) return;
    await db.clear(STORE_NAME);
  } catch (e) {
    console.error('Failed to clear IndexedDB', e);
  }
}
