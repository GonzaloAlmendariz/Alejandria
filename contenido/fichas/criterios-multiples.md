---
en: multi-criteria decision analysis, swing weighting
simbolos: ["w_j", "v_j", V]
alias: [decisión con varios criterios, análisis multicriterio, matriz de decisión, matriz de priorización, puntaje ponderado, pesos por recorrido, multi-criteria decision analysis, MCDA, swing weighting]
preguntas: ["¿Cómo elijo entre opciones que ganan en cosas distintas?", "¿Cómo pongo los pesos en una matriz de priorización?", "¿Mi elección cambia si muevo los pesos?"]
respuesta: "Se califica cada criterio de 0 a 100 y se promedia con pesos. El peso dice cuánto importa pasar de la peor opción a la mejor."
formula: |
  $$V=\sum_j\n{1}{w_j}\,\n{2}{v_j}$$
  1 abajo | cuánto importa pasar de lo peor a lo mejor
  2 arriba | la nota de la opción, de 0 a 100
  lee | el valor de una opción es la suma, criterio por criterio, del peso por la nota.
figura: criterios-multiples
apuesta:
  p: "Tres programas cuestan casi lo mismo: entre 98 y 100 mil soles. ¿Cuánto peso merece el costo al compararlos?"
  o: [Casi ninguno, Mucho, porque el dinero siempre importa, El mismo que los demás criterios]
  x: "El costo es importante en general. Entre estas tres opciones casi no cambia, así que no ayuda a decidir."
confunde:
  - [puntajes, "**\"El peso dice qué criterio es más importante.\"** Es falso así dicho. Dice cuánto importa la diferencia entre la peor y la mejor opción de la lista. Un criterio muy importante en el que todas empatan debe pesar poco."]
  - [costo-beneficio, "El costo-beneficio usa precios para sumar cosas distintas. Aquí se usan pesos que alguien decide, y hay que decir quién."]
---
## Notación
Una municipalidad elige entre programas. Mira a cuántos alumnos llega cada uno y cuánto mejora la lectura.
:::anota
$$v=100\cdot\frac{\n{1}{x}-\n{2}{x_{\text{peor}}}}{\n{3}{x_{\text{mejor}}-x_{\text{peor}}}}$$
1 arriba | lo que logra la opción
2 arriba | lo que logra la peor
3 abajo | el recorrido
:::

- $x$ | **El dato de una opción en un criterio,** en su unidad: alumnos, puntos. |
- $v_j$ | **La nota en el criterio $j$,** de 0 a 100. |
- $w_j$ | **El peso del criterio $j$.** Todos suman 1. |
- $V$ | **El valor total de una opción.** |
- $D$ | **El recorrido de un criterio:** la mejor opción menos la peor. |

## Definición y supuestos
El valor es un promedio con pesos:
:::anota
$$V=\n{1}{w_1v_1}+\n{2}{w_2v_2}+\dots$$
1 abajo | lo que aporta el primer criterio
2 arriba | lo que aporta el segundo
:::

1. En cada criterio, más nota es mejor. Si menos es mejor, se invierte la escala.
1. Subir de 0 a 50 vale lo mismo que subir de 50 a 100.
1. **Los criterios no dependen uno del otro.** Lo que vale mejorar la lectura es igual con muchos alumnos que con pocos. Si alguien responde "depende", este supuesto falla.
1. Los pesos son positivos y suman 1.

## Teorema
### a. Lo que vale una unidad
Una unidad más en el criterio $j$ suma al valor
:::anota
$$\frac{100\,w_j}{\n{1}{D_j}}$$
1 abajo | con más recorrido, cada unidad pesa menos
:::
### b. Una opción superada
Si $B$ es igual o mejor que $C$ en todo, y mejor en algo, $C$ nunca gana con ningún peso positivo.
### c. El peso que empata
Con dos criterios, si $A$ gana en el primero por $a$ puntos y $B$ en el segundo por $b$, empatan con
:::anota
$$w_1^*=\frac{\n{1}{b}}{a+b}$$
1 arriba | la ventaja de $B$ en el otro criterio
:::
Con un peso mayor gana $A$.

## Demostración
**El plan.** La nota es una regla de tres, así que cada unidad del dato vale siempre lo mismo. Con eso, comparar dos opciones es sumar ventajas multiplicadas por pesos.

### 1. Una unidad más
Si $x$ sube 1, la nota sube $100/D_j$, y el valor, eso por el peso:
:::anota
$$\n{1}{w_j}\cdot\n{2}{\frac{100}{D_j}}$$
1 abajo | el peso del criterio
2 arriba | lo que sube la nota
:::
**Queda probado (a).** Agregar una opción muy mala agranda $D_j$ y abarata cada unidad, aunque nadie haya tocado los pesos.
:::cuenta Alumnos atendidos
Las opciones van de 200 a 900 alumnos y el peso es 0.5. Cada alumno más vale $0.5\cdot100/700=0.071$ puntos.
:::
### 2. Una opción superada
Se restan los valores de $B$ y $C$:
:::anota
$$V_B-V_C=\sum_jw_j\,\n{1}{(v_{Bj}-v_{Cj})}$$
1 arriba | ninguna es negativa y al menos una es positiva
:::
Con pesos positivos, la suma es positiva. **Queda probado (b).**
:::cuenta Becas y transporte
Becas tiene notas 40 y 90. Transporte, 30 y 60. Con cualquier peso, $10w_1+30w_2>0$.
:::
### 3. El peso que empata
La ventaja de $A$ es $w_1a$ y la de $B$, $(1-w_1)b$. Se igualan:
:::anota
$$w_1a=\n{1}{(1-w_1)}\,b\;\Rightarrow\;w_1(a+b)=b$$
1 arriba | el peso del segundo criterio
:::
Se despeja. **Queda probado (c).**
:::cuenta Tutoría y becas
Tutoría gana en alumnos por $100-40=60$ y becas gana en lectura por $90-20=70$. $w_1^*=70/130=0.54$.
:::

## Un ejemplo resuelto
Notas ya en escala de 0 a 100, con datos inventados:

| Programa | Alumnos | Lectura | Con 0.5 y 0.5 | Con 0.6 y 0.4 |
|:--|--:|--:|--:|--:|
| Tutoría | 100 | 20 | 60 | **68** |
| Becas | 40 | 90 | **65** | 60 |
| Transporte | 30 | 60 | 45 | 42 |

Transporte se descarta sin discutir pesos: becas lo supera en las dos columnas. Entre las otras dos, el orden cambia cuando el peso de los alumnos pasa de 0.54.

**Cómo se piden los pesos.** No se pregunta "¿qué es más importante?". Se pregunta: "Todas las opciones están en lo peor de todo. Si pudieras llevar un solo criterio de lo peor a lo mejor, ¿cuál sería?". A ese se le pone 100, y los demás se comparan con él. Si alumnos recibe 100 y lectura 80, los pesos son $100/180=0.56$ y $0.44$. En inglés se llama *swing weighting*.

Con 0.56 gana tutoría, muy cerca del empate. El informe no debe decir "la mejor opción es tutoría", sino que depende de un peso que está casi en el límite.

## Problemas
### Valor de una opción
Los pesos son 0.5, 0.3 y 0.2. Una opción tiene notas 60, 80 y 100. ¿Cuál es su valor?
:::respuesta 74
Correcto.
:::
:::si 80
Ese es el promedio simple. Falta usar los pesos.
:::
:::si 86
Usaste los pesos en orden inverso. Las notas y los pesos van en el mismo orden.
:::
:::pista
$0.5\cdot60+0.3\cdot80+0.2\cdot100$.
:::
:::solución
$30+24+20=74$.
:::
### Peso que cambia la decisión
$A$ supera a $B$ por 30 puntos en cobertura y $B$ supera a $A$ por 20 en calidad. ¿Con qué peso de la cobertura empatan?
:::respuesta 0.4
Correcto. Con 0.5 gana $A$.
:::
:::si 0.6
Ese es el peso de la calidad en el empate.
:::
:::si 0.6667
Dividiste una ventaja entre la otra. Se divide entre la suma.
:::
:::pista
$30w=20(1-w)$.
:::
:::solución
$20/(30+20)=0.4$.
:::
### Pesos por recorrido
Al pasar de lo peor a lo mejor, cobertura recibe 100, calidad 60 y plazo 40. ¿Cuál es el peso de la calidad?
:::respuesta 0.3
Correcto.
:::
:::si 0.6
Falta dividir entre la suma de los tres.
:::
:::si 0.3333
Eso sería si los tres pesaran igual.
:::
:::pista
Entre la suma: $100+60+40$.
:::
:::solución
$60/200=0.3$.
:::
### Una opción de relleno
Alguien agrega a la lista un programa que llega a solo 10 alumnos, y el orden de los dos primeros cambia. ¿Por qué?
:::opciones
- Porque estiró la escala de alumnos y cada alumno pasó a valer menos :: Correcto. Los pesos no cambiaron en el papel, pero sí lo que significan.
- Porque el nuevo programa es mejor que los otros :: Llega a menos alumnos que todos. Cambió la escala.
- Porque hay más opciones entre las que repartir los pesos :: Los pesos se reparten entre criterios, no entre opciones.
:::
:::pista
Mira qué le pasa al recorrido $D$.
:::
:::solución
La primera. Se evita fijando la escala antes, con límites que tengan sentido por sí mismos, o volviendo a preguntar los pesos si cambia la lista.
:::
### Mostrar que la decisión es firme
Explica cómo le mostrarías a un comité que la opción elegida no depende de un peso discutible.
:::pista
Busca el peso con el que se cambiaría de opción.
:::
:::solución
Se calcula, para cada criterio, el peso que haría empatar a la primera con la segunda, repartiendo el resto igual que antes. Si el peso elegido es 0.3 y el empate está en 0.7, la decisión es firme en ese criterio. Si está en 0.35, se dice que está abierta y se discute solo ese peso. También se quitan las opciones superadas, que nadie tiene que defender.
:::

## Cuándo no vale
- **El valor no tiene cero.** Una opción con 80 no es el doble de buena que una con 40. Solo cuentan las diferencias.
- **El costo va aparte.** Se compara el valor con lo que cuesta, y así se ve cuánto se paga por cada mejora.
- **No quita la política.** Los pesos son una decisión de alguien. El método la hace visible.
- **Contar dos veces lo mismo.** Si dos criterios miden casi lo mismo, ese tema pesa el doble sin que nadie lo decidiera.
- **Quien decide no quiere fijar pesos.** Se le muestra qué cede con cada opción: [[varios-objetivos]].

## En R
```r
notas <- rbind(tutoria = c(100, 20), becas = c(40, 90), transporte = c(30, 60))
sapply(c(0.4, 0.5, 0.6), \(w) notas %*% c(w, 1 - w))
(90 - 20) / ((100 - 40) + (90 - 20))      # peso que empata a las dos primeras
```

## Para el informe
:::anota
"Con {1:los pesos que acordó el comité}, tutoría obtiene 64 puntos y becas 62. {2:Si el peso de los alumnos bajara de 0.56 a menos de 0.54, ganaría becas}. Transporte queda descartado con cualquier peso."
1 arriba | quién los puso
2 abajo | qué tan firme es
:::

## Dónde leerlo
- Gobierno británico, <a href="https://analysisfunction.civilservice.gov.uk/policy-store/an-introductory-guide-to-mcda" target="_blank" rel="noreferrer">Guía de decisión con varios criterios</a>, en inglés. Explica las escalas, los pesos por recorrido y qué revisar al final. Recomienda no meter el costo entre los criterios.

## Explícalo sin mirar
1. Por qué un criterio importante puede merecer un peso bajo.
1. Qué opción se descarta sin discutir pesos.
1. Cómo se pregunta por un peso.
1. Cómo se sabe si la decisión es firme.
