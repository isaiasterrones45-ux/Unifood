import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Alert, Pressable, View } from 'react-native';
import { Box, Btn, Header, Row, Screen, T } from '../../components/ui';
import { c } from '../../constants/theme';
import { estadoCafeteria } from '../../constants/horario';
import { useStore } from '../../data/store';

export default function Carrito() {
  const r = useRouter();
  const { cart, total, setQty, remove, testMode } = useStore();
  const e = estadoCafeteria();
  const cerrada = !e.abierta && !testMode;
  const continuar = () => {
    if (cerrada) return Alert.alert('Cafetería cerrada', `${e.msg}.\n\nSolo se reciben pedidos en horario de atención: lunes a viernes de 7:30 AM a 3:00 PM.`);
    r.push('/alumno/pagos');
  };
  return (
    <Screen>
      <Header title="Carrito" />
      {!cart.length && <T color={c.gray}>Tu carrito está vacío.</T>}
      {cart.map(l => (
        <Box key={l.key}>
          <Row>
            <View style={{ flex: 1 }}>
              <T b size={17}>{l.name}</T>
              {l.extras.length > 0 && <T size={13} color={c.gray}>+ {l.extras.join(', ')}</T>}
            </View>
            <Pressable onPress={() => remove(l.key)}><Ionicons name="trash" size={22} color={c.orange} /></Pressable>
          </Row>
          <Row>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
              <Pressable onPress={() => setQty(l.key, -1)}><Ionicons name="remove-circle" size={30} color={c.green} /></Pressable>
              <T b size={18}>{l.qty}</T>
              <Pressable onPress={() => setQty(l.key, 1)}><Ionicons name="add-circle" size={30} color={c.green} /></Pressable>
            </View>
            <T b size={18}>${l.unit * l.qty}</T>
          </Row>
        </Box>
      ))}
      {cart.length > 0 && cerrada && (
        <View style={{ backgroundColor: c.red, borderRadius: 14, padding: 14, flexDirection: 'row', gap: 10, alignItems: 'center' }}>
          <Ionicons name="time" size={26} color={c.white} />
          <View style={{ flex: 1 }}>
            <T b color={c.white}>La cafetería está cerrada</T>
            <T size={13} color={c.white}>{e.msg}. Puedes armar tu carrito, pero solo podrás pagar en horario de atención.</T>
          </View>
        </View>
      )}
      {cart.length > 0 && (
        <>
          <Box>
            <Row><T>Subtotal</T><T>${total}</T></Row>
            <Row><T>Descuento dentro de la universidad</T><T>$0</T></Row>
            <Row><T b size={20}>Total</T><T b size={20} color={c.orange}>${total}</T></Row>
          </Box>
          <Btn title="Continuar con el pago" onPress={continuar} />
        </>
      )}
    </Screen>
  );
}
