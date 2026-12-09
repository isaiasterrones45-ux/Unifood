import { Ionicons } from '@expo/vector-icons';
import { Image, View } from 'react-native';
import { c } from '../constants/theme';
import { T } from './ui';

// Foto de perfil, o las iniciales si todavía no tiene foto.
export function Avatar({ name, photo, size = 90 }: { name: string; photo?: string; size?: number }) {
  if (photo) return <Image source={{ uri: photo }} style={{ width: size, height: size, borderRadius: size / 2 }} />;
  const ini = name.trim().split(/\s+/).slice(0, 2).map(w => w[0]?.toUpperCase() ?? '').join('');
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: c.green, alignItems: 'center', justifyContent: 'center' }}>
      {ini ? <T b size={size * 0.38} color={c.white}>{ini}</T> : <Ionicons name="person" size={size * 0.5} color={c.white} />}
    </View>
  );
}
