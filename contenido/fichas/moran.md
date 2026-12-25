---
en: spatial autocorrelation, Moran's I
simbolos: ["I"]
alias: [autocorrelación espacial, índice de Moran, I de Moran, Moran, patrón espacial, dependencia espacial, spatial autocorrelation]
preguntas: ["¿Los distritos cercanos se parecen o me lo parece a mí?", "¿El patrón del mapa puede ser casualidad?"]
respuesta: "Compara cada lugar con el promedio de sus vecinos. Si los altos están junto a altos, el índice sube. Sin patrón queda cerca de cero, apenas por debajo."
formula: |
  $$I=\frac{\sum\n{1}{z_i}\,\n{2}{\tilde z_i}}{\n{3}{\sum z_i^2}}$$
  1 arriba | cuánto se aparta un lugar del promedio
  2 arriba | cuánto se apartan sus vecinos
  3 abajo | la variación total
  lee | la I de Moran es la suma de cada distancia al promedio por la de sus vecinos, entre la suma de las distancias al cuadrado.
figura: moran
apuesta:
  p: "Se reparten al azar unos valores entre 100 distritos, sin ningún patrón. ¿Cuánto vale el índice en promedio?"
  o: ["Un poco menos que cero", "Exactamente cero", "Un poco más que cero"]
  x: "Un lugar no es vecino de sí mismo. Si él está por encima del promedio, los que quedan están, en conjunto, algo por debajo."
confunde:
  - [autocorrelacion, "Es la misma idea en otra dirección. En el tiempo cada mes tiene un solo mes anterior. En un mapa cada lugar tiene varios vecinos."]
---
## Notación
Las cuatro casas están en fila, con 1, 3, 4 y 8 personas. Su promedio es 4.
- $n$ | **Cuántos lugares** hay. | $4$
- $z_i=y_i-\bar y$ | **La distancia al promedio** del lugar $i$. | $-3,\;-1,\;0,\;4$
- $w_{ij}$ | **El peso** del vecino $j$ para el lugar $i$. Los de cada lugar suman 1. | $1$ o $1/2$
- $\tilde z_i=\sum_j w_{ij}z_j$ | **El promedio de los vecinos** de $i$. | $-1,\;-1.5,\;1.5,\;0$
- $I$ | **El índice de Moran.** | $0.173$

### Símbolos de fichas anteriores
- $E$ | **La esperanza:** el promedio de todos los repartos posibles. |
- $b$ | **La pendiente** de una recta de regresión. |
- $\bar y$ | **El promedio** de los valores. | $4$

## Definición y supuestos
:::anota
$$I=\frac{\n{1}{\sum_i z_i\,\tilde z_i}}{\n{2}{\sum_i z_i^2}}$$
1 arriba | positivo si altos con altos y bajos con bajos
2 abajo | para que no dependa de las unidades
:::

Para saber si es mayor que lo que da el azar se supone que:
1. Los vecinos se eligieron antes de mirar los valores.
1. **Sin patrón, cualquier reparto de los valores entre los lugares es igual de probable.** No se cumple si los distritos chicos varían más que los grandes.
1. No hay una tendencia de fondo, como norte rico y sur pobre. Si la hay, el índice la detecta también.

## Teorema
### a. Una pendiente
$I$ es la pendiente de la recta que explica el promedio de los vecinos con el valor propio.
### b. Lo que da el azar
Si los valores se reparten al azar entre los lugares,
:::anota
$$E(I)=\n{1}{-\frac1{n-1}}$$
1 abajo | casi cero con muchos lugares
:::
### c. Todos vecinos de todos
Si cada lugar tiene por vecinos a todos los demás, $I=-1/(n-1)$ siempre, sin importar los valores.

## Demostración
**El plan.** En (a) se escribe la fórmula de la pendiente y se ve que un término desaparece. Para (b) basta conocer el promedio de $z_iz_j$ al barajar, que sale de una sola observación: las distancias al promedio suman cero. (c) usa la misma observación.

### 1. Una recta con las distancias
La pendiente de una recta de $\tilde z$ sobre $z$ es
:::anota
$$b=\frac{\sum\n{1}{(z_i-0)}(\tilde z_i-\n{2}{\bar{\tilde z}})}{\sum z_i^2}$$
1 abajo | el promedio de $z$ es cero
2 arriba | un número fijo
:::

Ese número fijo multiplica a $\sum z_i$, que es cero. Queda $\sum z_i\tilde z_i/\sum z_i^2=I$. **Queda probado (a).**
:::usa recta
La pendiente es la suma de los productos de las distancias entre la suma de las distancias al cuadrado.
:::
:::casas
$(-3)(-1)+(-1)(-1.5)+0+4\cdot0=4.5$. Entre $9+1+0+16=26$ da $0.173$.
:::
### 2. Dos lugares distintos, al barajar
Como $\sum z_i=0$, su cuadrado también es cero:
:::anota
$$0=\Big(\sum z_i\Big)^2=\n{1}{\sum z_i^2}+\n{2}{\sum_{i\ne j}z_iz_j}$$
1 arriba | cada uno consigo mismo
2 abajo | $n(n-1)$ parejas
:::

La suma de las parejas es $-\sum z_i^2$. Al barajar, todas las parejas de valores son igual de probables en dos lugares dados, así que el promedio de $z_iz_j$ es $-\sum z_i^2/[n(n-1)]$.
:::usa sumatorias
El cuadrado de una suma es la suma de los cuadrados más la de todas las parejas.
:::
:::casas
El promedio de un producto es $-26/12=-2.17$.
:::
### 3. El promedio del índice
$\sum z_i^2$ no cambia al barajar. Los pesos suman 1 en cada lugar, $n$ en total:
:::anota
$$E(I)=\frac{\n{1}{n}\cdot\Big(-\dfrac{\sum z_i^2}{n(n-1)}\Big)}{\sum z_i^2}=-\frac1{n-1}$$
1 arriba | la suma de todos los pesos
:::

**Queda probado (b).**
:::usa esperanza
El promedio de una suma es la suma de los promedios.
:::
:::casas
$-1/3$. En los 24 órdenes posibles, el índice promedia justo eso.
:::
### 4. Todos vecinos
Con pesos $1/(n-1)$ para todos los demás, el promedio de los vecinos de $i$ es $(0-z_i)/(n-1)$, porque el total es cero. Cada producto es $-z_i^2/(n-1)$, y el índice, $-1/(n-1)$. **Queda probado (c).**
:::casas
Los vecinos de la primera casa suman $-1+0+4=3$, y su promedio es 1. En efecto, $-(-3)/3=1$.
:::

## Un ejemplo resuelto
En las cuatro casas el índice es 0.173, y el azar da $-0.333$ en promedio. ¿Es mucho?

**Se baraja.** Hay 24 órdenes posibles de los cuatro valores. En 4 de ellos el índice es 0.173 o mayor: el valor p es $4/24=0.17$. Con cuatro lugares no se puede afirmar nada, ni con el orden más perfecto.

**Con un mapa real.** En 196 provincias inventadas, la anemia da $I=0.42$. El azar daría $-1/195=-0.005$. Se baraja 999 veces y ninguna llega a 0.42, así que p es 0.001. Las provincias vecinas se parecen.

**Lo que significa.** No dice que una provincia contagie a otra. Lo más común es que compartan algo: la altura, la pobreza o la misma red de salud.

## Problemas
### Índice de cuatro distritos
Cuatro distritos tienen distancias al promedio de 2, 1, −1 y −2. El promedio de sus vecinos es 1, 0.5, −0.5 y −1. ¿Cuánto vale $I$?
:::respuesta 0.5
Correcto.
:::
:::si 5
Falta dividir entre la suma de los cuadrados, que es 10.
:::
:::pista
Arriba: $2+0.5+0.5+2$.
:::
:::solución
$5/10=0.5$.
:::
### Valor esperado sin patrón
Un mapa tiene 26 regiones. Si no hay ningún patrón, ¿cuánto vale el índice en promedio?
:::respuesta -0.04
Correcto.
:::
:::si 0
Con muchas regiones se acerca a cero. Con 26 todavía se nota.
:::
:::si 0.04
Es negativo: los demás compensan al que está por encima.
:::
:::pista
$-1/(n-1)$.
:::
:::solución
$-1/25=-0.04$.
:::
### Mapa con tendencia
La pobreza baja de sur a norte de manera pareja. El índice da 0.7. ¿Qué se concluye?
:::opciones
- Los vecinos se parecen, y la tendencia de sur a norte basta para explicarlo :: Correcto. Se quita la tendencia y se calcula el índice con lo que sobra.
- La pobreza se contagia entre distritos :: El índice mide parecido, no la causa.
- El índice está mal, porque hay tendencia :: Está bien calculado. Responde una pregunta más amplia que "contagio".
:::
:::pista
¿Qué más tienen en común dos distritos cercanos en ese mapa?
:::
:::solución
Un índice alto suele avisar que falta una variable en el modelo: [[regresion-espacial|regresión con datos de zonas]].
:::
### Tablero de ajedrez
Una cuadrícula alterna valores altos y bajos como un tablero de ajedrez, y son vecinas las celdas que comparten borde. ¿Cómo es el índice?
:::opciones
- Muy negativo, cerca de −1 :: Correcto. Cada celda está rodeada de celdas del signo contrario.
- Cero, porque está todo mezclado :: Mezclado al azar daría cerca de cero. Alternado a propósito es un patrón.
- Muy positivo :: Eso pasa si las altas están juntas.
:::
:::pista
¿Qué signo tiene cada producto $z_i\tilde z_i$?
:::
:::solución
Es raro en la vida real. Aparece cuando los lugares compiten: donde hay un mercado, el siguiente queda lejos.
:::
### Cambio de unidades
Demuestra que $I$ no cambia si todos los valores se multiplican por un número y se les suma otro.
:::pista
¿Qué le pasa a $z_i$ con cada operación?
:::
:::solución
Sumar un número mueve también el promedio, y $z_i$ no cambia. Al multiplicar por $c$, $z_i$ y $\tilde z_i$ se multiplican por $c$. Arriba y abajo aparece $c^2$ y se cancela.
:::

## Cuándo no vale
- **Con tasas de distritos chicos,** que saltan mucho, el índice sale más bajo que el real. Se usan tasas suavizadas: [[distritos-chicos|tasas en poblaciones pequeñas]].
- **No dice dónde está el patrón.** Es un solo número para todo el mapa. Para ubicarlo: [[zonas-calientes]].
- **Depende de la regla de vecinos** y de la unidad. Se prueba con otra.
- **Un mapa sin patrón engaña al ojo.** Barajar los valores y mirar varios mapas es la mejor manera de acostumbrarse.

## En R
```r
z <- c(-3, -1, 0, 4); W <- 1 * (abs(outer(1:4, 1:4, "-")) == 1); W <- W / rowSums(W)
I <- function(z) sum(z * (W %*% z)) / sum(z^2); I(z)                     # 0.173
o <- expand.grid(1:4, 1:4, 1:4, 1:4); o <- o[apply(o, 1, function(k) length(unique(k)) == 4), ]
r <- apply(o, 1, function(k) I(z[k])); c(mean(r), mean(r >= I(z) - 1e-9))  # -0.333 y 0.167
```
Con un mapa, `spdep::moran.mc(mapa$tasa, pesos, nsim = 999)`.

## Para el informe
"La anemia de una provincia se parece a la de sus vecinas (I de Moran de 0.42, p de 0.001 con 999 repartos al azar). Dos provincias son vecinas si comparten límite."

## Dónde leerlo
<a href="https://r-spatial.org/book/15-Measures.html" target="_blank" rel="noreferrer">Spatial Data Science, capítulo 15</a>, de Pebesma y Bivand, en inglés: el índice, sus pruebas y por qué un valor alto suele señalar que falta una variable. Con un ejemplo a mano, <a href="https://rspatial.org/analysis/analysis.pdf" target="_blank" rel="noreferrer">Spatial Data Analysis with R</a>, de Robert Hijmans.

## Explícalo sin mirar
1. Qué dos números se comparan en cada lugar.
1. Cuánto da el índice si no hay patrón, y por qué no es cero.
1. Cómo se sabe si un valor es mayor que el azar.
1. Qué no se puede concluir de un índice alto.
:::modelo Cómo se sabe si un valor es mayor que el azar.
Supongo que no hay patrón y que los valores cayeron en cualquier lugar. Entonces los barajo entre los distritos muchas veces y calculo el índice en cada mapa barajado. Si casi ninguno llega al del mapa real, el parecido entre vecinos no es casualidad. El valor p es la parte de los repartos que lo igualan o lo pasan.
- Se barajan los valores entre los lugares.
- Se calcula el índice cada vez.
- El valor p es la parte que iguala o pasa al real.
falta | Decir que eso prueba un contagio entre distritos.
:::
