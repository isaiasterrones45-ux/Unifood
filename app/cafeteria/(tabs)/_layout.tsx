import { Ionicons } from '@expo/vector-icons';
import { Tabs, useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';
import { Vibration } from 'react-native';
import { c } from '../../../constants/theme';
import { useStore } from '../../../data/store';

const icon = (name: any) => ({ tabBarIcon: ({ color, size }: { color: string; size: number }) => <Ionicons name={name} color={color} size={size} /> });

export default function CafeTabs() {
  const r = useRouter();
  const { orders, loggedIn, role } = useStore();

  // Solo entra el personal de cafetería.
  useEffect(() => {
    if (!loggedIn || role === 'student') r.replace('/cafeteria');
  }, [loggedIn, role]); // eslint-disable-line react-hooks/exhaustive-deps

  const nuevos = orders.filter(o => o.status === 'Nuevo').length;
  const prev = useRef(nuevos);

  // Vibra cuando entra un pedido nuevo, sin importar en qué pestaña estés.
  useEffect(() => {
    if (nuevos > prev.current) Vibration.vibrate([0, 300, 150, 300]);
    prev.current = nuevos;
  }, [nuevos]);

  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: c.orange, tabBarInactiveTintColor: '#CFE3D8', tabBarStyle: { backgroundColor: c.green } }}>
      <Tabs.Screen name="pedidos" options={{ title: 'Pedidos', tabBarBadge: nuevos > 0 ? nuevos : undefined, ...icon('receipt') }} />
      <Tabs.Screen name="productos" options={{ title: 'Productos', ...icon('restaurant') }} />
      <Tabs.Screen name="promos" options={{ title: 'Promos', ...icon('pricetags') }} />
      <Tabs.Screen name="resenas" options={{ title: 'Reseñas', ...icon('chatbubbles') }} />
      <Tabs.Screen name="resumen" options={{ title: 'Resumen', ...icon('stats-chart') }} />
    </Tabs>
  );
}
