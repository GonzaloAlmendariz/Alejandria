---
en: median voter theorem, single-peaked preferences
simbolos: []
alias: [votante mediano, teorema del votante mediano, preferencias de un solo pico, paradoja de condorcet, ciclo de condorcet, ganador de condorcet, median voter, condorcet paradox]
preguntas: ["¿Qué opción gana cuando un grupo vota de a dos?", "¿Por qué una mayoría puede dar vueltas sin decidir?"]
respuesta: "Es la persona del medio cuando las opciones se ordenan en una línea. Lo que esa persona prefiere le gana en votos a cualquier otra opción."
formula: |
  $$\n{1}{v}\ge\n{2}{\frac{q+1}2}$$
  1 arriba | votos por la opción del medio
  2 abajo | más de la mitad de las $q$ personas
  lee | los votos por la opción del medio son, por lo menos, las personas más una, entre dos.
figura: votante-mediano
apuesta:
  p: "Cinco vecinos quieren cuotas de 5, 8, 10, 15 y 30 soles. Votan de a dos cuotas. ¿Cuál les gana a todas?"
  o: ["10, la del medio", "13.6, el promedio", "30, la de quien más pide"]
  x: "Contra una más alta, votan por 10 los tres de abajo. Contra una más baja, los tres de arriba."
confunde:
  - [centro, "**\"La votación da el promedio de lo que quiere la gente.\"** Es falso: da la mediana. En la otra ficha se ve por qué un valor extremo mueve al promedio y no a la mediana. Aquí por eso pedir una exageración no sirve."]
---
## Notación
Una junta de vecinos decide la cuota mensual del parque. Son datos inventados.

- $q$ | **Personas que votan,** un número impar. | $5$
- $x_i$ | **Cuota ideal** de la persona $i$, en soles. | $5,8,10,15,30$
- $M$ | **Ideal del medio,** la mediana de todos los ideales. | $10$
- $y$ | **Otra cuota** que se propone. | $15$
- $v$ | **Votos por $M$** cuando compite con $y$. | $3$

## Definición y supuestos
1. **Las opciones se ordenan en una línea,** como de menos a más dinero.
1. **Cada persona tiene un solo pico.** Tiene un ideal, y de dos opciones que están al mismo lado de su ideal prefiere la más cercana.
1. Todos votan por la que prefieren, y se vota de a dos.

No se pide nada sobre dos opciones que quedan a lados distintos del ideal: cada quien decide a su manera.

## Teorema
### a. La del medio gana
Contra cualquier otra opción, $M$ recibe más de la mitad de los votos.
### b. Es la única
Ninguna otra opción les gana a todas.
### c. Exagerar no cambia el resultado
Si quien está por encima de $M$ pide todavía más, $M$ sigue igual.

## Demostración
**El plan.** Se cuentan las personas que están a un lado de $M$, con la del medio incluida. Son mayoría, y todas se alejan de su ideal si se pasa al otro lado.

### 1. Cuántas hay de cada lado
Se ordenan los ideales. La persona del medio ocupa el puesto $\frac{q+1}2$. Con ella incluida:
:::anota
$$\n{1}{\#\{x_i\le M\}}\ge\n{2}{\frac{q+1}2}$$
1 abajo | personas en $M$ o por debajo
2 abajo | desde la primera hasta la del medio
:::
Hacia arriba se cuenta igual, desde la última.
:::usa centro ficha
La mediana deja al menos la mitad de los datos en ella o por debajo, y al menos la mitad en ella o por encima.
:::
:::cuenta En el parque
En 10 o menos hay tres: 5, 8 y 10. En 10 o más, tres: 10, 15 y 30.
:::
### 2. Contra una opción más alta
Sea $y>M$. Quien tiene su ideal en $M$ o por debajo ve las dos opciones al mismo lado, y $M$ está más cerca:
:::anota
$$\n{1}{x_i}\le\n{2}{M}<\n{3}{y}$$
1 abajo | su ideal
2 arriba | más cerca
3 abajo | más lejos
:::
Por el supuesto 2, vota por $M$. Por el paso 1, son mayoría.
:::cuenta En el parque, 10 contra 15
Votan por 10 los de 5, 8 y 10. Son 3 de 5, aunque los otros dos prefieran 15.
:::
### 3. Contra una más baja
Si $y<M$, se repite con quienes tienen su ideal en $M$ o por encima. También son mayoría. **Queda probado (a).**
:::cuenta En el parque, 10 contra 8
Votan por 10 los de 10, 15 y 30.
:::
### 4. Es la única
Cualquier otra opción pierde contra $M$, por (a). Así que no les gana a todas. **Queda probado (b).**
### 5. Exagerar
Si un ideal mayor que $M$ sube, sigue por encima de $M$. No cambia cuántos hay a cada lado, y la persona del medio es la misma. **Queda probado (c).**
:::cuenta En el parque
Si el de 30 pide 300, el promedio pasa de 13.6 a 67.6. La mediana sigue en 10.
:::

## Un ejemplo resuelto
Con los cinco vecinos, si cada uno prefiere la cuota más cercana a su ideal:

| Se vota | A favor de 10 | En contra |
|---|--:|--:|
| 10 contra 5 | 4 | 1 |
| 10 contra 8 | 3 | 2 |
| 10 contra 15 | 3 | 2 |
| 10 contra 30 | 4 | 1 |

**Sin una línea, puede no haber ganador.** Tres personas ordenan tres obras:

| | Primero | Segundo | Tercero |
|---|---|---|---|
| Ana | Parque | Posta | Pista |
| Beto | Posta | Pista | Parque |
| Carla | Pista | Parque | Posta |

El parque le gana a la posta 2 a 1. La posta le gana a la pista 2 a 1. **Y la pista le gana al parque 2 a 1.** Cada persona es coherente y el grupo da vueltas. Es la paradoja de Condorcet. Quien elige el orden en que se vota elige el resultado.

## Problemas
### La cuota de siete socios
Siete socios quieren cuotas de 4, 6, 9, 12, 15, 20 y 50 soles. Se vota de a dos. ¿Qué cuota les gana a todas?
:::respuesta 12
Correcto.
:::
:::si 16.6
Ese es el promedio. El de 50 lo sube.
:::
:::si 9
Ese es el tercero. El del medio de siete es el cuarto.
:::
:::pista
¿Quién tiene tres por debajo y tres por encima?
:::
:::solución
Ordenados, el cuarto es 12.
:::
### Votos en una vuelta
Siete socios quieren cuotas de 4, 6, 9, 12, 15, 20 y 50 soles. Se vota entre 12 y 20, y cada uno elige la más cercana a su ideal. ¿Cuántos votan por 12?
:::respuesta 5
Correcto: 4, 6, 9, 12 y 15.
:::
:::si 4
Falta el de 15: está a 3 de 12 y a 5 de 20.
:::
:::si 2
Esos son los que votan por 20.
:::
:::pista
¿Hasta qué ideal queda más cerca 12 que 20?
:::
:::solución
La mitad entre 12 y 20 es 16. Por debajo hay cinco.
:::
### Exagerar para ganar
Cinco personas quieren presupuestos de 10, 12, 14, 20 y 24 mil soles. La última dice 240 para "jalar" el resultado. Se elige el que les gana a todos los demás de a dos. ¿Cuál es, en miles?
:::respuesta 14
Correcto. Exagerar habría servido si se usara el promedio.
:::
:::si 59.2
Ese es el promedio con la exageración.
:::
:::si 20
El del medio de cinco es el tercero.
:::
:::pista
¿Cambió quién está en el medio?
:::
:::solución
Ordenados quedan 10, 12, 14, 20 y 240. El tercero es 14.
:::
### Tres obras distintas
Un comité vota de a dos entre un parque, una posta y una pista. Gana la posta contra la pista y el parque contra la posta. Alguien propone parar ahí y declarar ganador al parque. ¿Qué falta?
:::opciones
- Votar el parque contra la pista, porque podría perder :: Correcto. Las tres obras no están en una línea, y el grupo puede dar vueltas.
- Nada: si el parque gana a la posta y la posta a la pista, el parque gana a la pista :: Eso vale para lo que prefiere una persona. Las mayorías no siempre lo cumplen.
- Calcular el promedio de las preferencias :: No hay un número que promediar entre un parque y una pista.
:::
:::pista
¿Quién es mayoría en cada par? Puede ser gente distinta.
:::
:::solución
La primera. Y conviene fijar antes qué se hace si sale una vuelta.
:::

## Cuándo no vale
- **Más de un tema a la vez.** Si se decide la cuota y el horario juntos, puede no haber un punto medio que les gane a todos.
- **Personas con dos picos.** Alguien puede querer una escuela muy buena o ninguna, y rechazar la regular.
- **Otra regla de votación.** Con más de dos opciones a la vez, la del medio puede perder. Está en [[reglas-votacion|reglas de votación]].
- **Lo justo o lo eficiente.** Gana lo que prefiere la mayoría. Si una minoría pierde mucho, la regla no lo nota.

## En R
```r
ideal <- c(5, 8, 10, 15, 30)
votos <- function(a, b) sum(abs(ideal - a) < abs(ideal - b))
sapply(c(5, 8, 15, 30), function(otra) votos(10, otra))     # 4 3 3 4
c(median(ideal), mean(ideal))                               # 10.0 13.6
c(median(c(5, 8, 10, 15, 300)), mean(c(5, 8, 10, 15, 300))) # 10.0 67.6
```

## Para el informe
:::anota
"Se preguntó a cada socio {1:su cuota ideal}. {2:La mediana es 10 soles, y en una votación de a dos le ganaría a cualquier otra cuota}, {3:si cada socio prefiere la más cercana a la suya}."
1 arriba | una cifra por persona
2 abajo | por eso se propone esa
3 abajo | el supuesto
:::

## Dónde leerlo
- <a href="https://en.wikipedia.org/wiki/Median_voter_theorem" target="_blank" rel="noreferrer">Wikipedia, teorema del votante mediano</a>, abierto, en inglés. Duncan Black lo publicó en 1948. Trae las críticas y los estudios que no lo encuentran en elecciones reales.
- <a href="https://plato.stanford.edu/ENTRIES/voting-methods/" target="_blank" rel="noreferrer">Enciclopedia de Filosofía de Stanford, métodos de votación</a>, abierto, en inglés. La paradoja de Condorcet y lo que ninguna regla puede cumplir a la vez.

## Explícalo sin mirar
1. Qué quiere decir tener un solo pico.
1. Por qué gana la opción del medio.
1. Por qué exagerar no sirve.
1. Qué pasa si las opciones no forman una línea.
:::modelo Por qué gana la opción del medio.
Se compara la opción del medio con una más alta.
- Toda persona con ideal en el medio o por debajo queda más cerca del medio.
- Esas personas, contando a la del medio, son más de la mitad.
- Contra una más baja pasa lo mismo del otro lado.
falta | Decir que se cuenta también a la persona del medio: con ella se llega a la mayoría.
:::
