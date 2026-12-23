---
en: Lorenz curve, Gini coefficient
simbolos: ["G", "L(p)"]
alias: [gini, índice de gini, coeficiente de gini, curva de lorenz, lorenz, desigualdad, desigualdad de ingresos, inequality, participación del 10 % más rico, pareto, top share]
preguntas: ["¿Qué mide el Gini?", "¿Cómo se lee una curva de Lorenz?"]
respuesta: "La curva de Lorenz dice qué parte del ingreso tiene la mitad más pobre, o cualquier otra parte. El Gini mide cuánto se aleja de la igualdad."
formula: 'G=1-2\int_0^1L(p)\,dp'
figura: gini
calculadora: gini
apuesta:
  p: "A todos les duplican el ingreso. ¿Qué pasa con el Gini?"
  o: ["Queda igual", "Se duplica", "Baja a la mitad"]
  x: "Mira qué parte del total tiene cada uno, y eso no cambia. Aunque la distancia en soles se duplicó."
confunde:
  - [varianzas, "La varianza mide distancias en soles. El Gini mide partes del total: no depende de la moneda."]
---
## Notación
- $p$ | **Parte de la población,** empezando por los más pobres. | $0.5$
- $L(p)$ | **Parte del ingreso total** que tienen ellos. | $0.3$
- $G$ | **El Gini.** 0 es igualdad y se acerca a 1 si uno lo tiene todo. | $0.25$
- $\mu$ | **El ingreso promedio.** | 5
- $q(p)$ | **El percentil $p$** del ingreso. |
- $\alpha$ | En la ley de Pareto, **qué tan rápido escasean los ricos.** Más bajo, más desigual. | 1.5

## Definición y supuestos
Ordena a las personas de menor a mayor ingreso. $L(p)$ es la parte del total que reúne el $p$ más pobre:
$$L(p)=\frac1\mu\int_0^pq(t)\,dt$$
Si todos ganaran igual, $L(p)=p$: la diagonal.

El **Gini** es el área entre la diagonal y la curva, dividida entre el área debajo de la diagonal, que es $\tfrac12$:
$$G=\frac{\tfrac12-\int_0^1L}{\tfrac12}=1-2\int_0^1L(p)\,dp$$

Supuestos: nadie tiene ingreso negativo y el total es mayor que cero.

## Teorema
### a. La forma de la curva
$L$ empieza en 0, termina en 1, nunca pasa de la diagonal y cada vez es más empinada. Su pendiente es $L'(p)=q(p)/\mu$.
### b. Es una distancia entre personas
Con $n$ ingresos,
$$G=\frac{\sum_i\sum_j|x_i-x_j|}{2n^2\bar x}$$
La diferencia promedio entre dos personas al azar, dividida entre dos promedios.
### c. Multiplicar y sumar
Multiplicar todos los ingresos no cambia $G$. Darle $c$ soles a cada uno lo baja a $G\cdot\dfrac{\bar x}{\bar x+c}$.

## Demostración
### 1. La pendiente
La derivada de una integral respecto de su final es lo que está adentro: $L'(p)=q(p)/\mu$. Los percentiles suben, así que la pendiente también. Una curva que va de 0 a 1 y se hace cada vez más empinada queda por debajo de la recta que une sus extremos. **Queda probado (a).**
:::usa pedacitos
Es el teorema fundamental, leído al revés.
:::
:::nota Dónde está el promedio
La curva tiene pendiente 1 justo en quien gana el promedio. En ese punto está más lejos de la diagonal.
:::
### 2. El área, con trapecios
Ordena $x_1\le\dots\le x_n$, y llama $T$ al total. Entre un punto y el siguiente, la curva es una recta. El área es una suma de trapecios de ancho $1/n$. En esa suma, $x_i$ aparece en la altura de su punto y de todos los que siguen:
$$2\!\int_0^1\!L=\frac1{nT}\sum_ix_i\,(2n-2i+1)$$
Entonces, con $T=\sum x_i$,
$$G=\frac1{nT}\sum_ix_i\,(2i-n-1)$$
### 3. Contar las diferencias
En la suma de $x_j-x_i$ sobre las parejas con $i<j$, el ingreso $x_i$ suma $i-1$ veces y resta $n-i$ veces: queda $x_i(2i-n-1)$. Cada pareja se cuenta dos veces en $\sum\sum|x_i-x_j|$. Entonces
$$G=\frac{\tfrac12\sum\sum|x_i-x_j|}{nT}=\frac{\sum\sum|x_i-x_j|}{2n^2\bar x}$$
**Queda probado (b).**
:::cuenta Las cuatro casas
Con 2, 4, 6 y 8, las seis diferencias suman 20. Dos veces, 40. $G=40/(2\cdot16\cdot5)=0.25$.
:::
### 4. Multiplicar o sumar
Si todo se multiplica por $k$, arriba y abajo salen multiplicados por $k$. Si a todos les sumas $c$, las diferencias no cambian y el promedio pasa a $\bar x+c$. **Queda probado (c).**

## Un ejemplo resuelto
**Cuatro casas** con 2, 4, 6 y 8.

| Parte de las casas | 25 % | 50 % | 75 % | 100 % |
|---|---|---|---|---|
| Parte del gasto | 10 % | 30 % | 60 % | 100 % |

El área debajo es $\tfrac14\bigl(\tfrac{0+0.1}2+\tfrac{0.1+0.3}2+\tfrac{0.3+0.6}2+\tfrac{0.6+1}2\bigr)=0.375$. Entonces $G=1-0.75=0.25$.

**Dos curvas con fórmula:**

| Curva | Gini | El 10 % más rico tiene |
|---|---|---|
| $L(p)=p^2$ | 0.33 | 19 % |
| Pareto, $\alpha=1.5$ | 0.50 | 46 % |

La segunda es $L(p)=1-(1-p)^{1-1/\alpha}$, y su Gini vale $\dfrac1{2\alpha-1}$.

**Un bono parejo.** Con las cuatro casas, dar 5 a cada una baja el Gini de 0.25 a $0.25\cdot5/10=0.125$.

## Problemas
### Tres hogares
Ingresos de 1, 2 y 3. ¿Cuánto vale el Gini?
:::respuesta 0.222 0.002
Correcto.
:::
:::si 0.111
Cada pareja se cuenta dos veces.
:::
:::si 0.444
El denominador lleva un 2.
:::
:::pista
Las diferencias son 1, 1 y 2. Dos veces, 8. El denominador es $2\cdot9\cdot2$.
:::
:::solución
$8/36=0.222$.
:::
### Leer la curva
Con $L(p)=p^2$, ¿qué porcentaje del ingreso tiene la mitad más rica?
:::respuesta 75
Correcto.
:::
:::si 25
Eso tiene la mitad más pobre.
:::
:::pista
$1-L(0.5)$.
:::
:::solución
75 %.
:::
### Otra curva
Si $L(p)=p^3$, ¿cuánto vale el Gini?
:::respuesta 0.5
Correcto.
:::
:::si 0.25
Esa es el área. Falta $1-2A$.
:::
:::pista
$\int_0^1p^3dp=\tfrac14$.
:::
:::solución
$1-\tfrac12=0.5$.
:::
### El mismo Gini
Dos regiones tienen Gini de 0.45. ¿Son igual de desiguales?
:::opciones
- No necesariamente :: Correcto. Las curvas pueden cruzarse: en una pesan mucho los muy ricos y en la otra, los muy pobres.
- Sí, para eso es un índice :: Un número resume, y al resumir se pierde la forma.
- Sí, si tienen el mismo promedio :: El promedio no arregla que las curvas se crucen.
:::
:::pista
Dos curvas distintas pueden dejar la misma área.
:::
:::solución
No necesariamente. Mira también qué parte tiene el 10 % de arriba y el 40 % de abajo.
:::
### Una encuesta y los ricos
El Gini de tu encuesta de hogares sale más bajo que el de los datos de impuestos. ¿Por qué puede pasar?
:::pista
¿Quiénes no abren la puerta?
:::
:::solución
Los hogares muy ricos son pocos, contestan menos y declaran de menos. Como tienen una parte grande del total, perderlos baja mucho el Gini. Es un sesgo de no respuesta y de medición: no se arregla con más entrevistas. Algunos estudios combinan la encuesta con registros de impuestos.
:::

## Cuándo no vale
- **Con ingresos negativos,** como las pérdidas de un negocio, la curva baja al principio y $G$ puede pasar de 1.
- **Compara lo comparable.** El Gini del consumo suele ser menor que el del ingreso, y el de personas no es el de hogares.
- **Con pesos,** cada persona entra con el suyo. Y su error estándar necesita linealización o réplicas.
- **Con muestras chicas** la fórmula queda un poco corta. Se corrige con $\tfrac n{n-1}$.

## En R
```r
x <- c(2, 4, 6, 8)
sum(abs(outer(x, x, "-"))) / (2 * length(x)^2 * mean(x))   # 0.25

plot(c(0, .25, .5, .75, 1), c(0, cumsum(x) / sum(x)), type = "l")
abline(0, 1)

library(convey)   # con el diseño de la encuesta
# svygini(~ingreso, convey_prep(disenio))
```

## Para el informe
"El Gini del ingreso por persona es de 0.41 (EE = 0.01, por linealización). Como la encuesta capta mal a los hogares de mayores ingresos, es probable que la desigualdad real sea mayor."

## Dónde leerlo
- <a href="https://ourworldindata.org/what-is-the-gini-coefficient" target="_blank" rel="noreferrer">Qué es el Gini, de Our World in Data</a>, en inglés.
- @lohr(9.1) y @lohr(9.3) dan las dos formas de sacar su error estándar.

## Explícalo sin mirar
1. Qué hay en cada eje de la curva de Lorenz.
1. Por qué la curva se hace cada vez más empinada.
1. Qué le pasa al Gini si todos ganan el doble, y si todos reciben 100 soles.
