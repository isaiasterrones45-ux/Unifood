import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';
import { Header, ProductCard, Screen, T } from '../../../components/ui';
import { c } from '../../../constants/theme';
import { useStore } from '../../../data/store';

// Las promociones que la cafetería activa aparecen aquí automáticamente.
export default function Promos() {
  const { products } = useStore();
  const list = products.filter(p => p.promo);
  return (
    <Screen>
      <Header title="Promociones" back={false} cart />
      <View style={{ backgroundColor: c.orange, borderRadius: 18, padding: 22, alignItems: 'center', gap: 6 }}>
        <Ionicons name="pricetags" size={34} color={c.white} />
        <T b size={22} color={c.white}>¡Promociones del día!</T>
        <T color={c.white} size={14}>{list.length ? `${list.length} producto${list.length > 1 ? 's' : ''} con descuento` : 'Vuelve pronto'}</T>
      </View>
      {list.length ? list.map(p => <ProductCard key={p.id} p={p} />) : (
        <View style={{ alignItems: 'center', gap: 8, marginTop: 20 }}>
          <Ionicons name="pricetag-outline" size={48} color={c.gray} />
          <T color={c.gray} style={{ textAlign: 'center' }}>Hoy no hay promociones activas. Te avisaremos cuando haya una nueva.</T>
        </View>
      )}
    </Screen>
  );
}
