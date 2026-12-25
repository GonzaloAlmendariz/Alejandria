---
en: sampled networks, missing nodes
simbolos: ["\\psi", "\\bar d", "L"]
alias: [red incompleta, sampled network, missing nodes, faltan respuestas en una red, no respuesta en una red, muestra de una red, nodos faltantes, tasa de respuesta en redes]
preguntas: ["Respondió el 70 %. ¿Sirve la red?", "¿Puedo sacar una muestra de una red?"]
respuesta: "Un vínculo se ve solo si se ve a sus dos personas. Con 70 % de respuesta queda alrededor de la mitad de los vínculos, aunque la densidad salga parecida."
formula: |
  $$\n{1}{0.70}\cdot\n{2}{0.70}=\n{3}{49\,\%}$$
  1 arriba | respondió una persona del vínculo
  2 abajo | respondió la otra
  3 arriba | vínculos que se ven
  lee | cero punto siete por cero punto siete, cuarenta y nueve por ciento.
figura: red-incompleta
calculadora: red-incompleta
apuesta:
  p: "Respondió la mitad de una institución. Se dibuja la red solo con quienes respondieron. ¿Qué parte de los vínculos se ve?"
  o: ["Cerca de la cuarta parte", "La mitad", "Casi todos"]
  x: "Hace falta que hayan respondido las dos personas: la mitad de la mitad."
confunde:
  - [no-responde, "En una encuesta común, que falte la mitad deja menos casos. En una red, además cambia lo que se ve de los demás."]
  - [amigos-amigos, "**\"Una muestra al azar de personas da una muestra al azar de la red.\"** Da personas al azar, y vínculos muy incompletos."]
---
## Notación
Una institución de 40 personas tiene 200 vínculos de trabajo. Respondieron 28, el 70 %. Son datos inventados.

- $\psi$ | **La probabilidad de que una persona responda.** Se lee "psi". | $0.70$
- $L$ | **Los vínculos que existen.** | $200$
- $\bar d$ | **Los contactos por persona** en la red completa. | $2\cdot200/40=10$
- **ángulo** | **Dos personas con un contacto en común.** Si se tratan entre ellas, está cerrado. |

## Definición y supuestos
Hay dos reglas para aceptar un vínculo:
- **Entre los que respondieron:** se dibujan solo ellos y los vínculos entre ellos.
- **Con que lo diga uno:** se dibuja a todos, y vale el vínculo si respondió al menos una de las dos personas.

Se supone que:
1. Cada persona responde con la misma probabilidad $\psi$, sin relación con las demás.
1. Quien responde nombra a todos sus contactos.
1. La red no cambia por haber preguntado.

## Teorema
### a. Vínculos que se ven, en promedio
:::anota
$$\n{1}{\psi^2}\,L\qquad\text{o}\qquad\n{2}{\bigl(1-(1-\psi)^2\bigr)}\,L$$
1 arriba | respondieron las dos
2 abajo | respondió al menos una
:::
### b. Contactos por persona
Entre los que respondieron, quien tiene $d$ contactos muestra en promedio $\psi\,d$.
### c. Lo que se conserva
La densidad y la parte de ángulos cerrados pierden arriba y abajo en la misma proporción. En redes grandes, casi no cambian.

## Demostración
**El plan.** Se cuenta cuántas personas deben haber respondido para que se vea cada cosa: dos para un vínculo, una más para cada contacto y tres para un ángulo.

### 1. Dos personas
Responden las dos con probabilidad $\psi\cdot\psi$. No responde ninguna con probabilidad $(1-\psi)^2$, y al menos una con lo que falta para 1. Hay $L$ vínculos y los promedios se suman. **Queda probado (a).**
:::casas
Entre los que respondieron: $0.49\cdot200=98$ vínculos. Con que lo diga uno: $0.91\cdot200=182$.
:::
### 2. Los contactos de quien respondió
Esa persona ya respondió. Cada uno de sus $d$ contactos aparece con probabilidad $\psi$. En promedio, aparecen $\psi\,d$. **Queda probado (b).**
:::casas
De 10 contactos se ven 7. En el dibujo hay 28 personas y 98 vínculos: $2\cdot98/28=7$.
:::
### 3. Proporciones
La densidad divide vínculos entre parejas de personas. Las dos cosas necesitan que respondan dos personas, y las dos quedan multiplicadas por $\psi^2$. Un ángulo necesita tres respuestas, esté cerrado o no: arriba y abajo quedan multiplicados por $\psi^3$. Los factores se cancelan. **Queda probado (c),** en promedio y de manera aproximada.
:::casas
Con todos: $200/780=25.6\,\%$. Con los que respondieron: $98/378=25.9\,\%$.
:::

## Un ejemplo resuelto
El informe de esa institución compara dos áreas. En las dos, el contacto real es de 10 por persona.

| | Área A | Área B |
|:--|--:|--:|
| Respondió | 90 % | 50 % |
| Contactos que se ven | **9** | **5** |
| Densidad | Igual | Igual |

**"El área A está mucho mejor conectada".** Es falso. Tiene más respuestas. Para corregirlo, se divide entre la respuesta:
:::anota
$$\frac{\n{1}{5}}{\n{2}{0.50}}=10$$
1 arriba | contactos que se ven en B
2 abajo | parte que respondió
:::

**Si se quiere explicar algo con los contactos,** por ejemplo la productividad, el problema crece. Una parte de la diferencia entre personas ya no es real, sino de quién respondió. En las simulaciones de un estudio sobre redes de pueblos, encuestar a un tercio torció los resultados de las regresiones entre 60 y 90 % en promedio.

## Problemas
### Vínculos visibles
Una red tiene 300 vínculos y respondió el 80 %. Se dibujan solo los vínculos entre quienes respondieron. ¿Cuántos se ven, en promedio?
:::respuesta 192 0.5
Correcto.
:::
:::si 240
Multiplicaste por 0.8 una sola vez. Tienen que haber respondido las dos personas.
:::
:::si 288
Esa es la otra regla, con que lo diga uno.
:::
:::pista
$0.8^2\cdot300$.
:::
:::solución
$0.64\cdot300=192$.
:::
### Con que lo diga uno
Respondió el 60 % de una red. Se acepta un vínculo si lo dice al menos una de las dos personas. ¿Qué porcentaje de los vínculos se ve?
:::respuesta 84 %
Correcto.
:::
:::si 36
Eso es cuando respondieron las dos.
:::
:::si 60
Ese es el porcentaje de personas. Un vínculo tiene dos oportunidades de verse.
:::
:::si 16
Esos son los que no se ven.
:::
:::pista
Se pierde un vínculo solo si no respondió ninguna: $0.4^2$.
:::
:::solución
$1-0.16=84\,\%$.
:::
### Corregir los contactos
Entre quienes respondieron, el 75 % del total, se ven 6 contactos por persona. ¿Cuántos hay de verdad, en promedio?
:::respuesta 8 0.05
Correcto.
:::
:::si 4.5
Multiplicaste. Los contactos se ven de menos, y hay que dividir.
:::
:::si 10.7
Dividiste entre $0.75^2$. La persona ya respondió: falta solo la otra.
:::
:::pista
Parte (b).
:::
:::solución
$6/0.75=8$.
:::
### El jefe no respondió
Respondieron 38 de 40. Faltan el director y su asistente, que tratan con todos. ¿Alcanza con decir "95 % de respuesta"?
:::opciones
- No, porque los que faltan son los más conectados :: Correcto. La cuenta supone que faltan personas cualquiera.
- Sí, 95 % es excelente :: En una encuesta de opinión, sí. Aquí faltan las dos personas que unen a todos.
- Sí, si se corrige dividiendo :: Esa corrección supone que la falta es al azar.
:::
:::pista
¿Cuál de los supuestos falla?
:::
:::solución
Se usa la regla "con que lo diga uno": los otros 38 nombran al director, y sus vínculos aparecen aunque él no responda. Solo se pierde el vínculo entre los dos que faltan.
:::
### Triángulos
Demuestra que, con las reglas del teorema y solo entre quienes respondieron, se ve en promedio $\psi^3$ de los triángulos, y que esa parte es menor que la de los vínculos.
:::pista
¿Cuántas personas tienen que haber respondido para ver un triángulo?
:::
:::solución
Un triángulo se ve si respondieron sus tres personas, con probabilidad $\psi\cdot\psi\cdot\psi=\psi^3$. Como $\psi$ es menor que 1, multiplicar una vez más achica: $\psi^3<\psi^2$. Con 70 % de respuesta se ven 49 % de los vínculos y 34 % de los triángulos.
:::

## Cuándo no vale
- **Si quienes no responden son los más ocupados,** faltan justo los más conectados y nada se corrige dividiendo.
- **La cercanía y la intermediación no se arreglan con una división.** Al faltar gente, los caminos se cortan o se alargan de forma distinta para cada persona.
- **Una muestra de 10 % no da una red.** Da redes personales, que sirven para otras preguntas: [[preguntar-red]].
- **Que la densidad salga bien no prueba que lo demás esté bien.**

## En R
```r
psi <- 0.7; L <- 200
c(psi^2, 1 - (1 - psi)^2) * L                        # 98 y 182
library(igraph); set.seed(4)
v <- replicate(500, {
  g <- sample_gnm(40, 200); h <- induced_subgraph(g, sample(40, 28))
  c(mean(degree(h)), edge_density(h))
})
round(rowMeans(v), 2)                                # 6.93 y 0.26
```
Sale 6.93 y no 7, porque aquí responden exactamente 28 y no cada una por su lado.

## Para el informe
"Respondieron 28 de 40 personas. Un vínculo se cuenta si lo mencionó al menos una de las dos, así que se ve cerca del 91 %. No se comparan áreas con distinta respuesta."

## Dónde leerlo
<a href="https://web.stanford.edu/~arungc/CL.pdf" target="_blank" rel="noreferrer">Chandrasekhar y Lewis</a> calculan cuánto se tuerce cada medida y cómo corregirla. Un <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3846431" target="_blank" rel="noreferrer">estudio con 12 redes</a> prueba cuántas personas pueden faltar antes de que cada medida falle. En inglés.

## Explícalo sin mirar
1. Por qué 70 % de respuesta deja la mitad de los vínculos.
1. Qué cambia si basta con que lo diga uno.
1. Por qué la densidad se conserva y los contactos no.
:::modelo Por qué la densidad se conserva y los contactos no.
Al dibujar solo a quienes respondieron, se pierden vínculos y también parejas posibles, en la misma proporción. La división queda igual. Los contactos de una persona no se dividen entre nada que también baje: si falta el 30 % de la gente, le falta cerca del 30 % de sus contactos.
- Bajan los vínculos.
- Bajan igual las parejas posibles.
- Los contactos se cuentan, no se dividen.
falta | Creer que una densidad correcta prueba que la red está completa.
:::
