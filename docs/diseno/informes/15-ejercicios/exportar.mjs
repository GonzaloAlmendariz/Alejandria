// Genera las variantes, aplica las reglas de aceptación y escribe variantes.json
import { BANCO, r } from './banco.mjs'; import fs from 'node:fs';
const val = (x, ...a) => typeof x === 'function' ? x(...a) : x;
const combina = P => Object.entries(P).reduce((L, [k, v]) => L.flatMap(o => v.map(x => ({ ...o, [k]: x }))), [{}]);
export const primera = e => e.base ?? combina(e.parametros).find(p => !e.valido || e.valido(p));
export const tol = (e, v) => e.tolRel ? Math.abs(v) * e.tolRel : e.tol;
const sale = [], resumen = [];
for (const e of BANCO) {
  let acepta = 0, fuera = { rango: 0, error_igual: 0, errores_chocan: 0 }; const T = combina(e.parametros);
  for (const p of T) {
    if (e.valido && !e.valido(p)) { fuera.rango++; continue }
    const c = e.calcula(p), v = e.respuesta?.(c);
    if (v !== undefined) {
      if (!Number.isFinite(v)) throw Error(e.id);
      const t = tol(e, v), E = e.errores.map(x => ({ id: x.id, v: x.valor(p, c) })).filter(x => Number.isFinite(x.v));
      // 1. ningún error conocido cae cerca de la respuesta; 2. dos errores no dan el mismo número
      if (E.some(x => Math.abs(x.v - v) <= 2 * t)) { fuera.error_igual++; continue }
      if (E.some((x, i) => E.some((y, j) => j > i && r(x.v, e.decimales) === r(y.v, e.decimales)))) { fuera.errores_chocan++; continue }
      const txt = [e.enunciado(p, c), ...e.pistas.map(x => val(x, p, c)), ...e.solucion(p, c), ...e.errores.map(x => x.dice(p, c))].join(' ');
      if (/undefined|NaN|\[object/.test(txt)) throw Error('texto roto en ' + e.id + ': ' + txt);
          sale.push({ id: e.id, p, respuesta: v, mostrada: r(v, e.decimales), tol: t, errores: E });
    } else sale.push({ id: e.id, p });
    acepta++;
  }
  const b = primera(e); if (e.respuesta && !sale.some(s => s.id === e.id && JSON.stringify(s.p) === JSON.stringify(b))) throw Error('la variante base no pasa: ' + e.id);
  if (e.opciones) { // las opciones se barajan: ningún texto puede decir “la primera” o “la anterior”
    const t = [...e.pistas, ...e.solucion(b, e.calcula(b)), ...e.opciones.map(o => o.dice)].join(' '); if (/\b(la|opción) (primera|segunda|tercera|cuarta|quinta|sexta|anterior|siguiente) (opción|frase|se|le|mezcla|confunde)/i.test(t)) throw Error('orden fijo en ' + e.id);
    if (e.opciones.some(o => !o.dice)) throw Error('opción sin explicación en ' + e.id) }
  if (e.pistas.length !== 3) throw Error('pistas ' + e.id);
  resumen.push({ id: e.id, probadas: T.length, quedan: acepta, ...fuera });
}
const extra = Object.fromEntries(BANCO.filter(e => e.forma === 'codigo' || e.forma === 'orden').map(e => [e.id, { codigo: e.codigo, pruebas: e.pruebas, malas: e.malas, lineas: e.lineas, sobra: e.sobra }]));
fs.writeFileSync('variantes.json', JSON.stringify({ variantes: sale, extra }, null, 1));
console.table(resumen); console.log('Variantes:', sale.length);
