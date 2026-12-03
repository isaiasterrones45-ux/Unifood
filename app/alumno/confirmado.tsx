import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Box, Btn, Row, Screen, T } from '../../components/ui';
import { c } from '../../constants/theme';
import { useStore } from '../../data/store';

export default function Confirmado() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const r = useRouter();
  const o = useStore().orders.find(x => x.id === id);
  return (
    <Screen center>
      <Ionicons name="checkmark-circle" size={90} color={c.green} />
      <T b size={26}>¡Pedido en proceso!</T>
      <T color={c.gray} style={{ textAlign: 'center' }}>Tu pedido ha sido recibido y será preparado.</T>
      {o && (
        <Box>
          <Row><T>Número de pedido</T><T b>#{o.id}</T></Row>
          <Row><T>Método de pago</T><T b>{o.method}</T></Row>
          <Row><T>Total</T><T b color={c.orange}>${o.total}</T></Row>
        </Box>
      )}
      <Btn title="Detalles del pedido" kind="green" onPress={() => r.replace(`/alumno/pedido/${id}`)} />
      {o?.method === 'Transferencia' && <Btn title="Subir comprobante" onPress={() => r.push({ pathname: '/alumno/comprobante', params: { id } })} />}
      <Btn title="Volver al inicio" kind="ghost" onPress={() => r.replace('/alumno/home')} />
    </Screen>
  );
}
