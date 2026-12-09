import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Alert, Pressable, View } from 'react-native';
import { Box, Btn, Header, Pill, Row, Screen, T } from '../../../components/ui';
import { c, STATUS_COLOR } from '../../../constants/theme';
import { Order, Status, useStore } from '../../../data/store';

type Tab = 'Nuevo' | 'En preparación' | 'Listo' | 'Historial';
const TABS: { k: Tab; label: string }[] = [
  { k: 'Nuevo', label: 'Nuevos' },
  { k: 'En preparación', label: 'Preparando' },
  { k: 'Listo', label: 'Listos' },
  { k: 'Historial', label: 'Historial' },
];
// Siguiente paso de cada pedido y el texto del botón.
const NEXT: Partial<Record<Status, { to: Status; label: string }>> = {
  Nuevo: { to: 'En preparación', label: 'Aceptar y preparar' },
  'En preparación': { to: 'Listo', label: 'Marcar como listo' },
  Listo: { to: 'Entregado', label: 'Entregado al alumno' },
};

function minutes(ts: number) {
  const m = Math.max(0, Math.floor((Date.now() - ts) / 60000));
  return m < 1 ? 'hace un momento' : m < 60 ? `hace ${m} min` : `hace ${Math.floor(m / 60)} h`;
}

function Payment({ o }: { o: Order }) {
  const done = o.status === 'Entregado';
  let icon: any = 'card', text = 'Pagó con tarjeta', color = c.green;
  if (o.method === 'Efectivo') { icon = 'cash'; text = done ? 'Cobrado en efectivo' : `Cobrar $${o.total} en efectivo al entregar`; color = c.amber; }
  if (o.method === 'Transferencia') {
    icon = o.proof ? 'checkmark-circle' : 'time';
    text = o.proof ? 'Transferencia: comprobante recibido' : 'Transferencia: esperando comprobante';
    color = o.proof ? c.green : c.amber;
  }
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      <Ionicons name={icon} size={18} color={color} /><T size={13} b color={color}>{text}</T>
    </View>
  );
}

function OrderCard({ o }: { o: Order }) {
  const { update } = useStore();
  const step = NEXT[o.status];
  const active = o.status === 'Nuevo' || o.status === 'En preparación';

  const avanzar = () => {
    if (!step) return;
    // Aviso si se entrega sin haber cobrado por transferencia.
    if (o.status === 'Nuevo' && o.method === 'Transferencia' && !o.proof) {
      return Alert.alert('Sin comprobante', 'Este pedido es por transferencia y aún no sube su comprobante. ¿Aceptarlo de todos modos?', [
        { text: 'Esperar', style: 'cancel' },
        { text: 'Aceptar', onPress: () => update(o.id, { status: step.to }) },
      ]);
    }
    update(o.id, { status: step.to });
  };
  const cancelar = () =>
    Alert.alert('Cancelar pedido', `¿Cancelar el pedido #${o.id}? El alumno verá que fue cancelado.`, [
      { text: 'No', style: 'cancel' },
      { text: 'Sí, cancelar', style: 'destructive', onPress: () => update(o.id, { status: 'Cancelado', cancelledBy: 'cafeteria' }) },
    ]);

  return (
    <Box>
      <Row><T b size={20}>#{o.id}</T><Pill text={o.status} color={STATUS_COLOR[o.status]} /></Row>
      <Row>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Ionicons name="person" size={16} color={c.green} /><T b size={14}>{o.customer}</T>
        </View>
        <T size={13} color={c.gray}>{minutes(o.ts)}</T>
      </Row>
      <View style={{ height: 1, backgroundColor: c.line }} />
      {o.lines.map(l => (
        <View key={l.key}>
          <Row><T b>{l.qty}x {l.name}</T><T color={c.gray}>${l.unit * l.qty}</T></Row>
          {l.extras.length > 0 && <T size={13} color={c.orange}>+ {l.extras.join(', ')}</T>}
        </View>
      ))}
      <View style={{ height: 1, backgroundColor: c.line }} />
      <Row><T b size={16}>Total</T><T b size={18} color={c.orange}>${o.total}</T></Row>
      <Payment o={o} />
      {step && <Btn title={step.label} kind={o.status === 'Listo' ? 'green' : 'primary'} onPress={avanzar} />}
      {active && (
        <Pressable onPress={cancelar} style={{ alignSelf: 'center', padding: 6 }}>
          <T b size={14} color={c.red}>{o.status === 'Nuevo' ? 'Rechazar pedido' : 'Cancelar pedido'}</T>
        </Pressable>
      )}
    </Box>
  );
}

export default function PedidosCafeteria() {
  const { orders } = useStore();
  const [tab, setTab] = useState<Tab>('Nuevo');
  const [, tick] = useState(0);
  // Refresca el "hace X min" cada 30 s.
  useEffect(() => { const i = setInterval(() => tick(n => n + 1), 30000); return () => clearInterval(i); }, []);

  const inTab = (o: Order, t: Tab) => (t === 'Historial' ? o.status === 'Entregado' || o.status === 'Cancelado' : o.status === t);
  const list = orders.filter(o => inTab(o, tab));
  // Pendientes: el más antiguo primero (el que lleva más esperando). Historial: el más reciente primero.
  const shown = tab === 'Historial' ? list : [...list].reverse();
  const empty: Record<Tab, string> = {
    Nuevo: 'No hay pedidos nuevos. Cuando un alumno pida, aparecerá aquí.',
    'En preparación': 'No tienes pedidos en preparación.',
    Listo: 'No hay pedidos esperando a ser recogidos.',
    Historial: 'Todavía no hay pedidos entregados.',
  };

  return (
    <Screen>
      <Header title="Pedidos" back={false} />
      <View style={{ flexDirection: 'row', gap: 6 }}>
        {TABS.map(t => {
          const n = orders.filter(o => inTab(o, t.k)).length;
          const on = tab === t.k;
          return (
            <Pressable key={t.k} onPress={() => setTab(t.k)} style={{ flex: 1, backgroundColor: on ? c.green : c.white, borderRadius: 14, paddingVertical: 10, alignItems: 'center', gap: 2 }}>
              <T b size={20} color={on ? c.white : c.dark}>{n}</T>
              <T b size={11} color={on ? c.white : c.gray}>{t.label}</T>
            </Pressable>
          );
        })}
      </View>
      {shown.length ? shown.map(o => <OrderCard key={o.id} o={o} />) : <T color={c.gray} style={{ textAlign: 'center', marginTop: 30 }}>{empty[tab]}</T>}
    </Screen>
  );
}
