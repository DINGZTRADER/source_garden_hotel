import { useState, useEffect } from 'react';
import { collection, doc, setDoc, updateDoc, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db, appId } from '../services/firebase';
import { SERVICE_CENTERS } from '../data/constants';

export function useRequisitions(centerId, staffName, isApprover = false) {
  const [requisitions, setRequisitions] = useState([]);
  const [myRequisitions, setMyRequisitions] = useState([]);

  useEffect(() => {
    // All requisitions (for approvers/supervisors)
    const unsubAll = onSnapshot(
      query(collection(db, 'artifacts', appId, 'public', 'data', 'requisitions'), orderBy('createdAt', 'desc')),
      (snap) => setRequisitions(snap.docs.map(d => ({ id: d.id, ...d.data() }))),
      (err) => console.error('Requisitions error:', err)
    );

    return () => { unsubAll(); };
  }, []);

  // Filter my requisitions
  useEffect(() => {
    if (centerId) {
      setMyRequisitions(requisitions.filter(r => r.serviceCenter === centerId));
    }
  }, [requisitions, centerId]);

  const createRequisition = async (items, notes = '') => {
    const reqId = `REQ-${Date.now()}`;
    const reqData = {
      id: reqId,
      serviceCenter: centerId,
      serviceCenterName: SERVICE_CENTERS.find(c => c.id === centerId)?.name || centerId,
      requestedBy: staffName,
      items: items.map(i => ({ itemId: i.id, itemName: i.name, quantity: i.requestQty, unit: i.unit || 'pcs' })),
      status: 'pending',
      notes,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      approvedBy: null,
      approvedAt: null,
      issuedBy: null,
      issuedAt: null,
    };

    await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'requisitions', reqId), reqData);
    return reqId;
  };

  const approveRequisition = async (reqId, approverName) => {
    await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'requisitions', reqId), {
      status: 'approved',
      approvedBy: approverName,
      approvedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
  };

  const rejectRequisition = async (reqId, approverName, reason) => {
    await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'requisitions', reqId), {
      status: 'rejected',
      rejectedBy: approverName,
      rejectedAt: new Date().toISOString(),
      rejectionReason: reason,
      updatedAt: new Date().toISOString(),
    });
  };

  const fulfillRequisition = async (reqId, issuerName) => {
    await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'requisitions', reqId), {
      status: 'fulfilled',
      issuedBy: issuerName,
      issuedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
  };

  return { requisitions, myRequisitions, createRequisition, approveRequisition, rejectRequisition, fulfillRequisition };
}
