---
en: hot deck imputation
simbolos: [r, "m"]
alias: [imputación, imputación por donante, hot deck, donante, dato faltante en una pregunta, no respuesta de ítem, rellenar datos, imputar ingresos, vecino más cercano, imputation]
preguntas: ["¿Qué hago si no contestaron una pregunta?", "¿Puedo rellenar los datos que faltan?", "¿Qué le pasa al margen si imputo?"]
respuesta: "Es completar una respuesta que falta con la de otra persona parecida que sí contestó. La base queda completa, y el margen que calcula el programa queda corto."
formula: |
  $$V(\bar y_I)\approx\n{1}{\frac{S^2}{r}}+\n{2}{\frac{m}{n^2}\,S^2}$$
  1 arriba | solo informan quienes contestaron
  2 abajo | el azar de elegir a los donantes
  lee | la varianza de quienes contestaron, más un poco por haber elegido donantes al azar.
figura: imputar-donante
apuesta:
  p: "De 1000 personas, 800 dicen su ingreso. Completas las 200 que faltan con donantes. ¿Cuánta información tienes sobre el ingreso promedio?"
  o: ["Un poco menos que la de 800 personas", "La de 1000 personas", "La de 900, a mitad de camino"]
  x: "Los 200 datos nuevos son copias de los que ya estaban. No agregan gente, y elegir al azar a quién copiar agrega un poco de ruido."
confunde:
  - [no-responde, "**\"Imputar es inventar datos.\"** Es falso si se marca qué está imputado y el margen lo cuenta. Tampoco borra el sesgo por sí solo. Los pesos corrigen a la persona que no contestó nada; la imputación, a quien dejó una pregunta en blanco."]
---
## Notación
De las cuatro casas, tres dicen cuánto gastan: 2, 4 y 6 soles. La cuarta no contesta. Se le copia la respuesta de una de las otras, elegida al azar.

- $n$ | **Personas en la muestra.** | $4$
- $r$ | **Cuántas contestaron la pregunta.** | $3$
- $m=n-r$ | **Cuántas la dejaron en blanco.** Cada una recibe un donante. | $1$
- $\bar y_r$ | **El promedio de quienes contestaron.** | $4$
- $s_r^2$ | **Su varianza,** dividiendo entre $r-1$. | $4$
- $\bar y_I$ | **El promedio de la base completada.** La I es de imputada. | $3.5$, $4$ o $4.5$
- $V_{\text{don}}$ | **La varianza que viene solo de elegir donantes.** |

### Símbolos de fichas anteriores
- $S^2$ | **Varianza** de la población. |
- $E,\;V$ | **Esperanza y varianza** sobre todo lo que podía salir. |
- $W_h$ | **La parte del grupo $h$.** Aquí los grupos reúnen a personas parecidas. |

## Definición y supuestos
La **imputación por donante** (*hot deck*) busca, para cada persona sin respuesta, a otra **de la misma encuesta y del mismo grupo** que sí contestó, y copia su dato.

:::anota
$$\bar y_I=\frac{\n{1}{r\,\bar y_r}+\n{2}{\sum_{j=1}^m y^*_j}}{n}$$
1 arriba | las respuestas de verdad
2 abajo | las copiadas de los donantes
:::

Se supone que:
1. Los donantes se eligen al azar, con reposición, entre quienes contestaron.
1. **Dentro de un grupo, quien no contestó se parece a quien sí.** Es el supuesto que decide todo y no se puede comprobar con la misma encuesta.
1. La muestra es aleatoria simple de una población muy grande.
1. Cada dato imputado queda marcado en la base.

## Teorema
### a. No cambia el promedio esperado
:::anota
$$E(\bar y_I\mid\text{respuestas})=\n{1}{\bar y_r}$$
1 arriba | imputar en un solo grupo no mueve nada
:::
La corrección viene de hacerlo por grupos.
### b. Varianza que agrega el donante
:::anota
$$V_{\text{don}}=\n{1}{\frac{m}{n^2}}\cdot\frac{r-1}r\,s_r^2$$
1 arriba | crece con los que faltan
:::
### c. Lo que calcula el programa
Si trata la base como completa usa $S^2/n$. La razón entre la varianza real y esa es
:::anota
$$\n{1}{\frac nr}+\n{2}{\frac mn}$$
1 arriba | faltan personas
2 abajo | y hubo que elegir donantes
:::

## Demostración
**El plan.** Se fijan las respuestas que hay y se mira qué hace el azar de los donantes: en promedio da el mismo número, con algo de variación. Esa variación se suma a la que ya traía la muestra. Al final se compara con lo que calcula un programa que no sabe que hubo copias.

### 1. Un donante, en promedio
Cada donante sale al azar entre los $r$, así que en promedio vale $\bar y_r$:
:::anota
$$E(\bar y_I)=\frac{r\bar y_r+\n{1}{m\,\bar y_r}}n=\bar y_r$$
1 arriba | cada copia, en promedio, vale eso
:::
**Queda probado (a).**
:::usa esperanza
La esperanza de una suma es la suma de las esperanzas.
:::
:::cuenta En las cuatro casas
Los tres resultados son $(12+2)/4=3.5$, $(12+4)/4=4$ y $(12+6)/4=4.5$. Promedio 4, igual que $\bar y_r$. El real es 5: quien no contestó gasta 8, y un solo grupo no lo corrige.
:::
### 2. Cuánto varía
Un donante al azar tiene varianza $\frac{r-1}rs_r^2$, porque se divide entre $r$ y no entre $r-1$. Se suman $m$ donantes independientes y se divide entre $n^2$:
:::anota
$$V_{\text{don}}=\frac1{n^2}\cdot\n{1}{m}\cdot\n{2}{\frac{r-1}rs_r^2}$$
1 abajo | uno por cada hueco
2 arriba | la varianza de un donante
:::
**Queda probado (b).**
:::usa n-1
$s^2$ divide entre $r-1$. La varianza de sacar un dato al azar de esos $r$ divide entre $r$.
:::
:::cuenta En las cuatro casas
$\tfrac1{16}\cdot1\cdot\tfrac23\cdot4=\tfrac16$. Y contando: 3.5, 4 y 4.5 se alejan $0.5$, $0$ y $0.5$ de 4; el promedio de los cuadrados es $0.5/3=\tfrac16$.
:::
### 3. Las dos fuentes se suman
La muestra de quienes contestaron varía con $S^2/r$. Los donantes agregan lo del paso 2, que en promedio es casi $mS^2/n^2$:
:::anota
$$V(\bar y_I)\approx\n{1}{\frac{S^2}r}+\n{2}{\frac{m}{n^2}S^2}$$
1 arriba | por entrevistar a pocos
2 abajo | por elegir donantes
:::
:::usa entre-dentro
La varianza total es la de los promedios más el promedio de las varianzas.
:::
:::cuenta Con 1000 personas y 800 respuestas
Con $S=600$: $360\,000/800=450$, y $200\cdot360\,000/1000^2=72$. Suman 522.
:::
### 4. Comparación con el programa
Divide entre $S^2/n$. El primer término da $n/r$ y el segundo, $m/n$. **Queda probado (c).**
:::cuenta Con 1000 personas y 800 respuestas
$1000/800+200/1000=1.45$. El programa dice $360\,000/1000=360$ y lo real es $360\cdot1.45=522$.
:::

## Un ejemplo resuelto
En una encuesta de 1000 personas, 200 no dicen su ingreso. En la ciudad contestan 500 de 600, con un promedio de 1500 soles. En el campo, 300 de 400, con 900.

**Sin hacer nada:** $(500\cdot1500+300\cdot900)/800=1275$.

**Con donantes de la misma zona:**
:::anota
$$\n{1}{0.6}\cdot1500+\n{2}{0.4}\cdot900=1260$$
1 arriba | 600 de 1000, no 500 de 800
2 abajo | el campo contestó menos y estaba de menos
:::

**El margen.** Con desviación de 600 en cada zona, el error estándar es 22.9 soles. El programa, que ve 1000 datos, dice 19.0. **Se queda corto en 17 %**, y con más preguntas en blanco se queda más corto.

Para calcularlo bien se repite la imputación en cada [[replicas|réplica]], o se imputa varias veces y se combina: es la **imputación múltiple**.

## Problemas
### Promedio imputado por grupos
De 300 mujeres contestan 200, con un promedio de 40. De 200 hombres contestan 180, con un promedio de 60. Imputas con donantes del mismo sexo. ¿Qué promedio esperas en la base completa?
:::respuesta 48
Correcto.
:::
:::si 49.5
Ese es el de quienes contestaron. Las mujeres contestaron menos y ahí cuentan de menos.
:::
:::si 50
Promediaste los dos grupos por igual. Hay 300 mujeres y 200 hombres.
:::
:::pista
Después de imputar hay 300 mujeres y 200 hombres con dato.
:::
:::solución
$$\frac{300\cdot40+200\cdot60}{500}=48$$
:::
### Error estándar real
De 500 personas contestan 400. La desviación estándar es 100 y se imputó en un solo grupo. ¿Cuál es el error estándar del promedio?
:::respuesta 5.39
Correcto.
:::
:::si 4.47
Ese lo da el programa, que cree que hay 500 respuestas.
:::
:::si 5
Ese es el de las 400 respuestas. Falta lo que agregan los donantes.
:::
:::pista
$S^2/r+mS^2/n^2$, con $m=100$.
:::
:::solución
:::anota
$$\sqrt{\frac{10\,000}{400}+\n{1}{\frac{100\cdot10\,000}{500^2}}}=\sqrt{25+4}=5.39$$
1 abajo | los donantes agregan 4
:::
:::
### Relleno con el promedio
Un colega completa todos los ingresos que faltan con el promedio de su zona. ¿Qué se daña más?
:::opciones
- La dispersión: la desigualdad y la pobreza salen mal :: Correcto. Aparece un grupo de personas con exactamente el mismo ingreso. El donante conserva la forma de los datos.
- El promedio, que queda por debajo del real :: Con el promedio de cada zona, el total sale igual que con donantes.
- Nada, y es más simple :: Se angosta la distribución y se debilitan las relaciones con otras variables.
:::
:::pista
¿Cuántas personas quedan con el mismo valor?
:::
:::solución
La primera.
:::
### Relación entre dos variables
Quieres estudiar la relación entre ingreso y años de estudio. Imputaste el ingreso con donantes de la misma zona, sin mirar los estudios. ¿Qué pasa con la correlación?
:::opciones
- Sale más débil de lo que es :: Correcto. A quien falta se le puso el ingreso de alguien de cualquier nivel de estudios. Los estudios tenían que estar entre las variables del grupo.
- Sale más fuerte de lo que es :: Copiar sin mirar los estudios mezcla, no ordena.
- No cambia, porque los donantes son datos reales :: El ingreso es real, pero de otra persona. La pareja ingreso y estudios es la que se rompe.
:::
:::pista
¿El donante tenía los mismos años de estudio que quien recibe?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Quien calla su ingreso puede ganar más o menos que sus parecidos.** Con grupos no se corrige. Se prueba qué cambiaría si ganaran, por ejemplo, 20 % más.
- **Grupos muy chicos** dejan a pocos donantes, y a uno solo lo copian diez veces. Se juntan grupos o se pone un tope.
- **Los grupos deben relacionarse con las dos cosas:** con el dato que falta y con las ganas de contestar. Si solo se relacionan con lo segundo, sube la varianza sin bajar el sesgo.
- **Con más de un tercio en blanco** el resultado depende casi todo del supuesto. A veces lo honesto es no publicar esa pregunta.

## En R
```r
n <- 1000; r <- 800; S <- 600; m <- n - r
sqrt(c(programa = S^2 / n, real = S^2 / r + m * S^2 / n^2))   # 19.0 22.8
# donante al azar dentro de cada zona, con la marca de lo imputado:
# falta <- is.na(d$ingreso)
# d$ingreso[falta] <- ave(d$ingreso, d$zona, FUN = function(x) sample(x[!is.na(x)], length(x), TRUE))[falta]
```

## Para el informe
:::anota
"El 20 % no declaró su ingreso. Se completó {1:con el dato de otra persona de la misma zona, sexo y nivel de estudios}. Los márgenes {2:incluyen el efecto de la imputación}."
1 arriba | cómo se eligió al donante
2 abajo | si no se hizo, se dice que son un mínimo
:::

## Dónde leerlo
- @lohr(8.6) compara los ajustes por falta de respuesta. La sección que le sigue en el libro trata la imputación.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3130338" target="_blank" rel="noreferrer">Andridge y Little (2010)</a>, abierto y en inglés, revisan cómo elegir donantes y calcular el margen.

## Explícalo sin mirar
1. Por qué imputar no agrega información.
1. De dónde sale la corrección del sesgo.
1. Por qué el programa se queda corto con el margen.
1. Qué se daña al rellenar con el promedio.
:::modelo Por qué imputar no agrega información.
Lo que pongo en los huecos es una copia de respuestas que ya tenía. No hablé con nadie más. La base parece de 1000 personas y sobre esa pregunta informan 800.
- Los datos imputados salen de los que ya estaban.
- La información es la de quienes contestaron.
- Elegir donantes al azar agrega variación.
falta | Decir que por eso no sirve. Sirve para usar grupos y para no perder el resto de la entrevista.
:::
