---
en: proof of the central limit theorem, Lindeberg swapping
simbolos: [TCL]
alias: [demostración del teorema central del límite, demostración del límite central, prueba del tcl, lindeberg, método de reemplazo, berry esseen, condiciones del límite central]
preguntas: ["¿Por qué funciona el teorema central del límite?"]
respuesta: "Se cambian los datos, uno por uno, por números normales con igual promedio y varianza. Cada cambio casi no se nota, y la suma de todos tampoco."
formula: |
  $$\frac{\n{1}{\bar X_n-\mu}}{\n{2}{\sigma/\sqrt n}}\ \n{3}{\to}\ \n{4}{N(0,\,1)}$$
  1 arriba | cuánto falló el promedio
  2 abajo | contado en errores estándar
  3 arriba | se acerca, cuando $n$ crece
  4 abajo | la campana, con centro 0 y desviación 1
  lee | el error del promedio, contado en errores estándar, se acerca a la campana de centro 0 y desviación 1.
figura: tcl-demo
confunde:
  - [limite-central, "**\"Con muchos datos, los datos se vuelven normales.\"** Es falso. Los ingresos siguen igual de asimétricos. Lo que se acerca a una normal es el promedio de la muestra. En la otra ficha está para qué sirve. En esta, por qué es cierto."]
---
## La idea
**Teorema.** $X_1,\dots,X_n$ son independientes, con la misma distribución, promedio $\mu$ y varianza $\sigma^2$ finita. Entonces, para cualquier $z$,
:::anota
$$P\Bigl(\n{1}{\frac{\bar X_n-\mu}{\sigma/\sqrt n}}\le\n{2}{z}\Bigr)\to\n{3}{\Phi(z)}$$
1 abajo | el promedio, estandarizado
2 arriba | un corte cualquiera, por ejemplo 1.96
3 abajo | el área de la campana hasta ese corte
:::

Esta demostración pide un poco más: que $E|X|^3$ también sea finito. Es cierto en toda población real, porque nadie tiene un ingreso infinito.

La demostración se apoya en que una suma de normales independientes ya es normal, sin aproximar nada. Si se pueden cambiar los datos por normales casi sin que se note, la suma tenía que ser casi normal.

## Demostración
**El plan.** La suma de los datos se compara con una suma de normales, que ya se conoce. Los datos se cambian uno por uno y se acota cuánto mueve cada cambio. Son $n$ cambios, y cada uno mueve como máximo un número fijo entre $n\sqrt n$. El total se va a cero.

### Estandarización
Estandariza, para que cada $X_i$ tenga promedio 0 y varianza 1. Toma $Z_1,\dots,Z_n$ normales estándar, independientes de todo. Hay que comparar
:::anota
$$S=\frac{\n{1}{X_1+\dots+X_n}}{\sqrt n}\qquad Z=\frac{\n{2}{Z_1+\dots+Z_n}}{\n{3}{\sqrt n}}$$
1 arriba | tus datos
2 arriba | números sacados de una campana
3 abajo | para que la varianza siga en 1
:::
$Z$ es exactamente normal estándar. Para comparar, usa una función suave $g$ con $|g'''|\le M$, y mira $E\,g(S)$ contra $E\,g(Z)$.
### Reemplazo de un dato
Llama $R$ a la suma de los demás, ya dividida entre $\sqrt n$. $R$ no depende de $X_1$ ni de $Z_1$. Por Taylor, con un término más,
:::anota
$$g\Bigl(\n{1}{R}+\n{2}{\frac{X_1}{\sqrt n}}\Bigr)=g(R)+g'(R)\n{3}{\frac{X_1}{\sqrt n}}+g''(R)\n{4}{\frac{X_1^2}{2n}}+\text{resto}$$
1 arriba | todos los demás
2 abajo | un solo dato: con $n$ grande, un paso chico
3 arriba | en promedio es 0, igual que con $Z_1$
4 abajo | en promedio es $1/(2n)$, igual que con $Z_1$
:::
y el resto no pasa de $\dfrac{M|X_1|^3}{6\,n\sqrt n}$. Con $Z_1$ es igual.
:::usa taylor ficha
Con tres derivadas, el resto de la parábola crece con el cubo del paso.
:::
Toma esperanzas y resta. Como $X_1$ y $Z_1$ tienen el mismo promedio y la misma varianza, y son independientes de $R$, los tres primeros términos **se cancelan**. Solo quedan los restos:
:::anota
$$\n{1}{\bigl|E\,g(\text{con }X_1)-E\,g(\text{con }Z_1)\bigr|}\le\frac{M\,\n{2}{(E|X|^3+E|Z|^3)}}{\n{3}{6\,n\sqrt n}}$$
1 abajo | lo que se nota al cambiar un dato
2 arriba | un número fijo: no crece con $n$
3 abajo | con 100 datos, ya es 6000
:::
### Reemplazo de todos los datos
Son $n$ cambios, y cada uno mueve eso como máximo:
$$|E\,g(S)-E\,g(Z)|\le\frac{M\,(E|X|^3+E|Z|^3)}{6\sqrt n}$$
La $n$ del denominador se fue con los $n$ cambios:
:::anota
$$\n{1}{n}\cdot\frac1{\n{2}{n\sqrt n}}=\frac1{\n{3}{\sqrt n}}$$
1 arriba | un cambio por dato
2 abajo | lo que se nota cada uno
3 abajo | crece: la diferencia se achica hasta cero
:::
### Paso a probabilidades
"$S\le z$" vale 1 o 0: es un escalón, y no es suave. Encierra el escalón entre dos rampas suaves, una que baja un poco antes de $z$ y otra que baja un poco después, en un ancho $h$. $P(S\le z)$ queda entre los promedios de las dos rampas. Para cada rampa ya se probó que $S$ y $Z$ dan lo mismo al crecer $n$. Y con $Z$, las dos rampas difieren como máximo en la probabilidad de caer en ese borde, que no pasa de $2h\cdot0.4$. Como $h$ es tan chico como quieras, los límites coinciden. **Queda probado.**

## Un ejemplo resuelto
Monedas: $X=1$ o $-1$, con igual probabilidad. El promedio es 0 y la varianza, 1. Usa $g=\cos$, con $M=1$.

| $n$ | $E\cos(S)$ | $E\cos(Z)$ | Diferencia | Cota |
|---|---|---|---|---|
| 1 | 0.5403 | 0.6065 | 0.0662 | 0.433 |
| 4 | 0.5931 | 0.6065 | 0.0134 | 0.216 |
| 100 | 0.6060 | 0.6065 | 0.0005 | 0.043 |

La cota es holgada. Aquí la diferencia baja más rápido porque la moneda es simétrica.

## Problemas
### Cota con 400 datos
Pasas de 100 a 400 datos. ¿Entre cuánto se divide la cota?
:::respuesta 2
Correcto. Va con la raíz.
:::
:::si 4
Hay $\sqrt n$ en el denominador.
:::
:::pista
La cota tiene $\sqrt n$ en el denominador.
:::
:::pista
$\sqrt{400/100}$.
:::
:::solución
La cota se divide entre $\sqrt n$. Pasar de 100 a 400 datos la divide entre $\sqrt{400/100}=2$.
:::
### Variable con proporción de 0.1
$X$ vale 1 con probabilidad 0.1 y 0 con 0.9. Estandarizada, su $E|X|^3$ es $\dfrac{0.9^2+0.1^2}{\sqrt{0.09}}$. ¿Cuánto vale?
:::respuesta 2.733
Correcto. Con 0.5 sería 1: por eso las proporciones extremas necesitan muestras más grandes.
:::
:::si 0.82
Falta dividir entre la raíz de $p(1-p)$.
:::
:::pista
Haz primero el numerador y después la raíz del denominador.
:::
:::pista
$0.82/0.3$.
:::
:::solución
:::anota
$$\frac{\n{1}{0.81}+\n{2}{0.01}}{\n{3}{0.3}}=2.733$$
1 arriba | el 1 es raro y queda lejos
2 arriba | el 0 es común y queda cerca
3 abajo | la desviación, raíz de $0.1\cdot0.9$
:::
:::
### Independencia y conglomerados
¿Qué paso de la demostración se rompe si los datos son vecinos parecidos?
:::opciones
- X₁ ya no es independiente del resto :: Correcto. Los términos no se cancelan. Se arregla tomando cada manzana como un solo dato: hacen falta muchas manzanas.
- La varianza deja de ser finita :: Sigue siendo finita.
- La suma de normales deja de ser normal :: Eso siempre vale.
:::
:::pista
¿Dónde se usó la independencia?
:::
:::solución
La independencia.
:::

## Cuándo no vale
- **Con varianza infinita** no hay teorema. Una ley de Pareto con $\alpha<2$ no lo cumple.
- **Sorteo sin reemplazo:** los datos no son independientes. Hay una versión para poblaciones finitas, con sus propias condiciones, que aquí no se demuestra.
- **No dice qué tamaño basta.** Con datos muy asimétricos pueden hacer falta miles de casos.

## En R
```r
n <- 100
cos(1 / sqrt(n))^n          # 0.6060, exacto para monedas
exp(-1/2)                   # 0.6065, con la normal

s <- replicate(1e4, sum(rexp(50) - 1) / sqrt(50))
mean(s <= 1.645)            # cerca de 0.95
```

## Dónde leerlo
@lohr(2.5) usa el teorema para armar intervalos en poblaciones finitas.
