---
en: two-phase (double) sampling
simbolos: ["n'", f_h]
alias: [muestreo en dos fases, doble muestreo, muestreo bifásico, tamizaje, screening, filtro previo, submuestra, two-phase sampling, double sampling]
preguntas: ["¿Qué hago si no conozco los estratos?", "¿Cómo encuentro a una población poco común?", "¿Conviene hacer primero una encuesta corta?"]
respuesta: "Es sortear dos veces: primero una muestra grande con pocas preguntas baratas y luego, dentro de ella, una chica con la entrevista larga."
formula: |
  $$V(\bar y_d)=\n{1}{\frac{S^2}{n'}}+\n{2}{\frac1{n'}\sum_h W_hS_h^2\Bigl(\frac1{f_h}-1\Bigr)}$$
  1 arriba | como si todos los de la primera fase contestaran todo
  2 abajo | lo que agrega entrevistar solo a una parte
  lee | la varianza de la muestra grande, más un precio por haber hecho la entrevista larga solo a una parte $f_h$ de cada grupo.
figura: dos-fases
apuesta:
  p: "Quieres estudiar a hogares con una persona con discapacidad, uno de cada cinco. No hay lista. ¿Qué rinde más con el mismo dinero?"
  o: ["Una pregunta corta a muchos hogares y la entrevista larga a los que cumplen y a unos pocos más", "Entrevistas largas a todos los que salgan, hasta acabar el dinero", "Entrevistar solo a los que se encuentren por recomendación"]
  x: "La pregunta corta cuesta poco y dice dónde está cada grupo. Las entrevistas caras van donde más informan, y todas conservan su probabilidad."
confunde:
  - [dos-etapas, "**\"Dos fases y dos etapas son lo mismo.\"** Es falso. En dos etapas se sortean manzanas y luego viviendas: son unidades distintas. En dos fases se sortea a las mismas unidades dos veces, y la primera ronda da datos para diseñar la segunda."]
---
## Notación
En las cuatro casas gastan 2, 4, 6 y 8 soles. Una pregunta corta a las cuatro dice cuáles son "de gasto bajo", las dos primeras, y cuáles "de gasto alto". Luego se entrevista a una de cada grupo.

- $n'$ | **Cuántas unidades entran en la primera fase.** Se lee "ene prima". | $4$
- $n'_h$ | **Cuántas de ellas caen en el grupo $h$.** Se sabe recién al preguntar. | $2,\;2$
- $w_h=n'_h/n'$ | **La parte de la primera fase que es del grupo $h$.** Estima $W_h$. | $0.5,\;0.5$
- $f_h$ | **Qué parte de ese grupo pasa a la segunda fase.** La eliges tú. | $0.5$
- $\bar y_h$ | **El promedio del grupo $h$ en la segunda fase.** |
- $\bar y_d$ | **Tu estimación en dos fases.** |
- $c',\;c$ | **Costo** de la pregunta corta y de la entrevista larga. |

### Símbolos de fichas anteriores
- $W_h$ | **La parte de la población que es del grupo $h$.** | $0.5,\;0.5$
- $S^2,\;S_h^2$ | **Varianza** de toda la población y dentro del grupo $h$. | $6.67;\;2$ y $2$
- $E,\;V$ | **Esperanza y varianza** sobre todas las muestras posibles. |

## Definición y supuestos
:::anota
$$\bar y_d=\sum_h\n{1}{w_h}\,\n{2}{\bar y_h}$$
1 abajo | tamaño del grupo, visto en la muestra grande
2 arriba | promedio del grupo, visto en la chica
:::

Se supone que:
1. La primera fase es una muestra aleatoria simple de una población muy grande.
1. Dentro de cada grupo, la segunda fase es una muestra aleatoria simple de quienes entraron en la primera.
1. Las partes $f_h$ se fijan antes de ver las respuestas largas.
1. La pregunta corta puede equivocarse. Eso baja la ganancia y no trae sesgo, siempre que de **todos** los grupos pase alguien.

## Teorema
### a. Sin sesgo
:::anota
$$E(\bar y_d)=\n{1}{\bar Y}$$
1 arriba | aunque los tamaños de los grupos sean estimados
:::
### b. Varianza
:::anota
$$V(\bar y_d)=\n{1}{\frac{S^2}{n'}}+\frac1{n'}\sum_hW_hS_h^2\Bigl(\n{2}{\frac1{f_h}}-1\Bigr)$$
1 abajo | baja solo con una primera fase más grande
2 arriba | si pasan todos vale 1 y este precio desaparece
:::
### c. Partes que más convienen
Con costo $C=n'(c'+c\sum_hW_hf_h)$, la varianza es menor con
:::anota
$$f_h=\n{1}{S_h}\sqrt{\frac{\n{2}{c'/c}}{\n{3}{S^2-\sum_h W_hS_h^2}}}$$
1 arriba | más a los grupos dispares
2 arriba | si preguntar corto es barato, pasan menos
3 abajo | cuánto difieren los grupos entre sí
:::

## Demostración
**El plan.** Se mira el resultado en dos pasos: qué pasaría si todos los de la primera fase contestaran todo, y cuánto se aleja uno de eso al entrevistar solo a algunos. Los errores de los dos pasos se suman. Para el costo se multiplica varianza por dinero y se busca el mínimo.

### 1. La segunda fase acierta a la primera
Fija la muestra grande. En cada grupo, $\bar y_h$ sale de un sorteo simple, así que en promedio da el valor $\bar y'_h$ que tendría el grupo completo:
:::anota
$$E(\bar y_d\mid\text{fase 1})=\sum_hw_h\,\n{1}{\bar y'_h}=\n{2}{\bar y'}$$
1 abajo | promedio del grupo en la primera fase
2 arriba | el promedio de los $n'$, si todos contestaran
:::
Y $\bar y'$ es el promedio de una muestra simple, que en promedio da $\bar Y$. **Queda probado (a).**
:::usa promedio-grupo
La esperanza de los promedios condicionales es la esperanza total.
:::
:::cuenta En las cuatro casas
Los cuatro resultados posibles son $(2+6)/2=4$, $(2+8)/2=5$, $(4+6)/2=5$ y $(4+8)/2=6$. Su promedio es 5, el real.
:::
### 2. Las dos varianzas se suman
La varianza total es la de los promedios más el promedio de las varianzas:
:::anota
$$V(\bar y_d)=\n{1}{V(\bar y')}+E\bigl[\n{2}{V(\bar y_d\mid\text{fase 1})}\bigr]$$
1 abajo | es $S^2/n'$
2 arriba | el azar de la segunda fase
:::
:::usa entre-dentro
La variación total es la que hay entre los grupos más la que hay dentro de ellos.
:::
:::cuenta En las cuatro casas
La primera fase incluye a todas, así que aquí $V(\bar y')=0$. Los resultados 4, 5, 5 y 6 varían solo por la segunda: varianza $0.5$.
:::
### 3. El azar de la segunda fase
Del grupo $h$ pasan $f_hn'_h$ de $n'_h$. Es una muestra simple de una población finita:
:::anota
$$w_h^2S_h'^2\Bigl(\frac1{f_hn'_h}-\frac1{n'_h}\Bigr)=\frac{\n{1}{w_h}S_h'^2}{\n{2}{n'}}\Bigl(\frac1{f_h}-1\Bigr)$$
1 arriba | se usa que $w_h/n'_h=1/n'$
2 abajo | por eso todo queda entre $n'$
:::
En promedio, $w_hS_h'^2$ da $W_hS_h^2$. Se suman los grupos. **Queda probado (b).**
:::usa fpc
La varianza del promedio de $m$ unidades sorteadas entre $M$ es $S^2(1/m-1/M)$.
:::
:::cuenta En las cuatro casas
$\tfrac14\bigl[0.5\cdot2\cdot(2-1)+0.5\cdot2\cdot(2-1)\bigr]=0.5$, igual que contando los cuatro resultados.
:::
### 4. El mínimo por sol gastado
Junta en la varianza lo que no depende de $f_h$: $A=S^2-\sum W_hS_h^2$. El producto de varianza y costo no depende de $n'$:
:::anota
$$V\cdot C=\Bigl(\n{1}{A}+\sum_h\frac{W_hS_h^2}{f_h}\Bigr)\Bigl(c'+c\sum_hW_hf_h\Bigr)$$
1 abajo | la parte que no cambia
:::
Al derivar respecto de $f_h$ e igualar a cero, $f_h$ tiene que ser proporcional a $S_h$, y la constante sale de igualar $A/c'$ con el cociente de los otros dos términos. **Queda probado (c).**
:::cuenta En las cuatro casas
$A=6.67-2=4.67$. Si la entrevista cuesta 20 veces la pregunta corta, $f=\sqrt2\cdot\sqrt{0.05/4.67}=0.146$: pasaría una de cada siete.
:::

## Un ejemplo resuelto
Buscas el gasto en salud por hogar. En el 20 % vive alguien con discapacidad: gastan 80 soles en promedio, con desviación estándar 30. Los demás gastan 20, con desviación 10. La pregunta corta cuesta 4 soles y la entrevista, 60.

**Primera fase:** 2000 hogares contestan si vive alguien con discapacidad. **Segunda:** la mitad de los que sí, 200, y uno de cada diez de los demás, 160.
:::anota
$$V=\n{1}{\frac{836}{2000}}+\frac{0.2\cdot900\cdot\n{2}{1}+0.8\cdot100\cdot\n{3}{9}}{2000}=0.868$$
1 abajo | la varianza de toda la población es 836
2 arriba | pasa la mitad: $1/0.5-1$
3 abajo | pasa uno de diez: $1/0.1-1$
:::
El error estándar es 0.93 soles y el costo, $2000\cdot4+360\cdot60=29\,600$ soles.

**Con el mismo dinero y una sola fase** alcanzaría para 493 entrevistas largas: error estándar $\sqrt{836/493}=1.30$. Y solo unas 99 serían de hogares con discapacidad, contra 200.

Las partes que más convienen, según (c), son 32 y 11 %.

## Problemas
### Estimación en dos fases
En la primera fase contestan 1000 hogares: 300 tienen negocio propio y 700 no. En la segunda entrevistas a 120 con negocio, que ahorran 50 soles, y a 80 sin negocio, que ahorran 20. ¿Cuál es el ahorro promedio?
:::respuesta 29 soles
Correcto.
:::
:::si 38
Pesaste con las entrevistas largas, 120 y 80. A los de negocio los tomaste de más a propósito.
:::
:::si 35
Promediaste los dos grupos por igual. Uno es el 30 % y el otro, el 70 %.
:::
:::pista
El tamaño de cada grupo se ve en la primera fase.
:::
:::solución
:::anota
$$\n{1}{0.3}\cdot50+\n{2}{0.7}\cdot20=29$$
1 arriba | 300 de 1000
2 abajo | 700 de 1000
:::
:::
### Error estándar en dos fases
Con $n'=1000$ y $S^2=500$, dos grupos: $W=0.3$ y $0.7$, $S_h^2=200$ y $100$, $f_h=0.5$ y $0.1$. ¿Cuál es el error estándar?
:::respuesta 1.09
Correcto.
:::
:::si 0.707
Esa es solo la primera fase, como si los 1000 contestaran todo.
:::
:::si 0.831
Esa es solo la segunda. Falta el azar de la primera, $500/1000$.
:::
:::pista
Dentro del paréntesis van $1/0.5-1=1$ y $1/0.1-1=9$.
:::
:::solución
:::anota
$$\sqrt{\n{1}{0.5}+\n{2}{\frac{60\cdot1+70\cdot9}{1000}}}=\sqrt{1.19}=1.09$$
1 abajo | primera fase
2 arriba | segunda fase
:::
:::
### Quienes dijeron que no
La pregunta corta dice que el 80 % de los hogares no tiene a nadie con discapacidad. Un colega propone no entrevistar a ninguno de ellos. ¿Qué se pierde?
:::opciones
- Se deja de saber cuántos se clasificaron mal :: Correcto. Hay hogares que dicen que no y sí tienen. Una submuestra chica de los "no" los encuentra y permite corregir la cifra.
- Nada, porque ya se sabe que no cumplen :: Eso supone que la pregunta corta nunca falla.
- Precisión, y por eso hay que entrevistar a todos :: Con una parte alcanza. Entrevistar a todos quita la ventaja de las dos fases.
:::
:::pista
¿La pregunta corta puede equivocarse?
:::
:::solución
La primera.
:::
### Cuándo conviene
La pregunta corta cuesta 40 soles porque hay que ir a la casa, y la larga, 60. Los grupos se parecen bastante. ¿Conviene en dos fases?
:::opciones
- No, conviene una sola entrevista larga a cada quien :: Correcto. Ya pagaste casi todo al llegar a la puerta, y los grupos parecidos no dan ganancia.
- Sí, porque dos fases siempre dan menos varianza :: Con el mismo dinero, no siempre. Depende de los costos y de cuánto difieren los grupos.
- Sí, porque así hay más hogares en la muestra :: Hay más con la pregunta corta y menos con la larga, que es la que mide.
:::
:::pista
Mira (c): ¿qué pasa con $f_h$ si $c'/c$ es alto y los grupos se parecen?
:::
:::solución
La primera. La fórmula daría $f_h$ mayor que 1, que quiere decir "entrevista a todos".
:::

## Cuándo no vale
- **La fórmula de una muestra estratificada común da un margen demasiado chico.** Supone que $W_h$ se conoce, y aquí se estimó. Falta el primer término.
- **Si la primera fase tiene conglomerados,** el primer término lleva su [[deff|efecto de diseño]].
- **Volver por la entrevista larga** semanas después pierde gente. Conviene hacer las dos el mismo día cuando se pueda.
- **Una pregunta corta sobre algo delicado** se niega. El tamaño del grupo sale por debajo del real y la segunda fase no lo arregla del todo.

## En R
```r
W <- c(.2, .8); m <- c(80, 20); S2 <- c(900, 100); f <- c(.5, .1); n1 <- 2000
S2t <- sum(W * S2) + sum(W * (m - sum(W * m))^2)        # 836
V <- S2t / n1 + sum(W * S2 * (1 / f - 1)) / n1
c(ee = sqrt(V), una_fase = sqrt(S2t / (29600 / 60)))    # 0.93 1.30
sqrt(S2) * sqrt((4 / 60) / (S2t - sum(W * S2)))         # 0.32 0.11
# con una base: survey::twophase()
```

## Para el informe
:::anota
"Se preguntó a {1:2000 hogares si vive en ellos una persona con discapacidad} y se entrevistó a {2:200 de los que sí y a 160 de los que no, elegidos por sorteo}. Los pesos incluyen las dos fases."
1 arriba | primera fase
2 abajo | segunda, con los dos grupos
:::

## Dónde leerlo
- @lohr(8.3) usa las dos fases para la falta de respuesta. La [[segunda-visita|segunda visita]] es un caso de esta ficha.
- @lohr(14.1) la usa para poblaciones raras.
- <a href="https://online.stat.psu.edu/stat506/Lesson10.html" target="_blank" rel="noreferrer">Penn State, STAT 506, lección 10</a>, abierta y en inglés, desarrolla también el caso con una razón.

## Explícalo sin mirar
1. En qué se diferencian dos fases y dos etapas.
1. De dónde salen los pesos de cada grupo.
1. Por qué se entrevista también a algunos que dijeron que no.
1. Cuándo no conviene.
:::modelo En qué se diferencian dos fases y dos etapas.
En dos etapas primero salen manzanas y después viviendas: cada sorteo elige algo distinto. En dos fases se eligen hogares, se les pregunta algo corto y se vuelve a sortear entre esos mismos hogares.
- Las unidades son las mismas en las dos fases.
- La primera da información que se usa para diseñar la segunda.
- En etapas, la primera solo agrupa.
falta | Decir que son dos encuestas. La segunda es una parte de la primera.
:::
