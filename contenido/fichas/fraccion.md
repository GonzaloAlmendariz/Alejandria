---
en: fractional factorial design
simbolos: []
alias: [fracción factorial, factorial fraccionado, diseño fraccionado, media fracción, efectos confundidos, alias, resolución, Plackett-Burman, tamizaje de factores, fractional factorial, screening design]
preguntas: ["Tengo siete cambios. ¿Tengo que probar las 128 combinaciones?", "¿Qué se pierde al probar solo la mitad?"]
respuesta: "Se prueba solo una parte de las combinaciones, elegida con cuidado. Se ahorran versiones, y a cambio algunos efectos salen sumados con otros y no se pueden separar."
formula: |
  $$\text{lo que se estima}=\n{1}{B}+\n{2}{AC}$$
  1 arriba | el efecto que se busca
  2 abajo | la interacción que viene pegada
  lee | lo que se estima es el efecto de B más la interacción de A con C.
figura: fraccion
confunde:
  - [dos-niveles, "Prueba todas las combinaciones y separa todos los efectos. Conviene si caben."]
  - [conjunto, "También muestra solo una parte de los perfiles. Allí se sortean para cada persona, y aquí se eligen antes."]
---
## La idea
Con 3 cambios hay 8 combinaciones, con 5 hay 32 y con 7, 128. Casi siempre lo que pesa son unos pocos cambios, y pocas veces importa que tres actúen juntos. **Se puede probar una parte y sacrificar lo que menos importa.**

La parte no se elige al azar. Para la mitad de un experimento con A, B y C, se toman las cuatro combinaciones donde el producto de los tres signos es $+$:

| | A | B | C | A con C |
|:--|:--:|:--:|:--:|:--:|
| Solo A | + | − | − | − |
| Solo B | − | + | − | + |
| Solo C | − | − | + | − |
| Los tres | + | + | + | + |

**La columna de B y la de A con C son iguales.** El dato no puede decir si el efecto viene de B o de que A y C se refuerzan. Se dice que están *confundidos*. Lo mismo pasa con A y la pareja B con C, y con C y la pareja A con B.

| Cambios | Combinaciones | Cada cambio se confunde con |
|--:|--:|:--|
| 3 | 4 de 8 | Parejas: riesgoso |
| 4 | 8 de 16 | Tríos: poco riesgo |
| 5 | 16 de 32 | Grupos de cuatro: casi nada |
| 7 | 8 de 128 | Parejas: solo para descartar |

## Un ejemplo resuelto
Tres cambios en una carta: firma (A), sobre a mano (B) y recordatorio (C). Con las ocho combinaciones, y datos inventados, B aumenta la respuesta en 2 puntos, y A con C en otros 2. Con la mitad se tienen solo estas:

| Solo A | Solo B | Solo C | Los tres |
|--:|--:|--:|--:|
| 25 | 25 | 31 | 39 |

:::anota
$$\frac{\n{1}{25+39}}2-\frac{\n{2}{25+31}}2=\n{3}{4}$$
1 arriba | cartas con sobre a mano
2 abajo | cartas sin él
3 arriba | 2 de B y 2 de A con C
:::

El sobre a mano parece aportar 4 puntos y aporta 2. El recordatorio sale bien, 10, porque A con B no se influyen.

**Si el resultado sorprende, se prueba la otra mitad.** Juntas forman las ocho, y los efectos se separan.

## Problemas
### Mitad de seis cambios
¿Cuántas combinaciones tiene la mitad de un experimento con seis cambios de dos niveles?
:::respuesta 32 0
Correcto.
:::
:::si 64
Esas son todas.
:::
:::si 6
Eso es la mitad de $6\cdot2$. Las combinaciones se multiplican.
:::
:::pista
$2^6/2$.
:::
:::solución
$2^5=32$. Con seis cambios, la mitad bien elegida confunde cada cambio solo con grupos de cinco.
:::
### Efecto que se ve
El efecto real de B es 1 punto. La interacción de A con C es de 5. En la media fracción de tres cambios, ¿cuánto parece valer B?
:::respuesta 6 0 puntos
Correcto.
:::
:::si 1
Ese es el real. En la mitad sale sumado con la interacción.
:::
:::si 5
Esa es la interacción sola. Se suman.
:::
:::pista
B y A con C tienen la misma columna.
:::
:::solución
$1+5=6$. Un cambio casi inútil parece el mejor.
:::
### Después de descartar
Se probaron siete cambios con 8 combinaciones. Dos parecen importantes. ¿Qué sigue?
:::opciones
- Un experimento con esos dos, cruzados completos :: Correcto. El primero sirvió para descartar. El segundo confirma y mira si se influyen.
- Informar los dos como comprobados :: Cada uno puede deberse a una pareja de los otros.
- Probar las 128 combinaciones :: Ya se descartaron cinco cambios. Con cuatro combinaciones alcanza.
:::
:::pista
¿Con qué se confunde cada cambio cuando hay siete en ocho combinaciones?
:::
:::solución
Es lo habitual: primero muchos cambios con pocas combinaciones, después pocos con todas.
:::

## Cuándo no vale
- **Si las interacciones son lo que se busca,** una fracción pequeña las mezcla con todo.
- **Si preparar cada versión no cuesta,** como en un correo electrónico, conviene hacerlas todas. La precisión es la misma con el mismo número de personas.
- **La fracción se elige de una tabla,** no se arma quitando las combinaciones incómodas. Quitar algunas a mano puede dejar dos cambios confundidos entre sí.
- **Otros diseños de descarte** permiten 11 cambios con 12 combinaciones, si se puede suponer que no se influyen.

## En R
```r
d <- expand.grid(A = c(-1, 1), B = c(-1, 1), C = c(-1, 1))
d$y <- c(23, 25, 25, 27, 31, 37, 33, 39)
mitad <- subset(d, A * B * C == 1)
2 * coef(lm(y ~ A + B + C, mitad))[-1]          # A 4, B 4, C 10
2 * coef(lm(y ~ A * B * C, d))[-1]              # B 2 y A:C 2
```

## Para el informe
"Se probaron 8 de las 128 combinaciones para descartar cambios sin efecto. Los dos seleccionados se confirmaron en un segundo experimento."

## Dónde leerlo
El <a href="https://www.itl.nist.gov/div898/handbook/pri/section3/pri3344.htm" target="_blank" rel="noreferrer">manual del NIST</a> explica qué efectos se confunden, y en <a href="https://www.itl.nist.gov/div898/handbook/pri/section3/pri335.htm" target="_blank" rel="noreferrer">otra página</a>, los diseños de 12 combinaciones. En inglés.
