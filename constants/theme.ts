// Paleta de UniFood
export const c = {
  orange: '#F47B35', // principal: botones, acciones, promos
  cream: '#FFF4E8',  // fondos
  green: '#285943',  // navegación y detalles
  white: '#FFFFFF',  // tarjetas
  dark: '#292929',   // textos
  gray: '#7A7A7A',
  red: '#D64545',    // cancelar / agotado
  amber: '#D99A00',  // en preparación
  line: '#EBD9C6',   // bordes suaves
};

// PIN de acceso del personal de cafetería (demo).
// Cuando haya backend esto se reemplaza por un login real.
export const CAFE_PIN = '1234';

export const STATUS_COLOR: Record<string, string> = {
  Nuevo: c.orange,
  'En preparación': c.amber,
  Listo: c.green,
  Entregado: c.gray,
  Cancelado: c.red,
};

// Lo que ve el alumno: "Nuevo" para la cafetería es "Enviado" para el alumno.
export const statusLabel = (s: string) => (s === 'Nuevo' ? 'Enviado' : s);
