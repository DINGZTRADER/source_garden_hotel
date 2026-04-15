import { useState, useEffect, useCallback } from 'react';
import { doc, setDoc, deleteDoc, updateDoc, onSnapshot, increment, arrayUnion } from 'firebase/firestore';
import { db, appId } from '../services/firebase';

export function useStaffShift(userId, staffName, serviceCenter) {
  const [currentShift, setCurrentShift] = useState(null);

  // Track current shift
  useEffect(() => {
    if (!userId) return;
    const unsub = onSnapshot(
      doc(db, 'artifacts', appId, 'public', 'data', 'staffShifts', userId),
      (snap) => {
        if (snap.exists()) setCurrentShift({ id: userId, ...snap.data() });
        else setCurrentShift(null);
      }
    );
    return unsub;
  }, [userId]);

  // Start shift on login
  const startShift = useCallback(async () => {
    if (!userId || !staffName) return;
    const shiftId = `SHIFT-${Date.now()}`;
    const shiftData = {
      shiftId,
      staffId: userId,
      staffName,
      serviceCenter: serviceCenter || 'general',
      loginTime: new Date().toISOString(),
      logoutTime: null,
      status: 'active',
      ordersCount: 0,
      totalSales: 0,
      itemsSold: [],
    };
    await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'staffShifts', userId), shiftData);
    return shiftData;
  }, [userId, staffName, serviceCenter]);

  // End shift on logout
  const endShift = useCallback(async (summary = {}) => {
    if (!userId || !currentShift) return;
    const now = new Date().toISOString();
    const shiftDuration = currentShift.loginTime
      ? Math.round((new Date(now) - new Date(currentShift.loginTime)) / (1000 * 60))
      : 0;

    // Archive the shift
    await setDoc(
      doc(db, 'artifacts', appId, 'public', 'data', 'shiftHistory', currentShift.shiftId),
      { ...currentShift, logoutTime: now, status: 'completed', shiftDuration, ...summary }
    );

    // Clear current shift
    await deleteDoc(doc(db, 'artifacts', appId, 'public', 'data', 'staffShifts', userId));
  }, [userId, currentShift]);

  // Update shift metrics
  const updateShiftMetrics = useCallback(async (orderTotal, items) => {
    if (!userId || !currentShift) return;
    await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'staffShifts', userId), {
      ordersCount: increment(1),
      totalSales: increment(orderTotal),
      itemsSold: arrayUnion(...items.map(i => ({ name: i.name, qty: i.qty, price: i.price })))
    });
  }, [userId, currentShift]);

  return { currentShift, startShift, endShift, updateShiftMetrics };
}
