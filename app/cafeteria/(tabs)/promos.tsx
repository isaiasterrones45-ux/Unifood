import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Alert, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, Switch, View } from 'react-native';
import { ProductArt } from '../../../components/ProductArt';
import { Box, Btn, DiscountBadge, Field, Header, Pill, Row, Screen, T } from '../../../components/ui';
import { c } from '../../../constants/theme';
import { discountPct, Promo, useStore } from '../../../data/store';

// Crear / editar una promoción en una ventana. Paso 1: elegir producto. Paso 2: precios.
function PromoEditor({ visible, editing, onClose }: { visible: boolean; editing: Promo | null; onClose: () => void }) {
  const { baseProducts, promos, savePromo } = useStore();
  const [pid, setPid] = useState<string | null>(null);
  const [orig, setOrig] = useState('');
  const [price, setPrice] = useState('');
  const [active, setActive] = useState(true);
  const [q, setQ] = useState('');

  useEffect(() => {
    if (!visible) return;
    setQ('');
    if (editing) {
      const p = baseProducts.find(x => x.id === editing.productId);
      setPid(editing.productId); setOrig(String(p?.price ?? '')); setPrice(String(editing.price)); setActive(editing.active);
    } else {
      setPid(null); setOrig(''); setPrice(''); setActive(true);
    }
  }, [visible, editing]); // eslint-disable-line react-hooks/exhaustive-deps

  const prod = baseProducts.find(x => x.id === pid);
  const o = Number(orig), n = Number(price);
  const valid = Number.isInteger(o) && o > 0 && Number.isInteger(n) && n > 0 && n < o;
  const pct = valid ? discountPct(o, n) : 0;
  const withPromo = (id: string) => promos.some(x => x.productId === id && x.id !== editing?.id);

  const guardar = async () => {
    if (!prod) return;
    if (!Number.isInteger(o) || o <= 0) return Alert.alert('Precio original no válido', 'Escribe un número entero mayor a 0.');
    if (!Number.isInteger(n) || n <= 0) return Alert.alert('Precio con descuento no válido', 'Escribe un número entero mayor a 0.');
    if (n >= o) return Alert.alert('El descuento no tiene sentido', 'El precio con descuento debe ser menor al precio original.');
    const error = await savePromo({ id: editing?.id, productId: prod.id, original: o, price: n, active });
    if (error) return Alert.alert('No se pudo guardar', error);
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.4)' }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={{ backgroundColor: c.cream, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 18, gap: 12, maxHeight: '90%' }}>
          <Row>
            <T b size={20}>{editing ? 'Editar promoción' : 'Nueva promoción'}</T>
            <Pressable onPress={onClose} hitSlop={10}><Ionicons name="close" size={26} color={c.gray} /></Pressable>
          </Row>

          {!prod ? (
            <>
              <T color={c.gray}>Elige el producto al que se aplicará la promoción.</T>
              <Field value={q} onChangeText={setQ} placeholder="Buscar producto..." />
              <ScrollView style={{ maxHeight: 360 }} keyboardShouldPersistTaps="handled">
                <View style={{ gap: 8 }}>
                  {baseProducts.filter(p => p.name.toLowerCase().includes(q.toLowerCase())).map(p => {
                    const taken = withPromo(p.id);
                    return (
                      <Pressable key={p.id} disabled={taken} onPress={() => { setPid(p.id); setOrig(String(p.price)); setPrice(''); }}
                        style={{ flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: c.white, borderRadius: 14, padding: 10, opacity: taken ? 0.5 : 1 }}>
                        <ProductArt art={p.art} cat={p.cat} size={44} />
                        <View style={{ flex: 1 }}><T b>{p.name}</T><T size={12} color={c.gray}>{taken ? 'Ya tiene una promoción' : p.cat}</T></View>
                        <T b>${p.price}</T>
                      </Pressable>
                    );
                  })}
                </View>
              </ScrollView>
            </>
          ) : (
            <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ gap: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: c.white, borderRadius: 14, padding: 10 }}>
                <ProductArt art={prod.art} cat={prod.cat} size={52} />
                <View style={{ flex: 1 }}><T b size={17}>{prod.name}</T><T size={12} color={c.gray}>{prod.cat}</T></View>
                <Pressable onPress={() => setPid(null)}><T b size={13} color={c.green}>Cambiar</T></Pressable>
              </View>
              <T b>Precio original ($)</T>
              <Field value={orig} onChangeText={v => setOrig(v.replace(/\D/g, ''))} keyboardType="number-pad" placeholder="Ej. 50" />
              <T b>Precio con descuento ($)</T>
              <Field value={price} onChangeText={v => setPrice(v.replace(/\D/g, ''))} keyboardType="number-pad" placeholder="Ej. 40" />

              <Box>
                <T size={13} color={c.gray}>Así lo verá el alumno</T>
                <Row>
                  <T b size={16} style={{ flex: 1 }}>{prod.name}</T>
                  {valid ? (
                    <View style={{ alignItems: 'flex-end' }}>
                      <T size={13} color={c.gray} style={{ textDecorationLine: 'line-through' }}>${o}</T>
                      <T b size={20} color={c.orange}>${n}</T>
                    </View>
                  ) : <T color={c.gray}>—</T>}
                </Row>
                {valid ? <View style={{ flexDirection: 'row' }}><DiscountBadge pct={pct} big /></View> : <T size={12} color={c.gray}>Escribe los dos precios para ver el descuento.</T>}
              </Box>

              <Row>
                <View style={{ flex: 1 }}>
                  <T b>Promoción activa</T>
                  <T size={12} color={c.gray}>Si está activa, los alumnos la ven y se les avisa.</T>
                </View>
                <Switch value={active} onValueChange={setActive} trackColor={{ true: c.orange, false: '#CCCCCC' }} thumbColor={c.white} />
              </Row>
              <Btn title={editing ? 'Guardar cambios' : 'Crear promoción'} onPress={guardar} />
              <Btn title="Cancelar" kind="ghost" onPress={onClose} />
            </ScrollView>
          )}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

export default function PromosCafeteria() {
  const { baseProducts, promos, togglePromo, deletePromo } = useStore();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Promo | null>(null);
  const activas = promos.filter(p => p.active).length;
  const sorted = [...promos].sort((a, b) => Number(b.active) - Number(a.active) || b.ts - a.ts);

  const borrar = (p: Promo, name: string) =>
    Alert.alert('Eliminar promoción', `¿Eliminar la promoción de "${name}"? El producto volverá a su precio normal.`, [
      { text: 'No', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: () => deletePromo(p.id) },
    ]);

  return (
    <Screen>
      <Header title="Promociones" back={false} />
      <T color={c.gray}>Lo que actives aquí aparece al instante en la pestaña Promos de los alumnos y se les envía una notificación. {activas} activa{activas === 1 ? '' : 's'} de {promos.length}.</T>
      <Btn title="+ Nueva promoción" onPress={() => { setEditing(null); setOpen(true); }} />
      {sorted.length === 0 && (
        <View style={{ alignItems: 'center', gap: 8, marginTop: 20 }}>
          <Ionicons name="pricetags-outline" size={48} color={c.gray} />
          <T color={c.gray} style={{ textAlign: 'center' }}>Aún no hay promociones. Crea la primera con el botón de arriba.</T>
        </View>
      )}
      {sorted.map(p => {
        const prod = baseProducts.find(x => x.id === p.productId);
        if (!prod) return null;
        const pct = p.price < prod.price ? discountPct(prod.price, p.price) : 0;
        return (
          <Box key={p.id}>
            <Row>
              <ProductArt art={prod.art} cat={prod.cat} size={60} />
              <View style={{ flex: 1, gap: 2 }}>
                <T b size={16}>{prod.name}</T>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <T color={c.gray} style={{ textDecorationLine: 'line-through' }}>${prod.price}</T>
                  <T b size={20} color={c.orange}>${p.price}</T>
                  {pct > 0 ? <DiscountBadge pct={pct} /> : null}
                </View>
              </View>
              <Pill text={p.active ? 'Activa' : 'Inactiva'} color={p.active ? c.green : c.gray} />
            </Row>
            {pct === 0 && <T size={12} color={c.red}>El precio promocional ya no es menor al precio normal; edítala para que se aplique.</T>}
            <Row>
              <T>Mostrar a los alumnos</T>
              <Switch value={p.active} onValueChange={() => togglePromo(p.id)} trackColor={{ true: c.orange, false: '#CCCCCC' }} thumbColor={c.white} />
            </Row>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <Pressable onPress={() => { setEditing(p); setOpen(true); }} style={{ flex: 1, flexDirection: 'row', gap: 6, justifyContent: 'center', alignItems: 'center', borderWidth: 1.5, borderColor: c.green, borderRadius: 12, paddingVertical: 10 }}>
                <Ionicons name="create-outline" size={18} color={c.green} /><T b size={14} color={c.green}>Editar</T>
              </Pressable>
              <Pressable onPress={() => borrar(p, prod.name)} style={{ flex: 1, flexDirection: 'row', gap: 6, justifyContent: 'center', alignItems: 'center', borderWidth: 1.5, borderColor: c.red, borderRadius: 12, paddingVertical: 10 }}>
                <Ionicons name="trash-outline" size={18} color={c.red} /><T b size={14} color={c.red}>Eliminar</T>
              </Pressable>
            </View>
          </Box>
        );
      })}
      <PromoEditor visible={open} editing={editing} onClose={() => setOpen(false)} />
    </Screen>
  );
}
