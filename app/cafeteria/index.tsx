import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert } from 'react-native';
import { Btn, Field, Logo, Screen, T } from '../../components/ui';
import { c, CAFE_PIN } from '../../constants/theme';

// Acceso del personal de cafetería con PIN (demo, sin backend).
export default function CafeteriaLogin() {
  const r = useRouter();
  const [pin, setPin] = useState('');
  const entrar = () => (pin === CAFE_PIN ? r.replace('/cafeteria/pedidos') : Alert.alert('PIN incorrecto'));
  return (
    <Screen center>
      <Logo size={110} />
      <T b size={26}>Cafetería</T>
      <T color={c.gray}>Ingresa el PIN del personal</T>
      <Field placeholder="PIN" value={pin} onChangeText={setPin} keyboardType="number-pad" secureTextEntry maxLength={4} onSubmitEditing={entrar} />
      <Btn title="Entrar" kind="green" onPress={entrar} />
      <Btn title="Volver" kind="ghost" onPress={() => r.replace('/')} />
      <T size={12} color={c.gray}>PIN de prueba: {CAFE_PIN}</T>
    </Screen>
  );
}
