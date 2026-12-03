import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { c } from '../../../constants/theme';

const icon = (name: any) => ({ tabBarIcon: ({ color, size }: { color: string; size: number }) => <Ionicons name={name} color={color} size={size} /> });

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: c.orange, tabBarInactiveTintColor: '#CFE3D8', tabBarStyle: { backgroundColor: c.green } }}>
      <Tabs.Screen name="home" options={{ title: 'Inicio', ...icon('home') }} />
      <Tabs.Screen name="menu" options={{ title: 'Menú', ...icon('restaurant') }} />
      <Tabs.Screen name="promos" options={{ title: 'Promos', ...icon('pricetag') }} />
      <Tabs.Screen name="pedidos" options={{ title: 'Pedidos', ...icon('receipt') }} />
      <Tabs.Screen name="perfil" options={{ title: 'Perfil', ...icon('person') }} />
    </Tabs>
  );
}
