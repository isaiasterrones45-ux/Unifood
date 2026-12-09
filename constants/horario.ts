// Horario de atención de la cafetería.
// Lunes a viernes 7:30 AM a 3:00 PM. Sábado y domingo cerrado.
const ABRE = 7 * 60 + 30;  // minutos desde la medianoche
const CIERRA = 15 * 60;

export const HORARIO = [
  { dias: 'Lunes a viernes', horas: '7:30 AM – 3:00 PM', abierto: true },
  { dias: 'Sábado y domingo', horas: 'Cerrado', abierto: false },
];

// Para dibujar la semana: etiqueta y número de día (0 = domingo ... 6 = sábado, como getDay()).
export const SEMANA = [
  { l: 'L', d: 1 }, { l: 'M', d: 2 }, { l: 'M', d: 3 }, { l: 'J', d: 4 }, { l: 'V', d: 5 }, { l: 'S', d: 6 }, { l: 'D', d: 0 },
];

export function estadoCafeteria(now: Date = new Date()) {
  const d = now.getDay();
  const m = now.getHours() * 60 + now.getMinutes();
  const laboral = d >= 1 && d <= 5;
  const abierta = laboral && m >= ABRE && m < CIERRA;
  let msg: string;
  if (abierta) msg = 'Abierto ahora · cierra a las 3:00 PM';
  else if (laboral && m < ABRE) msg = 'Cerrado ahora · abre hoy a las 7:30 AM';
  else if (d === 6) msg = 'Cerrado hoy · abre el lunes a las 7:30 AM';
  else if (d === 5) msg = 'Cerrado ahora · abre el lunes a las 7:30 AM';
  else if (d === 0) msg = 'Cerrado hoy · abre mañana (lunes) a las 7:30 AM';
  else msg = 'Cerrado ahora · abre mañana a las 7:30 AM';
  return { abierta, msg };
}
