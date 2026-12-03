import { useRouter } from 'expo-router';
import { Pressable } from 'react-native';
import { Box, Header, Pill, Row, Screen, T } from '../../../components/ui';
import { c, statusLabel, STATUS_COLOR } from '../../../constants/theme';
import { useStore } from '../../../data/store';

export default function Pedidos() {
  const r = useRouter();
  const { orders, user } = useStore();
  const mine = orders.filter(o => o.email === user.email);
  return (
    <Screen>
      <Header title="Mis pedidos" back={false} />
      {!mine.length && <T color={c.gray}>Aún no tienes pedidos. ¡Haz el primero desde el menú!</T>}
      {mine.map(o => (
        <Pressable key={o.id} onPress={() => r.push(`/alumno/pedido/${o.id}`)}>
          <Box>
            <Row><T b size={18}>#{o.id}</T><Pill text={statusLabel(o.status)} color={STATUS_COLOR[o.status]} /></Row>
            <Row><T color={c.gray} size={13}>{o.date}</T><T b>${o.total}</T></Row>
          </Box>
        </Pressable>
      ))}
    </Screen>
  );
}
