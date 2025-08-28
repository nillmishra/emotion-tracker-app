import { openDB } from "idb";

export const dbPromise = openDB("emotiondb", 1, {
  upgrade(db) {
    db.createObjectStore("moods", { keyPath: "_id", autoIncrement: true });
    db.createObjectStore("journals", { keyPath: "_id", autoIncrement: true });
    db.createObjectStore("pending", { keyPath: "id", autoIncrement: true });
  }
});

export async function addPending(action, payload) {
  const db = await dbPromise;
  await db.add("pending", { action, payload, ts: Date.now() });
}

export async function getPending() {
  const db = await dbPromise;
  return db.getAll("pending");
}

export async function clearPending() {
  const db = await dbPromise;
  const tx = db.transaction("pending", "readwrite");
  await tx.store.clear();
  await tx.done;
}