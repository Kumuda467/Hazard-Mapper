import { openDB, DBSchema } from 'idb';
import { EvidenceBundle } from './crypto';

interface LifeTraceDB extends DBSchema {
  evidence: {
    key: string;
    value: EvidenceBundle;
  };
}

const dbPromise = openDB<LifeTraceDB>('lifetrace-db', 1, {
  upgrade(db) {
    db.createObjectStore('evidence', { keyPath: 'bundle_id' });
  },
});

export async function saveEvidence(bundle: EvidenceBundle) {
  const db = await dbPromise;
  await db.put('evidence', bundle);
}

export async function getAllEvidence() {
  const db = await dbPromise;
  return db.getAll('evidence');
}

export async function clearEvidence() {
  const db = await dbPromise;
  await db.clear('evidence');
}
