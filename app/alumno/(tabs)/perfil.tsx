import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Alert, Pressable, View } from 'react-native';
import { Btn, Header, Screen, T } from '../../../components/ui';
import { c } from '../../../constants/theme';
import { useStore } from '../../../data/store';

export default function Perfil() {
  const r = useRouter();
  const { user, logout } = useStore();
  const items: [string, any, () => void][] = [
    ['Mis pedidos', 'receipt', () => r.push('/alumno/pedidos')],
    ['Mis datos', 'person', () => Alert.alert('Próximamente')],
    ['Horarios', 'time', () => Alert.alert('Próximamente')],
    ['Notificaciones', 'notifications', () => Alert.alert('Próximamente')],
    ['Ayuda y soporte', 'help-circle', () => Alert.alert('Próximamente')],
  ];
  return (
    <Screen>
      <Header title="Perfil" back={false} />
      <View style={{ alignItems: 'center', gap: 4 }}>
        <View style={{ width: 90, height: 90, borderRadius: 45, backgroundColor: c.green, alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="person" size={46} color={c.white} />
        </View>
        <T b size={22}>{user.name}</T><T color={c.gray}>{user.email}</T>
      </View>
      {items.map(([t, i, f]) => (
        <Pressable key={t} onPress={f} style={{ flexDirection: 'row', gap: 12, backgroundColor: c.white, padding: 16, borderRadius: 14, alignItems: 'center' }}>
          <Ionicons name={i} size={22} color={c.green} /><T>{t}</T>
        </Pressable>
      ))}
      <Btn title="Cerrar sesión" kind="ghost" onPress={() => { logout(); r.replace('/alumno/login'); }} />
    </Screen>
  );
}
