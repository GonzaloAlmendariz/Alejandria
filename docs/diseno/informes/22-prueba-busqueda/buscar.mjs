import MiniSearch from 'minisearch';
export const llano=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').normalize('NFC');
// --- búsqueda actual de la maqueta
const q0=c=>llano([c.nombre,c.frase,c.en,c.sim[0]||''].join(' '));
export const maqueta=C=>q=>{q=llano(q.trim());return C.filter(c=>q0(c).includes(q)).map(c=>[c,llano(c.nombre).startsWith(q)||llano(c.en)===q||llano(c.sim[0]||'')===q?0:llano(c.nombre+' '+c.en).includes(q)?1:2]).sort((a,b)=>a[1]-b[1]).map(x=>x[0].id)};
// --- propuesta
const VACIAS=new Set('a al ante con como cual cuales cuando de del desde donde el ella en entre es esa ese eso esta este esto fue ha hay la las le les lo los me mi mis muy ni o para pero por porque pues que se ser si sin sobre solo son su sus te tengo tu tus un una uno y ya the of in for and to is an'.split(' '));
export const raiz=t=>{ if(t.length<5||/\d/.test(t))return t;
 t=t.replace(/(aciones|acion)$/,'a').replace(/(iciones|icion|uciones|ucion)$/,'i').replace(/(siones|sion|ciones|cion)$/,'c').replace(/(mente)$/,'');
 if(t.length>=5)t=t.replace(/(es|s)$/,''); if(t.length>=5)t=t.replace(/[aoe]$/,''); return t};
const corta=s=>llano(s).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
const procesa=t=>VACIAS.has(t)?null:raiz(t);
const GR={sigma:'σ',mu:'μ',rho:'ρ',pi:'π',beta:'β',lambda:'λ',alfa:'α',alpha:'α',nabla:'∇',chi:'χ'};
export const signo=s=>{s=s.trim().replace(/\\/g,'').replace(/\^\{?2\}?/g,'²').replace(/\^\{?[-−]1\}?/g,'⁻¹').replace(/[-−–]/g,'−').replace(/[\s{}]/g,'').replace(/^([sS])2$/,'$1²').replace(/chi/i,'χ');
 return GR[s.toLowerCase()]||s.replace(/^(sigma|mu|rho|pi|beta|lambda|alpha)(?=[²_])/i,(_,g)=>GR[g.toLowerCase()]).replace(/beta$/i,'β')};
export function crea(C,op={}){
 const m=new MiniSearch({fields:['nombre','en','alias','sim','preg','frase'],idField:'id',tokenize:corta,processTerm:procesa,extractField:(d,f)=>Array.isArray(d[f])?d[f].join(' ; '):d[f]});
 m.addAll(C);
 const nom=C.map(c=>({c,n:[c.nombre,c.en,...c.alias].map(x=>corta(x).map(raiz).filter(t=>!VACIAS.has(t)).join(' '))}));
 return (q,crudo)=>{ const sg=signo(q);
  const exS=C.filter(c=>c.sim.some(s=>signo(s)===sg)); // distingue S de s
  const flS=exS.length?[]:sg.length<=6?C.filter(c=>c.sim.some(s=>signo(s).toLowerCase()===sg.toLowerCase())):[];
  const k=corta(q).filter(t=>!VACIAS.has(t)).map(raiz), kq=k.join(' ');
  const exN=nom.filter(x=>x.n.includes(kq)&&kq).map(x=>x.c);
  const r=k.length?m.search(q,{boost:{nombre:6,en:4,alias:4,preg:3,sim:2,frase:1},prefix:t=>t.length>=4,fuzzy:t=>t.length>=5?0.25:false,weights:{fuzzy:.35,prefix:.6},combineWith:'OR'}):[];
  const N=k.length;
  const pun=r.map(x=>({id:x.id,s:x.score*Math.pow(new Set(x.queryTerms).size/N,1.5),cob:new Set(x.queryTerms).size/N})).sort((a,b)=>b.s-a.s);
  const vis=new Set(),out=[]; const pon=(id,por,cob=1)=>{if(!vis.has(id)){vis.add(id);out.push({id,por,cob})}};
  exS.forEach(c=>pon(c.id,'símbolo'));exN.forEach(c=>pon(c.id,'nombre'));flS.forEach(c=>pon(c.id,'símbolo'));
  pun.forEach(p=>pon(p.id,'texto',p.cob)); 
  const seguro=out.filter(o=>o.cob>=.5); return crudo?{seguro,duda:out.filter(o=>o.cob<.5)}:out.map(o=>o.id)}}
