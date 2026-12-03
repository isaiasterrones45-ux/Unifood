import { useState } from 'react';
import { Field, Header, ProductCard, Screen, T } from '../../components/ui';
import { c } from '../../constants/theme';
import { useStore } from '../../data/store';

export default function Presupuesto() {
  const { products } = useStore();
  const [b, setB] = useState('50');
  const list = products.filter(p => p.price <= Number(b));
  return (
    <Screen>
      <Header title="¿Qué puedo comprar con?" />
      <T b>Ingresa tu presupuesto</T>
      <Field placeholder="$ 50" value={b} onChangeText={setB} keyboardType="numeric" />
      <T b size={18}>Opciones disponibles</T>
      {list.length ? list.map(p => <ProductCard key={p.id} p={p} />) : <T color={c.gray}>Con ese presupuesto no alcanza para nada todavía.</T>}
    </Screen>
  );
}
