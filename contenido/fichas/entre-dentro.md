---
en: between and within groups
simbolos: ["V(Y|G)", "E[V(Y|G)]", SSB, SSW]
alias: [ley de la varianza total, varianza total, descomposición de la varianza, ANOVA, análisis de varianza, varianza entre grupos, varianza dentro de grupos, law of total variance]
preguntas: ["¿Las diferencias están entre las aulas o dentro de ellas?", "¿Cuánto explica el grupo?"]
respuesta: "Lo que varía una población se parte en dos: cuánto difieren los grupos entre sí y cuánto difieren las personas dentro de cada grupo."
formula: |
  $$V(Y)=\underbrace{E\bigl[\n{1}{V(Y\mid G)}\bigr]}_{\text{dentro}}+\underbrace{V\bigl[\n{2}{E(Y\mid G)}\bigr]}_{\text{entre}}$$
  1 arriba | cuánto difieren las personas de un mismo grupo
  2 arriba | el promedio de cada grupo
  lee | la varianza total es la que hay dentro de los grupos, en promedio, más la que hay entre sus promedios.
figura: entre-dentro
apuesta:
  p: "Vas a sortear unas pocas aulas completas. ¿Cuándo te conviene más?"
  o: [Cuando las aulas se parecen entre sí, Cuando dentro de cada aula todos se parecen, Da lo mismo]
  x: "Si las aulas se parecen entre sí, cada una es una versión chica de toda la escuela y da igual cuál te toque. Si son muy distintas, todo depende de la suerte."
confunde:
  - [varianzas, "**\"Si los grupos son muy distintos, dentro de cada uno la gente se parece.\"** Es falso. Son dos partes de la varianza, y las dos pueden ser grandes. La varianza total las junta y no dice cuánto viene de cada una."]
  - [icc, "La correlación intraclase resume las dos partes en un solo número."]
---
## Notación
Cuando hay grupos, cada dato lleva dos números de sitio:
:::anota
$$y_{\n{1}{g}\n{2}{j}}\qquad\qquad\bar y_{\n{3}{g}}$$
1 abajo | en qué barrio está
2 arriba | qué casa es, dentro del barrio
3 abajo | promedio del barrio: ya no hay casa
:::

El pueblo sigue dividido en dos barrios: abajo A y B, con 2 y 4; arriba C y D, con 6 y 8.
- $g$ | **Un grupo.** Hay varios y no se superponen. | abajo, arriba
- $N_g$ | **Cuántas unidades tiene.** | $2$ y $2$
- $y_{gj}$ | **El valor de la unidad $j$ del grupo $g$.** | $y_{\text{abajo},1}=2$
- $\bar y_g$ | **El promedio del grupo.** | $3$ y $7$
- $\bar y_{\mathcal U}$ | **El promedio de todos.** | $5$
- $V(Y\mid G=g)$ | **La varianza dentro del grupo $g$,** si sorteas una unidad de ahí. | $1$ y $1$
- $\text{SSW},\;\text{SSB}$ | **Sumas de cuadrados dentro y entre.** Son las siglas en inglés, que también salen en R y en Lohr. | $4$ y $16$
- $m(G)=E(Y\mid G)$ | **El promedio del grupo que toque,** escrito corto. Solo aparece en el paso 3. | $3$ o $7$

### Símbolos de fichas anteriores
- $R=Y-m(G)$ | **El residuo:** lo que falta para llegar del promedio del grupo a la persona. | $-1,1,-1,1$

## Definición y supuestos
La distancia de una persona al promedio general se puede recorrer en dos tramos:
:::anota
$$\n{1}{y_{gj}-\bar y_{\mathcal U}}=\n{2}{(y_{gj}-\bar y_g)}+\n{3}{(\bar y_g-\bar y_{\mathcal U})}$$
1 arriba | de la persona al promedio de todos
2 abajo | de la persona a su grupo
3 arriba | del grupo al promedio de todos
:::
Al elevar al cuadrado y sumar, los productos entre los dos tramos se cancelan.

Solo se supone que cada unidad está en un grupo y en uno solo. No importa el tamaño de los grupos ni la forma de los datos.
:::casas
La casa A: de 2 a 3 y de 3 a 5.
$$-3=-1+(-2)$$
:::

## Teorema
### a. Sumas de cuadrados
:::anota
$$\begin{aligned}&\n{1}{\sum_g\sum_j(y_{gj}-\bar y_{\mathcal U})^2}=\\[4pt]&\quad\sum_g\sum_j(y_{gj}-\bar y_g)^2\\[4pt]&\quad+\n{2}{\sum_gN_g(\bar y_g-\bar y_{\mathcal U})^2}\end{aligned}$$
1 arriba | todo: cada persona contra el promedio general
2 abajo | entre: los grupos; el renglón de arriba es lo de dentro
:::
### b. Variable aleatoria
:::anota
$$\begin{aligned}V(Y)&=\n{1}{E\bigl[V(Y\mid G)\bigr]}\\&\quad+\n{2}{V\bigl[E(Y\mid G)\bigr]}\end{aligned}$$
1 arriba | dentro: la varianza de un grupo típico
2 abajo | entre: cuánto varían los promedios
:::
### c. Subdivisión de los grupos
Si divides los grupos en otros más chicos, la variación entre grupos no baja y la de dentro no sube.

## Demostración
**El plan.** La distancia de cada persona al centro tiene dos tramos: de la persona al promedio de su grupo y de ahí al promedio general. Al elevar al cuadrado aparece un cruce, que vale cero porque en cada grupo las distancias suman cero. (b) es lo mismo con esperanzas, y (c) aplica (a) dentro de un solo grupo.

### 1. Desarrollo del cuadrado
Con los dos tramos de la definición, el cuadrado tiene tres partes. La del medio, dentro de un grupo $g$, es
:::anota
$$\n{1}{2(\bar y_g-\bar y_{\mathcal U})}{\n{2}{\sum_j(y_{gj}-\bar y_g)}}=0$$
1 arriba | igual para todos los del grupo: sale
2 abajo | suma cero, como siempre
:::
Por eso los dos tramos no se mezclan.
:::usa sumatorias
Una constante sale de la suma, y las distancias a la media suman cero.
:::
:::casas
Abajo: $2\cdot(-2)\cdot(-1+1)=0$.
:::
### 2. Suma de los dos cuadrados
El primer cuadrado es la suma de dentro. El segundo vale lo mismo para las $N_g$ unidades del grupo, así que sale multiplicado por $N_g$. **Queda probado (a).**
:::casas
Total: $9+1+1+9=20$.

Dentro: $1+1+1+1=4$.

Entre: $2\cdot4+2\cdot4=16$.
:::
### 3. Cálculo con esperanzas
Llama $m(G)=E(Y\mid G)$ y $R=Y-m(G)$. Entonces $Y=m(G)+R$ y, por lo demostrado en [[promedio-grupo|Promedio por grupo]], las dos partes tienen covarianza cero:
:::anota
$$V(Y)=\n{1}{V\bigl[m(G)\bigr]}+\n{2}{V(R)}$$
1 arriba | entre: ya está
2 abajo | falta ver que esto es la parte de dentro
:::
Falta ver que $V(R)$ es la parte de dentro. Como $E(R\mid G)=0$, su varianza es $E(R^2)$, y promediando primero por grupo:
:::anota
$$E(R^2)=E\bigl[\n{1}{E(R^2\mid G)}\bigr]=E\bigl[\n{2}{V(Y\mid G)}\bigr]$$
1 arriba | primero promedias dentro de cada grupo
2 abajo | eso es la varianza del grupo
:::
**Queda probado (b).**
:::usa promedio-grupo c
Lo que sobra al quitar el promedio del grupo no tiene covarianza con nada que dependa del grupo.
:::
:::casas
$$5=1+4$$
Son las sumas del paso 2 divididas entre 4.
:::
### 4. División de un grupo
Divide el grupo $g$ en subgrupos y aplica (a) solo dentro de él. Su suma de dentro se parte en dos: lo que queda dentro de los subgrupos y lo que hay entre ellos, que no es negativo. Entonces la suma de dentro nueva no es mayor que la de antes. Como el total no cambia, lo que perdió la parte de dentro lo ganó la de entre. **Queda probado (c).**
:::casas
Si cada casa es su propio grupo, dentro queda 0 y entre queda 20.
:::

## Figura ciudad-grupos | Variación según el agrupamiento
La varianza de los hogares es la misma siempre. Lo que cambia es de qué lado cae según cómo los agrupes.

## Un ejemplo resuelto
Tres aulas de tres alumnos tienen estas notas: 10, 12 y 14; 13, 15 y 17; 16, 18 y 20. ¿Qué parte de la variación está entre las aulas?

**Los promedios.** Por aula, 12, 15 y 18. En total, 15.

**Dentro.** En cada aula las distancias son −2, 0 y 2, con cuadrados que suman 8.
:::anota
$$\n{1}{\text{SSW}}=\n{2}{8+8+8}=24$$
1 arriba | W de <i>within</i>, dentro
2 abajo | un 8 por aula
:::
**Entre.** Las distancias de los promedios son −3, 0 y 3.
:::anota
$$\n{1}{\text{SSB}}=\n{2}{3\cdot9}+3\cdot0+3\cdot9=54$$
1 arriba | B de <i>between</i>, entre
2 abajo | tres alumnos, a 3 puntos del total
:::
**El total** es $24+54=78$, y la parte de entre es $54/78\approx69$ %.
:::nota Comprobación
Suma directamente los nueve cuadrados de las distancias a 15: $25+9+1+4+0+4+1+9+25=78$.
:::

## Problemas
### Varianza de dos distritos juntos
Dos distritos tienen la misma cantidad de hogares. Uno promedia 20 con varianza 16 y el otro, 26 con varianza 36. Sorteas un hogar de los dos juntos. ¿Cuál es la varianza de su gasto?
:::respuesta 35
Correcto: 26 dentro y 9 entre.
:::
:::si 26
Esa es solo la parte de dentro. Los promedios también difieren.
:::
:::si 52
Sumaste las dos varianzas. Se promedian con sus pesos.
:::
:::si 62
La distancia de cada promedio al general es 3, no 6.
:::
:::si 44
Dividiste entre 1 la suma de $3^2$ y $3^2$. Son todos los distritos, no una muestra: se divide entre 2 y sale 9.
:::
:::pista
El promedio general es 23. Usa (b).
:::
:::solución
:::anota
$$\n{1}{\tfrac12(16+36)}+\n{2}{\tfrac12(9+9)}=35$$
1 arriba | dentro: el promedio de las dos varianzas
2 abajo | entre: cada promedio está a 3 del general
:::
:::
### Proporción entre aulas
En una escuela, la suma total de cuadrados de las notas es 500 y la de dentro de las aulas, 380. ¿Qué proporción está entre aulas?
:::respuesta 0.24
Correcto. Conocer el aula explica el 24 % de la variación.
:::
:::si 0.76
Esa es la parte de dentro.
:::
:::si 0.316 denominador
Dividiste entre la parte de dentro. Va el total.
:::
:::pista
Lo que no está dentro está entre.
:::
:::solución
:::anota
$$\frac{\n{1}{500-380}}{\n{2}{500}}=0.24$$
1 arriba | lo que no está dentro
2 abajo | todo
:::
En una regresión, este número es el $R^2$ de predecir la nota con el aula.
:::
### Estratos o conglomerados
Puedes usar los distritos de dos maneras: sortear hogares dentro de todos, o sortear unos pocos distritos y entrevistarlos completos. Los distritos son muy distintos entre sí. ¿Qué conviene?
:::opciones
- Sortear dentro de todos :: Correcto. Así la parte de entre deja de ser azar, porque todos están representados.
- Sortear unos pocos distritos completos :: Entonces el resultado depende de cuáles tocaron, y son muy distintos.
- Es igual si el número de hogares es el mismo :: La cantidad no alcanza. Importa qué parte de la variación queda en manos del azar.
:::
:::pista
¿Qué parte de la varianza sigue siendo cuestión de suerte en cada diseño?
:::
:::solución
Con los distritos como [[estratos|estratos]], solo queda el azar de dentro. Con los distritos como [[conglomerados|conglomerados]], queda sobre todo el de entre. Los mismos grupos reducen el error en un caso y lo aumentan en el otro.
:::
### Predicción con error mínimo
Conoces el grupo de una persona y quieres adivinar su $Y$ con un número $h(G)$. Demuestra que el error cuadrático $E[(Y-h(G))^2]$ es mínimo cuando $h(G)=E(Y\mid G)$, y di cuánto vale entonces.
:::pista
Suma y resta $E(Y\mid G)$ y usa que lo que sobra no tiene covarianza con el grupo.
:::
:::solución
Con $R=Y-E(Y\mid G)$ y $d(G)=E(Y\mid G)-h(G)$:
:::anota
$$E\bigl[(R+d(G))^2\bigr]=\n{1}{E(R^2)}+\n{2}{E\bigl[d(G)^2\bigr]}$$
1 arriba | lo que no puedes adivinar con el grupo
2 abajo | lo que fallas por no usar el promedio
:::
porque $E[R\,d(G)]=0$. El segundo término se hace cero con $h(G)=E(Y\mid G)$, y lo que queda es la varianza de dentro. Por eso una regresión busca promedios condicionales.
:::

## Cuándo no vale
- **Con una muestra, los promedios de los grupos traen su propio error.** La variación entre grupos se sobrestima, sobre todo con grupos chicos. Aunque los grupos fueran iguales, no daría cero.
- **Que el grupo explique mucho no dice por qué.** Un aula puede tener mejores notas por su docente o porque ahí pusieron a los mejores alumnos.
- **Si los grupos son zonas de un mapa,** alguien trazó sus límites. Con otros, la parte de entre grupos cambia: [[zonas-trazadas|efecto del trazado]].
- **Hay una muestra y no toda la población.** Parte de lo que varían los promedios es azar, y se resta: [[reparto-niveles]].

## En R
```r
nota <- c(10, 12, 14, 13, 15, 17, 16, 18, 20)
aula <- factor(rep(1:3, each = 3))
anova(lm(nota ~ aula))[["Sum Sq"]]   # 54 entre, 24 dentro
```

## Para el informe
:::anota
"El 69 % de la variación de las notas {1:está entre aulas} y el {2:31 % dentro de ellas}."
1 arriba | saber el aula ya dice mucho
2 abajo | lo que cambia de un alumno a otro
:::

Di cuántos grupos hay y de qué tamaño.

## De vuelta a Lohr
- @lohr(3.2): la suma de cuadrados partida por estratos.
- @lohr(5.2): la misma partición con conglomerados.
- @lohr(A.4): la versión con esperanzas condicionales.

## Explícalo sin mirar
1. Por qué al elevar al cuadrado no queda un término mezclado.
1. Qué pasa con cada parte si cada persona es su propio grupo.
1. Por qué los mismos distritos reducen el error como estratos y lo aumentan como conglomerados.
