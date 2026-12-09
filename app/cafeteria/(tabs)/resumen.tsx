import { useRouter } from 'expo-router';
import { Switch, View } from 'react-native';
import { Box, Btn, Header, Row, Screen, T } from '../../../components/ui';
import { c } from '../../../constants/theme';
import { useStore } from '../../../data/store';

const Stat = ({ label, value, color = c.dark }: { label: string; value: string; color?: string }) => (
  <View style={{ flex: 1, backgroundColor: c.white, borderRadius: 16, padding: 14, gap: 2 }}>
    <T size={12} color={c.gray}>{label}</T>
    <T b size={24} color={color}>{value}</T>
  </View>
);

export default function Resumen() {
  const r = useRouter();
  const { orders, reviews, testMode, setTestMode, logout } = useStore();
  const entregados = orders.filter(o => o.status === 'Entregado');
  const enCurso = orders.filter(o => ['Nuevo', 'En preparación', 'Listo'].includes(o.status));
  const ventas = entregados.reduce((a, o) => a + o.total, 0);
  const ticket = entregados.length ? Math.round(ventas / entregados.length) : 0;
  const avg = reviews.length ? (reviews.reduce((a, x) => a + x.stars, 0) / reviews.length).toFixed(1) : '–';

  // Productos más vendidos (pedidos no cancelados).
  const sold: Record<string, { name: string; qty: number }> = {};
  orders.filter(o => o.status !== 'Cancelado').forEach(o => o.lines.forEach(l => {
    sold[l.id] = { name: l.name.split(' · ')[0], qty: (sold[l.id]?.qty ?? 0) + l.qty };
  }));
  const top = Object.values(sold).sort((a, b) => b.qty - a.qty).slice(0, 5);
  const max = top[0]?.qty ?? 1;

  return (
    <Screen>
      <Header title="Resumen" back={false} />
      <T color={c.gray}>Datos de esta sesión (aún no se guardan al cerrar la app).</T>
      <Row>
        <Stat label="Ventas (entregados)" value={`$${ventas}`} color={c.orange} />
        <Stat label="Pedidos entregados" value={`${entregados.length}`} />
      </Row>
      <Row>
        <Stat label="En curso ahora" value={`${enCurso.length}`} color={c.green} />
        <Stat label="Ticket promedio" value={`$${ticket}`} />
      </Row>
      <Row>
        <Stat label="Reseñas (promedio)" value={avg === '–' ? avg : `★ ${avg}`} color={c.orange} />
        <Stat label="Cancelados" value={`${orders.filter(o => o.status === 'Cancelado').length}`} color={c.red} />
      </Row>
      <T b size={18}>Lo más vendido</T>
      <Box>
        {top.length ? top.map(t => (
          <View key={t.name} style={{ gap: 4 }}>
            <Row><T>{t.name}</T><T b>{t.qty}</T></Row>
            <View style={{ height: 8, borderRadius: 4, backgroundColor: c.cream }}>
              <View style={{ height: 8, borderRadius: 4, backgroundColor: c.orange, width: `${(t.qty / max) * 100}%` }} />
            </View>
          </View>
        )) : <T color={c.gray}>Aún no hay ventas.</T>}
      </Box>
      <T b size={18}>Horario de pedidos</T>
      <Box>
        <Row>
          <View style={{ flex: 1 }}>
            <T b>Recibir pedidos fuera de horario</T>
            <T size={12} color={c.gray}>Modo de prueba. Normalmente los alumnos solo pueden pedir de lunes a viernes, 7:30 AM a 3:00 PM.</T>
          </View>
          <Switch value={testMode} onValueChange={setTestMode} trackColor={{ true: c.orange, false: '#CCCCCC' }} thumbColor={c.white} />
        </Row>
      </Box>
      <Btn title="Cerrar sesión" kind="ghost" onPress={() => { r.replace('/'); logout(); }} />
    </Screen>
  );
}
