import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Box, Header, Row, Screen, Stars, T } from '../../../components/ui';
import { c } from '../../../constants/theme';
import { useStore } from '../../../data/store';

// Reseñas que dejan los alumnos después de recibir su pedido.
export default function ResenasCafeteria() {
  const { reviews } = useStore();
  const [quejas, setQuejas] = useState(false);
  const list = quejas ? reviews.filter(x => x.stars <= 2) : reviews;
  const nQuejas = reviews.filter(x => x.stars <= 2).length;
  return (
    <Screen>
      <Header title="Reseñas" back={false} />
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {[{ k: false, label: `Todas (${reviews.length})` }, { k: true, label: `Por atender (${nQuejas})` }].map(f => (
          <Pressable key={String(f.k)} onPress={() => setQuejas(f.k)} style={{ backgroundColor: quejas === f.k ? c.green : c.white, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20 }}>
            <T b size={14} color={quejas === f.k ? c.white : c.dark}>{f.label}</T>
          </Pressable>
        ))}
      </View>
      <T color={c.gray} size={13}>"Por atender" son las reseñas de 1 o 2 estrellas, para revisar qué pasó.</T>
      {list.length ? list.map(x => (
        <Box key={x.id}>
          <Row><T b size={16} style={{ flex: 1 }}>{x.item}</T><Stars value={x.stars} size={18} /></Row>
          {x.comment ? <T>{x.comment}</T> : <T color={c.gray}>(Sin comentario)</T>}
          <Row>
            <T size={12} color={c.gray}>{x.author} · pedido #{x.orderId}</T>
            <T size={12} color={c.gray}>{new Date(x.ts).toLocaleDateString()}</T>
          </Row>
        </Box>
      )) : <T color={c.gray} style={{ textAlign: 'center', marginTop: 30 }}>{quejas ? 'No hay reseñas por atender. ¡Bien!' : 'Aún no hay reseñas.'}</T>}
    </Screen>
  );
}
