import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert } from 'react-native';
import { Btn, Field, Logo, Screen, T } from '../../components/ui';
import { c } from '../../constants/theme';
import { useStore } from '../../data/store';

export default function Registro() {
  const r = useRouter();
  const { setUser } = useStore();
  const [f, setF] = useState({ name: '', email: '', pass: '', pass2: '' });
  const set = (k: string) => (v: string) => setF(p => ({ ...p, [k]: v }));
  const registrar = () => {
    if (!f.name.trim() || !f.email.trim() || !f.pass) return Alert.alert('Completa todos los campos');
    if (f.pass !== f.pass2) return Alert.alert('Las contraseñas no coinciden');
    setUser({ name: f.name.trim(), email: f.email.trim() });
    r.replace('/alumno/home');
  };
  return (
    <Screen center>
      <Logo size={110} />
      <T b size={26}>Crear cuenta</T>
      <T color={c.gray}>Llena tus datos para empezar a pedir.</T>
      <Field placeholder="Nombre" value={f.name} onChangeText={set('name')} />
      <Field placeholder="Correo" value={f.email} onChangeText={set('email')} keyboardType="email-address" autoCapitalize="none" autoCorrect={false} />
      <Field placeholder="Contraseña" value={f.pass} onChangeText={set('pass')} secureTextEntry autoCapitalize="none" />
      <Field placeholder="Confirmar contraseña" value={f.pass2} onChangeText={set('pass2')} secureTextEntry autoCapitalize="none" />
      <Btn title="Registrarse" onPress={registrar} />
      <T>¿Ya tienes cuenta?</T>
      <Btn title="Iniciar sesión" kind="ghost" onPress={() => r.replace('/alumno/login')} />
    </Screen>
  );
}
