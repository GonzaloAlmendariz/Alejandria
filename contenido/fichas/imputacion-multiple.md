---
en: multiple imputation, Rubin's rules
simbolos: ["T", "\\bar U", "B", "m"]
alias: [imputación múltiple, reglas de Rubin, MICE, imputación, ecuaciones encadenadas, imputar datos]
preguntas: ["¿Cómo lleno los vacíos sin fingir que sé más de lo que sé?", "¿Cómo se juntan los resultados de varias bases imputadas?"]
respuesta: "Se llenan los vacíos varias veces con valores posibles y se juntan los resultados. Lo que cambian de una base a otra mide lo que no se sabe."
formula: |
  $$T=\n{1}{\bar U}+\n{2}{\Bigl(1+\frac1m\Bigr)}\n{3}{B}$$
  1 arriba | la varianza usual, promedio de las bases
  2 abajo | porque las bases son pocas
  3 arriba | cuánto cambia el resultado de una base a otra
  lee | la varianza total es el promedio de las varianzas, más uno más uno entre m, por la varianza entre las bases.
figura: imputacion-multiple
calculadora: imputacion-multiple
apuesta:
  p: "Falta el 30 % de los ingresos. Se llenan con el promedio de los demás. ¿Qué pasa con la desviación estándar?"
  o: ["Baja", "Queda igual", "Sube"]
  x: "Se agregan personas idénticas, todas en el centro. La variación baja y el error estándar sale demasiado chico."
confunde:
  - [faltantes, "Esa ficha dice por qué falta un dato y cuándo se puede corregir. Esta dice cómo."]
---
## Notación
Se conoce el gasto de tres casas: A 2, B 4 y C 6. El de D falta. Se llena dos veces, con 7 y con 9.
- $m$ | **Cuántas bases** completas se crean. | $2$
- $f$ | **La parte que falta.** | $1/4$
- $\hat q_k$ | **El resultado en la base $k$:** un promedio, un coeficiente. | $4.75$ y $5.25$
- $\bar q$ | **El promedio de esos resultados.** Es la estimación final. | $5$
- $U_k$ | **La varianza de $\hat q_k$,** calculada como si nada faltara. | $1.23$ y $2.23$
- $\bar U$ | **Su promedio.** | $1.73$
- $B$ | **La varianza entre los resultados** de las bases. | $0.125$
- $T$ | **La varianza total.** | $1.92$

### Símbolos de fichas anteriores
- $\text{EE}$ | **El error estándar,** la raíz de la varianza. | $1.38$
- $S^2$ | **La varianza** de los datos observados. |
- $n$ | **Los casos.** | $4$

## Definición y supuestos
Se hace en tres pasos:
1. **Llenar.** Se predice cada vacío con las demás variables y se le suma un error al azar, del tamaño que tienen los errores reales. También se sortean los coeficientes del modelo, que tampoco se conocen con exactitud. Se repite $m$ veces.
1. **Analizar** cada base por separado, igual que siempre.
1. **Juntar** los $m$ resultados.

:::anota
$$\bar q=\frac{\n{1}{\sum\hat q_k}}m,\qquad B=\frac{\n{2}{\sum(\hat q_k-\bar q)^2}}{m-1}$$
1 arriba | la estimación final es el promedio
2 arriba | cuánto se separan entre sí
:::

Se supone que:
1. **Los vacíos dependen de lo que sí se midió** ([[faltantes|azar condicionado]]).
1. El modelo que llena incluye **todas las variables del análisis, también el resultado.** Sin él, las relaciones salen demasiado débiles.

## Teorema
### a. Llenar con el promedio achica la varianza
Si falta una parte $f$ y se llena con $\bar y$:
:::anota
$$S^2_{\text{llena}}\approx\n{1}{(1-f)}\,S^2$$
1 abajo | con 30 % de vacíos, queda el 70 %
:::
### b. La varianza tiene dos partes
:::anota
$$V(q\mid\text{datos})=\n{1}{E(U)}+\n{2}{V(\hat q)}$$
1 abajo | la de siempre, por ser una muestra
2 abajo | la que viene de no saber los valores
:::
### c. Regla de Rubin
:::anota
$$T=\bar U+B+\n{1}{\frac Bm}$$
1 abajo | por usar $m$ bases y no infinitas
:::

## Demostración
**El plan.** (a) es contar: los valores llenados no suman nada a la dispersión. (b) es la varianza total, con los valores que faltan en el papel de los grupos. (c) reemplaza cada parte por su estimación y agrega el error de promediar solo $m$ bases.

### 1. Ceros en la suma
Cada caso llenado está justo en el promedio y su distancia es cero. El promedio no cambia:
:::anota
$$\frac{\sum_{\text{resp}}(y_i-\bar y)^2+\n{1}{0}}{\n{2}{n}}=\frac{\n{3}{(1-f)n}\,S^2}{n}$$
1 arriba | los llenados
2 abajo | se divide entre todos
3 arriba | los que respondieron
:::

**Queda probado (a).** Es exacto cuando $S^2$ se calcula entre el número de casos.
:::cuenta Diez casos, tres vacíos
Con varianza 100 en los siete conocidos, la suma es 700. Entre diez, 70.
:::
### 2. Varianza total
Si se conocieran los valores que faltan, el resultado tendría media $\hat q$ y varianza $U$. No se conocen: cambian de una base a otra. La varianza total junta lo de dentro y lo de entre bases. **Queda probado (b).**
:::usa promedio-grupo
La varianza total es el promedio de las varianzas dentro más la varianza de los promedios.
:::
:::casas
Dentro, 1.73 en promedio. Entre 4.75 y 5.25, 0.125.
:::
### 3. Pocas bases
$\bar U$ estima la primera parte y $B$, la segunda. Además, $\bar q$ es un promedio de solo $m$ sorteos, y ese promedio tiene su propia varianza:
:::anota
$$V(\bar q)=\n{1}{\frac Bm}$$
1 abajo | desaparece con muchas bases
:::

Se suman las tres. **Queda probado (c).**
:::usa error-estandar
La varianza de un promedio de $m$ sorteos independientes es la varianza de uno entre $m$.
:::
:::casas
$1.73+0.125+0.0625=1.92$, y el error es 1.38. Llenando una sola vez con 8 y sin decirlo, saldría 1.29.
:::

## Un ejemplo resuelto
Se estima el efecto de un programa en puntos de una prueba. Falta parte de los datos y se crean cinco bases. Los efectos son 4.2, 5.1, 4.6, 5.4 y 4.7. En todas, el error estándar es 1.0.

El efecto final es el promedio, 4.8. La varianza entre bases es $B=0.215$.
:::anota
$$T=\n{1}{1.0}+\Bigl(1+\frac15\Bigr)\cdot\n{2}{0.215}=1.258$$
1 abajo | $1.0^2$, igual en las cinco
2 abajo | lo que cambia el efecto
:::

El error es $\sqrt{1.258}=1.12$, un 12 % más que el que daría una sola base. De la varianza, $0.258/1.258=21\,\%$ viene de los vacíos.

El intervalo aproximado va de 2.6 a 7.0. Se informa ese, no el de una base elegida.

## Problemas
### Error estándar al juntar
En 20 bases imputadas, la varianza usual es 4 en promedio y la varianza entre los resultados es 1. ¿Cuál es el error estándar final?
:::respuesta 2.25
Correcto.
:::
:::si 5.05
Esa es la varianza. Falta la raíz.
:::
:::si 2
Dejaste fuera lo que cambian las bases.
:::
:::pista
$4+(1+1/20)\cdot1$.
:::
:::solución
$\sqrt{5.05}=2.25$. Con una sola base se habría informado 2.
:::
### Vacíos llenados con el promedio
Falta el 30 % de los ingresos, y la varianza de los demás es 100. Se llenan los vacíos con el promedio. ¿Cuánto queda la varianza, más o menos?
:::respuesta 70
Correcto.
:::
:::si 100
Los llenados están todos en el centro y no suman dispersión.
:::
:::si 130
Agregar casos iguales no puede separarlos más.
:::
:::pista
$(1-0.30)\cdot100$.
:::
:::solución
$0.70\cdot100=70$. Y el error estándar baja dos veces: por esa varianza menor y porque el programa cree que hay más casos.
:::
### El resultado en el modelo que llena
Para estudiar cómo se relacionan el ingreso y la nota, se imputa el ingreso con edad y zona. ¿Qué falta?
:::opciones
- La nota :: Correcto. Sin ella, los ingresos llenados no guardan relación con la nota, y la relación sale más débil que la real.
- Nada: usar la nota sería hacer trampa :: Se quiere conservar la relación que hay en los datos. Dejarla fuera la borra en los casos llenados.
- Quitar la edad, que no está en el análisis :: Las variables extra ayudan a predecir el vacío.
:::
:::pista
¿Qué relación tienen con la nota los ingresos llenados?
:::
:::solución
El modelo que llena debe tener al menos todo lo que tiene el análisis. También los pesos, los estratos y los conglomerados de la encuesta.
:::
### Una sola base imputada
Una base pública trae el ingreso ya imputado, una sola vez y con un donante al azar. ¿Qué problema queda al calcular un intervalo?
:::opciones
- Sale demasiado angosto, porque los valores llenados se tratan como observados :: Correcto. El centro puede estar bien. La parte $B$ no aparece.
- El promedio queda sesgado sin remedio :: Con un buen donante, el promedio puede estar bien.
- Ninguno, porque se usó un donante al azar :: El azar conserva la forma de la distribución. No dice cuánto cambiaría con otro donante.
:::
:::pista
¿Qué término de $T$ no se puede calcular con una sola base?
:::
:::solución
Sin una segunda base no hay $B$. Si la ficha técnica dice qué parte se imputó, se avisa que el error es un mínimo.
:::
### El valor de muchas bases
Demuestra que, sin vacíos, la regla de Rubin da el error usual. ¿Y cuánto se gana al pasar de 20 a infinitas bases, si $B$ es la cuarta parte de $\bar U$?
:::pista
Sin vacíos, todas las bases son iguales.
:::
:::solución
Sin vacíos, los $\hat q_k$ son idénticos, $B=0$ y $T=\bar U$.

Con $B=\bar U/4$: con 20 bases, $T=\bar U(1+1.05/4)=1.2625\,\bar U$. Con infinitas, $1.25\,\bar U$. El error solo baja 0.5 %. Más bases sirven sobre todo para que otra persona obtenga casi el mismo número.
:::

## Cuándo no vale
- **Si el vacío depende del propio valor.** Se prueba qué pasa al sumar o restar algo a los valores llenados.
- **Si falta casi todo de una variable.** Funciona, y el resultado depende del modelo más que de los datos.
- **Para llenar el resultado que nadie tiene,** como el del grupo que no fue visitado en el final. Es una predicción, no un dato.
- **Con conglomerados,** el modelo que llena debe incluirlos. Si no, borra el parecido entre vecinos.

Una guía para $m$: tantas bases como el porcentaje de filas incompletas. Con 30 % de filas incompletas, 30 bases.

## En R
```r
q <- c(4.2, 5.1, 4.6, 5.4, 4.7); U <- rep(1, 5); m <- 5
Tot <- mean(U) + (1 + 1/m) * var(q)
c(mean(q), sqrt(Tot))                                # 4.80 1.12
# con el paquete mice
imp <- mice::mice(airquality[, 1:4], m = 20, seed = 1, printFlag = FALSE)
round(summary(mice::pool(with(imp, lm(Ozone ~ Temp))))$std.error[2], 2)   # entre 0.2 y 0.3
```

## Para el informe
"El 22 % de los casos tenía algún dato faltante. Se usaron 25 bases imputadas, con todas las variables del análisis, y los resultados se juntaron con las reglas de Rubin. Con casos completos, el efecto fue parecido: 4.5 en lugar de 4.8."

## Dónde leerlo
<a href="https://stefvanbuuren.name/fimd/sec-whyandwhen.html" target="_blank" rel="noreferrer">Flexible Imputation of Missing Data</a>, de Stef van Buuren, capítulo 2, en inglés: por qué se llena varias veces y cuántas bases hacen falta.

## Explícalo sin mirar
1. Por qué llenar con el promedio está mal.
1. Por qué se llena varias veces.
1. Qué mide $B$.
1. Por qué el modelo que llena incluye el resultado.
:::modelo Por qué se llena varias veces.
Si lleno un vacío una sola vez, el programa lo trata como un dato observado y me da un error demasiado chico. Yo no sé ese valor: tengo una idea de entre qué números puede estar. Al llenarlo varias veces con valores posibles, el resultado cambia un poco de una base a otra. Ese cambio es justo lo que no sé por culpa del vacío, y se suma al error de siempre.
- Un valor llenado no es un dato observado.
- Se sortean valores posibles, no el mejor.
- Lo que cambia entre bases se suma al error.
falta | Decir que se elige la base que da el mejor resultado.
:::
