import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { c } from '../constants/theme';
import { estadoCafeteria, HORARIO, SEMANA } from '../constants/horario';
import { Box, Pill, Row, T } from './ui';

// Horario de atención con el estado actual (abierto / cerrado) y el día de hoy resaltado.
export function Horario() {
  const [now, setNow] = useState(new Date());
  useEffect(() => { const i = setInterval(() => setNow(new Date()), 30000); return () => clearInterval(i); }, []);
  const e = estadoCafeteria(now);
  const hoy = now.getDay();
  return (
    <Box>
      <Row>
        <T b size={18}>Horario de atención</T>
        <Pill text={e.abierta ? 'Abierto' : 'Cerrado'} color={e.abierta ? c.green : c.red} icon={e.abierta ? 'checkmark-circle' : 'close-circle'} />
      </Row>
      <T size={13} color={c.gray}>{e.msg}</T>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 4 }}>
        {SEMANA.map(d => {
          const laboral = d.d >= 1 && d.d <= 5;
          const esHoy = d.d === hoy;
          return (
            <View key={d.d} style={{ alignItems: 'center', gap: 4 }}>
              <View style={{
                width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center',
                backgroundColor: laboral ? c.green : '#E4E4E4', borderWidth: esHoy ? 3 : 0, borderColor: c.orange,
              }}>
                <T b size={14} color={laboral ? c.white : c.gray}>{d.l}</T>
              </View>
              <T size={10} b color={esHoy ? c.orange : 'transparent'}>Hoy</T>
            </View>
          );
        })}
      </View>
      {HORARIO.map(h => (
        <Row key={h.dias}>
          <T b>{h.dias}</T>
          <T color={h.abierto ? c.dark : c.red}>{h.horas}</T>
        </Row>
      ))}
    </Box>
  );
}
