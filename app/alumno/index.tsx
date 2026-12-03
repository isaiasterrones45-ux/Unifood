import { useRouter } from 'expo-router';
import { Btn, Logo, Screen, T } from '../../components/ui';

export default function Bienvenida() {
  const router = useRouter();
  return (
    <Screen center>
      <Logo size={250} />
      <T b size={26}>¡Bienvenido a UniFood!</T>
      <T color="#7A7A7A" style={{ textAlign: 'center', marginBottom: 10 }}>Pide tu comida de la uni sin hacer filas.</T>
      <Btn title="Comenzar" onPress={() => router.push('/alumno/login')} />
      <Btn title="Volver" kind="ghost" onPress={() => router.replace('/')} />
    </Screen>
  );
}
