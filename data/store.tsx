import { Session } from '@supabase/supabase-js';
import { createContext, ReactNode, useContext, useEffect, useRef, useState } from 'react';
import { AppState, Text, View } from 'react-native';
import { configured, supabase } from '../lib/supabase';
import { PRODUCTS, Product } from './products';

export type Status = 'Nuevo' | 'En preparación' | 'Listo' | 'Entregado' | 'Cancelado';
export type Line = { key: string; id: string; name: string; unit: number; qty: number; extras: string[] };
export type Order = {
  id: string; lines: Line[]; total: number; method: string; date: string; ts: number;
  customer: string; email: string;
  status: Status;
  proof?: boolean;
  cancelledBy?: 'alumno' | 'cafeteria';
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

// Promoción: producto + precio con descuento. El precio original es el del producto.
export type Promo = { id: string; productId: string; price: number; active: boolean; ts: number };
export const discountPct = (original: number, now: number) => Math.round((1 - now / original) * 100);

export type NotifKind = 'preparacion' | 'listo' | 'entregado' | 'cancelado' | 'promo';
export type MyNotif = { id: string; kind: NotifKind; title: string; body: string; ts: number; link?: string; read: boolean };

// Consulta enviada desde "Ayuda y soporte".
export type Ticket = { id: string; name: string; email: string; motive: string; text: string; ts: number };

export type User = { name: string; email: string; matricula: string; phone: string; career: string; group: string; photo: string };
type Profile = { id: string; role: 'student' | 'staff'; name: string; email: string; matricula: string; phone: string; career: string; grp: string; photo: string };
// Lo único que el alumno puede cambiar de su perfil. Matrícula y correo quedan protegidos (también en la base de datos).
type EditableProfile = Pick<User, 'name' | 'phone' | 'career' | 'group' | 'photo'>;

type Ctx = {
  user: User; loggedIn: boolean; role: 'student' | 'staff' | null;
  logout: () => Promise<void>;
  register: (name: string, email: string, pass: string, matricula: string) => Promise<string | null>; // devuelve el error, o null si salió bien
  login: (email: string, pass: string, as?: 'student' | 'staff') => Promise<string | null>;
  updateProfile: (patch: Partial<EditableProfile>) => Promise<string | null>;
  cart: Line[]; total: number; add: (l: Line) => void; setQty: (k: string, d: number) => void; remove: (k: string) => void;
  orders: Order[]; placeOrder: (method: string) => Promise<string | null>; update: (id: string, p: Partial<Order>) => void;
  products: Product[];     // lo que ve el alumno (con precios de promoción aplicados)
  baseProducts: Product[]; // catálogo con precios originales (lo que edita la cafetería)
  patchProduct: (id: string, p: Partial<Product>) => void;
  promos: Promo[];
  savePromo: (d: { id?: string; productId: string; original: number; price: number; active: boolean }) => Promise<string | null>;
  togglePromo: (id: string) => void; deletePromo: (id: string) => void;
  notifs: MyNotif[]; unread: number;
  markRead: (id: string) => void; markAllRead: () => void; removeNotif: (id: string) => void; clearNotifs: () => void;
  reviews: Review[]; addReview: (r: Omit<Review, 'id' | 'ts' | 'author' | 'email'>) => void;
  tickets: Ticket[]; sendTicket: (t: Omit<Ticket, 'id' | 'ts'>) => Promise<string | null>;
  testMode: boolean; setTestMode: (v: boolean) => void; // la cafetería puede recibir pedidos fuera de horario
};
const S = createContext<Ctx>(null as unknown as Ctx);
export const useStore = () => useContext(S);

const GUEST: User = { name: 'Alumno', email: 'usuario@gmail.com', matricula: '', phone: '', career: '', group: '', photo: '' };

// Mensajes de error de Supabase, en español.
const traducir = (msg: string) => {
  const m = msg.toLowerCase();
  if (m.includes('invalid login')) return 'Correo o contraseña incorrectos.';
  if (m.includes('already registered')) return 'Ese correo ya está registrado. Inicia sesión.';
  if (m.includes('at least 6')) return 'La contraseña debe tener al menos 6 caracteres.';
  if (m.includes('not confirmed')) return 'Confirma tu correo antes de entrar.';
  if (m.includes('valid email') || m.includes('invalid email')) return 'Escribe un correo válido.';
  if (m.includes('network') || m.includes('fetch')) return 'Sin conexión. Revisa tu internet e intenta de nuevo.';
  if (m.includes('rate limit')) return 'Demasiados intentos. Espera un momento e intenta otra vez.';
  return msg;
};

// ---- Filas de la base de datos -> tipos de la app ----
const toOrder = (r: any): Order => ({
  id: r.id, lines: r.lines ?? [], total: r.total, method: r.method,
  date: new Date(r.created_at).toLocaleString(), ts: Date.parse(r.created_at),
  customer: r.customer, email: r.email, status: r.status, proof: !!r.proof, cancelledBy: r.cancelled_by ?? undefined,
});
const toNotif = (r: any): MyNotif => ({ id: r.id, kind: r.kind, title: r.title, body: r.body, ts: Date.parse(r.created_at), link: r.link ?? undefined, read: !!r.read });
const toReview = (r: any): Review => ({
  id: r.id, orderId: r.order_id, lineKey: r.line_key, productId: r.product_id, item: r.item,
  author: r.author, email: '', stars: r.stars, comment: r.comment ?? '', ts: Date.parse(r.created_at),
});
const toPromo = (r: any): Promo => ({ id: r.id, productId: r.product_id, price: r.price, active: r.active, ts: Date.parse(r.created_at) });
const toTicket = (r: any): Ticket => ({ id: r.id, name: r.name, email: r.email, motive: r.motive, text: r.body, ts: Date.parse(r.created_at) });

// Estado global conectado a Supabase: lo que pasa en un teléfono llega a los demás.
export function StoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [cart, setCart] = useState<Line[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [base, setBase] = useState<Product[]>(PRODUCTS);
  const [promos, setPromos] = useState<Promo[]>([]);
  const [notifs, setNotifs] = useState<MyNotif[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [testMode, setTestModeState] = useState(false);
  const total = cart.reduce((s, l) => s + l.unit * l.qty, 0);

  const uid = session?.user.id ?? null;
  const uidRef = useRef<string | null>(null);
  uidRef.current = uid;

  // ---------- Sesión ----------
  useEffect(() => {
    if (!configured) { setReady(true); return; }
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setReady(true); }).catch(() => setReady(true));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  // ---------- Cargar datos ----------
  const loadProfile = async () => {
    if (!uidRef.current) return;
    const { data } = await supabase.from('profiles').select('*').eq('id', uidRef.current).maybeSingle();
    if (data) setProfile(data as Profile);
  };
  const loadOrders = async () => {
    const { data, error } = await supabase.from('orders').select('*').order('created_at', { ascending: false }).limit(300);
    if (!error && data) setOrders(data.map(toOrder));
  };
  const loadNotifs = async () => {
    const { data, error } = await supabase.from('notifications').select('*').order('created_at', { ascending: false }).limit(100);
    if (!error && data) setNotifs(data.map(toNotif));
  };
  const loadPromos = async () => {
    const { data, error } = await supabase.from('promos').select('*').order('created_at', { ascending: false });
    if (!error && data) setPromos(data.map(toPromo));
  };
  const loadOverrides = async () => {
    const { data, error } = await supabase.from('product_overrides').select('*');
    if (error || !data) return;
    const m: Record<string, { price: number; sold_out: boolean }> = {};
    data.forEach((x: any) => { m[x.product_id] = x; });
    setBase(PRODUCTS.map(p => (m[p.id] ? { ...p, price: m[p.id].price, soldOut: m[p.id].sold_out } : p)));
  };
  const loadReviews = async () => {
    const { data, error } = await supabase.from('reviews').select('*').order('created_at', { ascending: false }).limit(500);
    if (!error && data) setReviews(data.map(toReview));
  };
  const loadTickets = async () => {
    const { data, error } = await supabase.from('tickets').select('*').order('created_at', { ascending: false }).limit(200);
    if (!error && data) setTickets(data.map(toTicket));
  };
  const loadSettings = async () => {
    const { data, error } = await supabase.from('settings').select('*').eq('key', 'test_mode').maybeSingle();
    if (!error) setTestModeState(data?.value === true);
  };
  const loadAll = () => Promise.all([loadProfile(), loadOrders(), loadNotifs(), loadPromos(), loadOverrides(), loadReviews(), loadTickets(), loadSettings()]);

  // Al iniciar sesión: cargar todo, escuchar cambios en vivo y refrescar de vez en cuando.
  useEffect(() => {
    if (!uid) {
      setProfile(null); setOrders([]); setNotifs([]); setPromos([]); setReviews([]); setTickets([]);
      setBase(PRODUCTS); setTestModeState(false);
      return;
    }
    loadAll();
    const ch = supabase.channel('unifood-' + uid)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, () => loadOrders())
      .on('postgres_changes', { event: '*', schema: 'public', table: 'notifications' }, () => loadNotifs())
      .on('postgres_changes', { event: '*', schema: 'public', table: 'promos' }, () => loadPromos())
      .on('postgres_changes', { event: '*', schema: 'public', table: 'product_overrides' }, () => loadOverrides())
      .on('postgres_changes', { event: '*', schema: 'public', table: 'reviews' }, () => loadReviews())
      .on('postgres_changes', { event: '*', schema: 'public', table: 'tickets' }, () => loadTickets())
      .on('postgres_changes', { event: '*', schema: 'public', table: 'settings' }, () => loadSettings())
      .subscribe();
    // Respaldo por si el tiempo real se corta: refresca cada 15 s y al volver a la app.
    const timer = setInterval(loadAll, 15000);
    const appSub = AppState.addEventListener('change', s => { if (s === 'active') loadAll(); });
    return () => { supabase.removeChannel(ch); clearInterval(timer); appSub.remove(); };
  }, [uid]); // eslint-disable-line react-hooks/exhaustive-deps

  const user: User = profile
    ? { name: profile.name, email: profile.email, matricula: profile.matricula, phone: profile.phone, career: profile.career, group: profile.grp, photo: profile.photo }
    : session ? { ...GUEST, email: session.user.email ?? GUEST.email } : GUEST;
  const role = profile?.role ?? null;

  // ---------- Cuentas y perfil ----------
  const register = async (name: string, email: string, pass: string, matricula: string) => {
    const m = matricula.trim().toUpperCase();
    const { data: libre, error: e1 } = await supabase.rpc('matricula_disponible', { m });
    if (e1) return traducir(e1.message);
    if (libre === false) return 'Esa matrícula ya está registrada.';
    const { data, error } = await supabase.auth.signUp({
      email: email.trim().toLowerCase(), password: pass,
      options: { data: { name: name.trim(), matricula: m } },
    });
    if (error) return traducir(error.message);
    if (!data.session) return 'Cuenta creada. Revisa tu correo para confirmarla y después inicia sesión.';
    return null;
  };
  const login = async (email: string, pass: string, as: 'student' | 'staff' = 'student') => {
    const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim().toLowerCase(), password: pass });
    if (error) return traducir(error.message);
    const { data: p } = await supabase.from('profiles').select('role').eq('id', data.user.id).maybeSingle();
    const r = p?.role ?? 'student';
    if (as === 'staff' && r !== 'staff') { await supabase.auth.signOut(); return 'Esta cuenta no es de la cafetería.'; }
    if (as === 'student' && r === 'staff') { await supabase.auth.signOut(); return 'Esta es una cuenta de cafetería. Entra desde "Cafetería" en la pantalla de inicio.'; }
    return null;
  };
  const logout = async () => { setCart([]); await supabase.auth.signOut(); };
  const updateProfile = async (patch: Partial<EditableProfile>) => {
    if (!uid) return 'Inicia sesión primero.';
    // Solo estos campos se pueden cambiar; correo y matrícula se ignoran aunque lleguen en el parche
    // (y la base de datos también los protege).
    const db: Partial<Pick<Profile, 'name' | 'phone' | 'career' | 'grp' | 'photo'>> = {};
    if (patch.name !== undefined) db.name = patch.name;
    if (patch.phone !== undefined) db.phone = patch.phone;
    if (patch.career !== undefined) db.career = patch.career;
    if (patch.group !== undefined) db.grp = patch.group;
    if (patch.photo !== undefined) db.photo = patch.photo;
    setProfile(p => (p ? { ...p, ...db } : p));
    const { error } = await supabase.from('profiles').update(db).eq('id', uid);
    if (error) { loadProfile(); return traducir(error.message); }
    return null;
  };

  // ---------- Catálogo y promociones ----------
  const products: Product[] = base.map(p => {
    const pr = promos.find(x => x.productId === p.id && x.active);
    return pr && pr.price < p.price
      ? { ...p, price: pr.price, oldPrice: p.price, discount: discountPct(p.price, pr.price), promo: true }
      : p;
  });
  const patchProduct = (id: string, patch: Partial<Product>) => {
    const cur = base.find(x => x.id === id);
    if (!cur) return;
    const next = { ...cur, ...patch };
    setBase(p => p.map(x => (x.id === id ? next : x)));
    supabase.from('product_overrides')
      .upsert({ product_id: id, price: next.price, sold_out: !!next.soldOut, updated_at: new Date().toISOString() })
      .then(({ error }) => { if (error) loadOverrides(); });
  };
  const savePromo = async (d: { id?: string; productId: string; original: number; price: number; active: boolean }) => {
    const prod = base.find(x => x.id === d.productId);
    if (!prod) return 'Producto no encontrado.';
    const e1 = await supabase.from('product_overrides').upsert({ product_id: d.productId, price: d.original, sold_out: !!prod.soldOut, updated_at: new Date().toISOString() });
    if (e1.error) return traducir(e1.error.message);
    const row = { product_id: d.productId, product_name: prod.name, original_price: d.original, price: d.price, active: d.active };
    const e2 = d.id ? await supabase.from('promos').update(row).eq('id', d.id) : await supabase.from('promos').insert(row);
    if (e2.error) return traducir(e2.error.message);
    await Promise.all([loadOverrides(), loadPromos()]);
    return null;
  };
  const togglePromo = (id: string) => {
    const pr = promos.find(x => x.id === id);
    if (!pr) return;
    setPromos(p => p.map(x => (x.id === id ? { ...x, active: !x.active } : x)));
    supabase.from('promos').update({ active: !pr.active }).eq('id', id).then(() => loadPromos());
  };
  const deletePromo = (id: string) => {
    setPromos(p => p.filter(x => x.id !== id));
    supabase.from('promos').delete().eq('id', id).then(() => loadPromos());
  };

  // ---------- Notificaciones (las genera la base de datos al cambiar un pedido o activar una promo) ----------
  const unread = notifs.filter(n => !n.read).length;
  const markRead = (id: string) => {
    setNotifs(p => p.map(n => (n.id === id ? { ...n, read: true } : n)));
    supabase.from('notifications').update({ read: true }).eq('id', id).then(() => {});
  };
  const markAllRead = () => {
    setNotifs(p => p.map(n => ({ ...n, read: true })));
    if (uid) supabase.from('notifications').update({ read: true }).eq('user_id', uid).eq('read', false).then(() => {});
  };
  const removeNotif = (id: string) => {
    setNotifs(p => p.filter(n => n.id !== id));
    supabase.from('notifications').delete().eq('id', id).then(() => {});
  };
  const clearNotifs = () => {
    setNotifs([]);
    if (uid) supabase.from('notifications').delete().eq('user_id', uid).then(() => {});
  };

  // ---------- Carrito y pedidos ----------
  const add = (l: Line) =>
    setCart(p => (p.some(x => x.key === l.key) ? p.map(x => (x.key === l.key ? { ...x, qty: x.qty + l.qty } : x)) : [...p, l]));
  const setQty = (k: string, d: number) => setCart(p => p.map(x => (x.key === k ? { ...x, qty: Math.max(1, x.qty + d) } : x)));
  const remove = (k: string) => setCart(p => p.filter(x => x.key !== k));
  const placeOrder = async (method: string) => {
    if (!uid) return null;
    const { data, error } = await supabase.from('orders')
      .insert({ student_id: uid, customer: user.name, email: user.email, lines: cart, total, method })
      .select('id').single();
    if (error || !data) return null;
    setCart([]);
    loadOrders();
    return data.id as string;
  };
  // Cambia el estado de un pedido (cafetería) o marca comprobante / cancela (alumno).
  const update = (id: string, patch: Partial<Order>) => {
    setOrders(p => p.map(o => (o.id === id ? { ...o, ...patch } : o)));
    const db: Record<string, any> = {};
    if (patch.status !== undefined) db.status = patch.status;
    if (patch.proof !== undefined) db.proof = patch.proof;
    if (patch.cancelledBy !== undefined) db.cancelled_by = patch.cancelledBy;
    supabase.from('orders').update(db).eq('id', id).then(() => loadOrders());
  };

  const addReview = (r: Omit<Review, 'id' | 'ts' | 'author' | 'email'>) => {
    if (!uid) return;
    setReviews(p => [{ ...r, id: 'tmp' + Date.now(), ts: Date.now(), author: user.name, email: user.email }, ...p]);
    supabase.from('reviews')
      .insert({ order_id: r.orderId, line_key: r.lineKey, product_id: r.productId, item: r.item, student_id: uid, author: user.name, stars: r.stars, comment: r.comment })
      .then(() => loadReviews());
  };
  const sendTicket = async (t: Omit<Ticket, 'id' | 'ts'>) => {
    if (!uid) return 'Inicia sesión primero.';
    const { error } = await supabase.from('tickets').insert({ student_id: uid, name: t.name, email: t.email, motive: t.motive, body: t.text });
    if (error) return traducir(error.message);
    loadTickets();
    return null;
  };
  const setTestMode = (v: boolean) => {
    setTestModeState(v);
    supabase.from('settings').upsert({ key: 'test_mode', value: v }).then(({ error }) => { if (error) loadSettings(); });
  };

  if (!ready) return null; // un instante, mientras se revisa si ya había una sesión

  if (!configured) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', padding: 28, backgroundColor: '#FFF4E8', gap: 10 }}>
        <Text style={{ fontSize: 22, fontWeight: '700', color: '#292929' }}>Falta conectar Supabase</Text>
        <Text style={{ fontSize: 16, color: '#292929' }}>Abre el archivo constants/supabase.ts y pega tu Project URL y tu Publishable key. Guarda y la app se recarga sola.</Text>
      </View>
    );
  }

  return (
    <S.Provider value={{
      user, loggedIn: !!session, role, logout, register, login, updateProfile,
      cart, total, add, setQty, remove, orders, placeOrder, update,
      products, baseProducts: base, patchProduct, promos, savePromo, togglePromo, deletePromo,
      notifs, unread, markRead, markAllRead, removeNotif, clearNotifs,
      reviews, addReview, tickets, sendTicket, testMode, setTestMode,
    }}>
      {children}
    </S.Provider>
  );
}
