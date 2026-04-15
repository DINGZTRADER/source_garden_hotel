import { useState, useEffect } from 'react';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';
import { db, appId } from '../services/firebase';

export function useWorkPeriod() {
  const [workPeriod, setWorkPeriod] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'artifacts', appId, 'public', 'data', 'workPeriods', 'current'), (snap) => {
      if (snap.exists()) {
        setWorkPeriod({ id: 'current', ...snap.data() });
      } else {
        setWorkPeriod(null);
      }
      setLoading(false);
    }, (err) => {
      console.error("Work period listener error:", err);
      setLoading(false);
    });
    return unsub;
  }, []);

  const openWorkPeriod = async (staffName) => {
    const now = new Date().toISOString();
    const periodId = `WP-${Date.now()}`;
    await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'workPeriods', 'current'), {
      id: periodId,
      status: 'open',
      openedAt: now,
      openedBy: staffName,
      closedAt: null,
      closedBy: null,
      salesCount: 0,
      totalRevenue: 0
    });
  };

  const closeWorkPeriod = async (staffName, summary) => {
    if (!workPeriod) return;
    const now = new Date().toISOString();

    // Archive the work period
    await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'workPeriods', workPeriod.id), {
      ...workPeriod,
      status: 'closed',
      closedAt: now,
      closedBy: staffName,
      ...summary
    });

    // Clear current
    await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'workPeriods', 'current'), {
      status: 'closed',
      lastPeriodId: workPeriod.id,
      closedAt: now
    });
  };

  return { workPeriod, loading, openWorkPeriod, closeWorkPeriod, isOpen: workPeriod?.status === 'open' };
}
