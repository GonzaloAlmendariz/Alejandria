---
en: multiple comparisons
simbolos: [FWER, FDR]
alias: [comparaciones múltiples, bonferroni, benjamini, hochberg, tasa de falsos descubrimientos, false discovery rate, p-hacking, pescar resultados, muchos cruces, "p.adjust", multiple testing]
preguntas: ["Hice muchos cruces y algunos salieron significativos, ¿son reales?", "¿Tengo que corregir los valores p?"]
respuesta: "Con 20 cruces sin ninguna diferencia real, casi dos de cada tres veces algo sale significativo. Si pruebas mucho, exige más."
formula: |
  $$P(\text{alguna falsa alarma})=1-(\n{1}{1-\alpha})^{\n{2}{m}}$$
  1 arriba | que una prueba no dé falsa alarma
  2 abajo | cuántas pruebas hiciste
  lee | la probabilidad de al menos una falsa alarma es 1 menos la de que no haya ninguna.
figura: muchas
confunde:
  - [valor-p, "**\"Hay una diferencia con p menor que 0.05, así que es poco probable que sea azar.\"** Es falso si se probaron muchas. En 20 pruebas sin ninguna diferencia real, alguna pasa el corte casi dos de cada tres veces. El 5 % de falsas alarmas vale para una prueba elegida antes."]
---
## La idea
Cada prueba da una falsa alarma 5 de cada 100 veces. Si haces $m$ pruebas independientes y no hay nada que encontrar, la probabilidad de no tener ninguna falsa alarma es $0.95^m$. Con 20 cruces:
:::anota
$$1-\n{1}{0.95^{20}}\approx1-\n{2}{0.36}=\n{3}{0.64}$$
1 arriba | 0.95 por sí mismo, 20 veces
2 abajo | ninguna falsa alarma en los veinte
3 arriba | al menos una
:::

**Dos maneras de corregir.**

**Bonferroni** controla la probabilidad de tener al menos una falsa alarma: usa $\alpha/m$ como corte. La demostración es corta. Esa probabilidad no pasa de la suma de las probabilidades de cada una: $m\cdot\alpha/m=\alpha$. Vale aunque los cruces no sean independientes.

**Benjamini-Hochberg** acepta algunas y controla qué parte de tus anuncios es falsa. Ordena los valores p de menor a mayor. Busca el último que cumpla esto:
:::anota
$$\n{1}{p_{(i)}}\le\n{2}{\alpha}\cdot\frac{\n{3}{i}}{\n{4}{m}}$$
1 arriba | el valor p del puesto $i$
2 abajo | 0.05
3 arriba | su puesto en la fila
4 abajo | cuántas pruebas hiciste
:::
Anuncia ese y todos los anteriores. En promedio, no más del 5 % de lo anunciado será falso, si las pruebas son independientes. Aquí se enuncia sin demostrar.

**El problema también aparece con una sola prueba,** si la comparación que reportas depende de lo que viste en los datos.

## Un ejemplo resuelto
Cinco cruces, con valores p de 0.001, 0.012, 0.021, 0.045 y 0.30.
- **Sin corregir** pasan cuatro.
- **Bonferroni** pide menos de $0.05/5=0.01$: pasa uno.
- **Benjamini-Hochberg** compara con 0.01, 0.02, 0.03, 0.04 y 0.05. El tercero cumple, $0.021\le0.03$, y el cuarto no. Pasan tres.

El corte del tercero sale de su puesto:
:::anota
$$0.05\cdot\frac{\n{1}{3}}{\n{2}{5}}=0.03$$
1 arriba | es el tercero de la fila
2 abajo | son cinco cruces
:::

## Problemas
### Falsa alarma en diez cruces
Haces 10 cruces independientes y no hay ninguna diferencia real. ¿Qué probabilidad hay de que alguno salga con p menor que 0.05? Responde en porcentaje.
:::respuesta 40.1 0.3 %
Correcto.
:::
:::si 50
Sumaste 10 veces 5 %. Esa suma cuenta más de una vez los casos con varias falsas alarmas.
:::
:::si 59.9
Esa es la probabilidad de que no salga ninguno.
:::
:::pista
Empieza por la probabilidad de que ninguno dé falsa alarma.
:::
:::solución
:::anota
$$1-\n{1}{0.95^{10}}\approx\n{2}{0.401}$$
1 abajo | ninguna en los diez
2 arriba | al menos una
:::
:::
### Cruces que pasan la corrección
Cuatro valores p: 0.004, 0.020, 0.030 y 0.200. ¿Cuántos pasan con Benjamini-Hochberg al 5 %?
:::respuesta 3
Correcto.
:::
:::si 1
Ese es Bonferroni, que pide menos de 0.0125.
:::
:::si 2
Sigue hasta el último que cumple: el tercero se compara con 0.0375.
:::
:::pista
Los cortes son 0.0125, 0.025, 0.0375 y 0.05.
:::
:::solución
$0.004\le0.0125$, $0.020\le0.025$, $0.030\le0.0375$ y $0.200>0.05$. Pasan los tres primeros.
:::
### Un resultado entre veinte
Se comparan hombres y mujeres en 20 preguntas, sin corregir por el número de comparaciones. Una sola diferencia es significativa, con p de 0.03. ¿Qué lectura corresponde?
:::opciones
- Puede ser una falsa alarma :: Correcto. Sin ninguna diferencia real se espera cerca de una. Con Bonferroni, el corte sería $0.05/20=0.0025$.
- Hay un 97 % de probabilidad de que esa diferencia sea real :: El valor p supone que no hay diferencia. No da la probabilidad de que la haya.
- Las otras 19 preguntas no tienen diferencias :: No ser significativa no demuestra que la diferencia sea cero.
:::
:::pista
Calcula cuántas falsas alarmas se esperan en 20 comparaciones al 5 %.
:::
:::solución
Se esperan $20\cdot0.05=1$. Al informar, se indica que se hicieron 20 comparaciones.
:::

## Cuándo no vale
- **Si las pruebas no comparten una pregunta,** no hay por qué corregirlas juntas. Decide antes cuáles forman una familia y escríbelo en el [[plan-analisis|plan de análisis previo]].
- **Corregir baja el poder.** Otra opción es estimar todos los grupos juntos y acercar los extremos al centro: [[multinivel|multinivel]].
- **Revisar los datos antes de terminar también cuenta como varias pruebas.** Si revisas los datos cinco veces y paras cuando $p<0.05$, la falsa alarma sube de 5 a cerca de 14 %.
- **Para comparar grupos de a dos** hay correcciones menos duras que Bonferroni: [[comparar-grupos]].

## En R
```r
p <- c(0.001, 0.012, 0.021, 0.045, 0.30)
p.adjust(p, "bonferroni")   # 0.005 0.060 0.105 0.225 1
p.adjust(p, "BH")           # 0.005 0.030 0.035 0.056 0.300
```

## Para el informe
"Se hicieron cinco cruces planificados. Tres se mantienen tras corregir por comparaciones múltiples (Benjamini-Hochberg, 5 %)."

## Dónde leerlo
Gelman, Hill y Yajima (2012), <i lang="en">Why We (Usually) Don't Have to Worry About Multiple Comparisons</i>, para la salida por modelos.
