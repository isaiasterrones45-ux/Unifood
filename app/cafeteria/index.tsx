import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { Btn, Field, Logo, Screen, T } from '../../components/ui';
import { c } from '../../constants/theme';
import { useStore } from '../../data/store';

// Acceso del personal de cafetería con su cuenta (correo y contraseña).
export default function CafeteriaLogin() {
  const r = useRouter();
  const { login, loggedIn, role } = useStore();
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [busy, setBusy] = useState(false);
  // Si ya habías entrado antes, pasas directo al panel.
  useEffect(() => { if (loggedIn && role === 'staff') r.replace('/cafeteria/pedidos'); }, [loggedIn, role]); // eslint-disable-line react-hooks/exhaustive-deps
  const entrar = async () => {
    if (busy) return;
    if (!email.trim() || !pass) return Alert.alert('Escribe el correo y la contraseña');
    setBusy(true);
    const error = await login(email, pass, 'staff');
    setBusy(false);
    if (error) return Alert.alert(error);
    r.replace('/cafeteria/pedidos');
  };
  return (
    <Screen center>
      <Logo size={110} />
      <T b size={26}>Cafetería</T>
      <T color={c.gray}>Entra con la cuenta del personal</T>
      <Field placeholder="Correo" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" autoCorrect={false} />
      <Field placeholder="Contraseña" value={pass} onChangeText={setPass} secureTextEntry autoCapitalize="none" onSubmitEditing={entrar} />
      <Btn title={busy ? 'Entrando...' : 'Entrar'} kind="green" onPress={entrar} />
      <Btn title="Volver" kind="ghost" onPress={() => r.replace('/')} />
    </Screen>
  );
}
