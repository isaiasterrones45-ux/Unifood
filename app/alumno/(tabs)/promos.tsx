import { Header, ProductCard, Screen, T } from '../../../components/ui';
import { c } from '../../../constants/theme';
import { useStore } from '../../../data/store';

export default function Promos() {
  const { products } = useStore();
  const list = products.filter(p => p.promo);
  return (
    <Screen>
      <Header title="Promociones" back={false} cart />
      <T b size={26} color={c.white} style={{ backgroundColor: c.orange, borderRadius: 18, padding: 28, textAlign: 'center', overflow: 'hidden' }}>¡Promoción del día! 🎉</T>
      {list.length ? list.map(p => <ProductCard key={p.id} p={p} />) : <T color={c.gray}>Hoy no hay promociones. ¡Vuelve pronto!</T>}
    </Screen>
  );
}
