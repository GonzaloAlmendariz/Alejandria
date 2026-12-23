# Hoja con las 20 portadas en la numeracion nueva: 14 vienen de 21-anexos; 6 son bocetos nuevos con las mismas reglas.
from PIL import Image, ImageDraw, ImageFont
import math
AZ,HO,TI,RO,CL,BL='#1d4a94','#123062','#15171b','#cf3a26','#9fb2d3','#ffffff'
K=4;W,H=400,283
def lienzo(c): 
    im=Image.new('RGB',(W*K,H*K),c);return im,ImageDraw.Draw(im)
R=lambda d,x,y,w,h,c:d.rectangle([x*K,y*K,(x+w)*K-1,(y+h)*K-1],fill=c)
P=lambda d,pts,c:d.polygon([(x*K,y*K) for x,y in pts],fill=c)
O=lambda d,x,y,r,c:d.ellipse([(x-r)*K,(y-r)*K,(x+r)*K,(y+r)*K],fill=c)
def c2():
    im,d=lienzo(AZ);s,g=36,14;X0,Y0=33,24
    for f in range(5):
        for c in range(7): R(d,X0+c*(s+g),Y0+f*(s+g),s,s,CL)
    gx,gy=X0+3*(s+g)-g/2-0,Y0+1*(s+g)-g/2
    m=7;x,y=X0+3*(s+g)-m,Y0+(s+g)-m;w,h=3*(s+g)-g+2*m,3*(s+g)-g+2*m
    R(d,x-6,y-6,w+12,h+12,RO);R(d,x,y,w,h,AZ)
    n=0
    for f in range(1,4):
        for c in range(3,6): R(d,X0+c*(s+g),Y0+f*(s+g),s,s,TI if (c,f) in{(3,1),(4,1),(3,2)} else BL)
    return im
def c6():
    im,d=lienzo(TI);s,g=26,6;b=3*s+2*g;hx=(W-3*b)/4;hy=(H-2*b)/3
    for f in range(2):
        for c in range(3):
            x,y=hx+c*(b+hx),hy+f*(b+hy);e=(c,f)==(1,0)
            if e: R(d,x-9,y-9,b+18,b+18,RO)
            for i in range(3):
                for j in range(3): R(d,x+i*(s+g),y+j*(s+g),s,s,BL if e else '#5d6b86')
    return im
def c8():
    im,d=lienzo(TI);x,y,r=185,150,112
    d.pieslice([(x-r)*K,(y-r)*K,(x+r)*K,(y+r)*K],0,270,fill=BL)
    x2,y2=x+34,y-34
    # el cuarto que no contesto, solo contorno
    d.pieslice([(x2-r)*K,(y2-r)*K,(x2+r)*K,(y2+r)*K],270,360,fill=RO)
    q=6;d.pieslice([(x2+q-(r-2*q))*K,(y2-q-(r-2*q))*K,(x2+q+(r-2*q))*K,(y2-q+(r-2*q))*K],270,360,fill=TI)
    return im
def c9():
    im,d=lienzo(TI);x,y=165,160
    for r,c in((190,CL),(145,TI),(100,CL),(55,TI),(14,RO)): O(d,x,y,r,c)
    for a,b in((286,62),(310,50),(300,82),(326,74),(282,88)): O(d,a,b,13,TI);O(d,a,b,10.5,BL)
    return im
def c10():
    im,d=lienzo(TI);p=40
    for f in range(7):
        for c in range(10):
            x,y=20+c*p,21.5+f*p;dentro=c+f*1.0>=9.5
            O(d,x,y,15 if dentro else 5,BL if dentro else CL)
    P(d,[(400,-10),(414,-10),(118,293),(104,293)],RO)
    return im
def c12():
    im,d=lienzo(AZ);t=math.tan(math.radians(30));L=lambda x:255-x*t
    P(d,[(-5,L(-5)-7),(405,L(405)-7),(405,L(405)+7),(-5,L(-5)+7)],BL)
    for x,dy,r in((52,-34,9),(98,40,26),(160,-46,30),(205,34,10),(262,-30,12),(300,44,30),(352,-28,8)):
        P(d,[(x-3,L(x)),(x+3,L(x)),(x+3,L(x)+dy),(x-3,L(x)+dy)],CL);O(d,x,L(x)+dy,r,TI)
    P(d,[(-5,L(-5)-7),(405,L(405)-7),(405,L(405)+7),(-5,L(-5)+7)],BL)
    return im
hoja=Image.open('../informes/21-anexos/portadas-hoja.png').convert('RGB')
def vieja(n):
    c,f=(n-1)%3,(n-1)//3;xs=[20,428,836];ys=[20,335,650,965,1281]
    return hoja.crop((xs[c],ys[f],xs[c]+400,ys[f]+283))
T={1:(1,'La media de la muestra'),2:(c2,'Dentro de un grupo'),3:(4,'Contrafactual y experimentos'),4:(3,'Pruebas, tamaño y poder'),5:(2,'Pesos y estratos'),6:(c6,'Conglomerados y etapas'),7:(13,'El error en una muestra compleja'),8:(c8,'Quién falta'),9:(c9,'La pregunta también falla'),10:(c10,'Muestras sin sorteo'),11:(8,'Regresión: describir y controlar'),12:(c12,'Regresión con encuestas'),13:(9,'Diferencias en diferencias y panel'),14:(10,'Cuando nadie sorteó el programa'),15:(5,'Vectores y matrices'),16:(6,'Proyección y sistemas'),17:(7,'Derivadas, óptimos y aproximaciones'),18:(11,'Integrales y densidades'),19:(14,'Valores propios e índices'),20:(15,'Inferencia formal')}
C=4;gx,gy=24,64;M=24
S=Image.new('RGB',(M*2+C*W+(C-1)*gx,M*2+5*(H+gy)-10),'white');d=ImageDraw.Draw(S);F=ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-Medium.otf',20)
for n,(o,t) in T.items():
    im=vieja(o) if isinstance(o,int) else o().resize((W,H),Image.LANCZOS)
    c,f=(n-1)%C,(n-1)//C;x,y=M+c*(W+gx),M+f*(H+gy);S.paste(im,(x,y));d.text((x,y+H+10),f'{n}. {t}',font=F,fill=TI)
S.save('portadas-20.png');print(S.size)
