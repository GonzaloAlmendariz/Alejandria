// abre la página en jsdom, prueba la teoría y guarda la ficha ya dibujada para verla con WeasyPrint
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');const err=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>err.push(String(e.message).slice(0,200)));
const d=new JSDOM(fs.readFileSync('con-teoria.html','utf8').replace(/<link rel="stylesheet"[^>]*>/,''),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://example.com/',beforeParse(w){w.scrollTo=()=>{};w.HTMLCanvasElement.prototype.getContext=()=>null;w.Element.prototype.scrollIntoView=function(){w.__ir=this.id}}});
const w=d.window,D=w.document,$=q=>D.querySelector(q),$$=q=>[...D.querySelectorAll(q)];
const visibles=()=>$$('[data-p]').filter(s=>s.tagName==='SECTION'&&!s.hidden).map(s=>s.dataset.p);
console.log('errores',err);const ids=$$('[id]').map(e=>e.id);console.log('ids repetidos',ids.filter((x,i)=>ids.indexOf(x)!==i));
$('[data-dem]').click();console.log('visible',visibles());
console.log('nav',$$('#t-ir button').map(b=>{b.click();return b.textContent+' '+w.__ir}));
console.log('z',$$('#z-q button').map((b,k)=>{b.click();return b.textContent+':'+$('#z-s').textContent.replace(/\s/g,'')+' vis '+[...$('#z-e').children].findIndex(x=>!x.hidden)}));$$('#z-q button')[2].click();
const P=(p,v)=>{const f=$('form[data-pb="'+p+'"]');f.querySelector('input').value=v;f.dispatchEvent(new w.Event('submit',{cancelable:true}));return v+' -> '+f.nextElementSibling.textContent};
for(const [p,v] of [[1,'-0.06'],[1,'−3/50'],[1,'-0,06'],[1,'0.06'],[1,'0'],[1,'1/10'],[1,''],[1,'9'],[2,'2.1'],[2,'21/10'],[2,'3.5'],[2,'1.68'],[2,'7'],[3,'1.84'],[3,'1.837'],[3,'1.9'],[3,'3.375'],[3,'13.4'],[3,'1.8']])console.log(p,P(p,v));
$$('.aviso').forEach(a=>{a.textContent=''});$$('.pro input').forEach(a=>{a.value=''});
console.log($('#t-ciu').textContent);console.log('sin convertir',$('#t-ini').textContent.match(/\$[^$]{1,30}/g));
$('[data-cap="s-var"]').click();console.log('visible',visibles());console.log('errores fin',err);
if(process.argv[2]==='1')$$('.pro details').forEach(x=>{x.open=true});
// se escribe una copia aparte con solo la ficha
$$('.katex-mathml').forEach(e=>{e.outerHTML=''});
$$('section[data-p]').forEach(s=>{if(s.dataset.p==='ficha')s.hidden=false;else s.innerHTML='',s.hidden=true;});
$('section[data-p="ficha"]').hidden=false;
if(process.argv[3]==='dark')D.documentElement.dataset.theme='dark';
const ff=(fam,pk,ws,sts)=>ws.map(x=>sts.map(st=>"@font-face{font-family:'"+fam+"';font-weight:"+x+";font-style:"+st+";src:url('file:///tmp/maq/node_modules/@fontsource/"+pk+"/files/"+pk+"-latin-"+x+"-"+st+".woff2')}").join('')).join('');
let H=D.documentElement.outerHTML.replace('</head>','<style>'+ff('Newsreader','newsreader',[400,500,600],['normal','italic'])+ff('Schibsted Grotesk','schibsted-grotesk',[400,500,600],['normal'])+'</style></head>');
H=H.replace(/<script[\s\S]*?<\/script>/g,'').replace(/overflow-x:clip/g,'');
fs.writeFileSync('ficha-estatica.html','<!DOCTYPE html>'+H);
