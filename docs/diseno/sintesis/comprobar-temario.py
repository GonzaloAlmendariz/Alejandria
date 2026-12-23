import re,sys
F=[l.rstrip('\n').split('|') for l in open('temario.txt') if l.strip() and l[0]!='#']
D={};pos={}
for i,(id,c,t,n,q,a) in enumerate(F):
    assert id not in D,id
    D[id]=dict(cap=int(c),t=t,n=n,q=[x for x in q.split(',') if x],a=[x for x in a.split(',') if x]);pos[id]=i
bad=0
for id,f in D.items():
    for x in f['q']:
        if x not in D: print('NO EXISTE',id,x);bad+=1
        elif pos[x]>=pos[id]: print('VA DESPUES',id,D[id]['cap'],'necesita',x,D[x]['cap']);bad+=1
    for x in f['a']:
        if x not in D: print('AYUDA NO EXISTE',id,x);bad+=1
print('fichas',len(D),'completas',sum(f['t']=='C' for f in D.values()),'breves',sum(f['t']=='B' for f in D.values()),'dependencias',sum(len(f['q']) for f in D.values()),'maximo',max(len(f['q']) for f in D.values()),'fallas',bad)
print('sin estante', sum(f['t']=='C' for f in D.values() if f['cap']<18), sum(f['t']=='B' for f in D.values() if f['cap']<18))
def cierre(m):
    s=set()
    def v(x):
        if x in s:return
        s.add(x)
        for y in D[x]['q']:v(y)
    for x in m:v(x)
    return s
cc=lambda s:sorted({D[x]['cap'] for x in s})
for n in range(1,21):
    c=[x for x in D if D[x]['cap']==n];s=cierre(c)
    print(n,'C',sum(D[x]['t']=='C' for x in c),'B',sum(D[x]['t']=='B' for x in c),'pide caps',[k for k in cc(s) if k!=n])
for nom,m in {'corte':['rd'],'did':['did'],'comparaciones prohibidas':['prohibidas'],'mudanza/deff':['deff'],'calibracion':['calibracion'],'rao-scott':['rao-scott'],'tamano':['tamano'],'replicas':['replicas'],'mal elegidos':['mal-elegidos'],'regresion sombra':['regresion-sombra'],'delta':['delta'],'componentes':['componentes'],'omitida':['omitida']}.items():
    s=cierre(m);print(nom,len(s),'fichas, caps',cc(s))
mate={x for x in D if 15<=D[x]['cap']<=19}
print('caps 1-14 que piden matematica:',[x for x in D if D[x]['cap']<15 and cierre([x])&mate])
print('ayudas hacia adelante:',[(x,y) for x in D for y in D[x]['a'] if pos[y]>pos[x]])
# cotejo con el grafo del informe 02
g=re.search(r'```text\n(poblacion\|.*?)```',open('../informes/02-dependencias.md').read(),re.S)
print('grafo 02 leido',bool(g), len(g.group(1).split('\n'))-1 if g else 0)
