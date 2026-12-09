import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Alert, View } from 'react-native';
import { Box, Btn, Field, Header, Pill, Row, Screen, Stars, T } from '../../../components/ui';
import { c, statusLabel, STATUS_COLOR, STATUS_ICON } from '../../../constants/theme';
import { Line, Order, useStore } from '../../../data/store';

// Reseña de un producto del pedido. Solo aparece cuando el pedido ya fue entregado.
function LineReview({ o, l }: { o: Order; l: Line }) {
  const { reviews, addReview } = useStore();
  const [stars, setStars] = useState(0);
  const [txt, setTxt] = useState('');
  const done = reviews.find(x => x.orderId === o.id && x.lineKey === l.key);

  if (done) {
    return (
      <Box>
        <T b>{l.name}</T>
        <Stars value={done.stars} size={22} />
        {done.comment ? <T color={c.gray}>{done.comment}</T> : null}
        <T size={12} color={c.green}>✔ Reseña publicada</T>
      </Box>
    );
  }
  return (
    <Box>
      <T b>{l.name}</T>
      <Stars value={stars} onChange={setStars} />
      <Field placeholder="Cuéntanos: ¿estuvo bien? ¿algo salió mal?" value={txt} onChangeText={setTxt} multiline />
      <Btn
        title="Publicar reseña"
        onPress={() => {
          if (!stars) return Alert.alert('Elige de 1 a 5 estrellas');
          addReview({ orderId: o.id, lineKey: l.key, productId: l.id, item: l.name, stars, comment: txt.trim() });
        }}
      />
    </Box>
  );
}

const STEPS = ['Nuevo', 'En preparación', 'Listo', 'Entregado'] as const;

export default function DetallePedido() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const r = useRouter();
  const { orders, update } = useStore();
  const o = orders.find(x => x.id === id);
  if (!o) return <Screen><Header title="Pedido" /><T>No se encontró el pedido.</T></Screen>;

  return (
    <Screen>
      <Header title="Detalle del pedido" />
      <Row>
        <T b size={22}>#{o.id}</T>
        <Pill text={statusLabel(o.status)} color={STATUS_COLOR[o.status]} icon={STATUS_ICON[o.status]} />
      </Row>
      <T color={c.gray}>{o.date}</T>
      {o.status !== 'Cancelado' && (
        <Box>
          <T b>Seguimiento</T>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            {STEPS.map((st, i) => {
              const cur = STEPS.indexOf(o.status as any);
              const done = i <= cur;
              return (
                <View key={st} style={{ flex: 1, alignItems: 'center', gap: 4 }}>
                  <View style={{ width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: done ? STATUS_COLOR[st] : '#E4E4E4' }}>
                    <Ionicons name={STATUS_ICON[st]} size={20} color={done ? c.white : c.gray} />
                  </View>
                  <T size={11} b={i === cur} color={done ? c.dark : c.gray} style={{ textAlign: 'center' }}>{statusLabel(st)}</T>
                </View>
              );
            })}
          </View>
        </Box>
      )}
      <Box>
        <T b>Productos</T>
        {o.lines.map(l => (
          <Row key={l.key}>
            <View style={{ flex: 1 }}>
              <T>{l.qty}x {l.name}</T>
              {l.extras.length > 0 && <T size={12} color={c.gray}>+ {l.extras.join(', ')}</T>}
            </View>
            <T b>${l.unit * l.qty}</T>
          </Row>
        ))}
        <Row><T b size={18}>Total</T><T b size={18} color={c.orange}>${o.total}</T></Row>
      </Box>
      <Box>
        <Row><T b>Método de pago</T><T>{o.method}</T></Row>
        {o.method === 'Transferencia' && <T size={13} color={c.gray}>{o.proof ? '✔ Comprobante enviado' : 'Comprobante pendiente'}</T>}
      </Box>
      {o.status === 'Listo' && (
        <View style={{ backgroundColor: c.orange, borderRadius: 16, padding: 16 }}>
          <T b color={c.white}>🍽️ ¡Tu comida está lista! Pasa a recogerla a la cafetería.</T>
        </View>
      )}
      {o.status === 'Cancelado' && (
        <View style={{ backgroundColor: c.red, borderRadius: 16, padding: 16 }}>
          <T b color={c.white}>{o.cancelledBy === 'alumno' ? 'Cancelaste este pedido.' : 'La cafetería canceló este pedido. Si ya pagaste, acércate a la cafetería para aclararlo.'}</T>
        </View>
      )}
      {o.status === 'Nuevo' && (
        <Btn
          title="Cancelar pedido"
          kind="ghost"
          onPress={() =>
            Alert.alert('Cancelar pedido', `¿Seguro que quieres cancelar el pedido #${o.id}? Solo puedes cancelarlo mientras siga pendiente.`, [
              { text: 'No', style: 'cancel' },
              { text: 'Sí, cancelar', style: 'destructive', onPress: () => update(o.id, { status: 'Cancelado', cancelledBy: 'alumno' }) },
            ])
          }
        />
      )}
      {o.status === 'Entregado' && (
        <>
          <T b size={20}>¿Qué tal estuvo tu pedido?</T>
          <T color={c.gray} size={14}>Deja tu reseña de cada producto. Ayuda a otros alumnos y a la cafetería a mejorar.</T>
          {o.lines.map(l => <LineReview key={l.key} o={o} l={l} />)}
        </>
      )}
      <Btn title="Volver a mis pedidos" kind="green" onPress={() => r.replace('/alumno/pedidos')} />
    </Screen>
  );
}
