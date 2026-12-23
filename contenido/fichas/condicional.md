---
en: conditional probability and Bayes' theorem
simbolos: ["P(A|B)", "P(B|A)", "A ∩ B"]
alias: [probabilidad condicional, teorema de Bayes, regla de Bayes, probabilidad conjunta, probabilidad total, falso positivo, tabla cruzada, bayes]
preguntas: ["¿Porcentaje por fila o por columna?", "¿Porcentaje de quiénes?", "Mi alerta se encendió, ¿qué tan probable es que la encuesta sea mala?"]
respuesta: "Condicionar es cambiar entre quiénes divides. De los que cumplen B, ¿qué parte cumple A?"
formula: 'P(A\mid B)=\frac{P(A\cap B)}{P(B)}'
figura: tabla-condicional
ejercicios: [c03-bayes-09]
apuesta:
  p: "De los hogares del distrito 1, el 70 % gasta poco. ¿Qué parte de los hogares que gastan poco vive en el distrito 1?"
  o: [No se sabe solo con ese dato, El 70 %, El 30 %]
  x: "Son dos preguntas con el mismo numerador y otro denominador. Para la segunda te falta saber cuántos hogares gastan poco en toda la ciudad."
confunde:
  - [independencia, "Si A y B son independientes, condicionar no cambia nada. En general sí cambia."]
  - [valor-p, "El valor p es la probabilidad de los datos si no hay efecto. No es la probabilidad de que no haya efecto."]
---
## Notación
La última columna usa el pueblo de cuatro casas del capítulo 1, del que sorteas dos.
- $A,\;B$ | **Sucesos.** Algo que puede pasar o no. | $A$: sale la casa D. $B$: sale la casa A
- $A\cap B$ | **Los dos a la vez.** | salen A y D
- $B^c$ | **Que no pase $B$.** | la casa A no sale
- $P(B)$ | **La probabilidad de $B$.** | $\tfrac36=\tfrac12$
- $P(A\mid B)$ | **La probabilidad de $A$ si ya sabes que pasó $B$.** La barra se lee "dado". | $\tfrac13$

## Definición y supuestos
$$P(A\mid B)=\frac{P(A\cap B)}{P(B)}$$
Al saber que pasó $B$, los demás resultados dejan de contar. $B$ es ahora el total, y de ahí que vaya abajo. Si todos los resultados pesan igual, es una división de conteos: cuántos cumplen las dos cosas, entre cuántos cumplen $B$.

Solo se necesita una condición: $P(B)>0$. No hace falta que $B$ ocurra antes que $A$, ni que lo cause.

**Un hábito que evita casi todos los errores:** empieza la frase por el denominador. "De los hogares del distrito 1, el 70 % gasta poco." Si no puedes empezarla con "de los", todavía no sabes qué porcentaje es.
:::casas
La casa A está en 3 parejas: AB, AC y AD. D está en una de ellas.
$$P(D\mid A)=\tfrac13$$
Antes de saberlo era $\tfrac12$.
:::

## Teorema
### a. Regla del producto
$$P(A\cap B)=P(B)\,P(A\mid B)$$
### b. Probabilidad total
$$P(A)=\sum_{k}P(B_k)\,P(A\mid B_k)$$
Los $B_k$ no se pisan y entre todos cubren todo.
### c. Bayes
$$P(B\mid A)=\frac{P(A\mid B)\,P(B)}{P(A)}$$

## Demostración
### 1. Despejar
Multiplica la definición por $P(B)$. **Queda probado (a).** En palabras: la parte que cumple las dos cosas es la parte que cumple $B$, y de esa, la que además cumple $A$.
:::casas
$$P(A\text{ y }D)=\tfrac12\cdot\tfrac13=\tfrac16$$
Es una de las seis parejas.
:::
### 2. Partir por grupos
Cada resultado de $A$ está en uno y solo uno de los grupos $B_k$. Entonces las partes $A\cap B_k$ no se repiten y suman $A$:
$$P(A)=\sum_kP(A\cap B_k)=\sum_kP(B_k)\,P(A\mid B_k)$$
En la segunda igualdad se usó (a) en cada grupo. **Queda probado (b).**
:::usa sumatorias
Una suma se puede partir en grupos que no se pisen.
:::
:::casas
Los dos grupos son "sale A" y "no sale A":
$$P(D)=\tfrac12\cdot\tfrac13+\tfrac12\cdot\tfrac23=\tfrac12$$
:::
### 3. La misma casilla, contada desde dos lados
$A\cap B$ y $B\cap A$ son lo mismo. Aplica (a) en los dos sentidos:
$$P(A)\,P(B\mid A)=P(A\cap B)=P(B)\,P(A\mid B)$$
Divide entre $P(A)$. **Queda probado (c).** Bayes no agrega nada nuevo a la tabla: es la misma casilla dividida entre el otro total.
:::casas
$$P(A\mid D)=\frac{\tfrac13\cdot\tfrac12}{\tfrac12}=\tfrac13$$
:::

## Figura alerta | Mil encuestas y una alerta
Son mil encuestas inventadas. Una alerta automática marca las sospechosas. Mueve los tres mandos y mira de qué están hechas las marcadas.

## Un ejemplo resuelto
De 1000 encuestas, 40 tienen problemas serios. Tu alerta detecta el 90 % de las malas y marca por error el 10 % de las buenas. Se enciende para una encuesta. ¿Qué tan probable es que sea mala?

**Primero, la tabla con personas.** Es más segura que la fórmula.

| | Con alerta | Sin alerta | Total |
|:--|--:|--:|--:|
| Mala | 36 | 4 | 40 |
| Buena | 96 | 864 | 960 |
| **Total** | 132 | 868 | 1000 |

**Luego, el denominador.** La pregunta es sobre las que tienen alerta, así que se divide entre 132:
$$P(\text{mala}\mid\text{alerta})=\frac{36}{132}\approx0.27$$
**Con Bayes sale igual:**
$$\frac{0.9\cdot0.04}{0.9\cdot0.04+0.1\cdot0.96}=\frac{0.036}{0.132}$$
:::nota Cómo usarlo
La sospecha subió de 4 % a 27 %. Alcanza para volver a llamar. No alcanza para anular la encuesta ni para acusar al encuestador: casi tres de cada cuatro marcadas están bien.
:::

## Problemas
### Del otro lado
En La Ciudad, 262 hogares gastan menos de 16 soles: 158 viven en el distrito 1, 98 en el 2 y 6 en el 3. Cada distrito tiene 225 hogares. De los que gastan poco, ¿qué porcentaje vive en el distrito 2?
:::respuesta 37.4 0.2
Correcto: 98 de 262.
:::
:::si 43.6
Dividiste entre los 225 del distrito. Eso responde "de los del distrito 2, cuántos gastan poco".
:::
:::si 10.9
Dividiste entre los 900. Eso es la parte que cumple las dos cosas.
:::
:::pista
La frase empieza "de los que gastan poco".
:::
:::solución
$98/262\approx37.4$ %.
:::
### Quién contestó
Los jóvenes son el 40 % de la población. Contesta el 20 % de los jóvenes y el 50 % de los demás. De las respuestas que recibes, ¿qué porcentaje es de jóvenes?
:::respuesta 21.05 0.4
Correcto. Son el 40 % de la población y apenas el 21 % de tus datos. Por eso se pondera.
:::
:::si 40
Esa es su parte de la población, no la de tus respuestas.
:::
:::si 8
Ese es el porcentaje de la población que es joven y contestó. Divide entre todos los que contestaron.
:::
:::si 28.6
Trataste a los dos grupos como si fueran del mismo tamaño.
:::
:::pista
Imagina 100 personas: 40 jóvenes y 60 que no. ¿Cuántos contestan de cada grupo?
:::
:::solución
Contestan $0.2\cdot40=8$ jóvenes y $0.5\cdot60=30$ de los demás. $8/38\approx21$ %.
:::
### Una segunda alerta
Vuelve a las mil encuestas del ejemplo. Una segunda revisión tiene las mismas tasas y, dentro de las malas y dentro de las buenas, no depende de la primera. También marca la encuesta. ¿Cuál es ahora la probabilidad de que sea mala, en porcentaje?
:::respuesta 77.1 0.4
Correcto. Pero solo si de verdad no dependen: si las dos miran la duración, la segunda casi repite a la primera.
:::
:::si 27.3
Esa es la de una sola alerta. Vuelve a aplicar las tasas a las 132 marcadas.
:::
:::si 90
Esa es la parte de las malas que detecta, no la parte de las marcadas que son malas.
:::
:::pista
De las 36 malas y las 96 buenas ya marcadas, ¿cuántas marca la segunda?
:::
:::solución
$36\cdot0.9=32.4$ malas y $96\cdot0.1=9.6$ buenas. $32.4/42\approx77$ %.
:::
### ¿Cuándo da lo mismo?
Sean $P(A)$ y $P(B)$ mayores que cero. Demuestra que $P(A\mid B)=P(B\mid A)$ solo si $P(A)=P(B)$ o si $A$ y $B$ nunca ocurren juntos.
:::pista
Escribe las dos con la definición y réstalas.
:::
:::solución
$$P(A\mid B)-P(B\mid A)=P(A\cap B)\Bigl[\frac1{P(B)}-\frac1{P(A)}\Bigr]$$
Un producto es cero solo si uno de sus factores lo es: o $P(A\cap B)=0$, o $P(A)=P(B)$.
:::
### Condicional sobre condicional
Demuestra que $P(A\cap B\cap C)=P(C)\,P(B\mid C)\,P(A\mid B\cap C)$ y úsalo para hallar la probabilidad de que una muestra de tres, sacada de $N$ unidades, esté formada por tres unidades dadas.
:::pista
Aplica (a) dos veces. Después piensa en las extracciones una por una.
:::
:::solución
Con $B\cap C$ en el lugar de $B$, (a) da $P(A\cap B\cap C)=P(B\cap C)P(A\mid B\cap C)$. Se aplica otra vez a $P(B\cap C)$.

Las tres unidades pueden salir en cualquier orden. La primera extracción cae en una de ellas con probabilidad $\tfrac3N$, la segunda en una de las dos que faltan con $\tfrac2{N-1}$ y la tercera en la última con $\tfrac1{N-2}$:
$$\frac{3\cdot2\cdot1}{N(N-1)(N-2)}=\frac1{\binom N3}$$
:::

## Cuándo no vale
- **Con $P(B)=0$ no está definida.** No se puede dividir entre cero.
- **No dice qué causa qué.** Que entre los que participaron haya menos pobres no prueba que participar reduzca la pobreza. Ve [[sesgo-seleccion|sesgo de selección]].
- **Si la encuesta tiene pesos,** los conteos de la tabla son sumas de pesos y no de personas.

## En R
```r
t <- matrix(c(36, 96, 4, 864), 2,
            dimnames = list(c("mala", "buena"), c("alerta", "sin")))
prop.table(t, 1)["mala", "alerta"]   # 0.9, divide entre la fila
prop.table(t, 2)["mala", "alerta"]   # 0.2727273, entre la columna
prop.table(t)["mala", "alerta"]      # 0.036, entre todos
```

## Para el informe
"De los hogares del distrito 1, el 70 % gasta menos de 16 soles al día." Pon siempre el denominador, en la frase y en el título del cuadro.

## De vuelta a Lohr
- @lohr(A.3): probabilidad condicional.
- @lohr(8.4): la usa para describir quién contesta y quién no.

## Explícalo sin mirar
1. Por qué el mismo numerador da tres porcentajes distintos.
1. Por qué una alerta que detecta el 90 % puede equivocarse en casi tres de cada cuatro avisos.
1. Cómo sale Bayes de contar una casilla dos veces.
1. Qué frase usarías en un cuadro para que nadie lea el porcentaje al revés.
