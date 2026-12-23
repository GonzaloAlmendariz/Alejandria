import weasyprint, sys, subprocess
w = int(sys.argv[1]); out = sys.argv[2]
import re
h = open('ficha-estatica.html', encoding='utf8').read()
# WeasyPrint no evalúa los anchos de @media: se resuelven aquí para el ancho pedido
i = 0; o = []
for m in iter(lambda: re.compile(r'@media\s*([^{]*)\{').search(h, i), None):
    o.append(h[i:m.start()]); d = 1; j = m.end()
    while d: d += {'{': 1, '}': -1}.get(h[j], 0); j += 1
    q = m.group(1); mw = re.search(r'max-width:\s*(\d+)', q)
    if mw and w <= int(mw.group(1)): o.append(h[m.end():j-1])
    i = j
h = ''.join(o) + h[i:]
css = weasyprint.CSS(string='@page{size:%dpx 1500px;margin:0} .cab,.pie{display:none}' % w)
weasyprint.HTML(string=h, base_url='/tmp/maq/', media_type='screen').write_pdf(out + '.pdf', stylesheets=[css])
subprocess.run(['pdftoppm', '-r', '96', '-png', out + '.pdf', out])

from PIL import Image
import glob
f = sorted(glob.glob(out + '-*.png'))
for k in range(0, len(f), 5):
    im = [Image.open(x).convert('RGB') for x in f[k:k+5]]
    r = Image.new('RGB', (sum(a.width + 14 for a in im), im[0].height), (255, 0, 255)); x = 0
    for a in im: r.paste(a, (x, 0)); x += a.width + 14
    r.save(out + '_hoja%d.png' % (k // 5))
print(len(f), 'páginas')
