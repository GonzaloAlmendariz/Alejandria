---
en: anchoring vignettes
simbolos: [C, b, e]
alias: [viñetas, viñetas de anclaje, anchoring vignettes, comparar escalas entre países, uso distinto de la escala, estilo de respuesta]
preguntas: ["¿Puedo comparar escalas entre regiones o países?", "¿Y si cada quien entiende distinto \"regular\"?"]
respuesta: "Son personajes inventados que todos califican con la misma escala. Muestran qué entiende cada persona por \"poco\" o \"mucho\", y permiten comparar sus respuestas."
formula: |
  $$C=1+2\,\n{1}{b}+\n{2}{e}$$
  1 abajo | a cuántos personajes puso por debajo de sí misma
  2 arriba | con cuántos empató
  lee | uno, más dos por cada personaje que quedó por debajo, más uno por cada empate.
figura: vinetas
confunde:
  - [traduccion, "**\"Está bien traducida, así que se puede comparar.\"** Es falso. Dos personas pueden entender la misma pregunta y usar distinto la escala. La traducción cuida las palabras. Las viñetas miden dónde pone cada quien sus números."]
---
## La idea
Le preguntas a dos personas cuánta influencia tienen en lo que hace el gobierno. Las dos contestan "un poco". Quizá una espera mucho del gobierno y la otra, casi nada. **La misma palabra no dice lo mismo.**

**Qué se hace.** Además de preguntarle por sí misma, se le cuentan historias cortas:

- "Rosa ve que su calle no tiene agua. No conoce a nadie en la municipalidad ni sabe a quién reclamar. ¿Cuánta influencia tiene Rosa?"
- "Jorge ve lo mismo. Junta firmas con sus vecinos y el alcalde los recibe. ¿Cuánta influencia tiene Jorge?"

Todos oyen las mismas historias. Si una persona le pone 3 a Rosa y otra le pone 1, usan distinto la escala. **Se mira dónde queda cada una respecto de sus propios personajes.**

**Un caso conocido.** En una encuesta, más de 50 % de los mexicanos y menos de 30 % de los chinos dijo no tener ninguna influencia en el gobierno. Con las viñetas el orden se dio vuelta: quedó por debajo del personaje con menos influencia cerca del 12 % de los mexicanos y el 40 % de los chinos.

## Un ejemplo resuelto
Son datos inventados, con escala de 1 a 5. Las dos personas se ponen un 3:

| | Se pone | A Rosa | A Jorge |
|:--|--:|--:|--:|
| Alicia | 3 | 1 | 2 |
| Bruno | 3 | 3 | 5 |

:::anota
$$\n{1}{1+2\cdot2+0=5}\qquad\n{2}{1+2\cdot0+1=2}$$
1 abajo | Alicia: por encima de los dos
2 arriba | Bruno: empata con Rosa
:::
**El mismo 3 es lo más alto en Alicia y casi lo más bajo en Bruno.** Con dos personajes, $C$ va de 1 a 5.

## Problemas
### Posición respecto de los personajes
Una persona se pone 4. Al primer personaje le puso 2 y al segundo, 4. ¿Cuánto vale $C$?
:::respuesta 4
Correcto.
:::
:::si 5
Contaste el empate como si el personaje quedara por debajo.
:::
:::si 3
Contaste al que quedó por debajo y olvidaste el empate.
:::
:::pista
Uno queda por debajo y uno empata.
:::
:::solución
$$1+2\cdot1+1=4$$
:::
### Historias que se entienden distinto
En una región, la gente cree que juntar firmas es peligroso y que Jorge tiene menos influencia que Rosa. ¿Qué pasa con las viñetas?
:::opciones
- No sirven para comparar esa región :: Correcto. La idea funciona si todos ven igual a los personajes. Aquí ven otro orden.
- Sirven, porque cada quien se compara con sus propias respuestas :: Se compara con personajes que para ella son otra cosa.
- Se invierten las respuestas de esa región :: Sería cambiar datos para que encajen.
:::
:::pista
¿Qué tiene que ser igual para todos?
:::
:::solución
La primera. Se revisa antes, en la prueba piloto: si muchos ordenan al revés a los personajes, la historia se cambia.
:::

## Cuándo no vale
- **Depende de dos supuestos.** Que cada persona use la escala igual para sí misma y para los personajes, y que todos vean igual a los personajes.
- **Alargan la entrevista.** Cada personaje es otra pregunta. Por eso se usan solo en la pregunta central, con pocos personajes, o en una parte de la muestra.
- **Hay empates y desórdenes.** Con más personajes hay más. Cuando pasa, $C$ queda entre dos valores.
- **$C$ es un orden.** De 1 a 2 no hay la misma distancia que de 4 a 5. Promediarlo es una aproximación.
- **El nombre del personaje influye.** Se usa uno del mismo sexo que quien contesta.

## En R
```r
C <- function(y, z) 1 + 2 * sum(z < y) + sum(z == y)
c(alicia = C(3, c(1, 2)), bruno = C(3, c(3, 5)), problema = C(4, c(2, 4)))   # 5 2 4
# El paquete anchors, de los autores del método, trata empates y desórdenes
```

## Para el informe
:::anota
"Las regiones {1:usan distinto la escala}, según dos personajes que calificaron todas las personas. {2:Corregida esa diferencia, la influencia percibida es mayor en la costa}."
1 arriba | por qué no se compara el dato directo
2 abajo | lo que sí se puede comparar
:::

## Dónde leerlo
- <a href="https://www.cambridge.org/core/services/aop-cambridge-core/content/view/AA12FD1F8DD8BF9A58BA10EC89C5F3B1/S1047198700006367a.pdf/comparing-incomparable-survey-responses-evaluating-and-selecting-anchoring-vignettes.pdf" target="_blank" rel="noreferrer">King y Wand (2007), Political Analysis</a>, abierto y en inglés. El método, los dos supuestos y el caso de México y China.
- <a href="https://gking.harvard.edu/files/anchors-jss_0.pdf" target="_blank" rel="noreferrer">El paquete anchors</a>, abierto y en inglés. Cómo calcularlo y cómo elegir los personajes.
