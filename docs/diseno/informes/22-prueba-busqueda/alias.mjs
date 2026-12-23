// qué pieza aporta más: mismas 77 + 24 consultas, quitando una pieza a la vez
import {C} from './conceptos.mjs';import {Q} from './consultas.mjs';import {crea} from './buscar.mjs';import fs from 'fs';
const src=fs.readFileSync('./nuevas.mjs','utf8');const Q2=eval(src.slice(src.indexOf('=[')+1,src.indexOf('import')).trim().replace(/;$/,''));
const V={completa:C,'sin alias':C.map(c=>({...c,alias:[]})),'sin preguntas':C.map(c=>({...c,preg:[]})),'sin ambas':C.map(c=>({...c,alias:[],preg:[]}))};
for(const [n,D] of Object.entries(V)){const f=crea(D);const m=L=>{L=L.filter(q=>q[1].length);let a=0,b=0;for(const [q,ok] of L){const r=f(q);a+=ok.includes(r[0]);b+=r.slice(0,3).some(x=>ok.includes(x))}return `${a}/${b} de ${L.length}`};console.log(n.padEnd(15),'tanda 1:',m(Q),' tanda 2:',m(Q2))}
