import { ReactNode, useEffect, useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { c } from '../constants/theme';
import { Product } from '../data/products';
import { ratingOf, useStore } from '../data/store';
import { ProductArt } from './ProductArt';

// Pantalla base: área segura + scroll + teclado
export function Screen({ children, center = false }: { children: ReactNode; center?: boolean }) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: c.cream }}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}
          contentContainerStyle={[s.content, center && { justifyContent: 'center', alignItems: 'center' }]}>
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export const T = ({ children, b, size = 16, color = c.dark, style }: { children: ReactNode; b?: boolean; size?: number; color?: string; style?: object }) => (
  <Text style={[{ fontSize: size, color, fontWeight: b ? '700' : '400' }, style]}>{children}</Text>
);

export const Logo = ({ size = 140 }: { size?: number }) => (
  <Image source={require('../assets/logo.png')} style={{ width: size, height: size, borderRadius: size * 0.12 }} resizeMode="contain" />
);

export function Btn({ title, onPress, kind = 'primary' }: { title: string; onPress: () => void; kind?: 'primary' | 'green' | 'ghost' }) {
  const bg = kind === 'primary' ? c.orange : kind === 'green' ? c.green : c.white;
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [s.btn, { backgroundColor: bg, opacity: pressed ? 0.8 : 1 }, kind === 'ghost' && { borderWidth: 1.5, borderColor: c.green }]}>
      <T b color={kind === 'ghost' ? c.green : c.white}>{title}</T>
    </Pressable>
  );
}

export const Field = (p: TextInputProps) => <TextInput placeholderTextColor={c.gray} {...p} style={[s.field, p.style]} />;
export const Box = ({ children }: { children: ReactNode }) => <View style={s.box}>{children}</View>;
export const Row = ({ children }: { children: ReactNode }) => <View style={s.row}>{children}</View>;
export const Pill = ({ text, color = c.green }: { text: string; color?: string }) => (
  <View style={{ backgroundColor: color, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20 }}>
    <T b size={12} color={c.white}>{text}</T>
  </View>
);
export const Placeholder = ({ label, height = 80 }: { label: string; height?: number }) => (
  <View style={[s.box, { height, alignItems: 'center', justifyContent: 'center' }]}><T>{label}</T></View>
);

export function Header({ title, back = true, cart = false }: { title: string; back?: boolean; cart?: boolean }) {
  const r = useRouter();
  const n = useStore().cart.reduce((a, l) => a + l.qty, 0);
  return (
    <View style={[s.row, { marginBottom: 4 }]}>
      {back ? <Pressable onPress={() => r.back()}><Ionicons name="arrow-back" size={26} color={c.green} /></Pressable> : <View style={{ width: 26 }} />}
      <T b size={22}>{title}</T>
      {cart ? (
        <Pressable onPress={() => r.push('/alumno/carrito')}>
          <Ionicons name="cart" size={28} color={c.orange} />
          {n > 0 && <View style={s.badge}><T b size={10} color={c.white}>{n}</T></View>}
        </Pressable>
      ) : <View style={{ width: 26 }} />}
    </View>
  );
}

export function Stars({ value, onChange, size = 30 }: { value: number; onChange?: (n: number) => void; size?: number }) {
  return (
    <View style={{ flexDirection: 'row', gap: 6 }}>
      {[1, 2, 3, 4, 5].map(n => (
        <Pressable key={n} disabled={!onChange} onPress={() => onChange?.(n)}>
          <Ionicons name={n <= value ? 'star' : 'star-outline'} size={size} color={c.orange} />
        </Pressable>
      ))}
    </View>
  );
}

export function ProductCard({ p }: { p: Product }) {
  const r = useRouter();
  const { add, reviews } = useStore();
  const rt = ratingOf(reviews, p.id);
  const [added, setAdded] = useState(false);

  // Quita el aviso de "Agregado" después de un momento.
  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1500);
    return () => clearTimeout(t);
  }, [added]);

  const agregar = () => {
    // Si hay que elegir guisado/sabor, abre el detalle en vez de agregar directo.
    if (p.choice) return r.push(`/alumno/producto/${p.id}`);
    add({ key: p.id, id: p.id, name: p.name, unit: p.price, qty: 1, extras: [] });
    setAdded(true);
  };

  return (
    <Pressable onPress={() => r.push(`/alumno/producto/${p.id}`)} style={[s.card, p.soldOut && { opacity: 0.6 }]}>
      <ProductArt art={p.art} cat={p.cat} size={76} />
      <View style={{ flex: 1, gap: 2 }}>
        <T b size={16}>{p.name}</T>
        {(rt.count > 0 || p.promo) ? <T size={13} color={c.orange}>{rt.count > 0 ? `★ ${rt.avg.toFixed(1)} (${rt.count})` : ''}{rt.count > 0 && p.promo ? '  · ' : ''}{p.promo ? 'Promo' : ''}</T> : null}
        <T size={12} color={c.gray}>{p.desc}</T>
      </View>
      <View style={{ alignItems: 'flex-end', justifyContent: 'space-between' }}>
        {added ? <T b size={14} color={c.green}>¡Agregado!</T> : <T b size={16}>${p.price}</T>}
        {p.soldOut ? (
          <T b size={12} color={c.red}>Agotado</T>
        ) : (
          <Pressable onPress={agregar} style={[s.plus, added && { backgroundColor: c.green }]}>
            <Ionicons name={added ? 'checkmark' : 'add'} size={22} color={c.white} />
          </Pressable>
        )}
      </View>
    </Pressable>
  );
}
const s = StyleSheet.create({
  content: { flexGrow: 1, padding: 20, gap: 14 },
  btn: { width: '100%', paddingVertical: 15, borderRadius: 14, alignItems: 'center' },
  field: { width: '100%', backgroundColor: c.white, color: c.dark, borderRadius: 14, padding: 14, fontSize: 16, borderWidth: 1, borderColor: '#EBD9C6' },
  box: { width: '100%', backgroundColor: c.white, borderRadius: 16, padding: 14, gap: 10 },
  row: { width: '100%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10 },
  card: { flexDirection: 'row', gap: 12, backgroundColor: c.white, borderRadius: 16, padding: 12 },
  plus: { backgroundColor: c.orange, borderRadius: 10, padding: 4 },
  badge: { position: 'absolute', top: -6, right: -8, backgroundColor: c.green, borderRadius: 10, minWidth: 18, alignItems: 'center', paddingHorizontal: 4 },
});
