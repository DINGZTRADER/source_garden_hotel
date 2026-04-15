import { useState, useEffect, useCallback } from 'react';
import { doc, setDoc } from 'firebase/firestore';
import { db, appId } from '../services/firebase';
import { isV2FolioEnabled, v2SyncOfflineTransaction } from '../services/folioIntegration';

export function useOfflineTxQueue() {
  const [queue, setQueue] = useState(() => {
    try { const saved = localStorage.getItem('sourcegarden_tx_queue'); return saved ? JSON.parse(saved) : []; } catch { return []; }
  });
  const [syncing, setSyncing] = useState(false);

  useEffect(() => { localStorage.setItem('sourcegarden_tx_queue', JSON.stringify(queue)); }, [queue]);

  const enqueue = useCallback((tx) => setQueue(prev => [...prev, tx]), []);
  const dequeue = useCallback((txId) => setQueue(prev => prev.filter(t => t.id !== txId)), []);

  // Auto-sync when online
  useEffect(() => {
    const syncPending = async () => {
      if (syncing || queue.length === 0) return;
      setSyncing(true);

      for (const tx of queue) {
        try {
          // V1 write (unchanged)
          await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'sales', tx.id), { ...tx, status: 'confirmed', synced: true, syncedAt: new Date().toISOString() });

          // V2 write (NEW - create folio for synced transaction)
          if (isV2FolioEnabled()) {
            await v2SyncOfflineTransaction(db, appId, tx);
          }

          setQueue(prev => prev.filter(t => t.id !== tx.id));
          console.log(`Synced offline TX: ${tx.id}`);
        } catch (e) {
          console.error(`Failed to sync TX ${tx.id}:`, e);
          break;
        }
      }
      setSyncing(false);
    };

    syncPending();
    window.addEventListener('online', syncPending);
    return () => window.removeEventListener('online', syncPending);
  }, [queue, syncing]);

  return { queue, enqueue, dequeue, syncing };
}
