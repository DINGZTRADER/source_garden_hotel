import { useState, useEffect, useCallback } from 'react';
import { doc, setDoc } from 'firebase/firestore';
import { db, appId } from '../services/firebase';

export function useOfflineVoidQueue() {
  const [voidQueue, setVoidQueue] = useState(() => {
    try { const saved = localStorage.getItem('sourcegarden_pending_voids'); return saved ? JSON.parse(saved) : []; } catch { return []; }
  });
  const [syncingVoids, setSyncingVoids] = useState(false);

  useEffect(() => { localStorage.setItem('sourcegarden_pending_voids', JSON.stringify(voidQueue)); }, [voidQueue]);

  const enqueueVoid = useCallback((voidRecord) => setVoidQueue(prev => [...prev, voidRecord]), []);
  const dequeueVoid = useCallback((voidId) => setVoidQueue(prev => prev.filter(v => v.id !== voidId)), []);

  // Auto-sync voids when online
  useEffect(() => {
    const syncPendingVoids = async () => {
      if (syncingVoids || voidQueue.length === 0) return;
      setSyncingVoids(true);

      for (const voidRecord of voidQueue) {
        try {
          await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'voids', voidRecord.id), { ...voidRecord, synced: true, syncedAt: new Date().toISOString() });
          setVoidQueue(prev => prev.filter(v => v.id !== voidRecord.id));
          console.log(`Synced offline VOID: ${voidRecord.id}`);
        } catch (e) {
          console.error(`Failed to sync VOID ${voidRecord.id}:`, e);
          break;
        }
      }
      setSyncingVoids(false);
    };

    syncPendingVoids();
    window.addEventListener('online', syncPendingVoids);
    return () => window.removeEventListener('online', syncPendingVoids);
  }, [voidQueue, syncingVoids]);

  return { voidQueue, enqueueVoid, dequeueVoid, syncingVoids };
}
