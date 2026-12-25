---
en: conditional probability and Bayes' theorem
simbolos: ["P(A|B)", "P(B|A)", "A ∩ B"]
alias: [probabilidad condicional, teorema de Bayes, regla de Bayes, probabilidad conjunta, probabilidad total, falso positivo, tabla cruzada, bayes]
preguntas: ["¿Porcentaje por fila o por columna?", "¿Porcentaje de quiénes?", "Mi alerta se encendió, ¿qué tan probable es que la entrevista sea mala?"]
respuesta: "Condicionar es cambiar entre quiénes divides. De los que cumplen B, ¿qué parte cumple A?"
formula: |
  $$\n{1}{P(A\mid B)}=\frac{{\n{2}{P(A\cap B)}}}{\n{3}{P(B)}}$$
  1 arriba | de los que cumplen $B$, qué parte cumple $A$
  2 arriba | los que cumplen las dos cosas
  3 abajo | solo entre estos se divide
  lee | entre los que cumplen $B$, la parte que también cumple $A$.
figura: tabla-condicional
ejercicios: [c03-bayes-09]
apuesta:
  p: "De los hogares del distrito 1, el 70 % gasta poco. ¿Qué parte de los hogares que gastan poco vive en el distrito 1?"
  o: [No se sabe solo con ese dato, El 70 %, El 30 %]
  x: "Son dos preguntas con el mismo numerador y otro denominador. Para la segunda te falta saber cuántos hogares gastan poco en toda la ciudad."
confunde:
  - [valor-p, "**\"Si el 70 % de los hogares del distrito 1 gasta poco, el 70 % de los que gastan poco vive ahí.\"** Es falso. Las dos partes tienen el mismo numerador y distinto denominador. Con el valor p se comete el mismo error: es la probabilidad de los datos si no hay efecto, y se lee al revés."]
  - [independencia, "Si A y B son independientes, condicionar no cambia nada. En general sí cambia."]
---
## Notación
Tres signos nuevos, todos para decir de quiénes hablas:
:::anota
$$P(A\n{1}{\mid}B)\qquad P(A\n{2}{\cap}B)\qquad P(B^{\n{3}{c}})$$
1 arriba | se lee "dado": ya sabes que pasó $B$
2 abajo | se lee "y": pasan las dos cosas
3 arriba | $c$ de contrario: no pasó
:::

La última columna usa el pueblo de cuatro casas del capítulo 1, del que sorteas dos.
- $A,\;B$ | **Sucesos.** Algo que puede pasar o no. | $A$: sale la casa D. $B$: sale la casa A
- $A\cap B$ | **Los dos a la vez.** | salen A y D
- $B^c$ | **Que no pase $B$.** | la casa A no sale
- $P(B)$ | **La probabilidad de $B$.** | $\tfrac36=\tfrac12$
- $P(A\mid B)$ | **La probabilidad de $A$ si ya sabes que pasó $B$.** La barra se lee "dado". | $\tfrac13$
- $B_k$ | **Uno de los grupos** que se reparten todos los casos, sin repetirse. | sale A, no sale A

## Definición y supuestos
Con los hogares del distrito 1 de La Ciudad:
:::anota
$$P(\n{1}{\text{gasta poco}}\mid\n{2}{\text{distrito 1}})=\frac{\n{3}{158}}{\n{4}{225}}=0.70$$
1 arriba | lo que preguntas
2 abajo | lo que ya sabes
3 arriba | viven ahí y gastan poco
4 abajo | todos los del distrito, y nadie más
:::
Al saber que pasó $B$, los demás resultados dejan de contar. $B$ es ahora el total, y por eso va abajo.

Solo se necesita una condición: $P(B)>0$. No hace falta que $B$ ocurra antes que $A$, ni que lo cause.

**Para evitar la confusión,** empieza la frase por el denominador: "De los hogares del distrito 1, el 70 % gasta poco."
:::casas
La casa A está en 3 parejas: AB, AC y AD. D está en una de ellas.
$$P(D\mid A)=\tfrac13$$
Antes de saberlo era $\tfrac12$.
:::

## Teorema
### a. Regla del producto
:::anota
$$P(A\cap B)=\n{1}{P(B)}\,\n{2}{P(A\mid B)}$$
1 arriba | primero pasa una
2 abajo | y después, la otra, sabiendo eso
:::
### b. Probabilidad total
:::anota
$$P(A)=\n{1}{\sum_{k}}{\n{2}{P(B_k)}}\,\n{3}{P(A\mid B_k)}$$
1 abajo | suma grupo por grupo
2 arriba | el tamaño del grupo
3 abajo | qué parte de ese grupo cumple $A$
:::
Los $B_k$ no se superponen y entre todos cubren todos los casos.
### c. Teorema de Bayes
:::anota
$$P(B\mid A)=\frac{{\n{1}{P(A\mid B)\,P(B)}}}{\n{2}{P(A)}}$$
1 arriba | los que cumplen las dos cosas
2 abajo | ahora se divide entre los de $A$
:::

## Demostración
**El plan.** Las tres partes miran la misma casilla de una tabla, la de los que cumplen $A$ y $B$. A esa casilla se llega desde la fila o desde la columna. (a) la escribe de una manera, (b) suma las casillas de una misma línea y (c) iguala las dos maneras y despeja.

### 1. Despeje de la definición
Multiplica la definición por $P(B)$. **Queda probado (a).** Con el distrito 1:
:::anota
$$\n{1}{\frac{225}{900}}\cdot\n{2}{\frac{158}{225}}=\n{3}{\frac{158}{900}}$$
1 arriba | vive en el distrito 1
2 abajo | y de esos, gasta poco
3 arriba | cumple las dos cosas, entre todos los hogares
:::
:::casas
$$P(A\text{ y }D)=\tfrac12\cdot\tfrac13=\tfrac16$$
Es una de las seis parejas.
:::
### 2. División por grupos
Cada resultado de $A$ está en uno y solo uno de los grupos $B_k$. Entonces las partes $A\cap B_k$ no se repiten y suman $A$:
:::anota
$$P(A)=\sum_k\n{1}{P(A\cap B_k)}=\sum_k\n{2}{P(B_k)\,P(A\mid B_k)}$$
1 arriba | la parte de $A$ que cae en ese grupo
2 abajo | la misma parte, escrita con (a)
:::
**Queda probado (b).**
:::usa sumatorias
Una suma se puede separar en grupos que no se superpongan.
:::
:::casas
Los dos grupos son "sale A" y "no sale A":
$$P(D)=\tfrac12\cdot\tfrac13+\tfrac12\cdot\tfrac23=\tfrac12$$
:::
### 3. Dos formas de la misma casilla
$A\cap B$ y $B\cap A$ son lo mismo. Aplica (a) en los dos sentidos:
:::anota
$$\n{1}{P(A)\,P(B\mid A)}=\n{2}{P(A\cap B)}=\n{3}{P(B)\,P(A\mid B)}$$
1 arriba | empezando por $A$
2 abajo | la misma casilla
3 arriba | empezando por $B$
:::
Divide entre $P(A)$. **Queda probado (c).** En la tabla, Bayes es la misma casilla dividida entre el otro total.
:::casas
$$P(A\mid D)=\frac{\tfrac13\cdot\tfrac12}{\tfrac12}=\tfrac13$$
:::

## Figura alerta | Composición de las entrevistas marcadas
Son mil entrevistas inventadas. Una alerta automática marca las sospechosas. Mueve los tres mandos y mira de qué están hechas las marcadas.

## Un ejemplo resuelto
De 1000 entrevistas, 40 tienen problemas serios. Tu alerta detecta el 90 % de las malas y marca por error el 10 % de las buenas. Se enciende para una entrevista. ¿Qué tan probable es que sea mala?

**Primero, la tabla con personas.** Es más segura que la fórmula.

| | Con alerta | Sin alerta | Total |
|:--|--:|--:|--:|
| Mala | 36 | 4 | 40 |
| Buena | 96 | 864 | 960 |
| **Total** | 132 | 868 | 1000 |

**Luego, el denominador.** La pregunta es sobre las que tienen alerta, así que se divide entre 132:
:::anota
$$P(\text{mala}\mid\text{alerta})=\frac{{\n{1}{36}}}{\n{2}{132}}\approx0.27$$
1 arriba | malas con alerta
2 abajo | todas las que tienen alerta: 36 malas y 96 buenas
:::
**Con Bayes sale igual:**
:::anota
$$\frac{{\n{1}{0.9\cdot0.04}}}{0.9\cdot0.04+\n{2}{0.1\cdot0.96}}=\frac{0.036}{0.132}$$
1 arriba | malas que la alerta detecta
2 abajo | buenas que marca por error
:::
:::nota Uso del resultado
La sospecha subió de 4 % a 27 %. Alcanza para volver a llamar. No alcanza para anular la entrevista ni para acusar al encuestador: casi tres de cada cuatro marcadas están bien.
:::

## Problemas
### Porcentaje con el otro denominador
En La Ciudad, 262 hogares gastan menos de 16 soles: 158 viven en el distrito 1, 98 en el 2 y 6 en el 3. Cada distrito tiene 225 hogares. De los que gastan poco, ¿qué porcentaje vive en el distrito 2?
:::respuesta 37.4 0.2 %
Correcto: 98 de 262.
:::
:::si 43.6 denominador
Dividiste entre los 225 del distrito. Eso responde "de los del distrito 2, cuántos gastan poco".
:::
:::si 10.9 denominador
Dividiste entre los 900. Eso es la parte que cumple las dos cosas.
:::
:::pista
La frase empieza "de los que gastan poco".
:::
:::solución
:::anota
$$\frac{\n{1}{98}}{\n{2}{262}}\approx0.374$$
1 arriba | gastan poco y viven en el 2
2 abajo | todos los que gastan poco
:::
:::
### Jóvenes entre quienes contestan
Los jóvenes son el 40 % de la población. Contesta el 20 % de los jóvenes y el 50 % de los demás. De las respuestas que recibes, ¿qué porcentaje es de jóvenes?
:::respuesta 21.05 0.4 %
Correcto. Son el 40 % de la población y apenas el 21 % de tus datos. Por eso se pondera.
:::
:::si 40
Esa es su parte de la población, no la de tus respuestas.
:::
:::si 8 denominador
Ese es el porcentaje de la población que es joven y contestó. Divide entre todos los que contestaron.
:::
:::si 28.6 sin-pesos
Trataste a los dos grupos como si fueran del mismo tamaño.
:::
:::pista
Imagina 100 personas: 40 jóvenes y 60 que no. ¿Cuántos contestan de cada grupo?
:::
:::solución
De cada 100 personas:
:::anota
$$\frac{\n{1}{8}}{\n{2}{8+30}}\approx0.21$$
1 arriba | contesta el 20 % de 40 jóvenes
2 abajo | más la mitad de los otros 60
:::
:::
### Segunda alerta
Vuelve a las mil entrevistas del ejemplo. Una segunda revisión tiene las mismas tasas y, dentro de las malas y dentro de las buenas, no depende de la primera. También marca la entrevista. ¿Cuál es ahora la probabilidad de que sea mala, en porcentaje?
:::respuesta 77.1 0.4 %
Correcto, siempre que no dependan una de la otra. Si las dos miran la duración, la segunda casi repite a la primera.
:::
:::si 27.3
Esa es la de una sola alerta. Vuelve a aplicar las tasas a las 132 marcadas.
:::
:::si 90 denominador
Esa es la parte de las malas que detecta, no la parte de las marcadas que son malas.
:::
:::pista
De las 36 malas y las 96 buenas ya marcadas, ¿cuántas marca la segunda?
:::
:::solución
$36\cdot0.9=32.4$ malas y $96\cdot0.1=9.6$ buenas. $32.4/42\approx77$ %.
:::
### Condicionales iguales
Sean $P(A)$ y $P(B)$ mayores que cero. Demuestra que $P(A\mid B)=P(B\mid A)$ solo si $P(A)=P(B)$ o si $A$ y $B$ nunca ocurren juntos.
:::pista
Escribe las dos con la definición y réstalas.
:::
:::solución
:::anota
$$P(A\mid B)-P(B\mid A)=\n{1}{P(A\cap B)}\Bigl[\n{2}{\frac1{P(B)}-\frac1{P(A)}}\Bigr]$$
1 arriba | cero, si nunca pasan juntas
2 abajo | cero, si son igual de probables
:::
Un producto es cero solo si uno de sus factores lo es: o $P(A\cap B)=0$, o $P(A)=P(B)$.
:::
### Producto de tres condicionales
Demuestra que $P(A\cap B\cap C)=P(C)\,P(B\mid C)\,P(A\mid B\cap C)$ y úsalo para hallar la probabilidad de que una muestra de tres, sacada de $N$ unidades, esté formada por tres unidades dadas.
:::pista
Aplica (a) dos veces. Después piensa en las extracciones una por una.
:::
:::solución
Con $B\cap C$ en el lugar de $B$, (a) da $P(A\cap B\cap C)=P(B\cap C)P(A\mid B\cap C)$. Se aplica otra vez a $P(B\cap C)$.

Las tres unidades pueden salir en cualquier orden. La primera extracción cae en una de ellas con probabilidad $\tfrac3N$, la segunda en una de las dos que faltan con $\tfrac2{N-1}$ y la tercera en la última con $\tfrac1{N-2}$:
:::anota
$$\frac{{\n{1}{3\cdot2\cdot1}}}{\n{2}{N(N-1)(N-2)}}=\frac1{\binom N3}$$
1 arriba | los lugares que faltan llenar
2 abajo | las unidades que van quedando
:::
:::

## Cuándo no vale
- **Con $P(B)=0$ no está definida.** No se puede dividir entre cero.
- **No dice qué causa qué.** Que entre los que participaron haya menos pobres no prueba que participar reduzca la pobreza. Ve [[sesgo-seleccion|sesgo de selección]].
- **Para evaluar un puntaje que elige beneficiarios,** la misma cuenta da la [[clasificacion|parte de elegidos que correspondía]].
- **Si la encuesta tiene pesos,** los conteos de la tabla son sumas de pesos y no de personas.
- **Dar vuelta la condición** es el error más común con una alerta o una prueba: [[probabilidad-al-reves]].

## En R
```r
t <- matrix(c(36, 96, 4, 864), 2,
            dimnames = list(c("mala", "buena"), c("alerta", "sin")))
prop.table(t, 1)["mala", "alerta"]   # 0.9, divide entre la fila
prop.table(t, 2)["mala", "alerta"]   # 0.2727273, entre la columna
prop.table(t)["mala", "alerta"]      # 0.036, entre todos
```

## Para el informe
:::anota
"{1:De los hogares del distrito 1}, el 70 % gasta menos de 16 soles al día."
1 arriba | entre quiénes divides, dicho primero
:::

Pon siempre el denominador, en la frase y en el título del cuadro.

## De vuelta a Lohr
- @lohr(A.3): probabilidad condicional.
- @lohr(8.4): la usa para describir quién contesta y quién no.

## Explícalo sin mirar
1. Por qué el mismo numerador da tres porcentajes distintos.
1. Por qué una alerta que detecta el 90 % puede equivocarse en casi tres de cada cuatro avisos.
1. Cómo sale Bayes de contar una casilla dos veces.
1. Qué frase usarías en un cuadro para que nadie lea el porcentaje al revés.
