import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, View } from 'react-native';
import { Avatar } from '../../../components/Avatar';
import { Horario } from '../../../components/Horario';
import { Box, Btn, Field, Header, Screen, T } from '../../../components/ui';
import { c } from '../../../constants/theme';
import { useStore } from '../../../data/store';

// Fila de dato en modo lectura. `locked` = dato protegido.
const Info = ({ icon, label, value, locked }: { icon: any; label: string; value: string; locked?: boolean }) => (
  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
    <Ionicons name={icon} size={22} color={c.green} />
    <View style={{ flex: 1 }}>
      <T size={12} color={c.gray}>{label}</T>
      <T b color={value ? c.dark : c.gray}>{value || 'Sin registrar'}</T>
    </View>
    {locked && <Ionicons name="lock-closed" size={16} color={c.gray} />}
  </View>
);

const Err = ({ m }: { m?: string }) => (m ? <T size={12} color={c.red}>{m}</T> : null);

export default function Perfil() {
  const r = useRouter();
  const { user, logout, updateProfile, unread } = useStore();
  const [edit, setEdit] = useState(false);
  const [f, setF] = useState({ name: '', phone: '', career: '', group: '', photo: '' });
  const [err, setErr] = useState<Record<string, string>>({});

  const empezar = () => {
    setF({ name: user.name, phone: user.phone, career: user.career, group: user.group, photo: user.photo });
    setErr({});
    setEdit(true);
  };
  const foto = async () => {
    try {
      const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1], quality: 0.4, base64: true });
      if (res.canceled) return;
      const a = res.assets[0];
      if (a.base64) setF(p => ({ ...p, photo: `data:${a.mimeType ?? 'image/jpeg'};base64,${a.base64}` }));
    } catch {
      Alert.alert('No se pudo abrir tu galería');
    }
  };
  const guardar = async () => {
    const e: Record<string, string> = {};
    if (f.name.trim().length < 3) e.name = 'Escribe tu nombre completo.';
    if (f.phone && !/^\d{10}$/.test(f.phone)) e.phone = 'El teléfono debe tener 10 dígitos.';
    if (f.career && f.career.trim().length < 3) e.career = 'Escribe el nombre de tu carrera.';
    if (f.group && !/^[A-Za-z0-9\- ]{1,10}$/.test(f.group.trim())) e.group = 'Máximo 10 caracteres, sin símbolos (ej. 5A).';
    setErr(e);
    if (Object.keys(e).length) return;
    const error = await updateProfile({ name: f.name.trim(), phone: f.phone, career: f.career.trim(), group: f.group.trim().toUpperCase(), photo: f.photo });
    if (error) return Alert.alert('No se pudo guardar', error);
    setEdit(false);
    Alert.alert('Perfil actualizado', 'Tus datos se guardaron correctamente.');
  };

  const items: [string, any, () => void, number?][] = [
    ['Mis pedidos', 'receipt', () => r.push('/alumno/pedidos')],
    ['Notificaciones', 'notifications', () => r.push('/alumno/notificaciones'), unread],
    ['Ayuda y soporte', 'help-circle', () => r.push('/alumno/ayuda')],
  ];

  return (
    <Screen>
      <Header title="Perfil" back={false} />
      <View style={{ alignItems: 'center', gap: 6 }}>
        <Pressable onPress={edit ? foto : undefined}>
          <Avatar name={edit ? f.name : user.name} photo={edit ? f.photo : user.photo} size={96} />
          {edit && (
            <View style={{ position: 'absolute', right: -2, bottom: -2, backgroundColor: c.orange, borderRadius: 16, padding: 6 }}>
              <Ionicons name="camera" size={16} color={c.white} />
            </View>
          )}
        </Pressable>
        {edit && f.photo ? <Pressable onPress={() => setF(p => ({ ...p, photo: '' }))}><T size={13} b color={c.red}>Quitar foto</T></Pressable> : null}
        {!edit && <><T b size={22}>{user.name}</T><T color={c.gray}>{user.email}</T></>}
        {edit && <T size={13} color={c.gray}>Toca la foto para cambiarla</T>}
      </View>

      {!edit ? (
        <>
          <Box>
            <Info icon="person" label="Nombre completo" value={user.name} />
            <Info icon="id-card" label="Matrícula" value={user.matricula} locked />
            <Info icon="mail" label="Correo electrónico" value={user.email} locked />
            <Info icon="call" label="Teléfono" value={user.phone} />
            <Info icon="school" label="Carrera" value={user.career} />
            <Info icon="people" label="Grupo" value={user.group} />
          </Box>
          <Btn title="Editar perfil" onPress={empezar} />
        </>
      ) : (
        <Box>
          <T b>Nombre completo</T>
          <Field value={f.name} onChangeText={v => setF({ ...f, name: v })} placeholder="Nombre completo" />
          <Err m={err.name} />
          <T b>Teléfono</T>
          <Field value={f.phone} onChangeText={v => setF({ ...f, phone: v.replace(/\D/g, '').slice(0, 10) })} placeholder="10 dígitos" keyboardType="number-pad" />
          <Err m={err.phone} />
          <T b>Carrera</T>
          <Field value={f.career} onChangeText={v => setF({ ...f, career: v })} placeholder="Ej. Ingeniería en Sistemas" />
          <Err m={err.career} />
          <T b>Grupo</T>
          <Field value={f.group} onChangeText={v => setF({ ...f, group: v })} placeholder="Ej. 5A" autoCapitalize="characters" />
          <Err m={err.group} />
          <View style={{ backgroundColor: c.cream, borderRadius: 12, padding: 12, gap: 8 }}>
            <Info icon="id-card" label="Matrícula" value={user.matricula} locked />
            <Info icon="mail" label="Correo electrónico" value={user.email} locked />
            <T size={12} color={c.gray}>La matrícula y el correo están protegidos y no se pueden modificar aquí. Si hay un error, repórtalo en "Ayuda y soporte".</T>
          </View>
          <Btn title="Guardar cambios" onPress={guardar} />
          <Btn title="Cancelar" kind="ghost" onPress={() => { setEdit(false); setErr({}); }} />
        </Box>
      )}

      {!edit && (
        <>
          <Horario />
          {items.map(([t, i, fn, badge]) => (
            <Pressable key={t} onPress={fn} style={({ pressed }) => ({ flexDirection: 'row', gap: 12, backgroundColor: c.white, padding: 16, borderRadius: 14, alignItems: 'center', opacity: pressed ? 0.8 : 1 })}>
              <Ionicons name={i} size={22} color={c.green} />
              <T>{t}</T>
              <View style={{ flex: 1 }} />
              {badge ? <View style={{ backgroundColor: c.orange, borderRadius: 10, minWidth: 22, alignItems: 'center', paddingHorizontal: 6 }}><T b size={12} color={c.white}>{badge}</T></View> : null}
              <Ionicons name="chevron-forward" size={18} color={c.gray} />
            </Pressable>
          ))}
          <Btn title="Cerrar sesión" kind="ghost" onPress={() => { r.replace('/alumno/login'); logout(); }} />
        </>
      )}
    </Screen>
  );
}
