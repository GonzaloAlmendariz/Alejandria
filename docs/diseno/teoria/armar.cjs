// Une la maqueta anterior con la parte de teoría. Uso: node armar.cjs base.html teoria.tpl.html salida.html
const fs=require('fs'),katex=require('katex');const [,,base,tpl,out]=process.argv;
let h=fs.readFileSync(base,'utf8'),t=fs.readFileSync(tpl,'utf8').replace(/<!--[\s\S]*?-->\n?/,'');
const K=(x,d)=>katex.renderToString(x.trim(),{displayMode:d,throwOnError:true,strict:'error',output:'htmlAndMathml'});let nf=0;
t=t.replace(/\$\$([\s\S]+?)\$\$/g,(_,x)=>{nf++;return `<div class="ec" tabindex="-1">${K(x,true)}</div>`}).replace(/\$([^$]+?)\$/g,(_,x)=>{nf++;return K(x,false)});
// CSS de KaTeX con solo las letras que se usan
let css=fs.readFileSync(require.resolve('katex/dist/katex.min.css'),'utf8');const F=['Main-Regular','Main-Bold','Math-Italic','Caligraphic-Regular','Size1-Regular','Size2-Regular','Size3-Regular','Size4-Regular'];
css=css.replace(/@font-face\{[^}]*\}/g,b=>{const m=b.match(/fonts\/KaTeX_([\w-]+)\.woff2/);if(!m||!F.includes(m[1]))return '';const d=fs.readFileSync(require.resolve('katex/dist/fonts/KaTeX_'+m[1]+'.woff2')).toString('base64');return b.replace(/src:[^;}]*/,`src:url(data:font/woff2;base64,${d}) format("woff2")`)});
const una=(a,b)=>{const n=h.split(a).length-1;if(n!==1)throw Error(n+' veces: '+a.slice(0,90));h=h.replace(a,()=>b)};
una('</style>\n</head>',fs.readFileSync('teoria.css','utf8')+`</style>\n<style>/* KaTeX ${require('katex/package.json').version}, licencia MIT, con solo las letras que se usan */\n${css}</style>\n</head>`);
una('<div class="banda tras"><div class="ancho cuatro">\n<div><h3>Cuándo vale</h3><div class="leer"><p>Con una muestra aleatoria simple: todos los hogares entran al sorteo por igual y ninguno sale dos veces.</p>',t+'\n<div class="banda tras"><div class="ancho cuatro">\n<div><h3>Cuándo vale</h3><div class="leer"><p>Con una muestra aleatoria simple: cualquier conjunto de n hogares tiene la misma probabilidad de salir, y ninguno sale dos veces.</p>');
una('<p class="dice" id="fe-x" aria-live="polite" style="min-height:4.4em"></p></div>','<p class="dice" id="fe-x" aria-live="polite" style="min-height:4.4em"></p><div class="fila"><button class="b" type="button" data-t="t-ini">Ver la teoría</button><button class="b dos" type="button" data-t="t-pro">Ir a los problemas</button></div></div>');
una('<b>Se apoya en</b> esperanza y varianza.','<b>Se apoya en</b> esperanza, varianza y covarianza.');
una('secciones 2.3 a 2.5 y 2.7.</li>','secciones 2.2 a 2.5 y 2.7. La demostración, en la 2.9.</li>');
una('<button class="b dos" data-ir="ficha" type="button">Abrir la ficha</button></aside>','<button class="b dos" data-ir="ficha" type="button">Abrir la ficha</button><button class="b dos" data-dem type="button">Ver la demostración</button></aside>');
una('Están armados los capítulos 1 y 15 y dos fichas;','Están armados los capítulos 1 y 15 y dos fichas, y la de error estándar trae una prueba de cómo iría la teoría;');
una(' un índice de conceptos con buscador,',' la teoría del error estándar con su demostración y problemas, un índice de conceptos con buscador,');
una("if(window.__prueba)Object.defineProperties",fs.readFileSync('teoria.js','utf8')+"if(window.__prueba)Object.defineProperties");
una('</script>\n</body>','</script>\n'+fs.readFileSync('hot.html','utf8')+'</body>');
fs.writeFileSync(out,h);console.log('fórmulas',nf,'bytes',h.length,'clases',[...new Set(t.match(/class="mord (math\w+|ams\w+)/g))]);
