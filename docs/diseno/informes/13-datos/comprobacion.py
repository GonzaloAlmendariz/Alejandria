"""Rehace los ejercicios del informe 13. Necesita pandas, numpy, pyreadstat, rdrobust, statsmodels.
Uso: python comprobacion.py CARPETA_CON_LOS_REPOSITORIOS [CARPETA_DONDE_GUARDAR_LOS_RECORTES]
Clonar antes, dentro de esa carpeta (todos públicos, sin cuenta):
  jmcastagnetto/2021-segunda-vuelta-eleccion-presidencial-peru
  jmcastagnetto/2021-elecciones-generales-peru-datos-de-onpe
  horaciochacon/Analisis-Endes-Peru
  vaibhavwalvekar/Econometric-Analysis-Progresa-Mexico
  rdpackages-replication/CIT_2024_CUP
  NickCH-K/causaldata
"""
import sys, numpy as np, pandas as pd, pyreadstat
from math import erf, sqrt
from pathlib import Path
R = Path(sys.argv[1]); OUT = Path(sys.argv[2]) if len(sys.argv) > 2 else None
azar = np.random.default_rng(2021)
def titulo(t): print('\n### ' + t)

# ---------- ONPE 2021, segunda vuelta ----------
d = pd.read_csv(R/'2021-segunda-vuelta-eleccion-presidencial-peru/datos/actas/actas_electorales_ronderos.pe.csv.gz', low_memory=False)
d.columns = [c.replace('v2_', '') for c in d.columns]
v = d[(d.OBSERVACION == 'CONTABILIZADAS NORMALES') & (d.validos > 0)].copy()
v['local'] = v.CCODI_UBIGEO.astype(str) + '|' + v.TNOMB_LOCAL + '|' + v.TDIRE_LOCAL
v['part'] = 100*v.emitidos/v.NNUME_HABILM
v['pc'] = 100*v.perulibre/v.validos
titulo('0. Contraste con las cifras oficiales')
print('mesas en el archivo', len(d), '| electores hábiles', d.NNUME_HABILM.sum(), '| votos', v.perulibre.sum(), v.fp.sum())

titulo('1. Jesús María: la media de la muestra')
j = v[(v.DEPARTAMENTO == 'LIMA') & (v.DISTRITO == 'JESUS MARIA')]
x = j.part.to_numpy(); N = len(x); S = x.std(ddof=1)
print(f'N={N} media={x.mean():.2f} S={S:.2f}')
for n in (30, 120):
    m = np.array([azar.choice(x, n, replace=False).mean() for _ in range(20000)])
    print(f'n={n}: EE fórmula {np.sqrt((1-n/N)*S*S/n):.3f}, sin corrección {S/np.sqrt(n):.3f}, 20 000 muestras {m.std():.3f}')

titulo('2. Conteo rápido: MAS, estratos y locales enteros')
N = len(v); p = v.perulibre.sum()/v.validos.sum(); z = (v.perulibre - p*v.validos)/v.validos.mean(); S2 = z.var(ddof=1); n = 900
mas = np.sqrt((1-n/N)*S2/n)
W = z.groupby(v.DEPARTAMENTO).agg(['size', 'var']); Wh = W['size']/N
estr = np.sqrt((Wh*W['var']).sum()*(1-n/N)/n); ney = np.sqrt((Wh*np.sqrt(W['var'])).sum()**2/n - (Wh*W['var']).sum()/N)
t = z.groupby(v.local).agg(['sum', 'size']); M = len(t); m = round(n/(N/M)); cong = M*np.sqrt((1-m/M)*t['sum'].var(ddof=1)/m)/N
print(f'p={100*p:.3f}  mesas={N} locales={M} mesas por local={N/M:.2f}')
for k, e in (('900 mesas al azar', mas), ('900 repartidas por departamento', estr), ('900 con Neyman', ney), (f'{m} locales enteros', cong)):
    print(f'  {k}: EE {100*e:.2f} puntos; acierta quién ganó {100*0.5*(1+erf((p-.5)/e/sqrt(2))):.0f} de 100')
PL, VA = v.perulibre.to_numpy(float), v.validos.to_numpy(float); G = v.groupby('local')[['perulibre', 'validos']].sum().to_numpy(float)
def s_mas(): i = azar.choice(N, n, replace=False); return PL[i].sum()/VA[i].sum()
def s_con(): i = azar.choice(M, m, replace=False); s = G[i].sum(0); return s[0]/s[1]
idx = [np.flatnonzero((v.DEPARTAMENTO == k).to_numpy()) for k in W.index]
def s_est():
    a = b = 0
    for I in idx:
        q = max(1, round(n*len(I)/N)); i = azar.choice(I, q, replace=False); a += len(I)/q*PL[i].sum(); b += len(I)/q*VA[i].sum()
    return a/b
for k, f, r in (('azar', s_mas, 4000), ('estratos', s_est, 1500), ('locales', s_con, 4000)): print(f'  simulado {k}: {100*np.std([f() for _ in range(r)]):.2f} puntos')
vot = np.sqrt(.25/(n*v.validos.mean())); print(f'si fueran votantes sueltos: {100*vot:.3f}; efecto de diseño {(mas/vot)**2:.1f} con {v.validos.mean():.0f} votos por mesa; rho {((mas/vot)**2-1)/(v.validos.mean()-1):.3f}')
for k, V in (('azar', S2), ('estratos', (Wh*W['var']).sum())): q = 1.96**2*V/(p-.5)**2; print(f'  mesas para que el IC95 excluya 50 % ({k}): {q/(1+q/N):,.0f}')
def icc(df, y, g):
    k = df.groupby(g)[y].agg(['size', 'mean', 'var']); T = len(df); a = len(k); n0 = (T-(k['size']**2).sum()/T)/(a-1)
    b = (k['size']*(k['mean']-df[y].mean())**2).sum()/(a-1); w = ((k['size']-1)*k['var'].fillna(0)).sum()/(T-a); return (b-w)/(b+(n0-1)*w)
print('correlación intraclase del % entre mesas del mismo local', round(icc(v, 'pc', 'local'), 3))

titulo('3. Dos condicionales')
q = v.groupby('DEPARTAMENTO')[['perulibre', 'validos']].sum(); tab = pd.DataFrame({'P(C|dep)': q.perulibre/q.validos, 'P(dep)': q.validos/q.validos.sum(), 'P(dep|C)': q.perulibre/q.perulibre.sum()})
print((100*tab.loc[['LIMA', 'PUNO', 'CUSCO', 'PIURA']]).round(1)); print('Bayes Puno', round(100*tab.loc['PUNO', 'P(C|dep)']*tab.loc['PUNO', 'P(dep)']/p, 2))

titulo('4. Dos vueltas, las mismas mesas: proyección y falacia ecológica')
f = pd.read_csv(R/'2021-elecciones-generales-peru-datos-de-onpe/presidencial-actas_ronderos.pe.csv.gz', low_memory=False)
x = v.merge(f, on='mesa'); x = x[(x.v1_OBSERVACION == 'CONTABILIZADAS NORMALES') & (x.v1_validos > 0) & (x.v1_NNUME_HABILM == x.NNUME_HABILM)]
par = 'fp perulibre ap app avpais dd fa jpp sp morado pnp ppc pps pp runa rp upp vn'.split()
X = np.column_stack([x['v1_'+k] for k in par] + [x.v1_blanco+x.v1_nulos+x.v1_impugnados, x.v1_NNUME_HABILM-x.v1_emitidos]).astype(float); y = x.perulibre.to_numpy(float)
b = np.linalg.lstsq(X, y, rcond=None)[0]; r = y-X@b
print('mesas', len(x), 'R2', round(1-(r@r)/((y-y.mean())**2).sum(), 3), 'ortogonalidad', f'{np.abs(X.T@r).max()/np.abs(X.T@y).max():.0e}')
print({k: round(c, 2) for k, c in zip(par+['blanco o nulo', 'ausente'], b)}); print('fuera de 0 a 1:', int(((b < 0) | (b > 1)).sum()), 'de', len(b))

titulo('5. Variable omitida')
c = v[~v.DEPARTAMENTO.isin(['AFRICA', 'AMERICA', 'ASIA', 'EUROPA', 'OCEANIA'])]; lima = c.DEPARTAMENTO.isin(['LIMA', 'CALLAO']).to_numpy(float)
ols = lambda Y, *A: np.linalg.lstsq(np.column_stack([np.ones(len(Y))]+list(A)), Y, rcond=None)[0]
s, l, g = ols(c.pc.to_numpy(), c.part), ols(c.pc.to_numpy(), c.part, lima), ols(lima, c.part)
print(f'corta {s[1]:.4f} larga {l[1]:.4f} | sesgo {s[1]-l[1]:.4f} = {l[2]:.3f} x {g[1]:.5f} = {l[2]*g[1]:.4f}')

# ---------- ENDES 2017 ----------
titulo('6. ENDES 2017: internet en el hogar')
E = R/'Analisis-Endes-Peru/data'
h = pyreadstat.read_sav(E/'RECH0.SAV', usecols=['HHID', 'HV001', 'HV005', 'HV022', 'HV024', 'HV025'])[0].merge(pyreadstat.read_sav(E/'RECH23.SAV')[0].drop(columns=['HV001', 'HV005'], errors='ignore'), on='HHID', validate='1:1')
print('hogares', len(h), 'con peso cero', int((h.HV005 == 0).sum()), 'conglomerados', h.HV001.nunique())
h = h[h.HV005 > 0].copy(); h['w'] = h.HV005/1e6; h['est'] = h.HV022.astype(int).astype(str)+'-'+h.HV024.astype(int).astype(str); h['y'] = h.SH61Q
def enc(h, est):
    p = (h.w*h.y).sum()/h.w.sum(); u = (h.w*(h.y-p)/h.w.sum()).groupby([est, h.HV001]).sum().groupby(level=0).agg(['size', 'var']); ee = np.sqrt((u['size']*u['var']).sum()); n = len(h); return p, ee, ee**2/(p*(1-p)/(n-1))
print(f'sin pesos {100*h.y.mean():.2f} %')
for k, est in (('estratos área x región', h.est), ('sin estratos', pd.Series(1, index=h.index))): p, ee, de = enc(h, est); print(f'{k}: {100*p:.2f} % EE {100*ee:.2f} deff {de:.1f} n efectivo {len(h)/de:,.0f}')
kish = len(h)*(h.w**2).sum()/h.w.sum()**2; print(f'efecto de los pesos (Kish) {kish:.2f}; ingenuo EE {100*np.sqrt(p*(1-p)/len(h)):.2f}')
T = h.assign(a=h.w*h.y).groupby(['est', 'HV001']).agg(hogares=('y', 'size'), con_internet=('y', 'sum'), peso=('w', 'sum'), peso_internet=('a', 'sum')).reset_index()
A, B = T.peso_internet.to_numpy(), T.peso.to_numpy(); I = [g.index.to_numpy() for _, g in T.groupby('est')]; o = []
for _ in range(1000):
    k = np.zeros(len(T))
    for i in I: q = len(i); k[i] = np.bincount(azar.integers(0, q, q-1), minlength=q)*q/(q-1)
    o.append((k*A).sum()/(k*B).sum())
V = 0
for i in I: q = len(i); g = q/(q-1); V += (q-1)/q*(((A.sum()-A[i].sum()+g*(A[i].sum()-A[i]))/(B.sum()-B[i].sum()+g*(B[i].sum()-B[i]))-p)**2).sum()
print(f'bootstrap de conglomerados {100*np.std(o):.2f}; jackknife {100*np.sqrt(V):.2f}')
for k in (1, 2): s = h[h.HV025 == k]; print('urbano' if k == 1 else 'rural', f'{100*(s.w*s.y).sum()/s.w.sum():.1f} %')
a = pyreadstat.read_sav(E/'RECH5.SAV', usecols=['HHID', 'HA57'])[0].merge(h[['HHID', 'HV001', 'w', 'est']], on='HHID')
a = a[a.HA57.isin([1, 2, 3, 4])].copy(); a['y'] = (a.HA57 < 4)*1.0; p7, e7, d7 = enc(a, a.est)
print(f'contraste: anemia en mujeres de 15 a 49 años {100*p7:.2f} % (EE {100*e7:.2f}, n {len(a)}); el INEI publicó 21,0 %')
titulo('7. ENDES 2017: componentes principales de 16 bienes')
act = ['HV206', 'HV207', 'HV208', 'HV209', 'HV210', 'HV211', 'HV212', 'HV221', 'HV243A', 'SH61J', 'SH61K', 'SH61L', 'SH61N', 'SH61O', 'SH61P', 'SH61Q']
Z = h[act].to_numpy(float); Z = (Z-Z.mean(0))/Z.std(0); U, D, Vt = np.linalg.svd(Z, full_matrices=False); s1 = Vt[0]*np.sign(Vt[0].sum())
print('primer componente', round(100*D[0]**2/(D**2).sum(), 1), '% de la varianza; correlación con el índice de bienestar oficial', round(np.corrcoef(Z@s1, h.HV271)[0, 1], 3))

# ---------- impacto ----------
import statsmodels.formula.api as smf
titulo('8. PROGRESA 1997-1998, niños de hogares pobres')
g = pd.read_csv(R/'Econometric-Analysis-Progresa-Mexico/progresa_sample.csv'); g = g[(g.poor == 'pobre')].dropna(subset=['sc']); g['t'] = (g.progresa == 'basal')*1; g['post'] = (g.year == 98)*1
print(g.groupby(['year', 't']).agg(n=('sc', 'size'), aldeas=('village', 'nunique'), matricula=('sc', 'mean')).round(4))
for k, q, u in (('antes', g[g.post == 0], 'sc~t'), ('1998', g[g.post == 1], 'sc~t'), ('dif en dif', g, 'sc~t*post')):
    a = smf.ols(u, q).fit(); c = smf.ols(u, q).fit(cov_type='cluster', cov_kwds={'groups': q.village}); w = a.params.index[-1]; print(f'{k}: {100*a.params[w]:.2f} puntos, EE simple {100*a.bse[w]:.2f}, por aldea {100*c.bse[w]:.2f}')
titulo('9. Ser Pilo Paga: discontinuidad borrosa')
from rdrobust import rdrobust
s = pd.read_csv(R/'CIT_2024_CUP/CIT_2024_CUP_fuzzy.csv'); print('n', len(s))
def salto(y, a): return [np.polyfit(q.X1, q[y], 1)[1] for q in (s[(s.X1 < 0) & (s.X1 >= -a)], s[(s.X1 >= 0) & (s.X1 <= a)])]
for a in (5, 10, 20): D0, D1 = salto('D', a); Y0, Y1 = salto('Y', a); print(f'ventana {a}: beca {100*(D1-D0):.1f}, matrícula {100*(Y1-Y0):.1f}, cociente {100*(Y1-Y0)/(D1-D0):.1f}')
q = rdrobust(s.Y, s.X1, fuzzy=s.D); print('rdrobust', q.coef.round(3).T.values.tolist(), q.se.round(3).T.values.tolist(), 'ventana', round(q.bws.iloc[0, 0], 2))
titulo('10. NSW con sorteo y con la CPS como grupo de comparación')
C = R/'causaldata/Python/causaldata'; nsw = pd.read_stata(next((C/'nsw_mixtape').glob('*.dta'))); cps = pd.read_stata(C/'cps_mixtape/cps_mixtape.dta')
a, b = nsw[nsw.treat == 1].re78, nsw[nsw.treat == 0].re78; print(f'sorteo {a.mean()-b.mean():.0f} (EE {np.sqrt(a.var()/len(a)+b.var()/len(b)):.0f}); contra CPS {a.mean()-cps.re78.mean():.0f}')

if OUT:
    OUT.mkdir(exist_ok=True, parents=True)
    j.assign(local_votacion=j.TNOMB_LOCAL).rename(columns={'NNUME_HABILM': 'electores', 'perulibre': 'peru_libre', 'fp': 'fuerza_popular', 'blanco': 'blancos', 'impugnados': 'impugnados'})[['mesa', 'local_votacion', 'electores', 'emitidos', 'validos', 'peru_libre', 'fuerza_popular', 'blancos', 'nulos', 'impugnados']].to_csv(OUT/'jesus_maria_mesas_2021.csv', index=False)
    w = v[['DEPARTAMENTO', 'local', 'NNUME_HABILM', 'emitidos', 'validos', 'perulibre']].copy(); w['dep'] = w.DEPARTAMENTO.astype('category').cat.codes; w['loc'] = w.local.astype('category').cat.codes
    w.rename(columns={'NNUME_HABILM': 'electores', 'perulibre': 'peru_libre'})[['dep', 'loc', 'electores', 'emitidos', 'validos', 'peru_libre']].to_csv(OUT/'mesas_peru_2021.csv.gz', index=False, compression={'method': 'gzip', 'mtime': 0})
    tab.join(v.groupby('DEPARTAMENTO').agg(mesas=('mesa', 'size'), validos=('validos', 'sum'), peru_libre=('perulibre', 'sum'), fuerza_popular=('fp', 'sum'))).reset_index().assign(dep=range(len(tab)))[['dep', 'DEPARTAMENTO', 'mesas', 'validos', 'peru_libre', 'fuerza_popular']].to_csv(OUT/'departamentos_2021.csv', index=False)
    T.assign(conglomerado=range(1, len(T)+1)).rename(columns={'est': 'estrato'})[['estrato', 'conglomerado', 'hogares', 'con_internet', 'peso', 'peso_internet']].round(6).to_csv(OUT/'endes2017_internet_por_conglomerado.csv', index=False)
    s.assign(tramo=np.floor(s.X1/2)*2).groupby('tramo').agg(n=('Y', 'size'), beca=('D', 'mean'), matricula=('Y', 'mean')).query('n >= 50').round(4).reset_index().to_csv(OUT/'ser_pilo_paga_tramos.csv', index=False)
