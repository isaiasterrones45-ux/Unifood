import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Alert, Pressable, View } from 'react-native';
import { Header, Screen, T } from '../../components/ui';
import { c } from '../../constants/theme';
import { MyNotif, NotifKind, useStore } from '../../data/store';

const META: Record<NotifKind, { icon: any; color: string }> = {
  preparacion: { icon: 'flame', color: c.amber },
  listo: { icon: 'bag-check', color: c.green },
  entregado: { icon: 'checkmark-done-circle', color: c.gray },
  cancelado: { icon: 'close-circle', color: c.red },
  promo: { icon: 'pricetags', color: c.orange },
};

function Item({ n }: { n: MyNotif }) {
  const r = useRouter();
  const { markRead, removeNotif } = useStore();
  const m = META[n.kind];
  return (
    <Pressable
      onPress={() => { markRead(n.id); if (n.link) r.push(n.link as any); }}
      style={({ pressed }) => ({ flexDirection: 'row', gap: 12, backgroundColor: n.read ? c.white : '#FFEAD8', borderRadius: 16, padding: 14, alignItems: 'flex-start', opacity: pressed ? 0.85 : 1, borderWidth: n.read ? 0 : 1, borderColor: '#F7C9A3' })}
    >
      <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: m.color, alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name={m.icon} size={24} color={c.white} />
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          {!n.read && <View style={{ width: 9, height: 9, borderRadius: 5, backgroundColor: c.orange }} />}
          <T b size={16} style={{ flex: 1 }}>{n.title}</T>
        </View>
        <T size={14} color={c.dark}>{n.body}</T>
        <T size={12} color={c.gray}>{new Date(n.ts).toLocaleString()}</T>
        {!n.read && (
          <Pressable onPress={() => markRead(n.id)} hitSlop={6}><T size={12} b color={c.green}>Marcar como leída</T></Pressable>
        )}
      </View>
      <Pressable onPress={() => removeNotif(n.id)} hitSlop={10}><Ionicons name="trash-outline" size={20} color={c.gray} /></Pressable>
    </Pressable>
  );
}

export default function Notificaciones() {
  const { notifs, unread, markAllRead, clearNotifs } = useStore();
  return (
    <Screen>
      <Header title="Notificaciones" />
      {notifs.length > 0 && (
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Pressable onPress={markAllRead} disabled={!unread} style={{ flexDirection: 'row', gap: 6, alignItems: 'center', opacity: unread ? 1 : 0.4 }}>
            <Ionicons name="checkmark-done" size={20} color={c.green} /><T b size={14} color={c.green}>Marcar todas como leídas</T>
          </Pressable>
          <Pressable
            onPress={() => Alert.alert('Borrar notificaciones', '¿Quieres borrar todas tus notificaciones?', [
              { text: 'No', style: 'cancel' },
              { text: 'Borrar todas', style: 'destructive', onPress: clearNotifs },
            ])}
            style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}
          >
            <Ionicons name="trash" size={18} color={c.red} /><T b size={14} color={c.red}>Borrar todas</T>
          </Pressable>
        </View>
      )}
      {notifs.length ? notifs.map(n => <Item key={n.id} n={n} />) : (
        <View style={{ alignItems: 'center', gap: 8, marginTop: 40 }}>
          <Ionicons name="notifications-off-outline" size={52} color={c.gray} />
          <T b size={18}>Sin notificaciones</T>
          <T color={c.gray} style={{ textAlign: 'center' }}>Aquí te avisaremos cuando cambie el estado de tu pedido o haya una promoción nueva.</T>
        </View>
      )}
    </Screen>
  );
}
