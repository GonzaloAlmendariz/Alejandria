---
en: Midzuno sampling
simbolos: ["x(s)"]
alias: [midzuno, midzuno-sen, lahiri, razón insesgada, muestreo de midzuno, unbiased ratio estimator]
preguntas: ["¿Se puede estimar un cociente sin sesgo?", "¿Cómo se sortea para que la razón no tenga sesgo?"]
respuesta: "Se sortea la primera unidad con probabilidad proporcional a su tamaño y las demás sin mirar el tamaño. Así un cociente estimado no tiene sesgo."
formula: |
  $$P(s)=\frac{\n{1}{\sum_{i\in s}x_i}}{\n{2}{X}\;\n{3}{\binom{N-1}{n-1}}}$$
  1 arriba | tamaño de las que salieron
  2 abajo | tamaño de toda la población
  3 abajo | maneras de elegir las demás
  lee | una muestra es más probable cuanto más grandes son sus unidades en conjunto.
figura: primera-tamano
confunde:
  - [sesgo-razon, "**\"Un cociente estimado siempre tiene sesgo.\"** Es falso: depende de cómo se sortea. La otra ficha mide el sesgo con una muestra simple. Aquí se cambia el sorteo para que sea cero."]
---
## La idea
Quieres saber cuánto se gasta por persona. Divides los soles de tu muestra entre las personas de tu muestra. Con pocos hogares, ese cociente tiene [[sesgo-razon|sesgo]]: las muestras de hogares chicos dan números muy altos y cuentan igual que las demás.

**El arreglo está en el sorteo.** Que cada muestra salga según cuánta gente tiene. Entonces las de hogares chicos salen menos, justo lo necesario.

**Cómo se hace.**
1. El primer hogar se sortea con probabilidad proporcional a su tamaño, $x_i/X$.
1. Los $n-1$ que faltan se eligen con una muestra simple entre los demás.

Una muestra puede empezar por cualquiera de sus unidades. Al sumar esos caminos queda la fórmula de arriba. Y al promediar, el divisor se cancela:
:::anota
$$\sum_s\n{1}{P(s)}\cdot\n{2}{\frac{y(s)}{x(s)}}=\frac{\sum_sy(s)}{X\binom{N-1}{n-1}}=\frac YX$$
1 arriba | lleva $x(s)$ arriba
2 arriba | lleva $x(s)$ abajo
:::
Aquí $y(s)$ y $x(s)$ son las sumas en la muestra. Cada unidad está en $\binom{N-1}{n-1}$ muestras: por eso la suma de los $y(s)$ da $Y$ esas veces.

## Un ejemplo resuelto
Son datos inventados. Cuatro hogares de 1, 2, 3 y 6 personas gastan 5, 6, 7 y 6 soles en pan. En total son 2 soles por persona. Se visitan dos.

| Hogares | Personas | Probabilidad | Soles por persona |
|:--|--:|--:|--:|
| 1 y 2 | 3 | 3/36 | 3.67 |
| 1 y 3 | 4 | 4/36 | 3.00 |
| 1 y 6 | 7 | 7/36 | 1.57 |
| 2 y 3 | 5 | 5/36 | 2.60 |
| 2 y 6 | 8 | 8/36 | 1.50 |
| 3 y 6 | 9 | 9/36 | 1.44 |

:::anota
$$\frac{\n{1}{11+12+11+13+12+13}}{36}=2$$
1 arriba | los soles de cada muestra: las personas se cancelan
:::
**Sale 2, el valor exacto.** Con una muestra simple el promedio sería 2.30. El error total también baja: de 0.90 a 0.75.

## Problemas
### Probabilidad de una muestra
Cinco escuelas suman 20 secciones. Se eligen dos: la primera por tamaño y la otra sin mirarlo. ¿Qué probabilidad tiene la pareja con 4 y 6 secciones?
:::respuesta 0.125
Correcto.
:::
:::si 0.5
Falta dividir entre las 4 maneras de elegir la segunda.
:::
:::si 0.1
Esa es la de una muestra simple: 1 entre 10 parejas.
:::
:::pista
$\dfrac{4+6}{20\cdot4}$.
:::
:::solución
$$\frac{4}{20}\cdot\frac14+\frac{6}{20}\cdot\frac14=0.125$$
Es más que 0.1, porque las dos son grandes.
:::
### Probabilidad de una unidad grande
Entre 8 mercados, uno tiene el 30 % de los puestos. Se visitan 2 con este método. ¿Qué probabilidad tiene de salir?
:::respuesta 0.4
Correcto.
:::
:::si 0.3
Esa es la de salir primero. También puede salir segundo.
:::
:::si 0.6
Eso sería en un sorteo proporcional a los puestos, $2\cdot0.3$.
:::
:::pista
$0.3$, más $0.7$ por la probabilidad de salir segundo, $\tfrac17$.
:::
:::solución
$$0.3+0.7\cdot\frac17=0.4$$
:::
### Encuesta con 500 hogares
Se quiere el gasto por persona con 500 hogares. ¿Vale la pena este sorteo?
:::opciones
- No, porque con 500 el sesgo ya casi no se nota :: Correcto. El sesgo baja más rápido que el error estándar. El método sirve con muestras muy chicas.
- Sí, porque siempre es mejor no tener sesgo :: Con 500, el sesgo es una parte mínima del error, y el sorteo se complica.
- No, porque el método solo sirve con dos unidades :: Sirve con cualquier cantidad.
:::
:::pista
¿Qué pasa con el sesgo al crecer la muestra?
:::
:::solución
La primera. Con 500, el tamaño solo cuenta para uno de los hogares. Los otros 499 salen de una muestra simple.
:::

## Cuándo no vale
- **La muestra es grande.** El sesgo de la razón ya es despreciable con una muestra simple.
- **Se quiere un sorteo proporcional al tamaño.** Aquí solo la primera lo es. Todas tienen al menos $\frac{n-1}{N-1}$ de probabilidad.
- **Se estiman totales o promedios de otra cosa.** Hay que usar la probabilidad de cada unidad: [[horvitz|Horvitz-Thompson]].
- **No se conoce el tamaño de todas.** Se necesita antes de sortear.

## En R
```r
x <- c(1, 2, 3, 6); y <- c(5, 6, 7, 6); s <- combn(4, 2)
P <- colSums(matrix(x[s], 2)) / (sum(x) * choose(3, 1))
B <- colSums(matrix(y[s], 2)) / colSums(matrix(x[s], 2))
round(c(simple = mean(B), tamano = sum(P * B)), 2)                       # 2.30 2.00
round(sqrt(c(mean((B - 2)^2), sum(P * (B - 2)^2))), 2)                   # 0.90 0.75
sortea <- function(n) { a <- sample(4, 1, prob = x); c(a, sample(setdiff(1:4, a), n - 1)) }
```

## Para el informe
:::anota
"Se eligieron {1:cuatro escuelas, la primera con probabilidad proporcional a su matrícula}. Con ese sorteo, {2:el gasto por alumno se estima sin sesgo} {3:aunque la muestra sea chica}."
1 arriba | el sorteo
2 abajo | lo que se gana
3 abajo | por qué hacía falta
:::

## Dónde leerlo
- @lohr(4.1) trata la razón y su sesgo.
- <a href="https://en.wikipedia.org/wiki/Ratio_estimator" target="_blank" rel="noreferrer">Artículo de Wikipedia sobre el estimador de razón</a>, en inglés. Describe el método de Midzuno y Sen, de 1952.
