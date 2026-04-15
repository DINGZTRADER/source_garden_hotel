import { useState, useEffect } from 'react';
import { collection, doc, setDoc, updateDoc, onSnapshot, increment } from 'firebase/firestore';
import { db, appId } from '../services/firebase';

export function useMainStoreStock() {
  const [mainStoreStock, setMainStoreStock] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, 'artifacts', appId, 'public', 'data', 'mainStoreStock'),
      (snap) => setMainStoreStock(snap.docs.map(d => ({ id: d.id, ...d.data() }))),
      (err) => console.error('Main store stock error:', err)
    );
    return unsub;
  }, []);

  const receiveStock = async (item, quantity, supplier, receivedBy) => {
    const txId = `RCV-${Date.now()}`;
    const itemDoc = mainStoreStock.find(s => s.itemId === item.id);
    const newQty = (itemDoc?.quantity || 0) + quantity;

    // Update stock level
    await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'mainStoreStock', item.id), {
      itemId: item.id,
      itemName: item.name,
      category: item.category,
      type: item.type,
      quantity: newQty,
      unit: item.unit || 'pcs',
      lastUpdated: new Date().toISOString(),
      minThreshold: item.minThreshold || 10,
    });

    // Log the receipt transaction
    await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'stockTransactions', txId), {
      id: txId,
      type: 'receive',
      itemId: item.id,
      itemName: item.name,
      quantity,
      fromLocation: supplier,
      toLocation: 'main_store',
      receivedBy,
      date: new Date().toISOString(),
    });

    return txId;
  };

  const issueStock = async (item, quantity, toCenter, issuedBy, requisitionId) => {
    const txId = `ISS-${Date.now()}`;
    const itemDoc = mainStoreStock.find(s => s.itemId === item.id);
    const currentQty = itemDoc?.quantity || 0;

    if (currentQty < quantity) throw new Error('Insufficient stock in main store');

    // Decrease main store
    await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'mainStoreStock', item.id), {
      quantity: increment(-quantity),
      lastUpdated: new Date().toISOString(),
    });

    // Log the issue transaction
    await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'stockTransactions', txId), {
      id: txId,
      type: 'issue',
      itemId: item.id,
      itemName: item.itemName || item.name,
      quantity,
      fromLocation: 'main_store',
      toLocation: toCenter,
      issuedBy,
      requisitionId,
      date: new Date().toISOString(),
    });

    return txId;
  };

  return { mainStoreStock, receiveStock, issueStock };
}

export function useServiceCenterStock(centerId) {
  const [centerStock, setCenterStock] = useState([]);

  useEffect(() => {
    if (!centerId) return;
    const unsub = onSnapshot(
      collection(db, 'artifacts', appId, 'public', 'data', 'serviceCenterStock', centerId, 'items'),
      (snap) => setCenterStock(snap.docs.map(d => ({ id: d.id, ...d.data() }))),
      (err) => console.error('Service center stock error:', err)
    );
    return unsub;
  }, [centerId]);

  const receiveFromMainStore = async (item, quantity, receivedBy) => {
    const itemDoc = centerStock.find(s => s.itemId === item.id);
    const newQty = (itemDoc?.quantity || 0) + quantity;

    await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'serviceCenterStock', centerId, 'items', item.id), {
      itemId: item.id,
      itemName: item.name,
      category: item.category,
      quantity: newQty,
      lastReceived: new Date().toISOString(),
      receivedBy,
    });
  };

  const recordSale = async (itemId, quantity) => {
    await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'serviceCenterStock', centerId, 'items', itemId), {
      quantity: increment(-quantity),
      lastSold: new Date().toISOString(),
    });
  };

  return { centerStock, receiveFromMainStore, recordSale };
}
