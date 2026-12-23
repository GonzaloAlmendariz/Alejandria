// Buscador de fórmulas en miniatura: LaTeX, R o texto → árbol → subárboles
const G={sigma:'σ',mu:'μ',rho:'ρ',beta:'β',delta:'δ',pi:'π',bar:'bar',hat:'hat'};
export function lee(s){
 s=s.replace(/²/g,'^2').replace(/⁻¹/g,'^-1').replace(/[−–]/g,'-').replace(/×|·|\\cdot|\\times/g,'*').replace(/÷/g,'/').replace(/√|\\sqrt|\bra[ií]z\b/gi,'sqrt').replace(/\\left|\\right|\\,/g,'');
 const T=[];let i=0;while(i<s.length){const c=s[i];if(/\s/.test(c)){i++;continue}let m;
  if(m=/^\d+([.,]\d+)?/.exec(s.slice(i))){T.push(m[0].replace(',','.'));i+=m[0].length;continue}
  if(m=/^\\([a-z]+)/i.exec(s.slice(i))){T.push(m[1]==='frac'?'frac':(G[m[1]]||m[1]));i+=m[0].length;continue}
  if(m=/^sqrt|^(sigma|mu|rho|beta|delta|pi)\b/i.exec(s.slice(i))){T.push(G[m[0].toLowerCase()]||'sqrt');i+=m[0].length;continue}
  T.push(c);i++}
 let p=0;const ve=()=>T[p],come=()=>T[p++];
 const grupo=()=>{const a=come(),f=a==='{'?'}':a==='['?']':')';const e=suma();if(ve()===f)come();return e};
 const atomo=()=>{const t=ve();if(t==='('||t==='{'||t==='[')return grupo();if(t==='sqrt'){come();return ['^',/[({[]/.test(ve())?grupo():pot(),'0.5']}if(t==='frac'){come();const a=grupo(),b=grupo();return ['*',a,['inv',b]]}
  come();let v=t;if(ve()==='_'){come();const x=/[({[]/.test(ve())?JSON.stringify(grupo()):come();v+='_'+x}return v};
 const pot=()=>{let a=atomo();if(ve()==='^'){come();let n=1;if(ve()==='-'){come();n=-1}const e=/[({[]/.test(ve())?grupo():atomo();a=n<0?['inv',a]:['^',a,e]}return a};
 const inicia=t=>t!==undefined&&!/^[+\-*\/)}\]=,^_|]$/.test(t);
 const prod=()=>{let L=[pot()];for(;;){if(ve()==='*'){come();L.push(pot())}else if(ve()==='/'){come();L.push(['inv',pot()])}else if(inicia(ve()))L.push(pot());else break}return L.length>1?['*',...L]:L[0]};
 function suma(){let L=[];if(ve()==='-'){come();L.push(['neg',prod()])}else L.push(prod());while(ve()==='+'||ve()==='-'){const o=come();const x=prod();L.push(o==='-'?['neg',x]:x)}return L.length>1?['+',...L]:L[0]}
 let e=suma();if(ve()==='='){come();e=suma()}return norma(e)}
const plano=(op,L)=>L.flatMap(x=>Array.isArray(x)&&x[0]===op?x.slice(1):[x]);
function norma(e){if(!Array.isArray(e))return e;let [o,...a]=e;a=a.map(norma);
 if(o==='^'&&a[1]==='0.5'&&Array.isArray(a[0])&&a[0][0]==='*')return norma(['*',...a[0].slice(1).map(x=>x[0]==='inv'?['inv',['^',x[1],'0.5']]:['^',x,'0.5'])]); // √(ab)=√a√b
 if(o==='^'&&a[1]==='0.5'&&Array.isArray(a[0])&&a[0][0]==='^'&&a[0][2]==='2')return a[0][1];
 if(o==='inv'&&Array.isArray(a[0])&&a[0][0]==='*')return norma(['*',...a[0].slice(1).map(x=>['inv',x])]);
 if(o==='inv'&&Array.isArray(a[0])&&a[0][0]==='inv')return a[0][1];
 if(o==='*'||o==='+'){a=plano(o,a);a.sort((x,y)=>JSON.stringify(x)<JSON.stringify(y)?-1:1)}
 return [o,...a]}
const clave=(e,lib)=>!Array.isArray(e)?(lib&&!/^\d/.test(e)?'v':lib?e:e):e[0]+'('+e.slice(1).map(x=>clave(x,lib)).sort().join(',')+')';
const partes=(e,L=[])=>{L.push(e);if(Array.isArray(e))e.slice(1).forEach(x=>partes(x,L));return L};
export const huella=e=>{const h=new Map();for(const p of partes(e)){const w=Array.isArray(p)?2:1;const a='='+clave(p);h.set(a,Math.max(h.get(a)||0,w));if(Array.isArray(p)){const b='~'+clave(p,1);h.set(b,.7)}}return h};
export const parecido=(a,b)=>{let i=0,u=0;for(const k of new Set([...a.keys(),...b.keys()])){const x=a.get(k)||0,y=b.get(k)||0;i+=Math.min(x,y);u+=Math.max(x,y)}let sa=0;for(const v of a.values())sa+=v;return .6*i/sa+.4*i/u};
const F=[['error-estandar','\\frac{S}{\\sqrt{n}}'],['error-estandar','\\frac{s}{\\sqrt{n}}'],['error-estandar','\\frac{σ}{\\sqrt{n}}'],['fpc','\\frac{N-n}{N}'],['margen-error','1.96\\sqrt{\\frac{p(1-p)}{n}}'],['error-estandar','\\sqrt{1-\\frac{n}{N}}\\frac{S}{\\sqrt{n}}'],['varianza','\\frac{(x-m)^2}{n-1}'],['fpc','1-\\frac{n}{N}'],['efecto-diseno','1+(m-1)\\rho'],['margen-error','z\\sqrt{\\frac{p(1-p)}{n}}'],['tamano-muestra','\\frac{z^2 p(1-p)}{e^2}'],['minimos-cuadrados','(X^T X)^{-1}X^T y'],['ponderacion','\\frac{1}{\\pi}'],['icc','\\frac{B}{B+W}'],['bayes','\\frac{P(B|A)P(A)}{P(B)}'],['afijacion','n\\frac{N_h S_h}{T}'],['iv','\\frac{r}{c}'],['did','(a-b)-(c-d)']];
const I=F.map(([id,f])=>[id,huella(lee(f))]);
const T=[['S/sqrt(n)','error-estandar'],['s/√n','error-estandar'],['\\frac{\\sigma}{\\sqrt{n}}','error-estandar'],['sqrt(1-n/N)*S/sqrt(n)','error-estandar'],['sqrt((1-n/N)*S^2/n)','error-estandar'],['raiz(p*(1-p)/n)','margen-error'],['1.96*sqrt(p*(1-p)/n)','margen-error'],['1+(m-1)*rho','efecto-diseno'],['1 + (b − 1)ρ','efecto-diseno'],['z^2*p*(1-p)/e^2','tamano-muestra'],['1/π','ponderacion'],['1-n/N','fpc'],['(N-n)/N','fpc'],['(X^T X)^{-1} X^T y','minimos-cuadrados'],['p(1-p)/n','margen-error']];
if(process.argv[2]){let ok=0,k3=0;for(const [q,id] of T){const h=huella(lee(q)),r=I.map(([i,x])=>[i,parecido(h,x)]).sort((a,b)=>b[1]-a[1]).filter((x,k,L)=>L.findIndex(y=>y[0]===x[0])===k).slice(0,3);if(r[0][0]===id)ok++;if(r.some(x=>x[0]===id))k3++;console.log(r[0][0]===id?'ok ':'NO ',q,'→',r.map(x=>x[0]+' '+x[1].toFixed(2)).join(', '))}console.log(ok,k3,T.length)}
