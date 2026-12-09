import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, View } from 'react-native';
import { ProductArt } from '../../../components/ProductArt';
import { Box, Btn, DiscountBadge, Header, PriceTag, Row, Screen, Stars, T } from '../../../components/ui';
import { c } from '../../../constants/theme';
import { ratingOf, useStore } from '../../../data/store';

export default function Producto() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const r = useRouter();
  const { add, products, reviews } = useStore();
  const p = products.find(x => x.id === id);
  const [qty, setQty] = useState(1);
  const [ex, setEx] = useState<string[]>([]);
  const [fav, setFav] = useState(false);
  const [pick, setPick] = useState('');
  if (!p) return <Screen><Header title="Producto" /><T>No se encontró el producto.</T></Screen>;
  const EXTRAS = p.extras ?? [];
  const rt = ratingOf(reviews, p.id);
  const mine = reviews.filter(x => x.productId === p.id).slice(0, 5);
  const unit = p.price + EXTRAS.filter(e => ex.includes(e.n)).reduce((a, e) => a + e.p, 0);
  const toggle = (n: string) => setEx(v => (v.includes(n) ? v.filter(x => x !== n) : [...v, n]));
  return (
    <Screen>
      <Header title="Producto" />
      <View style={{ height: 190, backgroundColor: c.white, borderRadius: 20, alignItems: 'center', justifyContent: 'center' }}>
        <ProductArt art={p.art} cat={p.cat} size={150} round={24} />
        <Pressable onPress={() => setFav(!fav)} style={{ position: 'absolute', top: 12, right: 12 }}>
          <Ionicons name={fav ? 'heart' : 'heart-outline'} size={28} color={c.orange} />
        </Pressable>
      </View>
      <Row>
        <View style={{ flex: 1, gap: 4 }}>
          <T b size={24}>{p.name}</T>
          {p.discount ? <View style={{ flexDirection: 'row' }}><DiscountBadge pct={p.discount} big /></View> : null}
        </View>
        <PriceTag p={p} size={22} />
      </Row>
      {rt.count > 0 ? <T color={c.orange}>★ {rt.avg.toFixed(1)} · {rt.count} reseña{rt.count > 1 ? 's' : ''}</T> : null}
      <T color={c.gray}>{p.desc}</T>
      <Row>
        <T b>Cantidad</T>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          <Pressable onPress={() => setQty(Math.max(1, qty - 1))}><Ionicons name="remove-circle" size={32} color={c.green} /></Pressable>
          <T b size={20}>{qty}</T>
          <Pressable onPress={() => setQty(qty + 1)}><Ionicons name="add-circle" size={32} color={c.green} /></Pressable>
        </View>
      </Row>
      {p.choice && (
        <Box>
          <T b>{p.choice.label}</T>
          {p.choice.options.map(o => (
            <Pressable key={o} onPress={() => setPick(o)}>
              <Row>
                <T>{o}</T>
                <Ionicons name={pick === o ? 'radio-button-on' : 'radio-button-off'} size={26} color={c.orange} />
              </Row>
            </Pressable>
          ))}
        </Box>
      )}
      {EXTRAS.length > 0 && (
        <Box>
          <T b>Elige extras</T>
          {EXTRAS.map(e => (
            <Pressable key={e.n} onPress={() => toggle(e.n)}>
              <Row>
                <T>{e.n} (+${e.p})</T>
                <Ionicons name={ex.includes(e.n) ? 'checkbox' : 'square-outline'} size={26} color={c.green} />
              </Row>
            </Pressable>
          ))}
        </Box>
      )}
      {p.soldOut ? (
        <T b color={c.red} style={{ textAlign: 'center' }}>Este producto está agotado por ahora.</T>
      ) : (
        <Btn
          title={`Agregar al carrito · $${unit * qty}`}
          onPress={() => {
            if (p.choice && !pick) return Alert.alert(p.choice.label);
            // La opción elegida va en el nombre, así se ve igual en carrito y en cafetería.
            const name = pick ? `${p.name} · ${pick}` : p.name;
            add({ key: p.id + pick + ex.slice().sort().join(), id: p.id, name, unit, qty, extras: ex });
            r.push('/alumno/carrito');
          }}
        />
      )}
      <T b size={20} style={{ marginTop: 6 }}>Reseñas</T>
      {mine.length === 0 ? (
        <T color={c.gray}>Aún no hay reseñas. Después de recibir tu pedido podrás dejar la primera desde "Mis pedidos".</T>
      ) : (
        mine.map(x => (
          <Box key={x.id}>
            <Row><Stars value={x.stars} size={18} /><T size={12} color={c.gray}>{new Date(x.ts).toLocaleDateString()}</T></Row>
            {x.item !== p.name ? <T size={13} b color={c.green}>{x.item}</T> : null}
            {x.comment ? <T>{x.comment}</T> : null}
            <T size={12} color={c.gray}>— {x.author}</T>
          </Box>
        ))
      )}
    </Screen>
  );
}
