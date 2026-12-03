import { useRouter } from 'expo-router';
import { View } from 'react-native';
import { Btn, Logo, Screen } from '../components/ui';

export default function Inicio() {
  const router = useRouter();
  return (
    <Screen center>
      <Logo size={230} />
      <View style={{ width: '100%', gap: 14, marginTop: 20 }}>
        <Btn title="Alumnos" onPress={() => router.push('/alumno')} />
        <Btn title="Cafetería" kind="green" onPress={() => router.push('/cafeteria')} />
      </View>
    </Screen>
  );
}
