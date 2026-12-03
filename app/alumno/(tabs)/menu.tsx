import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Field, Header, ProductCard, Screen, T } from '../../../components/ui';
import { c } from '../../../constants/theme';
import { useStore } from '../../../data/store';

const CATS = ['Todo', 'Comida', 'Antojitos', 'Bebidas', 'Snacks'];

export default function Menu() {
  const params = useLocalSearchParams<{ cat?: string }>();
  const { products } = useStore();
  const [cat, setCat] = useState(params.cat ?? 'Todo');
  const [q, setQ] = useState('');
  const n = Number(q);
  // Si escribes un número, filtra por presupuesto; si no, busca por nombre.
  const list = products.filter(p => (cat === 'Todo' || p.cat === cat) && (!q.trim() || (isNaN(n) ? p.name.toLowerCase().includes(q.toLowerCase()) : p.price <= n)));
  return (
    <Screen>
      <Header title="Menú" back={false} cart />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {CATS.map(x => (
          <Pressable key={x} onPress={() => setCat(x)} style={{ backgroundColor: cat === x ? c.green : c.white, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20 }}>
            <T b size={14} color={cat === x ? c.white : c.dark}>{x}</T>
          </Pressable>
        ))}
      </View>
      <Field placeholder="Busca por nombre o escribe tu presupuesto ($)" value={q} onChangeText={setQ} />
      {list.length ? list.map(p => <ProductCard key={p.id} p={p} />) : <T color={c.gray}>No hay productos con ese filtro.</T>}
    </Screen>
  );
}
