"""Comprueba por enumeración exacta (fracciones) todo lo que afirma la parte de teoría de la ficha de error estándar."""
from fractions import Fraction as F
from itertools import combinations
from math import comb,sqrt
import random
def med(a): return sum(a,F(0))/len(a)
def S2(a): m=med(a); return sum((x-m)**2 for x in a)/(len(a)-1)
def Sxy(a,b): ma,mb=med(a),med(b); return sum((x-ma)*(y-mb) for x,y in zip(a,b))/(len(a)-1)
def todo(y,n):
    N=len(y); M=list(combinations(range(N),n)); k=len(M); assert k==comb(N,n)
    f=F(n,N); E=lambda g: sum((F(g(m)) for m in M),F(0))/k
    for i in range(N):
        assert E(lambda m:i in m)==f
        assert E(lambda m:i in m)-E(lambda m:i in m)**2==f*(1-f)            # V(Z_i)
    if N>1:
        for i in range(N):
            for j in range(N):
                if i!=j:
                    eij=E(lambda m:i in m and j in m)
                    assert eij==f*F(n-1,N-1)
                    assert eij-f*f==-F(1,N-1)*f*(1-f)                       # Cov(Z_i,Z_j)
    b=lambda m: med([y[i] for i in m])
    mu=med(y); V=E(lambda m:(b(m)-mu)**2)
    assert E(b)==mu
    assert V==(1-f)*S2(y)/n                                                 # teorema b
    sq=sum(v*v for v in y); cr=sum(y[i]*y[j] for i in range(N) for j in range(N) if i!=j)
    assert cr==sum(y)**2-sq
    assert (N-1)*S2(y)==sq-N*mu**2
    assert sq-F(1,N-1)*cr==N*S2(y)                                          # corchete del paso 6
    assert F(1,n*n)*f*(1-f)*(sq-F(1,N-1)*cr)==V
    for m in M:                                                             # identidad de la parte c
        assert sum((y[i]-b(m))**2 for i in m)==sum((y[i]-mu)**2 for i in m)-n*(b(m)-mu)**2
    if n>1:
        assert E(lambda m:S2([y[i] for i in m]))==S2(y)                     # teorema c
    return M,b,V
random.seed(1)
for _ in range(60):
    N=random.randint(2,8); todo([F(random.randint(-9,20),random.randint(1,4)) for _ in range(N)],random.randint(1,N))
print('teorema a, b, c y todos los pasos: 60 poblaciones al azar, todas las muestras, sin una diferencia')
y=[F(v) for v in (2,4,6,8)]; M,b,V=todo(y,2)
print('casas: S2',S2(y),'V',V,sqrt(V),'suma y2',sum(v*v for v in y))
for m in M: print(['ABCD'[i] for i in m],b(m),(b(m)-5)**2,S2([y[i] for i in m]),(1-F(1,2))*S2([y[i] for i in m])/2)
print('promedio de raices de V^',sum(sqrt((1-.5)*S2([y[i] for i in m])/2) for m in M)/6,'raiz de V',sqrt(V))
print('ejemplo: V^',(1-F(150,1200))*F(36,150),float((1-F(150,1200))*F(36,150))**.5, 14.2-1.96*.21**.5,14.2+1.96*.21**.5)
print('P1: N=5 n=2',F(2,5),F(2,5)*F(3,5),F(2,5)*F(1,4),F(2,5)*F(1,4)-F(2,5)**2)
p=[F(v) for v in (1,3,3,5,8)]; M,b,V=todo(p,2); print('P2: media',med(p),'S2',S2(p),'V',V,sqrt(V),'medias',sorted(float(b(m)) for m in M))
v=(1-F(50,800))*F(180,50); print('P3:',v,float(v),float(v)**.5,1.96*float(v)**.5,32-1.96*float(v)**.5,32+1.96*float(v)**.5,'sin fpc',3.6**.5)
for N in range(2,8):                                                        # P5 proporción
    for k in range(N+1):
        z=[F(1)]*k+[F(0)]*(N-k); q=F(k,N); assert S2(z)==F(N,N-1)*q*(1-q)
        for n in range(1,N+1): assert todo(z,n)[2]==F(N-n,N-1)*q*(1-q)/n
        for n in range(2,N+1):
            for m in combinations(range(N),n):
                w=[z[i] for i in m]; h=med(w); assert S2(w)==F(n,n-1)*h*(1-h)
for _ in range(40):                                                         # P6 covarianza de dos medias
    N=random.randint(2,7);n=random.randint(1,N);x=[F(random.randint(-5,9)) for _ in range(N)];w=[F(random.randint(-5,9)) for _ in range(N)]
    MM=list(combinations(range(N),n));E=lambda g:sum((g(m) for m in MM),F(0))/len(MM);bx=lambda m:med([x[i] for i in m]);bw=lambda m:med([w[i] for i in m])
    assert E(lambda m:bx(m)*bw(m))-med(x)*med(w)==(1-F(n,N))*Sxy(x,w)/n
    s=[a+c for a,c in zip(x,w)]; assert S2(s)==S2(x)+S2(w)+2*Sxy(x,w)
print('P4 a P6: sin una diferencia')
