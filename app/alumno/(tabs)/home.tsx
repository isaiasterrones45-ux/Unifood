import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, View } from 'react-native';
import { CAT_ART, ProductArt } from '../../../components/ProductArt';
import { Btn, Header, ProductCard, Screen, T } from '../../../components/ui';
import { c } from '../../../constants/theme';
import { useStore } from '../../../data/store';

export default function Home() {
  const r = useRouter();
  const { user, products } = useStore();
  const top = products.filter(p => p.top && !p.soldOut).slice(0, 3);
  const promo = products.find(p => p.promo && !p.soldOut);
  return (
    <Screen>
      <Header title={`Hola, ${user.name.split(' ')[0]}!`} back={false} cart />
      <T color={c.gray}>¿Qué se te antoja hoy?</T>
      <Pressable onPress={() => r.push('/alumno/menu')} style={{ flexDirection: 'row', gap: 8, backgroundColor: c.white, borderRadius: 14, padding: 14, alignItems: 'center' }}>
        <Ionicons name="search" size={20} color={c.gray} /><T color={c.gray}>Buscar comida...</T>
      </Pressable>
      {promo && (
        <Pressable onPress={() => r.push('/alumno/promos')} style={{ backgroundColor: c.orange, borderRadius: 18, padding: 20, flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <View style={{ flex: 1, gap: 4 }}>
            <T b size={22} color={c.white}>¡Promoción del día!</T>
            <T color={c.white}>{promo.name} a solo ${promo.price}{promo.discount ? ` (-${promo.discount}%)` : ''}</T>
          </View>
          <ProductArt art={promo.art} cat={promo.cat} size={64} />
        </Pressable>
      )}
      <View style={{ flexDirection: 'row', gap: 10 }}>
        {(['Comida', 'Antojitos', 'Bebidas', 'Snacks'] as const).map(cat => (
          <Pressable key={cat} onPress={() => r.push({ pathname: '/alumno/menu', params: { cat } })} style={{ flex: 1, backgroundColor: c.white, borderRadius: 14, paddingVertical: 12, alignItems: 'center', gap: 6 }}>
            <ProductArt art={CAT_ART[cat]} size={46} round={12} /><T size={12} b>{cat}</T>
          </Pressable>
        ))}
      </View>
      <T b size={20}>Lo más pedido</T>
      {top.map(p => <ProductCard key={p.id} p={p} />)}
      <Btn title="¿Qué puedo comprar con mi presupuesto?" kind="green" onPress={() => r.push('/alumno/presupuesto')} />
    </Screen>
  );
}
