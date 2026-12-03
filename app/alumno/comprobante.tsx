import { Ionicons } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable } from 'react-native';
import { Btn, Header, Screen, T } from '../../components/ui';
import { c } from '../../constants/theme';
import { useStore } from '../../data/store';

export default function Comprobante() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const r = useRouter();
  const { update } = useStore();
  const [file, setFile] = useState('');
  const [sent, setSent] = useState(false);

  const pick = async () => {
    const res = await DocumentPicker.getDocumentAsync({ type: ['image/jpeg', 'image/png', 'application/pdf'] });
    if (res.canceled) return;
    const f = res.assets[0];
    if (f.size && f.size > 20 * 1024 * 1024) return Alert.alert('El archivo pesa más de 20 MB');
    setFile(f.name);
  };
  const enviar = () => {
    if (!file) return Alert.alert('Primero adjunta tu comprobante');
    update(id, { proof: true });
    setSent(true);
  };

  if (sent) {
    return (
      <Screen center>
        <Ionicons name="checkmark-circle" size={90} color={c.green} />
        <T b size={26}>¡Listo!</T>
        <T color={c.gray} style={{ textAlign: 'center' }}>Tu comprobante fue enviado con éxito.</T>
        <Btn title="Ver mis pedidos" onPress={() => r.replace('/alumno/pedidos')} />
        <Btn title="Volver al inicio" kind="ghost" onPress={() => r.replace('/alumno/home')} />
      </Screen>
    );
  }
  return (
    <Screen>
      <Header title="Subir comprobante" />
      <T b size={20}>Adjunta tu comprobante</T>
      <T color={c.gray}>Puedes subir una imagen en formato JPEG, JPG, PNG o PDF. Tamaño máximo: 20 MB.</T>
      <Pressable onPress={pick} style={{ borderWidth: 2, borderStyle: 'dashed', borderColor: c.orange, borderRadius: 18, padding: 36, alignItems: 'center', gap: 8, backgroundColor: c.white }}>
        <Ionicons name="cloud-upload" size={44} color={c.orange} />
        <T b>{file || 'Toca para elegir tu archivo'}</T>
      </Pressable>
      <Btn title="Enviar" onPress={enviar} />
    </Screen>
  );
}
