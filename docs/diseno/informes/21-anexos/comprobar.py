"""Lee variables.css y comprueba cada par de color. Sale con error si uno no llega."""
import re,sys
s=open(sys.argv[1]).read()
b=lambda t:dict(re.findall(r'(--[\w-]+):\s*(#[0-9a-f]{6})',t))
claro=b(s[s.index(':root{'):s.index(':root[data-theme=dark]')]);osc={**claro,**b(s[s.index(':root[data-theme=dark]'):s.index('@media (max-width')])}
def L(x):
    c=[int(x[i:i+2],16)/255 for i in(1,3,5)];c=[v/12.92 if v<=.04045 else((v+.055)/1.055)**2.4 for v in c];return .2126*c[0]+.7152*c[1]+.0722*c[2]
def C(a,b):
    a,b=sorted((L(a),L(b)),reverse=True);return (a+.05)/(b+.05)
P=[('tinta','papel',7),('tinta','papel-2',7),('tinta-2','papel',4.5),('tinta-2','papel-2',4.5),('azul-texto','papel',4.5),('rojo-texto','papel',4.5),('linea-control','papel',3),
('escena-tinta','escena',7),('dato-muestra','escena',3),('dato-estimacion','escena',3),('dato-real','escena',3),('dato-halo','dato-estimacion',3),('dato-halo','dato-real',3),('dato-poblacion','dato-muestra',3),
('eje-1','escena',3),('eje-2','escena',3),('p-papel','eje-1',4.5),('p-papel','eje-2',4.5),('p-papel','parte-estadistica',4.5),('p-papel','parte-muestreo',4.5),('p-papel','parte-impacto',4.5),('p-papel','parte-matematica',4.5)]
mal=0
print('| Par | Mínimo | Claro | Oscuro |\n|---|---|---|---|')
for a,f,m in P:
    x,y=C(claro['--'+a],claro['--'+f]),C(osc['--'+a],osc['--'+f]);k=x>=m and y>=m;mal+=not k
    print(f'| {a} sobre {f} | {m} | {x:.2f} | {y:.2f} |{"" if k else " NO LLEGA"}')
sys.exit(1 if mal else 0)
