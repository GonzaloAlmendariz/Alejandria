---
en: multiple comparisons
simbolos: [FWER, FDR]
alias: [comparaciones múltiples, bonferroni, benjamini, hochberg, tasa de falsos descubrimientos, false discovery rate, p-hacking, pescar resultados, muchos cruces, "p.adjust", multiple testing]
preguntas: ["Hice muchos cruces y algunos salieron significativos, ¿son de verdad?", "¿Tengo que corregir los valores p?"]
respuesta: "Con 20 cruces sin ninguna diferencia real, casi dos de cada tres veces algo sale significativo. Si pruebas mucho, exige más."
formula: 'P(\text{alguna falsa alarma})=1-(1-\alpha)^m'
figura: muchas
confunde:
  - [valor-p, "El 5 % de falsas alarmas vale para una prueba elegida antes. Aquí hay muchas, o la elegiste al verlas."]
---
## La idea
Cada prueba da una falsa alarma 5 de cada 100 veces. Si haces $m$ pruebas independientes y no hay nada que encontrar, la probabilidad de que todas callen es $0.95^m$. Con 20 cruces es 36 %, así que el 64 % de las veces algo suena.

**Dos maneras de corregir.**

**Bonferroni** cuida que no haya ni una falsa alarma: usa $\alpha/m$ como corte. La prueba es una línea. La probabilidad de que suene alguna no pasa de la suma de las probabilidades de cada una: $m\cdot\alpha/m=\alpha$. Vale aunque los cruces no sean independientes.

**Benjamini-Hochberg** acepta algunas, y cuida qué parte de tus anuncios son falsos. Ordena los valores p de menor a mayor. Busca el último que cumpla $p_{(i)}\le\alpha\,i/m$ y anuncia ese y todos los anteriores. En promedio, no más del 5 % de lo anunciado será falso, si las pruebas son independientes. Aquí se enuncia sin demostrar.

**No hace falta pescar para caer.** Basta con que la comparación que reportas dependa de lo que viste en los datos.

## Un ejemplo resuelto
Cinco cruces, con valores p de 0.001, 0.012, 0.021, 0.045 y 0.30.
- **Sin corregir** pasan cuatro.
- **Bonferroni** pide menos de $0.05/5=0.01$: pasa uno.
- **Benjamini-Hochberg** compara con 0.01, 0.02, 0.03, 0.04 y 0.05. El tercero cumple, $0.021\le0.03$, y el cuarto no. Pasan tres.

## Problemas
### Diez cruces
Haces 10 cruces independientes y no hay ninguna diferencia real. ¿Qué probabilidad hay de que alguno salga con p menor que 0.05? Responde en porcentaje.
:::respuesta 40.1 0.3
Correcto.
:::
:::si 50
Sumaste 10 veces 5 %. Esa suma cuenta más de una vez los casos con varias falsas alarmas.
:::
:::si 59.9
Esa es la probabilidad de que no salga ninguno.
:::
:::pista
Empieza por la probabilidad de que los diez callen.
:::
:::solución
$1-0.95^{10}\approx0.401$.
:::
### Cuántos pasan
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

## Cuándo no vale
- **Si las pruebas no comparten una pregunta,** no hay por qué corregirlas juntas. Decide antes cuáles forman una familia.
- **Corregir baja el poder.** La otra salida es estimar todos los grupos juntos y acercar los extremos al centro: [[multinivel|multinivel]].
- **Mirar antes de tiempo también es probar varias veces.** Si revisas los datos cinco veces y paras cuando $p<0.05$, la falsa alarma sube de 5 a cerca de 14 %.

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
