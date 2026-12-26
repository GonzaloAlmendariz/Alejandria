---
en: cumulative distribution function, quantile
simbolos: ["F(x)", "F⁻¹(p)", "q_p"]
alias: [función acumulada, distribución acumulada, cdf, función de distribución, percentil, cuantil, mediana de una densidad, error estándar de la mediana, exponencial, distribución exponencial, simular con uniformes, rango intercuartil]
preguntas: ["¿Qué es la función acumulada?", "¿Cómo se pasa de una densidad a un percentil?"]
respuesta: "La acumulada dice qué parte queda por debajo de cada valor. Su pendiente es la densidad, y leída al revés da los percentiles."
formula: |
  $$\n{1}{F(x)}=\n{2}{\int_{-\infty}^x}\n{3}{f(t)\,dt}$$
  1 arriba | qué parte de la gente queda en $x$ o por debajo
  2 abajo | suma desde lo más bajo hasta $x$
  3 arriba | la gente de cada parte
  lee | la parte de la gente que queda en $x$ o por debajo es el área acumulada hasta $x$.
figura: densidad
calculadora: densidad
apuesta:
  p: "Una densidad es muy alta alrededor de 10. ¿Cómo se ve la acumulada ahí?"
  o: ["Muy empinada", "Muy alta", "Plana"]
  x: "Donde hay mucha gente, avanzar un poco acumula mucho. La altura de una es la pendiente de la otra."
confunde:
  - [altura-prob, "**\"Donde la acumulada está más alta hay más gente.\"** Es falso. Hay más gente donde sube más rápido. Que esté alta indica que la mayor parte quedó por debajo. La otra ficha lee un tramo como área. Aquí esa área se guarda en otra curva."]
---
## Notación
- $f(x)$ | **La densidad.** | $2x$ entre 0 y 1
- $F(x)$ | **La acumulada:** $P(X\le x)$. | $x^2$
- $q_p$ | **El percentil:** el valor que deja una parte $p$ por debajo. | $q_{0.25}=0.5$
- $F^{-1}(p)$ | **La acumulada al revés.** Es otra forma de escribir $q_p$. |
- $U$ | **Un número al azar** entre 0 y 1, con densidad constante. | lo que da `runif`
- $X$ | **El número que depende del azar.** |
- $a,\;b$ | **Los bordes de un tramo.** |
- $\hat q_p$ | **El percentil calculado con tu muestra.** |

### Símbolos de fichas anteriores
- $h$ | **El ancho de un tramo corto.** |
- $n$ | **El tamaño de la muestra.** | 400

La mayúscula es la acumulada y la minúscula, la densidad:
:::anota
$$\n{1}{F}(0.5)=0.25\qquad\n{2}{f}(0.5)=1$$
1 abajo | cuánto se juntó hasta 0.5: la cuarta parte
2 abajo | cuánta gente se concentra en 0.5
:::

## Definición y supuestos
La **función acumulada** de $X$ es $F(x)=P(X\le x)$: el área de la densidad hasta $x$. Va de 0 a 1 y nunca baja.

El **percentil** $q_p$ es la misma pregunta al revés. La mediana es $q_{0.5}$.
:::anota
$$F(\n{1}{q_p})=\n{2}{p}$$
1 abajo | el valor que buscas, en soles o en minutos
2 arriba | la parte que ya elegiste, por ejemplo la mitad
lee | el valor que deja debajo a esa parte de la gente.
:::

Se supone que $f$ es continua, sin saltos, en el punto que miras, y que $F$ sube sin tramos planos donde la inviertes.

## Teorema
### a. Probabilidad de un tramo
:::anota
$$P(a<X\le b)=\n{1}{F(b)}-\n{2}{F(a)}$$
1 arriba | todos los que quedan hasta $b$
2 abajo | menos los que ya estaban antes de $a$
:::
### b. Pendiente de la acumulada
:::anota
$$\n{1}{F'(x)}=\n{2}{f(x)}$$
1 arriba | qué tan rápido se junta gente al avanzar
2 abajo | qué tanta gente hay justo ahí
:::
### c. Simulación con la acumulada
Si $U$ se sortea entre 0 y 1, $F^{-1}(U)$ tiene acumulada $F$.
### d. Error estándar de un percentil
En una muestra simple grande, con $\hat q_p$ el percentil de la muestra,
:::anota
$$\n{1}{\text{EE}(\hat q_p)}\approx\frac{\n{2}{\sqrt{p(1-p)/n}}}{\n{3}{f(q_p)}}$$
1 abajo | cuánto varía el percentil de una muestra a otra
2 arriba | el error de una proporción común
3 abajo | cuánta gente hay cerca: con poca, el percentil varía más
:::

## Demostración
**El plan.** La acumulada guarda áreas, así que un tramo es una resta y su pendiente es la altura de la densidad. Para (c) se lee la curva al revés. En (d), el error de un percentil es difícil de calcular, y el de una proporción ya se conoce: se parte de ese y se pasa al otro eje con la pendiente.

### 1. Resta de acumuladas
Lo que queda hasta $b$ es lo que queda hasta $a$ más lo que hay entre los dos. Despeja. **Queda probado (a).**
:::cuenta Con $F(x)=x^2$
Entre 0.5 y 0.8 hay $0.64-0.25=0.39$.
:::
### 2. Derivada de la acumulada
$F(x+h)-F(x)$ es el área de un tramo de ancho $h$, casi $f(x)h$. Divide entre $h$ y achica. **Queda probado (b).**
:::usa altura-prob b
La probabilidad de un tramo corto es altura por ancho.
:::
:::cuenta En $x=0.5$
Con un paso de 0.01: $\dfrac{0.51^2-0.50^2}{0.01}=1.01$. La densidad ahí es $2\cdot0.5=1$.
:::
### 3. Inversa de la acumulada
Como $F$ sube, $F^{-1}(U)\le x$ pasa justo cuando $U\le F(x)$. Y un número sorteado entre 0 y 1 queda por debajo de $F(x)$ con probabilidad $F(x)$. **Queda probado (c).**
:::cuenta Dos sorteos
Aquí $F^{-1}(u)=\sqrt u$. Si sale 0.25, el valor es 0.5. Si sale 0.81, es 0.9.
:::
:::nota Simulación en R
Detrás de `rexp` o de `rnorm` hay números entre 0 y 1, transformados.
:::
### 4. De la proporción al percentil
Mira la proporción de la muestra por debajo del percentil real $q_p$. Es una proporción común: su error es $\sqrt{p(1-p)/n}$. El percentil de la muestra es el valor donde esa proporción llega a $p$. Si la proporción se desvía en $\Delta$, hay que moverse en horizontal $\Delta$ entre la pendiente, que es $f(q_p)$. **Queda probado (d),** como aproximación.
:::usa delta a
La derivada de $F^{-1}$ es uno entre la derivada de $F$.
:::
:::cuenta La mediana de una normal
Con desviación 8 y 400 casos:
:::anota
$$\frac{\n{1}{0.025}}{\n{2}{0.0499}}=\n{3}{0.50}$$
1 arriba | $\sqrt{0.5\cdot0.5/400}$
2 abajo | la altura al centro: $0.3989/8$
3 arriba | más que el del promedio, que es $8/20=0.40$
:::
:::

## Un ejemplo resuelto
**Una densidad que crece.** $f(x)=2x$ entre 0 y 1.
- Acumulada: $F(x)=x^2$.
- Mediana: $x^2=0.5$, así que $x=0.707$.
- Entre 0.5 y 0.8: $0.64-0.25=0.39$.
- Para simular: sortea $U$ y toma su raíz. Con $U=0.36$ sale 0.6.

**Tiempos de espera.** Si llegan llamadas al azar, con 10 minutos entre una y otra en promedio, el tiempo hasta la siguiente es **exponencial**:
:::anota
$$F(x)=1-\n{1}{e^{-x/\n{2}{10}}}$$
1 arriba | la parte que todavía espera: se achica con el tiempo
2 abajo | los minutos entre llamadas, en promedio
:::
- Antes de 5 minutos: $1-e^{-0.5}=0.39$.
- Mediana: $10\ln2=6.9$ minutos. Queda por debajo del promedio, porque unas pocas esperas son muy largas.

## Problemas
### Probabilidad entre 0.2 y 0.6
Con $F(x)=x^2$ entre 0 y 1, ¿cuál es la probabilidad de estar entre 0.2 y 0.6?
:::respuesta 0.32
Correcto.
:::
:::si 0.4
Ese es el ancho del tramo.
:::
:::si 0.16
Primero eleva cada uno y después resta.
:::
:::pista
Eleva cada uno al cuadrado y resta.
:::
:::solución
:::anota
$$\n{1}{0.6^2}-\n{2}{0.2^2}=0.36-0.04=0.32$$
1 arriba | hasta 0.6
2 abajo | menos lo que había hasta 0.2
:::
:::
### Percentil 81
Con la misma acumulada, ¿cuál es el percentil 81?
:::respuesta 0.9
Correcto.
:::
:::si 0.656
Eso es $F(0.81)$. Aquí conoces la altura de $F$ y buscas el valor.
:::
:::pista
$x^2=0.81$.
:::
:::solución
El percentil 81 es el valor que deja debajo el 81 %. De $x^2=0.81$ sale $x=0.9$.
:::
### Espera de más de 20 minutos
En las llamadas, ¿qué probabilidad hay de esperar más de 20 minutos?
:::respuesta 0.135
Correcto.
:::
:::si 0.865
Esa es la de esperar menos.
:::
:::pista
$e^{-2}$.
:::
:::solución
$e^{-2}=0.135$.
:::
### Percentil con más error
En una encuesta de ingresos, ¿cuál tiene más error?
:::opciones
- El percentil 95 :: Correcto. Ahí la densidad es muy baja, y se divide entre ella.
- La mediana :: La parte de arriba de la fórmula es mayor, pero hay mucha más gente cerca.
- Todos el mismo :: Depende de cuánta gente haya cerca de cada uno.
:::
:::pista
Mira lo que está en el denominador.
:::
:::solución
El 95.
:::
### Ingresos redondeados
En tu encuesta, la mediana del ingreso sale exactamente 1000 en la muestra y en casi todas las réplicas. ¿El error estándar es cero?
:::pista
¿Cómo contesta la gente cuando le preguntan cuánto gana?
:::
:::solución
No. Mucha gente redondea a 1000, y la acumulada da un salto ahí. La fórmula supone una densidad que no salta. Conviene informar un intervalo construido desde la proporción, como hace `svyquantile`, e indicar que hubo redondeo.
:::

## Cuándo no vale
- **Con saltos,** la acumulada no tiene pendiente en ese punto y (b) y (d) fallan.
- **(d) no incluye el diseño.** Con conglomerados, cambia el error de la proporción por el que ya considera el diseño.
- **En las puntas,** con pocos casos, la aproximación es mala.
- **La curva se dibuja con una muestra.** Ahí también se elige cuánto alisar: [[densidad-suave]].

## En R
```r
pnorm(1.96)                  # acumulada
qnorm(0.975)                 # percentil: 1.96
dnorm(0)                     # altura: 0.399
sqrt(runif(5))               # cinco sorteos con densidad 2x

library(survey)
# svyquantile(~ingreso, disenio, c(0.25, 0.5, 0.75))
```

## Para el informe
:::anota
"La {1:mediana del ingreso es de 1200 soles}, con un intervalo de 95 % de 1100 a 1300 calculado a partir de la {2:distribución acumulada ponderada}."
1 arriba | la mitad de la gente gana menos
2 abajo | cada persona cuenta por las que representa
:::

## De vuelta a Lohr
@lohr(9.5) trata los intervalos, también los de percentiles.

<a href="https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials" target="_blank" rel="noreferrer">MIT, curso 18.05</a>, en inglés, las clases 5 y 6.

## Explícalo sin mirar
1. Qué dice $F(x)$, y qué dice su pendiente.
1. Cómo se saca un percentil.
1. Por qué un percentil tiene más error donde hay poca gente.
