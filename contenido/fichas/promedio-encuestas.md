---
en: poll averaging, historical polling error
simbolos: [b, σ, m]
alias: [promedio de encuestas, error histórico, agregador de encuestas, error de las encuestas electorales, sesgo compartido, efecto casa, house effect, poll of polls]
preguntas: ["¿Cuánto se equivocan de verdad las encuestas?", "¿Sirve promediar varias encuestas?", "¿Por qué fallaron todas a la vez?"]
respuesta: "Promediar encuestas reduce el azar de cada una. No reduce lo que todas comparten, como a quién no logran encontrar."
formula: |
  $$\text{error}=\sqrt{\n{1}{b^2}+\frac{\n{2}{\sigma^2}}{\n{3}{m}}}$$
  1 abajo | lo que todas tienen en común: no baja
  2 arriba | lo que cambia de una encuesta a otra
  3 abajo | cuántas encuestas promedias
  lee | la raíz del sesgo compartido al cuadrado, más la varianza de una encuesta dividida entre cuántas hay.
figura: promedio-encuestas
confunde:
  - [sesgo-varianza, "**\"Diez encuestas coinciden, así que el resultado es seguro.\"** Es falso. Pueden coincidir porque comparten el mismo problema. La otra ficha separa sesgo y varianza en un estimador. Aquí el sesgo es de todas las encuestas a la vez."]
---
## La idea
El margen de error de una ficha técnica mide solo el azar del sorteo. Las elecciones permiten algo poco común: comparar la encuesta con lo que después ocurrió.

Un estudio lo hizo con **4221 encuestas** de 608 elecciones en Estados Unidos, todas de las últimas tres semanas. El tamaño usual del error fue de **3.5 puntos, cerca del doble** de lo que anunciaban sus márgenes. Los intervalos "de 95 %" contuvieron el resultado el 73 % de las veces en las elecciones al Senado.

Ese error tiene dos partes:

- **Una propia de cada encuesta:** a quién le tocó, cómo pondera, cuándo salió al campo. Se compensa al promediar.
- **Una compartida:** todas buscan a la gente en lugares parecidos, a todas les falta el mismo tipo de persona y suponen algo parecido sobre quién irá a votar. No se compensa.

## Un ejemplo resuelto
Con cifras cercanas a las de ese estudio, para el Senado: 2.1 puntos compartidos y 2.8 propios de cada encuesta.
:::anota
$$\sqrt{\n{1}{2.1^2}+\n{2}{2.8^2}}=3.5\qquad\sqrt{2.1^2+\frac{2.8^2}{\n{3}{9}}}=2.3$$
1 abajo | lo compartido
2 arriba | lo propio de una encuesta
3 abajo | al promediar nueve
:::
Promediar ayuda: de 3.5 a 2.3. Con cien encuestas bajaría a 2.12. **Nunca pasa de 2.1.**

Si alguien publica un promedio de nueve encuestas con ±1.8 puntos, contó solo la segunda parte: $1.96\cdot2.8/3=1.83$.

## Problemas
### Promedio de nueve encuestas
El sesgo compartido es de 2 puntos y la parte propia de cada encuesta tiene una desviación de 3. ¿Cuál es el tamaño usual del error del promedio de 9?
:::respuesta 2.236 0.02 puntos
Correcto.
:::
:::si 1
Te faltó lo compartido. Las nueve se equivocan hacia el mismo lado.
:::
:::si 3
Sumaste 2 y 1. Se suman los cuadrados y después se saca la raíz.
:::
:::pista
La parte propia queda en $9/9=1$.
:::
:::solución
$$\sqrt{2^2+\frac{3^2}9}=\sqrt5=2.24$$
:::
### Encuestas del mismo tipo
Un cliente tiene seis encuestas por teléfono que coinciden y dinero para una más. ¿Cuál agrega más información?
:::opciones
- Una presencial, bien sorteada :: Correcto. Llega a gente que las seis no alcanzan. Si coincide, dice mucho más que una séptima igual.
- Otra por teléfono, con el doble de entrevistas :: Baja una parte del error que ya es pequeña al promediar seis.
- Ninguna, porque las seis coinciden :: Coinciden también en a quién no encuentran.
:::
:::pista
¿Qué tienen en común las seis?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Las cifras del ejemplo son de otro país** y de las tres últimas semanas antes de votar. En el Perú, con partidos nuevos y mucha gente que decide al final, puede ser mayor.
- **El sesgo compartido se conoce recién después.** Antes solo se puede suponer uno parecido al de elecciones pasadas, sin saber hacia qué lado.
- **Para ver un cambio sí sirven.** Si el sesgo es el mismo cada mes, se cancela al restar.
- **Una encuesta mala también entra al promedio.** Se decide antes cuáles se incluyen, y no después de ver el resultado.
- **La mayoría de encuestas no tiene un resultado oficial** con el cual compararse. Que no se vea su error no quiere decir que sea menor.

## En R
```r
error <- function(b, s, m) sqrt(b^2 + s^2 / m)
round(error(2.1, 2.8, c(1, 9, 100)), 2)       # 3.50 2.30 2.12
set.seed(40)
b <- rnorm(4000, 0, 2.1)                      # un sesgo por elección
prom <- b + rnorm(4000, 0, 2.8 / 3)           # promedio de nueve encuestas
round(sqrt(mean(prom^2)), 1)                  # 2.3
```

## Para el informe
:::anota
"El promedio de nueve encuestas da 41 %. {1:En elecciones pasadas, promedios como este se apartaron del resultado unos 2 puntos}, {2:más de lo que indica su margen}."
1 arriba | el error que se vio, no solo el del sorteo
2 abajo | lo que el margen no cuenta
:::

## Dónde leerlo
- <a href="https://sites.stat.columbia.edu/gelman/research/unpublished/polling-errors.pdf" target="_blank" rel="noreferrer">Shirani-Mehr, Rothschild, Goel y Gelman (2018)</a>, abierto y en inglés. De ahí salen las 4221 encuestas y la separación entre lo propio y lo compartido.
