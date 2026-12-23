// La Ciudad de la maqueta (mismos 900 gastos) con tres paradas del control "vecinos".
// Mudar = intercambiar gastos entre hogares: ni la media ni S cambian.
import fs from 'node:fs';
const azar=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const r=azar(2026),D=[13,18,25,32],mz=[...Array(36)].map(()=>(r()-.5)*8),N=900;
const dis=[],man=[],G=[];
for(let k=0;k<N;k++){const f=k/30|0,c=k%30,d=(f/15|0)*2+(c/15|0),m=(f/5|0)*6+(c/5|0);dis.push(d);man.push(m);G.push(D[d]+mz[m]+(r()-.5)*15)}
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length,vr=a=>{const u=mean(a);return a.reduce((s,x)=>s+(x-u)**2,0)/(a.length-1)};
const S2=vr(G);
function muda(p,sem){const z=azar(sem),ix=[...G.keys()];for(let i=N-1;i>0;i--){const j=Math.floor(z()*(i+1));[ix[i],ix[j]]=[ix[j],ix[i]]}
  const sel=ix.slice(0,Math.round(p*N)),v=sel.map(i=>G[i]);for(let i=v.length-1;i>0;i--){const j=Math.floor(z()*(i+1));[v[i],v[j]]=[v[j],v[i]]}
  const h=G.slice();sel.forEach((i,k)=>h[i]=v[k]);return h}
export function mide(g){const mm=[...Array(36)].map((_,k)=>g.filter((_,i)=>man[i]===k)),Sb=vr(mm.map(mean)),Sw=mean(mm.map(vr)),icc=1-(25/24)*24*36*Sw/((N-1)*S2);
  const V=(c,b)=>(1-c/36)*Sb/c+(1-b/25)*Sw/(c*b);
  const dd=[0,1,2,3].map(k=>vr(g.filter((_,i)=>dis[i]===k)));
  // dos etapas con el mismo numero de manzanas por distrito
  const VE=(c,b)=>{let v=0;for(let k=0;k<4;k++){const q=mm.filter((_,j)=>dis[man.indexOf(j)]===k),sb=vr(q.map(mean)),sw=mean(q.map(vr)),ch=c/4;v+=(1/16)*((1-ch/9)*(ch>0?sb/ch:0)+(1-b/25)*sw/(ch*b))}return v};
  return{media:mean(g),S:Math.sqrt(vr(g)),icc,simple100:Math.sqrt((1-100/N)*S2/100),distrito100:Math.sqrt(dd.reduce((s,x)=>s+x/16*(1-25/225)/25,0)),manzanas4:Math.sqrt(V(4,25)),deffExacto:V(4,25)/((1-100/N)*S2/100),deffFormula:1+24*icc,V,VE}}
const obj={mezclados:[.4,.28],revueltos:[.75,.05]},sal={parecidos:G};
for(const [k,[p,t]] of Object.entries(obj)){let best=null;for(let s=1;s<=400;s++){const g=muda(p,s),m=mide(g);const e=Math.abs(m.icc-t);if(!best||e<best.e)best={e,s,g}}sal[k]=best.g;console.log(k,'mudados',p,'semilla',best.s)}
for(const [k,g] of Object.entries(sal)){const m=mide(g);console.log(k,Object.fromEntries(Object.entries(m).filter(([,v])=>typeof v==='number').map(([a,b])=>[a,+b.toFixed(3)])),'valen',(100/m.deffFormula).toFixed(1));
  const T=[[6,22],[8,16],[12,9],[16,6],[20,4],[32,1]];console.log(' encargo S/2400:',T.map(([c,b])=>`${c}x${b}=${c*b} gasto ${60*c+15*c*b}: ${Math.sqrt(m.V(c,b)).toFixed(2)}${c%4?'':' / dist '+Math.sqrt(m.VE(c,b)).toFixed(2)}`).join(' | '))}
// comprobacion por simulacion de 4 manzanas y de 20x4
const z=azar(99),pick=(L,n)=>{L=[...L];for(let i=0;i<n;i++){const j=i+Math.floor(z()*(L.length-i));[L[i],L[j]]=[L[j],L[i]]}return L.slice(0,n)};
for(const [k,g] of Object.entries(sal)){const B=[...Array(36)].map((_,q)=>[...g.keys()].filter(i=>man[i]===q));for(const [c,b] of [[4,25],[20,4]]){const x=[];for(let t=0;t<20000;t++)x.push(mean(pick(B,c).flatMap(q=>pick(q,b).map(i=>g[i]))));console.log(' sim',k,c+'x'+b,Math.sqrt(vr(x)).toFixed(2))}}
fs.writeFileSync('ciudad.json',JSON.stringify({nota:'Mismos 900 gastos en las tres paradas; solo cambia quien vive al lado de quien.',distrito:dis.map(x=>x+1),manzana:man.map(x=>x+1),...Object.fromEntries(Object.entries(sal).map(([k,g])=>[k,g.map(x=>+x.toFixed(2))]))}));
