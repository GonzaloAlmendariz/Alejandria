// Portadas de capítulo de Alejandría. Lienzo 800 × 566 (razón √2). Módulo 100 px. Ángulos de 15° en 15°.
// Colores por variable, sin amarillo: el amarillo queda para lo que se mueve.
import fs from 'fs';
const W=800,H=566,B='#ffffff',T='#15171b',R='#cf3a26',A='#1d4a94',AH='#123062',AC='#9fb2d3';
const f=n=>+n.toFixed(1),pt=a=>a.map(p=>p.map(f).join(',')).join(' ');
const P=(a,c,x='')=>`<polygon points="${pt(a)}" fill="${c}" ${x}/>`;
const Q=(x,y,w,h,c,k='')=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${c}" ${k}/>`;
const L=(a,b,c,w=10,x='')=>`<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="${c}" stroke-width="${w}" ${x}/>`;
const C=(x,y,r,c,k='')=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${c}" ${k}/>`;
const path=(d,c,k='')=>`<path d="${d}" fill="${c}" ${k}/>`;
const rad=g=>g*Math.PI/180;
const campana=(m,s,h,base,x0=0,x1=W)=>{let d=`M${x0} ${base}`;for(let x=x0;x<=x1;x+=5)d+=`L${x} ${f(base-h*Math.exp(-(((x-m)/s)**2)/2))}`;return d+`L${x1} ${base}Z`};
export const portadas={
1:['La media de la muestra',A,()=>{ // la media como punto de equilibrio: pesos 1·1, 1·2, 2·5 se equilibran en el punto calculado
 const m=[[1,3],[2,1],[3,2],[6,2]],n=m.reduce((s,a)=>s+a[1],0),mu=m.reduce((s,a)=>s+a[0]*a[1],0)/n; let s='';
 for(const [x,k] of m)for(let i=0;i<k;i++)s+=Q(x*100+4,360-100*(i+1)+4,92,92,B);
 const c=mu*100+50; return s+Q(0,360,800,18,T)+P([[c,378],[c+109,566],[c-109,566]],R)}],
2:['Estratos y conglomerados',T,()=>{ let s='';const g=[B,AC,A,R];
 for(let r=0;r<4;r++)s+=P([[0,r*150-20],[800,r*150-234],[800,r*150-94],[0,r*150+120]],g[r]);
 s+=P([[0,580],[800,366],[800,566],[0,566]],T);
 return s+[[1,0],[4,1],[2,2],[6,3]].map(([x,r])=>{const y=r*150-20-x*100*.2675;return P([[x*100,y],[x*100+100,y-26.75],[x*100+100,y+113.25],[x*100,y+140]],T)}).join('')}],
3:['Distribuciones, pruebas y poder',A,()=>`<defs><clipPath id="p3"><path d="${campana(300,110,400,500)}"/></clipPath></defs>`+path(campana(300,110,400,500),B)+path(campana(520,110,400,500),AC)+`<g clip-path="url(#p3)">`+path(campana(520,110,400,500),T)+`</g>`+Q(0,500,800,66,T)+Q(300+1.645*110-8,0,16,500,R)],
4:['Contrafactual y experimentos',AH,()=>{const a=rad(30),x0=300,y0=400,l=700,w=78;const br=(sg)=>{const u=[Math.cos(a),sg*Math.sin(a)],n=[-u[1],u[0]];return [[x0-n[0]*w/2,y0-n[1]*w/2],[x0+u[0]*l-n[0]*w/2,y0+u[1]*l-n[1]*w/2],[x0+u[0]*l+n[0]*w/2,y0+u[1]*l+n[1]*w/2],[x0+n[0]*w/2,y0+n[1]*w/2]]};
 return [-37,37].map(k=>L([x0,y0+k],[800,y0+k],B,4,'stroke-dasharray="16 12"')).join('')+P(br(-1),B)+Q(0,y0-39,x0+10,78,B)+C(x0,y0,62,R)}],
5:['Matrices como transformaciones',R,()=>{const o=[260,430],u=130,M=[[1,.268],[-.268,1]],q=(x,y)=>[o[0]+(M[0][0]*x+M[0][1]*y)*u,o[1]-(M[1][0]*x+M[1][1]*y)*u];let s='';for(let i=-7;i<=8;i++)s+=L(q(i,-7),q(i,8),B,2.5,'opacity=".6"')+L(q(-7,i),q(8,i),B,2.5,'opacity=".6"');
 const fl=(a,b)=>{const d=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...d),e=d.map(v=>v/l),m=[b[0]-e[0]*44,b[1]-e[1]*44];return L(a,m,T,18)+P([b,[m[0]-e[1]*28,m[1]+e[0]*28],[m[0]+e[1]*28,m[1]-e[0]*28]],T)};
 return s+P([q(0,0),q(2,0),q(2,2),q(0,2)],B)+fl(q(0,0),q(2,0))+fl(q(0,0),q(0,2))}],
6:['Sistemas, inversa y proyección',R,()=>{const y=440,o=[120,y],p=[120+460,y-460*Math.tan(rad(30))];return P([o,p,[p[0],y]],B)+Q(0,y,800,126,T)+Q(o[0],y-2,p[0]-o[0],24,B)+L(o,p,T,22)+Q(p[0]-34,y-34,34,34,T)+C(p[0],p[1],30,T)}],
7:['Derivadas y optimización',R,()=>{const r=420,cx=300,cy=640,a=rad(-60),t=[cx+r*Math.cos(a),cy+r*Math.sin(a)],d=[Math.cos(rad(30)),Math.sin(rad(30))];return C(cx,cy,r,B)+L([t[0]-d[0]*900,t[1]-d[1]*900],[t[0]+d[0]*900,t[1]+d[1]*900],T,18)+C(t[0],t[1]-0,30,T)}],
8:['Regresión',A,()=>{const y=x=>520-x*Math.tan(rad(30));const X=[90,190,290,390,490,590,690],e=[-50,80,-70,60,50,-100,30];return X.map((x,i)=>Q(x-7,Math.min(y(x),y(x)-e[i]),14,Math.abs(e[i]),AC)).join('')+L([-40,y(-40)],[880,y(880)],B,20)+X.map((x,i)=>C(x,y(x)-e[i],24,T)).join('')}],
9:['Diferencias en diferencias y panel',AH,()=>{const s15=Math.tan(rad(15)),s30=Math.tan(rad(30)),x=400,y1=470,y2=330;const b=(a,b2,c,w=34)=>P([[a[0],a[1]-w/2],[b2[0],b2[1]-w/2],[b2[0],b2[1]+w/2],[a[0],a[1]+w/2]],c);
 return Q(x,0,400,566,A)+b([0,y1+x*s15],[800,y1-x*s15],AC)+b([0,y2+x*s15],[x,y2],B)+b([x,y2],[800,y2-400*s30],B)+L([x,y2],[800,y2-400*s15],B,5,'stroke-dasharray="16 12"')+Q(764,y2-364*s30+17,14,364*(s30-s15)-17,R)}],
10:['Cuando no hubo sorteo',AH,()=>{const t=Math.tan(rad(15)),x=400;return P([[0,500],[x,500-x*t],[x,566],[0,566]],AC)+P([[x,250],[800,250-400*t],[800,566],[x,566]],B)+Q(x-8,0,16,566,R)}],
11:['Integrales y densidades',R,()=>{let s='';for(let i=0;i<16;i++){const x=i*50,h=60+400*Math.sin(Math.PI*(i+.5)/20);s+=Q(x+3,566-h,44,h,i<9?B:'#e79a8f')}return s+Q(450-5,0,10,566,T)}],
12:['Varias variables y Taylor',R,()=>{let s='';const c=[520,250];[[330,B],[262,R],[196,B],[132,R],[72,B]].forEach(([r,k],i)=>s+=`<ellipse cx="${c[0]-i*14}" cy="${c[1]}" rx="${r*1.35}" ry="${r}" transform="rotate(-30 ${c[0]} ${c[1]})" fill="${k}"/>`);const b=[c[0]-56*Math.cos(rad(30)),c[1]+56*Math.sin(rad(30))],a=[b[0]-480*Math.cos(rad(30)),b[1]+480*Math.sin(rad(30))];const d=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...d),e=d.map(v=>v/l),m=[b[0]-e[0]*50,b[1]-e[1]*50];return s+L(a,m,T,18)+P([b,[m[0]-e[1]*30,m[1]+e[0]*30],[m[0]+e[1]*30,m[1]-e[0]*30]],T)}],
13:['Varianza en muestras complejas',T,()=>{let s='';for(let c=0;c<5;c++)for(let r=0;r<5;r++){const x=100+c*125,y=33+r*102;s+=c===r?Q(x+4,y+4,92,84,'none',`stroke="${R}" stroke-width="8"`):Q(x,y,100,92,B)}return s}],
14:['Valores propios y SVD',R,()=>{const c=[400,283];return `<g transform="rotate(-30 400 283)"><ellipse cx="400" cy="283" rx="390" ry="130" fill="${B}"/><rect x="-200" y="275" width="1200" height="16" fill="${T}"/><rect x="392" y="153" width="16" height="260" fill="${T}"/></g>`+C(...c,130,'none',`stroke="${R}" stroke-width="10"`)}],
15:['Inferencia formal',A,()=>path(campana(400,184,110,500),'#4a6eab')+path(campana(400,92,220,500),AC)+path(campana(400,46,440,500),B)+Q(0,500,800,66,T)+P([[400,500],[430,552],[370,552]],R)]
};
const svg=n=>{const [t,c,g]=portadas[n];return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Portada del capítulo ${n}: ${t}"><rect width="${W}" height="${H}" fill="${c}"/>${g()}</svg>`};
if(process.argv[2]){fs.mkdirSync(process.argv[2],{recursive:true});for(const n in portadas)fs.writeFileSync(`${process.argv[2]}/cap-${String(n).padStart(2,'0')}.svg`,svg(n));
fs.writeFileSync('hoja.html',`<meta charset="utf-8"><style>@page{size:1280px 1640px;margin:0}body{margin:20px;font:15px sans-serif;background:#fff}div{display:inline-block;width:400px;margin:0 8px 14px 0}svg{width:400px;height:283px;display:block}</style>`+Object.keys(portadas).map(n=>`<div>${svg(n)}${n}. ${portadas[n][0]}</div>`).join(''))}
