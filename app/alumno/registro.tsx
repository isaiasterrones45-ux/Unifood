import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert } from 'react-native';
import { Btn, Field, Logo, Screen, T } from '../../components/ui';
import { c } from '../../constants/theme';
import { useStore } from '../../data/store';

export default function Registro() {
  const r = useRouter();
  const { register } = useStore();
  const [f, setF] = useState({ name: '', matricula: '', email: '', pass: '', pass2: '' });
  const [busy, setBusy] = useState(false);
  const set = (k: string) => (v: string) => setF(p => ({ ...p, [k]: v }));
  const registrar = async () => {
    if (busy) return;
    if (!f.name.trim() || !f.matricula.trim() || !f.email.trim() || !f.pass) return Alert.alert('Completa todos los campos');
    if (f.name.trim().length < 3) return Alert.alert('Escribe tu nombre completo');
    if (!/^[A-Za-z0-9]{5,12}$/.test(f.matricula.trim())) return Alert.alert('Matrícula no válida', 'Usa de 5 a 12 letras o números, sin espacios.');
    if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) return Alert.alert('Escribe un correo válido');
    if (f.pass.length < 6) return Alert.alert('La contraseña debe tener al menos 6 caracteres');
    if (f.pass !== f.pass2) return Alert.alert('Las contraseñas no coinciden');
    setBusy(true);
    const error = await register(f.name, f.email, f.pass, f.matricula);
    setBusy(false);
    if (error) return Alert.alert(error);
    r.replace('/alumno/home');
  };
  return (
    <Screen center>
      <Logo size={110} />
      <T b size={26}>Crear cuenta</T>
      <T color={c.gray}>Llena tus datos para empezar a pedir.</T>
      <Field placeholder="Nombre completo" value={f.name} onChangeText={set('name')} />
      <Field placeholder="Matrícula" value={f.matricula} onChangeText={set('matricula')} autoCapitalize="characters" autoCorrect={false} />
      <Field placeholder="Correo" value={f.email} onChangeText={set('email')} keyboardType="email-address" autoCapitalize="none" autoCorrect={false} />
      <Field placeholder="Contraseña (mínimo 6 caracteres)" value={f.pass} onChangeText={set('pass')} secureTextEntry autoCapitalize="none" />
      <Field placeholder="Confirmar contraseña" value={f.pass2} onChangeText={set('pass2')} secureTextEntry autoCapitalize="none" />
      <Btn title={busy ? 'Creando cuenta...' : 'Registrarse'} onPress={registrar} />
      <T>¿Ya tienes cuenta?</T>
      <Btn title="Iniciar sesión" kind="ghost" onPress={() => r.replace('/alumno/login')} />
    </Screen>
  );
}
