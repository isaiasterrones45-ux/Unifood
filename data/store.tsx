import { createContext, ReactNode, useContext, useState } from 'react';
import { PRODUCTS, Product } from './products';

export type Status = 'Nuevo' | 'En preparación' | 'Listo' | 'Entregado' | 'Cancelado';
export type Line = { key: string; id: string; name: string; unit: number; qty: number; extras: string[] };
export type Order = {
  id: string; lines: Line[]; total: number; method: string; date: string; ts: number;
  customer: string; email: string;
  status: Status;
  proof?: boolean;
};

// Reseña de un producto de un pedido ya entregado.
export type Review = {
  id: string; orderId: string; lineKey: string; productId: string; item: string;
  author: string; email: string; stars: number; comment: string; ts: number;
};

export const ratingOf = (reviews: Review[], productId: string) => {
  const r = reviews.filter(x => x.productId === productId);
  return { count: r.length, avg: r.length ? r.reduce((a, x) => a + x.stars, 0) / r.length : 0 };
};
type User = { name: string; email: string };
type Ctx = {
  user: User; setUser: (u: User) => void; logout: () => void;
  cart: Line[]; total: number; add: (l: Line) => void; setQty: (k: string, d: number) => void; remove: (k: string) => void;
  orders: Order[]; placeOrder: (method: string) => string; update: (id: string, p: Partial<Order>) => void;
  products: Product[]; patchProduct: (id: string, p: Partial<Product>) => void;
  reviews: Review[]; addReview: (r: Omit<Review, 'id' | 'ts' | 'author' | 'email'>) => void;
};
const S = createContext<Ctx>(null as unknown as Ctx);
export const useStore = () => useContext(S);

const GUEST: User = { name: 'Alumno', email: 'usuario@gmail.com' };

// Estado global simple en memoria (sin backend todavía).
// Alumno y cafetería comparten este mismo estado, por eso un pedido que hace
// el alumno aparece al instante en el panel de cafetería (en el mismo dispositivo).
export function StoreProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>(GUEST);
  const [cart, setCart] = useState<Line[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [reviews, setReviews] = useState<Review[]>([]);
  const total = cart.reduce((s, l) => s + l.unit * l.qty, 0);

  const add = (l: Line) =>
    setCart(p => (p.some(x => x.key === l.key) ? p.map(x => (x.key === l.key ? { ...x, qty: x.qty + l.qty } : x)) : [...p, l]));
  const setQty = (k: string, d: number) => setCart(p => p.map(x => (x.key === k ? { ...x, qty: Math.max(1, x.qty + d) } : x)));
  const remove = (k: string) => setCart(p => p.filter(x => x.key !== k));
  const placeOrder = (method: string) => {
    const id = 'UF' + (303 + orders.length);
    setOrders(p => [
      { id, lines: cart, total, method, date: new Date().toLocaleString(), ts: Date.now(), customer: user.name, email: user.email, status: 'Nuevo' },
      ...p,
    ]);
    setCart([]);
    return id;
  };
  const update = (id: string, patch: Partial<Order>) => setOrders(p => p.map(o => (o.id === id ? { ...o, ...patch } : o)));
  const patchProduct = (id: string, patch: Partial<Product>) => setProducts(p => p.map(x => (x.id === id ? { ...x, ...patch } : x)));
  const addReview = (r: Omit<Review, 'id' | 'ts' | 'author' | 'email'>) =>
    setReviews(p => [{ ...r, id: 'R' + (p.length + 1), ts: Date.now(), author: user.name, email: user.email }, ...p]);
  const logout = () => { setCart([]); setUser(GUEST); };

  return (
    <S.Provider value={{ user, setUser, logout, cart, total, add, setQty, remove, orders, placeOrder, update, products, patchProduct, reviews, addReview }}>
      {children}
    </S.Provider>
  );
}
