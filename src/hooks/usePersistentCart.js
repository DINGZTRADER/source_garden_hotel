import { useState, useEffect } from 'react';

export function usePersistentCart(departmentId) {
  const key = `sourcegarden_pos_cart_${departmentId || 'default'}`;
  const [cart, setCart] = useState(() => {
    try { const saved = localStorage.getItem(key); return saved ? JSON.parse(saved) : []; } catch { return []; }
  });

  // Re-load if department changes
  useEffect(() => {
    try { const saved = localStorage.getItem(key); setCart(saved ? JSON.parse(saved) : []); } catch { setCart([]); }
  }, [key]);

  useEffect(() => { localStorage.setItem(key, JSON.stringify(cart)); }, [cart, key]);
  const clearCart = () => { localStorage.removeItem(key); setCart([]); };
  return { cart, setCart, clearCart };
}
