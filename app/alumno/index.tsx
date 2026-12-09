import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Btn, Logo, Screen, T } from '../../components/ui';
import { useStore } from '../../data/store';

export default function Bienvenida() {
  const router = useRouter();
  const { loggedIn, role } = useStore();
  // Si ya iniciaste sesión antes, entras directo.
  useEffect(() => { if (loggedIn && role === 'student') router.replace('/alumno/home'); }, [loggedIn, role]); // eslint-disable-line react-hooks/exhaustive-deps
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
