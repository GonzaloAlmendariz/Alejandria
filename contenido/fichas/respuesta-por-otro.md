---
en: proxy respondent, proxy reporting
simbolos: []
alias: [respuesta por otra persona, informante sustituto, contesta un familiar, informante indirecto, proxy, proxy respondent, no puede contestar]
preguntas: ["¿Puede contestar un familiar por la persona?", "¿Qué hago si la persona elegida está enferma?", "¿Es mejor excluir a quien no puede contestar?"]
respuesta: "Un familiar contesta por alguien que no puede. Conviene aceptarlo si su error es menor que la diferencia entre quienes pueden contestar y quienes no."
formula: |
  $$\text{sesgo}=\n{1}{w}\cdot\n{2}{e}$$
  1 abajo | parte que no puede contestar
  2 abajo | en cuánto se equivoca el familiar
  lee | el resultado se desvía en la parte que no puede contestar, multiplicada por el error promedio de quien contesta por ella.
figura: respuesta-por-otro
apuesta:
  p: "El 10 % de los adultos está muy enfermo para contestar. Su familiar exagera 10 puntos la dificultad para caminar. ¿Cuánto se desvía el total?"
  o: ["1 punto", "10 puntos", "Nada, porque son pocos"]
  x: "El error del familiar entra solo en la parte de la población por la que contesta."
confunde:
  - [persona-hogar, "**\"Si la persona elegida no está, contesta su esposa y es lo mismo.\"** Es falso. Quien está ausente puede contestar otro día y se vuelve a buscar. Aquí se trata de quien no podría contestar en ninguna visita."]
---
## Notación
Una encuesta de adultos pregunta por la dificultad para caminar. Algunas personas están muy enfermas para contestar. Son datos inventados.

- $w$ | **Parte de la población que no puede contestar.** | $0.1$
- $\mu_1$ | **Porcentaje real entre quienes pueden contestar.** Se lee "mu uno". | $8\,\%$
- $\mu_2$ | **Porcentaje real entre quienes no pueden.** | $60\,\%$
- $D$ | **Diferencia entre los dos grupos,** $\mu_2-\mu_1$. | $52$ puntos
- $e$ | **Error promedio de los familiares:** lo que dicen menos lo real. | $10$ puntos
- $\mu$ | **Porcentaje real de todos.** | $13.2\,\%$

## Definición y supuestos
Hay dos caminos para quien no puede contestar: **excluirlo**, o **aceptar** que conteste otra persona.
1. Quienes pueden contestar lo hacen bien por sí mismos.
1. A cada persona que no puede le contesta un familiar.
1. La muestra es grande. Se mira solo el sesgo y no el azar.

## Teorema
### a. Excluir
El promedio de los que quedan se desvía de $\mu$ en
$$-w\,D$$
### b. Aceptar al familiar
$$w\,e$$
### c. Elección
Aceptar desvía menos que excluir solo si
:::anota
$$\n{1}{|e|}<\n{2}{|D|}$$
1 abajo | error del familiar
2 abajo | diferencia entre grupos
:::
El tamaño $w$ no decide cuál es mejor. Decide cuánto importa.

## Demostración
**El plan.** Se escribe el porcentaje real como suma de los dos grupos. Después se escribe lo que da cada camino, se resta y se comparan los dos resultados.

### 1. El porcentaje real
Cada grupo entra según su tamaño:
:::anota
$$\mu=\n{1}{(1-w)\mu_1}+\n{2}{w\mu_2}$$
1 abajo | los que pueden contestar
2 abajo | los que no
:::
:::usa promedio-grupo ficha
El promedio de todos es el promedio de los grupos, cada uno con su parte de la población.
:::
:::cuenta En la encuesta de adultos
$0.9\cdot8+0.1\cdot60=7.2+6=13.2\,\%$.
:::
### 2. Lo que queda al excluir
Si se excluye a quien no puede, solo se ve $\mu_1$. Se le resta el real:
$$\mu_1-\mu=\mu_1-(1-w)\mu_1-w\mu_2=-w(\mu_2-\mu_1)$$
**Queda probado (a).**
:::cuenta En la encuesta de adultos
$8-13.2=-5.2$, que es $-0.1\cdot52$.
:::
### 3. Lo que da aceptar
El familiar no dice $\mu_2$ sino $\mu_2+e$. Lo demás queda igual:
:::anota
$$(1-w)\mu_1+w(\mu_2+\n{1}{e})-\mu=w\,e$$
1 arriba | lo único que cambió
:::
**Queda probado (b).**
:::cuenta En la encuesta de adultos
Los familiares dicen 70 %. Sale $7.2+7=14.2\,\%$, y $14.2-13.2=0.1\cdot10$.
:::
### 4. Comparación
Aceptar desvía menos si $|w\,e|<|w\,D|$. Como $w$ es positivo y está a los dos lados, se cancela. **Queda probado (c).**
:::cuenta En la encuesta de adultos
$10<52$. Conviene aceptar: la desviación pasa de 5.2 puntos a 1.
:::

## Un ejemplo resuelto
La misma encuesta tiene otra pregunta: si la persona **se siente sola**. No poder contestar es igual de frecuente, y el familiar sabe mucho menos.

| | Caminar | Soledad |
|:--|--:|--:|
| Real, pueden contestar | 8 % | 20 % |
| Real, no pueden | 60 % | 40 % |
| Lo que dice el familiar | 70 % | 15 % |
| **Desviación al excluir** | −5.2 | −2.0 |
| **Desviación al aceptar** | +1.0 | −2.5 |

**La decisión cambia de una pregunta a otra.** Para caminar conviene el familiar. Para la soledad, no: se informa solo de quienes contestaron, y se dice.

**Qué se ha medido.** En Estados Unidos se compararon unos 7800 pares de personas mayores parecidas, una con respuesta propia y otra con la de un familiar o allegado:
- En **ver** y en **comer alimentos sólidos** casi no hubo diferencia.
- En **manejar el dinero** el allegado reportó dificultad casi cuatro veces más.

La regla que dejan esos autores: el allegado sirve para lo que se ve desde fuera y es fácil de contestar.

**También pasa con personas sanas.** En un experimento en Tanzania se sorteó quién contestaba sobre el trabajo. Cuando lo hacía otra persona del hogar, la participación laboral de los hombres salía unos 13 puntos más baja.

## Problemas
### Error de los familiares
El 15 % de una población no puede contestar. Los familiares reportan 12 puntos menos de lo real. ¿En cuántos puntos baja el resultado de toda la población?
:::respuesta 1.8
Correcto.
:::
:::si 12
Ese error afecta solo al 15 % por el que contesta otra persona.
:::
:::si 10.2
Usaste el 85 % que contesta por sí mismo. Ahí no hay error del familiar.
:::
:::pista
$0.15\cdot12$.
:::
:::solución
$$0.15\cdot12=1.8$$
:::
### Sesgo por excluir
Entre quienes pueden contestar, el 30 % necesita ayuda en casa. Entre quienes no pueden, el 70 %. Son el 20 % de la población. Si se los excluye, ¿cuántos puntos por debajo de lo real queda el resultado?
:::respuesta 8
Correcto. Lo real es 38 % y se informa 30 %.
:::
:::si 40
Esa es la diferencia entre los grupos. Falta multiplicarla por el tamaño del excluido.
:::
:::si 32
Multiplicaste por el 80 % que sí contesta.
:::
:::pista
$0.2\cdot(70-30)$.
:::
:::solución
$$0.2\cdot40=8$$
:::
### Puntos que se ganan al aceptar
El 5 % de una población no puede contestar. Difiere del resto en 30 puntos, y sus familiares se equivocan en 20. ¿Cuántos puntos menos de desviación hay al aceptar a los familiares que al excluir?
:::respuesta 0.5
Correcto. Pasa de 1.5 a 1. Con un grupo tan chico, el cambio es pequeño.
:::
:::si 10
Restaste 30 y 20 sin multiplicar por el 5 %.
:::
:::si 2.5
Sumaste las dos desviaciones. Se comparan, así que se restan.
:::
:::pista
$0.05\cdot30-0.05\cdot20$.
:::
:::solución
$$1.5-1=0.5$$
:::
### Dos porcentajes de discapacidad
En una encuesta, el 10 % de quienes contestan por sí mismos tiene una discapacidad. Cuando contesta un familiar, sale 54 %. ¿Qué se puede concluir?
:::opciones
- Que la comparación mezcla dos cosas: el error del familiar y que contestan por personas más enfermas :: Correcto. Los grupos ya eran distintos antes de preguntar.
- Que los familiares exageran 44 puntos :: Para saberlo se necesitan las dos respuestas sobre la misma persona, o sortear quién contesta.
- Que conviene descartar a los familiares :: Se perdería justamente a quienes más dificultades tienen.
:::
:::pista
¿Por quiénes contesta un familiar?
:::
:::solución
La primera. El error se mide con un sorteo de quién contesta, o preguntando a los dos en una parte de la muestra.
:::

## Cuándo no vale
- **La persona puede contestar.** Se le pregunta a ella, con intérprete, con más tiempo o en otra visita. Que alguien diga "él no entiende" no basta.
- **Opiniones y sentimientos.** Nadie más puede contestar qué piensa o si está triste.
- **Temas delicados.** Violencia, deudas o consumo no se preguntan a un familiar. Puede ser el agresor.
- **El error se conoce solo entre quienes pueden contestar.** Con los más enfermos puede ser otro.
- **Hay que comparar dos años.** Si cambia la parte que contesta un familiar, cambia el resultado sin que la gente haya cambiado.

## En R
```r
sesgos <- function(w, m1, m2, dice) c(real = (1 - w) * m1 + w * m2, excluir = -w * (m2 - m1), aceptar = w * (dice - m2))
sesgos(0.1, 8, 60, 70)       # 13.2 -5.2  1.0
sesgos(0.1, 20, 40, 15)      # 22.0 -2.0 -2.5
c(0.15 * 12, 0.2 * 40, 0.05 * 30 - 0.05 * 20)      # 1.8 8.0 0.5
```

## Para el informe
:::anota
"{1:Por el 9 % de las personas contestó un familiar}, porque la salud no les permitía hacerlo. {2:Las preguntas de opinión y de ánimo no se les hicieron}. {3:Los cuadros indican el porcentaje con respuesta propia}."
1 arriba | cuántos y por qué
2 abajo | lo que otro no puede saber
3 abajo | para que se pueda comparar
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4534114" target="_blank" rel="noreferrer">Li y otros, respuesta propia y de un allegado en Medicare</a>, abierto. De ahí sale la comparación por tema.
- <a href="https://openknowledge.worldbank.org/bitstreams/5ad25a91-dd91-52d4-b94e-9adadd0c645d/download" target="_blank" rel="noreferrer">Banco Mundial, experimento en Tanzania</a>, abierto. Se sorteó quién contestaba sobre el trabajo.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12611885/" target="_blank" rel="noreferrer">Un estudio con las preguntas del Grupo de Washington</a>, abierto. Compara 10.3 % y 54.3 %, y explica por qué no se sabe cuánto es error.

## Explícalo sin mirar
1. Qué dos caminos hay cuando alguien no puede contestar.
1. Por qué el tamaño del grupo no decide cuál es mejor.
1. En qué preguntas sirve un familiar.
1. Cómo se mide el error de los familiares.
:::modelo Por qué el tamaño del grupo no decide cuál es mejor.
Al excluir, el resultado se desvía en el tamaño del grupo por su diferencia con el resto. Al aceptar, en el mismo tamaño por el error del familiar.
- El tamaño multiplica a los dos por igual.
- Al comparar se cancela, y quedan frente a frente la diferencia y el error.
- Si el familiar se equivoca menos que esa diferencia, conviene aceptarlo.
falta | Decir para qué sirve entonces el tamaño: si el grupo es chico, cualquiera de los dos caminos desvía poco.
:::
