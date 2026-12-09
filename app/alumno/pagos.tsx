import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, View } from 'react-native';
import { Box, Btn, Header, Screen, T } from '../../components/ui';
import { c } from '../../constants/theme';
import { estadoCafeteria } from '../../constants/horario';
import { useStore } from '../../data/store';

const METHODS = [
  { k: 'Tarjeta', t: 'Tarjeta de crédito/débito', d: 'Visa, Mastercard, etc.', i: 'card' },
  { k: 'Transferencia', t: 'Transferencia bancaria', d: 'Paga desde tu banco', i: 'swap-horizontal' },
  { k: 'Efectivo', t: 'Pago en efectivo', d: 'Paga cuando recojas', i: 'cash' },
] as const;

export default function Pagos() {
  const r = useRouter();
  const { cart, user, placeOrder, testMode } = useStore();
  const [m, setM] = useState<string>('Transferencia');
  const [busy, setBusy] = useState(false);
  const pagar = async () => {
    if (busy) return;
    if (!cart.length) return Alert.alert('Tu carrito está vacío');
    const e = estadoCafeteria();
    if (!e.abierta && !testMode) return Alert.alert('Cafetería cerrada', `${e.msg}.\n\nSolo se reciben pedidos de lunes a viernes de 7:30 AM a 3:00 PM.`);
    setBusy(true);
    const id = await placeOrder(m);
    setBusy(false);
    if (!id) return Alert.alert('No se pudo enviar el pedido', 'Revisa tu conexión a internet e intenta de nuevo.');
    r.replace({ pathname: '/alumno/confirmado', params: { id } });
  };
  return (
    <Screen>
      <Header title="Métodos de pago" />
      {METHODS.map(x => (
        <Pressable key={x.k} onPress={() => setM(x.k)} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: c.white, padding: 16, borderRadius: 16, borderWidth: 2, borderColor: m === x.k ? c.orange : c.white }}>
          <Ionicons name={x.i} size={28} color={c.green} />
          <View style={{ flex: 1 }}><T b>{x.t}</T><T size={13} color={c.gray}>{x.d}</T></View>
          <Ionicons name={m === x.k ? 'radio-button-on' : 'radio-button-off'} size={24} color={c.orange} />
        </Pressable>
      ))}
      {m === 'Transferencia' && (
        <Box>
          <T b>Datos de transferencia</T>
          <T>Banco: BBVA</T>
          <T>CLABE: 0021 2226 2546 2546</T>
          <T>Concepto: UniFood + {user.name}</T>
        </Box>
      )}
      <Btn title={busy ? 'Enviando pedido...' : 'Pagar'} onPress={pagar} />
    </Screen>
  );
}
