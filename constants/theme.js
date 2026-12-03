"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.statusLabel = exports.STATUS_COLOR = exports.CAFE_PIN = exports.c = void 0;
// Paleta de UniFood
exports.c = {
    orange: '#F47B35', // principal: botones, acciones, promos
    cream: '#FFF4E8', // fondos
    green: '#285943', // navegación y detalles
    white: '#FFFFFF', // tarjetas
    dark: '#292929', // textos
    gray: '#7A7A7A',
    red: '#D64545', // cancelar / agotado
    amber: '#D99A00', // en preparación
    line: '#EBD9C6', // bordes suaves
};
// PIN de acceso del personal de cafetería (demo).
// Cuando haya backend esto se reemplaza por un login real.
exports.CAFE_PIN = '1234';
exports.STATUS_COLOR = {
    Nuevo: exports.c.orange,
    'En preparación': exports.c.amber,
    Listo: exports.c.green,
    Entregado: exports.c.gray,
    Cancelado: exports.c.red,
};
// Lo que ve el alumno: "Nuevo" para la cafetería es "Enviado" para el alumno.
const statusLabel = (s) => (s === 'Nuevo' ? 'Enviado' : s);
exports.statusLabel = statusLabel;
