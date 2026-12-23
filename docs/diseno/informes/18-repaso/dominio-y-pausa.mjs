import {A,B,azar} from './comparar-reglas.mjs';import {estadoDe,hoy} from './algoritmo.mjs';
const m=a=>a.reduce((x,y)=>x+y,0)/a.length;
export function corre(Est,q,sem,{pa=[70,84],DIAS=182,desl=.07,ati=.05}={}){const u=azar(sem),z=()=>Math.sqrt(-2*Math.log(u()+1e-12))*Math.cos(6.2832*u());const F=[];let k=0,preg=0,vu=null,cola=0,lim=null,kv;const TI=['calcular','predecir','elegir'];const marcas=[];
 for(let d=0;d<DIAS;d++){if(![0,2,5].includes(d%7)||(d>=pa[0]&&d<pa[1]))continue;const v=F.filter(f=>f.e.debe<=d).length;cola=Math.max(cola,v);
  if(d>=pa[1]&&!vu){vu={v,tot:F.length,real:m(F.map(f=>f.s.prob(d)))};kv=k}if(vu&&lim===null&&v<=3)lim=k-kv;
  for(const f of hoy(F,d)){preg++;const p=f.s.prob(d),ok=u()<p*(1-desl)+(1-p)*ati,prev=f.r.at(-1).dia;f.s.responde(d,ok);f.r.push({dia:d,correcta:ok,tipo:TI[f.r.length%3]});f.e=estadoDe(f.r);
   // reglas de dominio comparadas la primera vez que se cumplen
   const ok2=f.r.filter(i=>i.correcta);
   const reg={plan:new Set(ok2.map(i=>i.dia)).size>=2,tres:f.r.length>=3&&f.r.slice(-3).every(i=>i.correcta),nueva:f.e.estado==='dominada'};
   for(const g in reg)if(reg[g]&&!f['x'+g]){f['x'+g]=1;const c=Object.assign(Object.create(Object.getPrototypeOf(f.s)),structuredClone({...f.s}));marcas.push([g,c.prob(d+30),d-f.r[0].dia,f.r.length])}}
  if(k%2===0){const s=new Est(q,z());s.aprende(d);const f={id:String(F.length).padStart(3,'0'),cap:F.length/4|0,s,r:[{dia:d,correcta:true,tipo:'calcular'}]};f.e=estadoDe(f.r);F.push(f)}k++}
 return{preg,fin:m(F.map(f=>f.s.prob(DIAS))),vu,cola,lim:lim??99,marcas,dom:F.filter(f=>f.e.estado==='dominada').length,n:F.length}}
for(const[nm,E]of[['A',A],['B',B]])for(const q of['facil','medio','dificil']){const r=[...Array(500)].map((_,i)=>corre(E,q,i+1));
 console.log(nm,q,'preg',m(r.map(x=>x.preg)).toFixed(0),'fin',m(r.map(x=>x.fin)).toFixed(3),'volver',m(r.map(x=>x.vu.v)).toFixed(1),'de',r[0].vu.tot,'rec',m(r.map(x=>x.vu.real)).toFixed(2),'al día en',m(r.map(x=>x.lim)).toFixed(1),'(mediana',r.map(x=>x.lim).sort((a,b)=>a-b)[250],') cola',m(r.map(x=>x.cola)).toFixed(1),'dominadas',m(r.map(x=>x.dom)).toFixed(1),'/',r[0].n);
 const np=[...Array(300)].map((_,i)=>corre(E,q,i+1,{pa:[999,999]}));const p30=[...Array(300)].map((_,i)=>corre(E,q,i+1,{pa:[70,98]}));
 console.log('   sin pausa fin',m(np.map(x=>x.fin)).toFixed(3),'fichas',np[0].n,'| pausa de 28 días: vencen',m(p30.map(x=>x.vu.v)).toFixed(1),'fin',m(p30.map(x=>x.fin)).toFixed(3));
 for(const g of['plan','tres','nueva']){const M=r.flatMap(x=>x.marcas.filter(y=>y[0]===g));console.log('   regla',g.padEnd(6),'marcas/corrida',(M.length/500).toFixed(1),'prob. real 30 días después',m(M.map(x=>x[1])).toFixed(2),'por debajo de .7:',m(M.map(x=>x[1]<.7?1:0)).toFixed(2),'días hasta marcar',m(M.map(x=>x[2])).toFixed(0))}}
