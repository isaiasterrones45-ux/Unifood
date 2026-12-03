import { Ionicons } from '@expo/vector-icons';
import { ComponentProps, ReactNode } from 'react';
import { View, ViewStyle } from 'react-native';
import { c } from '../constants/theme';
import { Art, Cat } from '../data/products';

// Ilustraciones minimalistas hechas solo con figuras (sin imágenes ni librerías extra).
// Cada una se dibuja en un lienzo de 100x100 y se escala al tamaño que se pida.

const b = (s: ViewStyle) => <View style={[{ position: 'absolute' }, s]} />;

const tri = (l: number, t: number, w: number, h: number, color: string, deg = 0) =>
  b({ left: l, top: t, width: 0, height: 0, borderLeftWidth: w / 2, borderRightWidth: w / 2, borderBottomWidth: h, borderLeftColor: 'transparent', borderRightColor: 'transparent', borderBottomColor: color, transform: [{ rotate: `${deg}deg` }] });
const dot = (l: number, t: number, size: number, color: string) => b({ left: l, top: t, width: size, height: size, borderRadius: size / 2, backgroundColor: color });

const hotdog = (t: number) => (
  <>
    {b({ left: 8, top: t, width: 84, height: 26, borderRadius: 13, backgroundColor: '#E3A24A' })}
    {b({ left: 3, top: t + 5, width: 94, height: 14, borderRadius: 7, backgroundColor: '#C8553D' })}
    {b({ left: 14, top: t + 8, width: 12, height: 3, borderRadius: 2, backgroundColor: '#F2C230', transform: [{ rotate: '-12deg' }] })}
    {b({ left: 30, top: t + 9, width: 12, height: 3, borderRadius: 2, backgroundColor: '#F2C230', transform: [{ rotate: '12deg' }] })}
    {b({ left: 46, top: t + 8, width: 12, height: 3, borderRadius: 2, backgroundColor: '#F2C230', transform: [{ rotate: '-12deg' }] })}
    {b({ left: 62, top: t + 9, width: 12, height: 3, borderRadius: 2, backgroundColor: '#F2C230', transform: [{ rotate: '12deg' }] })}
    {b({ left: 8, top: t + 13, width: 84, height: 14, borderTopLeftRadius: 5, borderTopRightRadius: 5, borderBottomLeftRadius: 12, borderBottomRightRadius: 12, backgroundColor: '#EDB25C' })}
  </>
);

const pizzalete = (l: number, t: number) => (
  <>
    {dot(l, t, 44, '#F2DDB0')}
    {dot(l + 4, t + 4, 36, '#D0472E')}
    {dot(l + 7, t + 7, 30, '#F6C453')}
    {dot(l + 12, t + 12, 9, '#C93C3C')}
    {dot(l + 24, t + 15, 9, '#C93C3C')}
    {dot(l + 15, t + 26, 9, '#C93C3C')}
    {dot(l + 27, t + 28, 4, '#6FAE5B')}
  </>
);

const cookie = (l: number, t: number, size: number) => (
  <>
    {dot(l, t, size, '#D9A15B')}
    {dot(l + size * 0.22, t + size * 0.2, size * 0.14, '#5B3A29')}
    {dot(l + size * 0.6, t + size * 0.28, size * 0.14, '#5B3A29')}
    {dot(l + size * 0.34, t + size * 0.58, size * 0.14, '#5B3A29')}
    {dot(l + size * 0.68, t + size * 0.62, size * 0.12, '#5B3A29')}
  </>
);

const SCENES: Record<Art, () => ReactNode> = {
  burger: () => (
    <>
      {b({ left: 15, top: 20, width: 70, height: 30, borderTopLeftRadius: 35, borderTopRightRadius: 35, borderBottomLeftRadius: 6, borderBottomRightRadius: 6, backgroundColor: '#E9A24B' })}
      {b({ left: 34, top: 28, width: 7, height: 4, borderRadius: 2, backgroundColor: '#FFF4E8' })}
      {b({ left: 48, top: 25, width: 7, height: 4, borderRadius: 2, backgroundColor: '#FFF4E8' })}
      {b({ left: 60, top: 31, width: 7, height: 4, borderRadius: 2, backgroundColor: '#FFF4E8' })}
      {b({ left: 41, top: 38, width: 7, height: 4, borderRadius: 2, backgroundColor: '#FFF4E8' })}
      {b({ left: 10, top: 49, width: 80, height: 8, borderRadius: 4, backgroundColor: '#6FAE5B' })}
      {b({ left: 16, top: 55, width: 68, height: 6, borderRadius: 3, backgroundColor: '#D64545' })}
      {b({ left: 14, top: 60, width: 72, height: 5, borderRadius: 2, backgroundColor: '#F6C453' })}
      {b({ left: 14, top: 64, width: 72, height: 12, borderRadius: 6, backgroundColor: '#6B3E26' })}
      {b({ left: 15, top: 75, width: 70, height: 14, borderTopLeftRadius: 4, borderTopRightRadius: 4, borderBottomLeftRadius: 14, borderBottomRightRadius: 14, backgroundColor: '#E9A24B' })}
    </>
  ),
  torta: () => (
    <>
      {b({ left: 8, top: 58, width: 84, height: 20, borderTopLeftRadius: 4, borderTopRightRadius: 4, borderBottomLeftRadius: 14, borderBottomRightRadius: 14, backgroundColor: '#E3A857' })}
      {b({ left: 6, top: 50, width: 88, height: 10, borderRadius: 5, backgroundColor: '#6FAE5B' })}
      {b({ left: 10, top: 44, width: 80, height: 8, borderRadius: 4, backgroundColor: '#F0A3A3' })}
      {b({ left: 12, top: 40, width: 76, height: 6, borderRadius: 2, backgroundColor: '#F6C453' })}
      {b({ left: 8, top: 20, width: 84, height: 24, borderTopLeftRadius: 24, borderTopRightRadius: 24, borderBottomLeftRadius: 4, borderBottomRightRadius: 4, backgroundColor: '#E3A857' })}
      {b({ left: 24, top: 27, width: 16, height: 3, borderRadius: 2, backgroundColor: '#F2CB8E', transform: [{ rotate: '-18deg' }] })}
      {b({ left: 44, top: 25, width: 16, height: 3, borderRadius: 2, backgroundColor: '#F2CB8E', transform: [{ rotate: '-18deg' }] })}
      {b({ left: 64, top: 27, width: 16, height: 3, borderRadius: 2, backgroundColor: '#F2CB8E', transform: [{ rotate: '-18deg' }] })}
    </>
  ),
  soda: () => (
    <>
      {b({ left: 30, top: 18, width: 40, height: 68, borderRadius: 9, backgroundColor: '#D62828' })}
      {b({ left: 33, top: 13, width: 34, height: 7, borderRadius: 3, backgroundColor: '#C9CED6' })}
      {b({ left: 33, top: 84, width: 34, height: 6, borderRadius: 3, backgroundColor: '#C9CED6' })}
      {b({ left: 33, top: 46, width: 34, height: 13, borderRadius: 6, backgroundColor: '#FFFFFF', transform: [{ rotate: '-8deg' }] })}
      {b({ left: 36, top: 24, width: 4, height: 56, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.28)' })}
    </>
  ),
  water: () => (
    <>
      {b({ left: 43, top: 8, width: 14, height: 10, borderRadius: 3, backgroundColor: '#2F80C0' })}
      {b({ left: 41, top: 17, width: 18, height: 14, borderRadius: 3, backgroundColor: '#CDEBFA' })}
      {b({ left: 30, top: 28, width: 40, height: 62, borderTopLeftRadius: 16, borderTopRightRadius: 16, borderBottomLeftRadius: 12, borderBottomRightRadius: 12, backgroundColor: '#CDEBFA' })}
      {b({ left: 30, top: 42, width: 40, height: 48, borderBottomLeftRadius: 12, borderBottomRightRadius: 12, backgroundColor: '#8FCDEE' })}
      {b({ left: 30, top: 54, width: 40, height: 20, backgroundColor: '#FFFFFF' })}
      {b({ left: 45, top: 56, width: 0, height: 0, borderLeftWidth: 5, borderRightWidth: 5, borderBottomWidth: 8, borderLeftColor: 'transparent', borderRightColor: 'transparent', borderBottomColor: '#2F80C0' })}
      {b({ left: 45, top: 62, width: 10, height: 10, borderRadius: 5, backgroundColor: '#2F80C0' })}
      {b({ left: 34, top: 34, width: 4, height: 18, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.55)' })}
    </>
  ),
  noodles: () => (
    <>
      {b({ left: 33, top: 6, width: 5, height: 18, borderRadius: 3, backgroundColor: 'rgba(0,0,0,0.12)' })}
      {b({ left: 47, top: 3, width: 5, height: 20, borderRadius: 3, backgroundColor: 'rgba(0,0,0,0.12)' })}
      {b({ left: 61, top: 7, width: 5, height: 17, borderRadius: 3, backgroundColor: 'rgba(0,0,0,0.12)' })}
      {b({ left: 26, top: 26, width: 48, height: 18, borderRadius: 9, backgroundColor: '#F6C453' })}
      {b({ left: 30, top: 29, width: 40, height: 5, borderRadius: 3, backgroundColor: '#E9B03A', transform: [{ rotate: '6deg' }] })}
      {b({ left: 30, top: 36, width: 40, height: 5, borderRadius: 3, backgroundColor: '#E9B03A', transform: [{ rotate: '-5deg' }] })}
      {b({ left: 14, top: 40, width: 72, height: 8, borderRadius: 4, backgroundColor: '#E8E2D4' })}
      {b({ left: 18, top: 46, width: 48, height: 0, borderTopWidth: 44, borderLeftWidth: 8, borderRightWidth: 8, borderTopColor: '#D62828', borderLeftColor: 'transparent', borderRightColor: 'transparent' })}
      {b({ left: 25, top: 60, width: 50, height: 10, borderRadius: 3, backgroundColor: '#FFD54A' })}
    </>
  ),
  gordita: () => (
    <>
      {b({ left: 12, top: 30, width: 76, height: 30, borderTopLeftRadius: 30, borderTopRightRadius: 30, backgroundColor: '#E8B95B' })}
      {dot(28, 37, 6, '#D79F3F')}
      {dot(50, 35, 6, '#D79F3F')}
      {dot(66, 42, 6, '#D79F3F')}
      {b({ left: 14, top: 56, width: 72, height: 10, borderRadius: 5, backgroundColor: '#B4472C' })}
      {b({ left: 20, top: 52, width: 15, height: 7, borderRadius: 4, backgroundColor: '#6FAE5B' })}
      {b({ left: 46, top: 51, width: 15, height: 7, borderRadius: 4, backgroundColor: '#6FAE5B' })}
      {b({ left: 68, top: 53, width: 14, height: 7, borderRadius: 4, backgroundColor: '#6FAE5B' })}
      {dot(36, 55, 5, '#FFFFFF')}
      {dot(62, 56, 5, '#FFFFFF')}
      {b({ left: 12, top: 63, width: 76, height: 24, borderTopLeftRadius: 4, borderTopRightRadius: 4, borderBottomLeftRadius: 24, borderBottomRightRadius: 24, backgroundColor: '#E8B95B' })}
    </>
  ),
  burrito: () => (
    <>
      {b({ left: 10, top: 38, width: 80, height: 30, borderRadius: 15, backgroundColor: '#F3E1BA' })}
      {b({ left: 70, top: 38, width: 20, height: 30, borderRadius: 10, backgroundColor: '#E8CD97' })}
      {b({ left: 74, top: 44, width: 12, height: 18, borderRadius: 6, backgroundColor: '#B4472C' })}
      {dot(76, 47, 5, '#6FAE5B')}
      {b({ left: 24, top: 44, width: 18, height: 5, borderRadius: 3, backgroundColor: '#D9B572', transform: [{ rotate: '-8deg' }] })}
      {b({ left: 44, top: 56, width: 18, height: 5, borderRadius: 3, backgroundColor: '#D9B572', transform: [{ rotate: '-8deg' }] })}
      {b({ left: 26, top: 58, width: 12, height: 4, borderRadius: 2, backgroundColor: '#D9B572', transform: [{ rotate: '-8deg' }] })}
    </>
  ),
  chilaquiles: () => (
    <>
      {b({ left: 8, top: 28, width: 84, height: 58, borderRadius: 29, backgroundColor: '#FFFFFF' })}
      {b({ left: 14, top: 34, width: 72, height: 46, borderRadius: 23, backgroundColor: '#F1ECE3' })}
      {b({ left: 18, top: 38, width: 64, height: 38, borderRadius: 19, backgroundColor: '#C8402A' })}
      {tri(22, 40, 18, 15, '#E3B04B', 20)}
      {tri(60, 39, 18, 15, '#E3B04B', -25)}
      {tri(66, 56, 18, 15, '#E3B04B', 40)}
      {tri(24, 56, 18, 15, '#E3B04B', -10)}
      {tri(44, 61, 18, 15, '#E3B04B', 15)}
      {b({ left: 38, top: 44, width: 26, height: 20, borderRadius: 11, backgroundColor: '#FFFFFF' })}
      {dot(46, 49, 10, '#F6B72A')}
      {dot(30, 52, 5, '#FFFFFF')}
      {dot(72, 50, 5, '#FFFFFF')}
      {b({ left: 56, top: 68, width: 8, height: 4, borderRadius: 2, backgroundColor: '#6FAE5B' })}
      {b({ left: 30, top: 66, width: 8, height: 4, borderRadius: 2, backgroundColor: '#6FAE5B' })}
    </>
  ),
  hotdog: () => (
    <>
      {hotdog(20)}
      {hotdog(52)}
    </>
  ),
  pizzalete: () => (
    <>
      {pizzalete(6, 18)}
      {pizzalete(50, 44)}
    </>
  ),
  gringa: () => (
    <>
      {b({ left: 10, top: 34, width: 80, height: 42, borderTopLeftRadius: 42, borderTopRightRadius: 42, backgroundColor: '#F3E1BA' })}
      {b({ left: 30, top: 42, width: 5, height: 24, borderRadius: 3, backgroundColor: '#D9B572', transform: [{ rotate: '24deg' }] })}
      {b({ left: 46, top: 40, width: 5, height: 26, borderRadius: 3, backgroundColor: '#D9B572', transform: [{ rotate: '10deg' }] })}
      {b({ left: 62, top: 44, width: 5, height: 22, borderRadius: 3, backgroundColor: '#D9B572', transform: [{ rotate: '-4deg' }] })}
      {b({ left: 11, top: 72, width: 78, height: 7, borderRadius: 3, backgroundColor: '#F6C453' })}
      {b({ left: 24, top: 74, width: 13, height: 12, borderRadius: 6, backgroundColor: '#F6C453' })}
      {b({ left: 52, top: 74, width: 12, height: 10, borderRadius: 6, backgroundColor: '#F6C453' })}
      {b({ left: 70, top: 74, width: 11, height: 14, borderRadius: 6, backgroundColor: '#F6C453' })}
      {dot(40, 72, 7, '#8B4A2B')}
      {dot(18, 71, 6, '#8B4A2B')}
    </>
  ),
  bottle: () => (
    <>
      {b({ left: 43, top: 8, width: 14, height: 9, borderRadius: 3, backgroundColor: '#D62828' })}
      {b({ left: 42, top: 16, width: 16, height: 20, borderRadius: 4, backgroundColor: '#5B3A29' })}
      {b({ left: 30, top: 30, width: 40, height: 60, borderTopLeftRadius: 18, borderTopRightRadius: 18, borderBottomLeftRadius: 12, borderBottomRightRadius: 12, backgroundColor: '#4A2C1E' })}
      {b({ left: 30, top: 52, width: 40, height: 22, backgroundColor: '#D62828' })}
      {b({ left: 30, top: 59, width: 40, height: 6, backgroundColor: '#FFFFFF' })}
      {b({ left: 34, top: 36, width: 4, height: 14, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.25)' })}
    </>
  ),
  jar: () => (
    <>
      {b({ left: 58, top: 6, width: 5, height: 40, borderRadius: 2, backgroundColor: '#2F80C0', transform: [{ rotate: '12deg' }] })}
      {b({ left: 28, top: 22, width: 44, height: 66, borderTopLeftRadius: 6, borderTopRightRadius: 6, borderBottomLeftRadius: 12, borderBottomRightRadius: 12, backgroundColor: '#EAF5FA' })}
      {b({ left: 31, top: 34, width: 38, height: 51, borderBottomLeftRadius: 10, borderBottomRightRadius: 10, backgroundColor: '#F28DA6' })}
      {b({ left: 36, top: 38, width: 13, height: 13, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.55)', transform: [{ rotate: '12deg' }] })}
      {b({ left: 50, top: 48, width: 13, height: 13, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.55)', transform: [{ rotate: '-10deg' }] })}
      {b({ left: 38, top: 60, width: 13, height: 13, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.45)', transform: [{ rotate: '8deg' }] })}
      {dot(60, 16, 16, '#B6D957')}
      {dot(63, 19, 10, '#E6F29A')}
    </>
  ),
  juice: () => (
    <>
      {b({ left: 58, top: 2, width: 4, height: 14, borderRadius: 2, backgroundColor: '#D62828', transform: [{ rotate: '10deg' }] })}
      {tri(28, 8, 44, 13, '#D98024')}
      {b({ left: 28, top: 20, width: 44, height: 66, borderBottomLeftRadius: 4, borderBottomRightRadius: 4, backgroundColor: '#F29B38' })}
      {dot(38, 40, 24, '#FFFFFF')}
      {dot(41, 43, 18, '#F6A02C')}
      {b({ left: 52, top: 36, width: 12, height: 7, borderTopRightRadius: 7, borderBottomLeftRadius: 7, backgroundColor: '#6FAE5B' })}
      {b({ left: 28, top: 70, width: 44, height: 6, backgroundColor: '#D98024' })}
    </>
  ),
  tea: () => (
    <>
      {b({ left: 43, top: 8, width: 14, height: 9, borderRadius: 3, backgroundColor: '#F6C453' })}
      {b({ left: 41, top: 16, width: 18, height: 14, borderRadius: 3, backgroundColor: '#E8A33D' })}
      {b({ left: 30, top: 28, width: 40, height: 62, borderTopLeftRadius: 16, borderTopRightRadius: 16, borderBottomLeftRadius: 12, borderBottomRightRadius: 12, backgroundColor: '#E8A33D' })}
      {b({ left: 30, top: 50, width: 40, height: 24, backgroundColor: '#6FAE5B' })}
      {dot(44, 54, 14, '#F6E27A')}
      {dot(47, 57, 8, '#FFF4C2')}
      {b({ left: 34, top: 34, width: 4, height: 12, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.4)' })}
    </>
  ),
  arizona: () => (
    <>
      {b({ left: 28, top: 18, width: 44, height: 68, borderRadius: 8, backgroundColor: '#1F7A6F' })}
      {b({ left: 31, top: 13, width: 38, height: 7, borderRadius: 3, backgroundColor: '#C9CED6' })}
      {b({ left: 31, top: 84, width: 38, height: 6, borderRadius: 3, backgroundColor: '#C9CED6' })}
      {b({ left: 28, top: 28, width: 44, height: 7, backgroundColor: '#F28DA6' })}
      {b({ left: 28, top: 70, width: 44, height: 7, backgroundColor: '#F28DA6' })}
      {dot(38, 40, 24, '#FFE9CC')}
      {dot(44, 46, 12, '#F29B38')}
      {b({ left: 33, top: 24, width: 4, height: 56, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.22)' })}
    </>
  ),
  chips: () => (
    <>
      {b({ left: 22, top: 12, width: 56, height: 76, borderRadius: 6, backgroundColor: '#F47B35' })}
      {b({ left: 22, top: 12, width: 56, height: 9, borderTopLeftRadius: 6, borderTopRightRadius: 6, backgroundColor: '#D9622A' })}
      {b({ left: 22, top: 79, width: 56, height: 9, borderBottomLeftRadius: 6, borderBottomRightRadius: 6, backgroundColor: '#D9622A' })}
      {dot(33, 34, 34, '#FFF4E8')}
      {dot(41, 42, 18, '#F6C453')}
      {dot(47, 48, 5, '#E9A93A')}
      {b({ left: 27, top: 26, width: 4, height: 46, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.25)' })}
    </>
  ),
  cookies: () => (
    <>
      {cookie(8, 44, 44)}
      {cookie(48, 40, 44)}
      {cookie(26, 14, 48)}
    </>
  ),
};

const TINT: Record<Art, string> = {
  burger: '#FFE9CC', torta: '#FFEFD6', soda: '#FFDADA', water: '#DDF0FB', noodles: '#FFE3D3',
  gordita: '#FFF1C9', burrito: '#FFF4DC', chilaquiles: '#FFE3D3', hotdog: '#FFEFD6', pizzalete: '#FFF1C9',
  gringa: '#FFF4DC', bottle: '#EFE0D6', jar: '#FCE4EA', juice: '#FFEBCF', tea: '#FFF0C2',
  arizona: '#DDF1EC', chips: '#FFE6C7', cookies: '#F7E8D6',
};

const CAT_ICON: Record<Cat, ComponentProps<typeof Ionicons>['name']> = {
  Comida: 'fast-food', Antojitos: 'restaurant', Bebidas: 'water', Snacks: 'fast-food-outline',
};

// Ilustración representativa de cada categoría (para los botones del inicio).
export const CAT_ART: Record<Cat, Art> = { Comida: 'burger', Antojitos: 'gordita', Bebidas: 'soda', Snacks: 'chips' };

export function ProductArt({ art, cat, size = 76, round }: { art?: Art; cat?: Cat; size?: number; round?: number }) {
  const radius = round ?? size * 0.16;
  if (!art) {
    return (
      <View style={{ width: size, height: size, borderRadius: radius, backgroundColor: c.cream, alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name={cat ? CAT_ICON[cat] : 'restaurant'} size={size * 0.5} color={c.green} />
      </View>
    );
  }
  return (
    <View style={{ width: size, height: size, borderRadius: radius, backgroundColor: TINT[art], overflow: 'hidden' }}>
      <View style={{ position: 'absolute', left: (size - 100) / 2, top: (size - 100) / 2, width: 100, height: 100, transform: [{ scale: size / 100 }] }}>
        {SCENES[art]()}
      </View>
    </View>
  );
}
