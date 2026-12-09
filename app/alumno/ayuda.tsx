import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Alert, LayoutAnimation, Pressable, View } from 'react-native';
import { Horario } from '../../components/Horario';
import { Box, Btn, Field, Header, Screen, T } from '../../components/ui';
import { c } from '../../constants/theme';
import { useStore } from '../../data/store';

const FAQ = [
  { q: '¿Cómo realizar un pedido?', a: 'Entra al Menú, elige tus productos y toca "+" para agregarlos (si piden guisado o sabor, elígelo en el detalle). Abre el carrito, revisa tu pedido y toca "Continuar con el pago". Elige cómo pagar y confirma.' },
  { q: '¿Cómo cancelar un pedido?', a: 'Ve a Pedidos, abre el pedido y toca "Cancelar pedido". Solo se puede cancelar mientras esté Pendiente. Si ya está en preparación, acércate a la cafetería para avisar.' },
  { q: '¿Cómo utilizar una promoción?', a: 'Entra a la pestaña Promos. Ahí verás los productos con descuento, con el precio original tachado y el nuevo precio. Toca "+" y se agregará al carrito con el precio promocional.' },
  { q: '¿Cómo realizar un pago?', a: 'Al continuar con tu pedido elige: tarjeta, transferencia o efectivo. Con transferencia, después de pagar sube tu comprobante desde la pantalla de confirmación. Con efectivo pagas al recoger.' },
  { q: '¿Cómo consultar el estado de mi pedido?', a: 'En Pedidos verás todos tus pedidos con su estado (Pendiente, En preparación, Listo para recoger, Completado o Cancelado). También te llegará una notificación con cada cambio.' },
  { q: '¿Cuál es el horario de atención?', a: 'Lunes a viernes de 7:30 AM a 3:00 PM. Sábado y domingo la cafetería está cerrada. Fuera de horario puedes armar tu carrito, pero no se puede enviar el pedido.' },
];
const MOTIVOS = ['Problema con un pedido', 'Pago', 'Promociones', 'Mi cuenta', 'Sugerencia', 'Otro'];

function Faq({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const toggle = () => { LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut); setOpen(o => !o); };
  return (
    <Pressable onPress={toggle} style={{ backgroundColor: c.white, borderRadius: 14, padding: 14, gap: 8 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <T b size={15} style={{ flex: 1 }}>{q}</T>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={20} color={c.orange} />
      </View>
      {open && <T size={14} color={c.gray}>{a}</T>}
    </Pressable>
  );
}

export default function Ayuda() {
  const { user, sendTicket } = useStore();
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [motive, setMotive] = useState('');
  const [text, setText] = useState('');
  const [sent, setSent] = useState(false);

  const enviar = async () => {
    if (name.trim().length < 3) return Alert.alert('Escribe tu nombre');
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return Alert.alert('Escribe un correo válido');
    if (!motive) return Alert.alert('Elige el motivo de tu consulta');
    if (text.trim().length < 10) return Alert.alert('Cuéntanos un poco más', 'Describe el problema con al menos 10 caracteres.');
    const error = await sendTicket({ name: name.trim(), email: email.trim().toLowerCase(), motive, text: text.trim() });
    if (error) return Alert.alert('No se pudo enviar', error);
    setSent(true);
  };
  const otra = () => { setMotive(''); setText(''); setSent(false); };

  return (
    <Screen>
      <Header title="Ayuda y soporte" />
      <T b size={20}>Preguntas frecuentes</T>
      {FAQ.map(f => <Faq key={f.q} q={f.q} a={f.a} />)}
      <Horario />
      <T b size={20} style={{ marginTop: 4 }}>¿Tienes dudas o un problema?</T>
      {sent ? (
        <Box>
          <View style={{ alignItems: 'center', gap: 6, paddingVertical: 10 }}>
            <Ionicons name="checkmark-circle" size={64} color={c.green} />
            <T b size={20}>¡Consulta enviada!</T>
            <T color={c.gray} style={{ textAlign: 'center' }}>Recibimos tu mensaje. La cafetería lo revisará y te responderá lo antes posible.</T>
          </View>
          <Btn title="Enviar otra consulta" kind="ghost" onPress={otra} />
        </Box>
      ) : (
        <Box>
          <T b>Nombre</T>
          <Field value={name} onChangeText={setName} placeholder="Tu nombre" />
          <T b>Correo electrónico</T>
          <Field value={email} onChangeText={setEmail} placeholder="Correo" keyboardType="email-address" autoCapitalize="none" autoCorrect={false} />
          <T b>Motivo de la consulta</T>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {MOTIVOS.map(m => (
              <Pressable key={m} onPress={() => setMotive(m)} style={{ backgroundColor: motive === m ? c.green : c.cream, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20 }}>
                <T b size={13} color={motive === m ? c.white : c.dark}>{m}</T>
              </Pressable>
            ))}
          </View>
          <T b>Descripción del problema</T>
          <Field value={text} onChangeText={setText} placeholder="Cuéntanos qué pasó..." multiline style={{ minHeight: 110, textAlignVertical: 'top' }} />
          <Btn title="Enviar" onPress={enviar} />
        </Box>
      )}
    </Screen>
  );
}
