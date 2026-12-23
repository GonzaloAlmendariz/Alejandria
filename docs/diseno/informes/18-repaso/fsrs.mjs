// Repaso de Alejandría. FSRS-6 con parámetros de fábrica (ts-fsrs, licencia MIT), sin dependencias.
export const W=[0.212,1.2931,2.3065,8.2956,6.4133,0.8334,3.0194,0.001,1.8722,0.1666,0.796,1.4835,0.0614,0.2629,1.6483,0.6014,1.8729,0.5425,0.0912,0.0658,0.1542];
const caja=(x,a,b)=>Math.min(b,Math.max(a,x));
const FACTOR=0.9**(-1/W[20])-1;
// Probabilidad estimada de recordar t días después, con estabilidad S (días hasta bajar a 90 %)
export const recuerdo=(t,S)=>(1+FACTOR*t/S)**(-W[20]);
export const intervalo=(S,meta=0.9)=>Math.max(1,Math.round(S/FACTOR*(meta**(-1/W[20])-1)));
const D0=n=>W[4]-Math.exp((n-1)*W[5])+1;
// nota: 1 no salió, 2 salió con duda, 3 salió, 4 ya lo sabía (solo prueba de entrada)
export function siguiente(m,t,nota){
  if(!m) return {S:W[nota-1],D:caja(D0(nota),1,10)};
  const {S,D}=m,R=recuerdo(t,S);let S2;
  if(t<1){const k=S**(-W[19])*Math.exp(W[17]*(nota-3+W[18]));S2=S*(nota>=2?Math.max(k,1):k)}
  else if(nota===1) S2=Math.min(W[11]*D**(-W[12])*((S+1)**W[13]-1)*Math.exp((1-R)*W[14]),S/Math.exp(W[17]*W[18]));
  else S2=S*(1+Math.exp(W[8])*(11-D)*S**(-W[9])*(Math.exp((1-R)*W[10])-1)*(nota===2?W[15]:nota===4?W[16]:1));
  const d=D-W[6]*(nota-3)*(10-D)/9;
  return {S:caja(S2,0.001,36500),D:caja(W[7]*D0(4)+(1-W[7])*d,1,10)};
}
// La nota sale de lo que pasó, no de una autoevaluación
export function nota({correcta,pista,segundoIntento,seguridad,entrada}){
  if(!correcta||pista) return 1;
  if(segundoIntento||seguridad==='adivinando') return 2;
  return entrada&&seguridad==='seguro'?4:3;
}
