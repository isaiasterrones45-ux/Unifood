import { Ionicons } from '@expo/vector-icons';
import { Pressable, Switch, View } from 'react-native';
import { ProductArt } from '../../../components/ProductArt';
import { Box, Header, Row, Screen, T } from '../../../components/ui';
import { c } from '../../../constants/theme';
import { useStore } from '../../../data/store';

// La cafetería controla qué se puede pedir: agotado, promoción y precio.
// Los cambios se reflejan al instante en la app del alumno.
export default function ProductosCafeteria() {
  const { baseProducts: products, promos, patchProduct } = useStore();
  const agotados = products.filter(p => p.soldOut).length;
  return (
    <Screen>
      <Header title="Productos" back={false} />
      <T color={c.gray}>Apaga "Disponible" cuando se acabe algo y los alumnos ya no podrán pedirlo.{agotados ? ` (${agotados} agotado${agotados > 1 ? 's' : ''})` : ''}</T>
      {products.map(p => (
        <Box key={p.id}>
          <Row>
            <ProductArt art={p.art} cat={p.cat} size={56} />
            <View style={{ flex: 1 }}>
              <T b size={16}>{p.name}</T>
              <T size={12} color={c.gray}>{p.cat}</T>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Pressable onPress={() => patchProduct(p.id, { price: Math.max(5, p.price - 5) })}><Ionicons name="remove-circle" size={28} color={c.green} /></Pressable>
              <T b size={17} style={{ minWidth: 42, textAlign: 'center' }}>${p.price}</T>
              <Pressable onPress={() => patchProduct(p.id, { price: p.price + 5 })}><Ionicons name="add-circle" size={28} color={c.green} /></Pressable>
            </View>
          </Row>
          <Row>
            <T>Disponible</T>
            <Switch value={!p.soldOut} onValueChange={v => patchProduct(p.id, { soldOut: !v })} trackColor={{ true: c.green, false: '#CCCCCC' }} thumbColor={c.white} />
          </Row>
          {promos.some(x => x.productId === p.id && x.active) && (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Ionicons name="pricetag" size={16} color={c.orange} /><T size={13} b color={c.orange}>Tiene una promoción activa (se administra en Promos)</T>
            </View>
          )}
        </Box>
      ))}
    </Screen>
  );
}
