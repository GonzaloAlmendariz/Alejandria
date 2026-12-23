import {estadoDe,hoy} from './algoritmo.mjs';
const f0=Date.UTC(2027,0,11),fe=d=>new Date(f0+d*864e5).toISOString().slice(0,10);
const i=(dia,tipo,correcta=true,x={})=>({dia,tipo,correcta,...x});
const F=[['Población y muestra',1,[i(0,'elegir',true,{entrada:true,seguridad:'seguro'}),i(7,'calcular')]],
['Esperanza',1,[i(0,'calcular'),i(2,'predecir'),i(9,'calcular')]],
['Varianza',1,[i(2,'calcular'),i(4,'predecir',false),i(7,'calcular'),i(9,'predecir')]],
['Por qué n − 1',1,[i(4,'calcular'),i(7,'elegir')]],
['Error estándar',1,[i(7,'predecir',false,{seguridad:'seguro'})]],
['Intervalo de confianza',1,[i(9,'elegir')]],
['Probabilidad condicional',3,[i(9,'calcular')]]].map(([id,cap,r])=>({id,cap,r,e:estadoDe(r)}));
const d=24;console.log('vuelve',fe(d),'última vez',fe(9));
for(const f of F)console.log(f.id.padEnd(26),f.e.estado,'escalón',f.e.escalon+1,'tocaba',fe(f.e.debe),f.e.debe<=d?'VENCE':'');
console.log('le toca:',hoy(F,d,['Probabilidad condicional']).map(f=>f.id));
