import {siguiente,recuerdo,intervalo} from './fsrs.mjs';
function azar(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const H=0.031,SEG=86400*H,a0=0.167,c0=0.232,sg=0.252,TAU={facil:-1.75,medio:-1.45,dificil:-1.15},EST={facil:1.6,medio:.8,dificil:.35};
// Estudiante A: activación. Estudiante B: ecuaciones FSRS con estabilidad y crecimiento reducidos (B favorece a FSRS)
class A{constructor(q,z){this.tau=TAU[q]+.2*z;this.p=[]}act(t){let s=0;for(const[x,d]of this.p)s+=Math.max(1,(t-x)*SEG)**(-d);return s?Math.log(s):-9}
 prob(t){return 1/(1+Math.exp((this.tau-this.act(t))/sg))}practica(t){const m=this.act(t);this.p.push([t,m<-8?a0:Math.max(a0,c0*Math.exp(m)+a0)])}
 aprende(d){for(let j=0;j<4;j++)this.practica(d+j*.0014)}responde(d){this.practica(d)}}
class B{constructor(q,z){this.k=EST[q]*Math.exp(.4*z);this.g=.5}aprende(d){this.m={S:2.3*this.k,D:5};this.u=d}
 prob(t){return recuerdo(Math.max(0,t-this.u),this.m.S)}
 responde(d,ok){const n=siguiente(this.m,d-this.u,ok?3:1);if(ok)n.S=this.m.S*(1+(n.S/this.m.S-1)*this.g);else n.S=Math.max(n.S,1.2*this.k);this.m={S:n.S,D:5};this.u=d}}
export const DIAS=182;const PA=[70,84],DESL=.07,ATI=.05;
export function corrida(Est,q,sem,pol){
 const u=azar(sem),z=()=>Math.sqrt(-2*Math.log(u()+1e-12))*Math.cos(6.2832*u());const F=[],hist=[];let preg=0,vuelta=null,limpia=null,cola=0,k=0,pend=0;
 for(let d=0;d<DIAS;d++){if(![0,2,5].includes(d%7)||(d>=PA[0]&&d<PA[1]))continue;
  const v=F.filter(f=>d>=f.debe);cola=Math.max(cola,v.length);
  if(d>=PA[1]&&!vuelta)vuelta={d,v:v.length,tot:F.length,real:F.reduce((s,f)=>s+f.e.prob(d),0)/F.length};
  if(vuelta&&limpia===null&&v.length<=3)limpia=k-vuelta.k;if(vuelta&&vuelta.k===undefined){vuelta.k=k;if(v.length<=3)limpia=0}
  let L=[];if(pol.t==='azar'){const c=[...F];while(L.length<3&&c.length)L.push(c.splice(Math.floor(u()*c.length),1)[0])}
  else if(pol.t!=='nada')L=[...v].sort(pol.ord==='bajo'?(x,y)=>x.n-y.n||x.debe-y.debe:pol.ord==='alto'?(x,y)=>y.n-x.n||x.debe-y.debe:pol.t==='mem'?(x,y)=>recuerdo(d-y.ult,y.m.S)-recuerdo(d-x.ult,x.m.S):(x,y)=>x.debe-y.debe).slice(0,pol.cupo??3);
  for(const f of L){preg++;const p=f.e.prob(d),ok=u()<p*(1-DESL)+(1-p)*ATI,lap=d-f.ult;f.e.responde(d,ok);f.reg.push({d,ok,lap});
   if(pol.t==='mem'){f.m=siguiente(f.m,lap,ok?3:1);f.debe=d+Math.min(120,intervalo(f.m.S))}
   if(pol.t==='esc'){const E=pol.E;if(ok){f.n=Math.min(f.n+1,E.length-1);if(pol.tarde)while(f.n<E.length-1&&lap>=E[f.n])f.n++}else f.n=pol.atras?Math.max(0,f.n-pol.atras):0;f.debe=d+E[f.n]}
   f.ult=d}
  if(k%2===0){ if(!(pol.freno&&v.length>pol.freno)){const f={e:new Est(q,z()),reg:[],ult:d,n:0,m:siguiente(null,0,3)};f.e.aprende(d);f.debe=d+(pol.t==='esc'?pol.E[0]:2);F.push(f)}}
  k++}
 return{preg,F,vuelta,limpia:limpia??99,cola,n:F.length,fin:F.reduce((s,f)=>s+f.e.prob(DIAS),0)/F.length,sum:F.reduce((s,f)=>s+f.e.prob(DIAS+30),0)}}
export const E1=[2,7,21,60,120];
const P={'nada':{t:'nada'},'3 al azar':{t:'azar'},'FSRS':{t:'mem'},'esc 2-7-21-60-120':{t:'esc',E:E1},' + un escalón atrás':{t:'esc',E:E1,atras:1},' + dos atrás':{t:'esc',E:E1,atras:2},' + salta si tarde':{t:'esc',E:E1,tarde:1},' + orden bajo':{t:'esc',E:E1,ord:'bajo'},' + orden alto':{t:'esc',E:E1,ord:'alto'},' + freno 6':{t:'esc',E:E1,freno:6},'esc 3-10-30-90':{t:'esc',E:[3,10,30,90]},'esc 7 fijo':{t:'esc',E:[7]},'esc 14 fijo':{t:'esc',E:[14]},'esc 2-7-30-120':{t:'esc',E:[2,7,30,120]}};
const m=a=>a.reduce((x,y)=>x+y,0)/a.length;
if(process.argv[1].endsWith('comparar-reglas.mjs'))for(const [nm,Est] of [['A',A],['B',B]])for(const q of ['facil','medio','dificil']){console.log('\n',nm,q);for(const[n,pol]of Object.entries(P)){const r=[...Array(500)].map((_,i)=>corrida(Est,q,i+1,pol));const s=r.map(x=>x.fin),se=Math.sqrt(m(s.map(x=>(x-m(s))**2))/500);
 console.log(n.padEnd(20),'fichas',m(r.map(x=>x.n)).toFixed(1),'preg',m(r.map(x=>x.preg)).toFixed(0).padStart(4),'fin',m(s).toFixed(3),'±',(1.96*se).toFixed(3),'fichas retenidas a 30d',m(r.map(x=>x.sum)).toFixed(1),'| volver: vencen',m(r.map(x=>x.vuelta.v)).toFixed(1),'/',r[0].vuelta.tot,'recuerdo',m(r.map(x=>x.vuelta.real)).toFixed(2),'sesiones al día',m(r.map(x=>x.limpia)).toFixed(1),'cola',m(r.map(x=>x.cola)).toFixed(1))}}
export {A,B,azar};
