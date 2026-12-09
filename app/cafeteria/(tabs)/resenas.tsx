import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Box, Header, Row, Screen, Stars, T } from '../../../components/ui';
import { c } from '../../../constants/theme';
import { useStore } from '../../../data/store';

type Vista = 'todas' | 'quejas' | 'soporte';

// Reseñas de los alumnos y mensajes que envían desde "Ayuda y soporte".
export default function ResenasCafeteria() {
  const { reviews, tickets } = useStore();
  const [vista, setVista] = useState<Vista>('todas');
  const nQuejas = reviews.filter(x => x.stars <= 2).length;
  const list = vista === 'quejas' ? reviews.filter(x => x.stars <= 2) : reviews;
  const chips: { k: Vista; label: string }[] = [
    { k: 'todas', label: `Todas (${reviews.length})` },
    { k: 'quejas', label: `Por atender (${nQuejas})` },
    { k: 'soporte', label: `Soporte (${tickets.length})` },
  ];
  return (
    <Screen>
      <Header title="Reseñas" back={false} />
      <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
        {chips.map(f => (
          <Pressable key={f.k} onPress={() => setVista(f.k)} style={{ backgroundColor: vista === f.k ? c.green : c.white, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20 }}>
            <T b size={14} color={vista === f.k ? c.white : c.dark}>{f.label}</T>
          </Pressable>
        ))}
      </View>

      {vista === 'soporte' ? (
        <>
          <T color={c.gray} size={13}>Dudas y problemas que envían los alumnos desde "Ayuda y soporte".</T>
          {tickets.length ? tickets.map(t => (
            <Box key={t.id}>
              <Row><T b size={16} style={{ flex: 1 }}>{t.motive}</T><T size={12} color={c.gray}>{new Date(t.ts).toLocaleString()}</T></Row>
              <T>{t.text}</T>
              <T size={12} color={c.gray}>{t.name} · {t.email}</T>
            </Box>
          )) : <T color={c.gray} style={{ textAlign: 'center', marginTop: 30 }}>Aún no hay mensajes de soporte.</T>}
        </>
      ) : (
        <>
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
          )) : <T color={c.gray} style={{ textAlign: 'center', marginTop: 30 }}>{vista === 'quejas' ? 'No hay reseñas por atender. ¡Bien!' : 'Aún no hay reseñas.'}</T>}
        </>
      )}
    </Screen>
  );
}
