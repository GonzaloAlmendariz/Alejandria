import {estadoDe,hoy} from './algoritmo.mjs';import assert from 'node:assert';
const f0=new Date('2027-01-11T12:00Z').getTime(),fe=d=>new Date(f0+d*864e5).toISOString().slice(5,10);
const caso=(t,I)=>{console.log('\n'+t);I.forEach((i,k)=>{const e=estadoDe(I.slice(0,k+1));console.log(fe(i.dia),i.tipo,i.correcta?(i.ayuda?'bien con ayuda':i.seguridad==='adivino'?'bien, adivinando':'bien'):'mal','->',e.estado,'escalón',e.escalon+1,'vuelve',fe(e.debe),`(${e.debe-i.dia} d)`)})};
const i=(dia,tipo,correcta=true,x={})=>({dia,tipo,correcta,...x});
caso('error estándar, con pausa',[i(0,'predecir'),i(2,'calcular'),i(23,'elegir'),i(44,'calcular'),i(104,'predecir')]);
caso('n-1, con caída',[i(0,'calcular'),i(2,'predecir'),i(9,'elegir',false),i(11,'calcular'),i(13,'predecir'),i(20,'elegir'),i(41,'calcular')]);
caso('ayuda y adivinar',[i(0,'calcular',true,{ayuda:true}),i(2,'calcular'),i(4,'elegir',true,{seguridad:'adivino'}),i(6,'calcular')]);
// pruebas
assert.equal(estadoDe([]).estado,'sin ver');
assert.equal(estadoDe([i(0,'calcular'),i(0,'predecir')]).escalon,0);
assert.notEqual(estadoDe([i(0,'calcular'),i(1,'predecir'),i(2,'elegir')]).estado,'dominada');
assert.equal(estadoDe([i(0,'calcular'),i(2,'predecir'),i(30,'elegir')]).estado,'dominada');
assert.equal(estadoDe([i(0,'calcular'),i(2,'calcular'),i(30,'calcular')]).estado,'en marcha');
assert.equal(estadoDe([i(0,'calcular'),i(2,'predecir'),i(30,'elegir'),i(90,'calcular',false)]).estado,'por afirmar');
const v=hoy([{id:'a',cap:1,e:{debe:1}},{id:'b',cap:1,e:{debe:2}},{id:'c',cap:3,e:{debe:3}},{id:'d',cap:2,e:{debe:9}}],5,['c']);assert.deepEqual(v.map(x=>x.id),['c','a','b']);
console.log('\npruebas ok');
// dominada que falla y se recupera
caso('dominada que falla',[i(0,'calcular'),i(2,'predecir'),i(30,'elegir'),i(90,'calcular',false),i(92,'calcular')]);
// preguntas de repaso
const N=900;const ee=(S,n)=>Math.sqrt((1-n/N)*S*S/n);
console.log('EE',[[10,100],[10,400],[12,144],[8,225]].map(([S,n])=>[S,n,ee(S,n).toFixed(3),'sin cpf',(S/Math.sqrt(n)).toFixed(3),'varianza',(ee(S,n)**2).toFixed(3)].join(' ')));
const w=(x,n,z=1.96)=>{const p=x/n,d=1+z*z/n,c=(p+z*z/2/n)/d,h=z*Math.sqrt(p*(1-p)/n+z*z/4/n/n)/d;return[p,c-h,c+h].map(x=>(100*x).toFixed(0)).join(' ')};
console.log('wilson 8/11',w(8,11),'| 41/50',w(41,50),'| 5/9',w(5,9),'| 26/40',w(26,40),'| 6/15',w(6,15));
const V=(a,d)=>{const m=a.reduce((x,y)=>x+y)/a.length;return a.reduce((s,x)=>s+(x-m)**2,0)/d};console.log('var 4 7 10',V([4,7,10],2),V([4,7,10],3));
// casos que rompían la primera versión
const dom=[i(0,'calcular'),i(2,'predecir'),i(30,'elegir')];
assert.equal(estadoDe([...dom,i(90,'elegir',true,{seguridad:'adivino'})]).estado,'dominada');          // acertar adivinando no quita
assert.equal(estadoDe([...dom,i(90,'calcular',false),i(90,'calcular')]).estado,'por afirmar');           // arreglarlo el mismo día no basta
assert.equal(estadoDe([i(0,'calcular',true,{entrada:true,seguridad:'seguro'})]).debe,7);
assert.equal(estadoDe([i(0,'calcular',false),i(2,'calcular',false),i(4,'calcular',false)]).debe,6);
console.log('pruebas adicionales ok');
