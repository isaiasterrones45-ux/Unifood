import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { Header, Pill, Row, Screen, T } from '../../../components/ui';
import { c, statusLabel, STATUS_COLOR, STATUS_ICON } from '../../../constants/theme';
import { Order, useStore } from '../../../data/store';

const FILTERS = [
  { k: 'Todos', label: 'Todos' },
  { k: 'Nuevo', label: 'Pendientes' },
  { k: 'En preparación', label: 'En preparación' },
  { k: 'Listo', label: 'Listos para recoger' },
  { k: 'Entregado', label: 'Completados' },
  { k: 'Cancelado', label: 'Cancelados' },
];
const METHOD_ICON: Record<string, any> = { Tarjeta: 'card', Transferencia: 'swap-horizontal', Efectivo: 'cash' };

function OrderCard({ o }: { o: Order }) {
  const r = useRouter();
  const color = STATUS_COLOR[o.status];
  const shown = o.lines.slice(0, 3);
  return (
    <Pressable onPress={() => r.push(`/alumno/pedido/${o.id}`)} style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}>
      <View style={{ backgroundColor: c.white, borderRadius: 16, padding: 14, gap: 8, borderLeftWidth: 6, borderLeftColor: color }}>
        <Row><T b size={18}>Pedido #{o.id}</T><Pill text={statusLabel(o.status)} color={color} icon={STATUS_ICON[o.status]} /></Row>
        <View style={{ gap: 2 }}>
          {shown.map(l => <T key={l.key} size={14}>{l.qty}x {l.name}</T>)}
          {o.lines.length > shown.length && <T size={13} color={c.gray}>+ {o.lines.length - shown.length} más...</T>}
        </View>
        <View style={{ height: 1, backgroundColor: c.line }} />
        <Row>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Ionicons name="time-outline" size={16} color={c.gray} /><T size={12} color={c.gray}>{o.date}</T>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Ionicons name={METHOD_ICON[o.method] ?? 'card'} size={16} color={c.green} /><T size={12} color={c.gray}>{o.method}</T>
          </View>
        </Row>
        <Row><T color={c.gray} size={13}>Total a pagar</T><T b size={20} color={c.orange}>${o.total}</T></Row>
      </View>
    </Pressable>
  );
}

export default function Pedidos() {
  const { orders, user } = useStore();
  const [f, setF] = useState('Todos');
  const mine = orders.filter(o => o.email === user.email);
  const count = (k: string) => (k === 'Todos' ? mine.length : mine.filter(o => o.status === k).length);
  const list = f === 'Todos' ? mine : mine.filter(o => o.status === f);
  return (
    <Screen>
      <Header title="Mis pedidos" back={false} bell />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingRight: 20 }} style={{ flexGrow: 0, marginHorizontal: -20, paddingLeft: 20 }}>
        {FILTERS.map(x => {
          const on = f === x.k;
          return (
            <Pressable key={x.k} onPress={() => setF(x.k)} style={{ backgroundColor: on ? c.green : c.white, paddingHorizontal: 14, paddingVertical: 9, borderRadius: 20, flexDirection: 'row', gap: 6, alignItems: 'center' }}>
              <T b size={14} color={on ? c.white : c.dark}>{x.label}</T>
              <View style={{ backgroundColor: on ? c.orange : c.cream, borderRadius: 10, minWidth: 20, alignItems: 'center', paddingHorizontal: 5 }}>
                <T b size={12} color={on ? c.white : c.gray}>{count(x.k)}</T>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
      {list.length ? list.map(o => <OrderCard key={o.id} o={o} />) : (
        <View style={{ alignItems: 'center', gap: 8, marginTop: 30 }}>
          <Ionicons name="receipt-outline" size={48} color={c.gray} />
          <T color={c.gray} style={{ textAlign: 'center' }}>{f === 'Todos' ? 'Aún no tienes pedidos. ¡Haz el primero desde el menú!' : 'No tienes pedidos en esta categoría.'}</T>
        </View>
      )}
    </Screen>
  );
}
