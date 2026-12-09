import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert } from 'react-native';
import { Btn, Field, Logo, Screen, T } from '../../components/ui';
import { c } from '../../constants/theme';
import { useStore } from '../../data/store';

export default function Login() {
  const r = useRouter();
  const { login } = useStore();
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [busy, setBusy] = useState(false);
  const entrar = async () => {
    if (busy) return;
    if (!email.trim() || !pass) return Alert.alert('Escribe tu correo y contraseña');
    setBusy(true);
    const error = await login(email, pass);
    setBusy(false);
    if (error) return Alert.alert(error);
    r.replace('/alumno/home');
  };
  return (
    <Screen center>
      <Logo size={130} />
      <T b size={26}>¡Qué bueno verte de nuevo!</T>
      <Field placeholder="Correo" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" autoCorrect={false} />
      <Field placeholder="Contraseña" value={pass} onChangeText={setPass} secureTextEntry autoCapitalize="none" />
      <T size={14} color={c.green} style={{ alignSelf: 'flex-end' }}>¿Olvidaste tu contraseña?</T>
      <Btn title={busy ? 'Entrando...' : 'Iniciar sesión'} onPress={entrar} />
      <T>¿No tienes cuenta?</T>
      <Btn title="Regístrate" kind="ghost" onPress={() => r.push('/alumno/registro')} />
    </Screen>
  );
}
