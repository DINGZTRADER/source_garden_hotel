import { useState, useEffect } from 'react';
import { collection, doc, setDoc, updateDoc, onSnapshot, increment } from 'firebase/firestore';
import { db, appId } from '../services/firebase';

export function usePerformanceTracking(staffId, serviceCenter) {
  const [performanceData, setPerformanceData] = useState(null);
  const [salesTargets, setSalesTargets] = useState([]);

  useEffect(() => {
    if (!staffId) return;

    // Get current month's performance
    const currentMonth = new Date().toISOString().slice(0, 7); // YYYY-MM
    const unsub = onSnapshot(
      doc(db, 'artifacts', appId, 'public', 'data', 'staffPerformance', `${staffId}_${currentMonth}`),
      (snap) => {
        if (snap.exists()) setPerformanceData(snap.data());
        else setPerformanceData({ totalSales: 0, ordersCount: 0, itemsSold: 0, shiftsWorked: 0 });
      }
    );

    // Get sales targets
    const unsubTargets = onSnapshot(
      collection(db, 'artifacts', appId, 'public', 'data', 'salesTargets'),
      (snap) => setSalesTargets(snap.docs.map(d => ({ id: d.id, ...d.data() }))),
    );

    return () => { unsub(); unsubTargets(); };
  }, [staffId]);

  const getStaffTarget = () => {
    const currentMonth = new Date().toISOString().slice(0, 7);
    return salesTargets.find(t => t.staffId === staffId && t.month === currentMonth);
  };

  const updatePerformance = async (orderTotal, itemsCount) => {
    if (!staffId) return;
    const currentMonth = new Date().toISOString().slice(0, 7);
    const docRef = doc(db, 'artifacts', appId, 'public', 'data', 'staffPerformance', `${staffId}_${currentMonth}`);

    try {
      await updateDoc(docRef, {
        totalSales: increment(orderTotal),
        ordersCount: increment(1),
        itemsSold: increment(itemsCount),
        lastUpdated: new Date().toISOString(),
      });
    } catch {
      // Document doesn't exist, create it
      await setDoc(docRef, {
        staffId,
        serviceCenter,
        month: currentMonth,
        totalSales: orderTotal,
        ordersCount: 1,
        itemsSold: itemsCount,
        shiftsWorked: 1,
        createdAt: new Date().toISOString(),
        lastUpdated: new Date().toISOString(),
      });
    }
  };

  return { performanceData, salesTargets, getStaffTarget, updatePerformance };
}
