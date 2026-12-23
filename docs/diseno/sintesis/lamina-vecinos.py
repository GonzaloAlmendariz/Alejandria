import json
from PIL import Image, ImageDraw, ImageFont
j=json.load(open('ciudad.json'));K=2
ES,TI,AZ='#f3be3e','#15171b','#1d4a94'
W,H=1680,760;im=Image.new('RGB',(W*K,H*K),ES);d=ImageDraw.Draw(im)
f=lambda s,w='Medium':ImageFont.truetype(f'/usr/share/fonts/opentype/inter/Inter-{w}.otf',s*K)
pick={5,14,21,32}
T=[('parecidos','Parecidos','0.77','valen como 5'),('mezclados','Mezclados','0.28','valen como 13'),('revueltos','Revueltos','0.05','valen como 45')]
for q,(k,n,icc,v) in enumerate(T):
    x0=60+q*540;y0=130
    d.text((x0*K,34*K),n,font=f(34,'SemiBold'),fill=TI);d.text((x0*K,82*K),f'Parecido entre vecinos: {icc}',font=f(21),fill=TI)
    for i,g in enumerate(j[k]):
        r,c=i//30,i%30;m=(r//5)*6+c//5
        cx=x0+8+c*14+(c//5)*7+(c//15)*7;cy=y0+8+r*14+(r//5)*7+(r//15)*7
        s=1.6+ (g/43)*5.2
        d.rectangle([(cx-s)*K,(cy-s)*K,(cx+s)*K,(cy+s)*K],fill=TI if m in pick else '#fff')
    d.text((x0*K,622*K),'100 entrevistas en 4 manzanas',font=f(21),fill=TI);d.text((x0*K,655*K),v,font=f(40,'SemiBold'),fill=AZ)
im.resize((W,H),Image.LANCZOS).save('vecinos.png')
