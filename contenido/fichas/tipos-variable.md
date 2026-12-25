---
en: levels of measurement
simbolos: []
alias: [escala de medición, variable nominal, variable ordinal, variable de intervalo, variable de razón, variable continua, variable discreta, variable categórica, variable binaria, variable cuantitativa, variable cualitativa]
preguntas: ["¿Puedo promediar esta pregunta?", "¿Qué estadístico corresponde a cada variable?"]
respuesta: "El tipo de variable dice qué operaciones tienen sentido con sus valores: contar, ordenar, restar o dividir. De ahí sale qué resumen y qué prueba corresponden."
formula: |
  $$\n{1}{\frac{1+0+1+1+0}{5}}=\n{2}{0.6}$$
  1 arriba | sí vale 1 y no vale 0
  2 abajo | el promedio es la parte de síes: 60 %
  lee | el promedio de una variable de ceros y unos es la proporción de unos.
figura: tipos-variable
confunde:
  - [likert, "**\"Si la respuesta está codificada con números, se puede promediar.\"** Es falso. El código es una etiqueta. Un promedio de 2.7 entre costa (1), sierra (2) y selva (3) no describe ninguna región. Con una escala de acuerdo hay orden, y promediarla agrega un supuesto que esa ficha examina."]
  - [ji, "Esa prueba compara variables de categorías. Esta ficha dice cómo reconocerlas."]
---
## La idea
Una base guarda casi todo como números. Que se puedan sumar no quiere decir que la suma signifique algo. Lo decide lo que se midió:

| Tipo | Ejemplo | Qué se puede decir | Resumen |
|:--|:--|:--|:--|
| **Nominal** | región, lengua materna | es igual o distinto | porcentajes, moda |
| **Ordinal** | nivel educativo, acuerdo de 1 a 5 | es mayor o menor | porcentajes, mediana |
| **De intervalo** | año de nacimiento, temperatura en °C | cuánto hay de diferencia | media, desviación estándar |
| **De razón** | ingreso, edad, número de hijos | cuántas veces más | todos los anteriores y cocientes |

Cada tipo permite lo que permiten los de arriba y algo más.

Lo que separa las dos últimas filas es el cero. Un ingreso de cero es no tener ingreso, y por eso 2000 soles son el doble de 1000. El cero de la temperatura en grados Celsius es una convención: 20 °C no son el doble de calor que 10 °C.

Hay un caso que conviene recordar. Una variable **binaria**, codificada con 0 y 1, se puede promediar, y su media es una proporción. Por eso casi toda la teoría de esta app sirve igual para promedios y para porcentajes.

Aparte está la diferencia entre **discreta**, que se cuenta (hijos), y **continua**, que se mide (peso). Importa al elegir una [[altura-prob|distribución]] y al dibujar.

## Un ejemplo resuelto
Una encuesta guarda cinco preguntas. Antes de analizarla se escribe qué resumen lleva cada una:

| Pregunta | Tipo | En el informe |
|:--|:--|:--|
| Distrito (código de 1 a 43) | nominal | porcentaje por distrito |
| Satisfacción (1 nada, 4 mucho) | ordinal | porcentaje de 3 y 4 |
| Tiene agua en casa (0 no, 1 sí) | binaria | porcentaje de sí |
| Año en que llegó al barrio | de intervalo | mediana, o años de residencia |
| Gasto en transporte | de razón | media y mediana |

El año de llegada se convierte en una variable de razón al restarlo del año de la encuesta: 10 años de residencia sí son el doble de 5.

## Problemas
### Promedio de una pregunta de sí o no
En una pregunta con sí = 1 y no = 0 respondieron 200 personas. La suma de la columna es 130. ¿Qué porcentaje dijo que sí?
:::respuesta 65 %
Correcto.
:::
:::si 35
Ese es el porcentaje que dijo que no.
:::
:::pista
La suma de unos y ceros cuenta los unos.
:::
:::solución
Hay 130 unos entre 200 personas: $130/200=0.65$, el 65 %.
:::
### Código de región
Un cuadro automático informa: "Región, media 2.41, desviación estándar 0.83". ¿Qué se hace con esa fila?
:::opciones
- Reemplazarla por el porcentaje de cada región :: Correcto. Los códigos son etiquetas. Con otra numeración, la media sería otra.
- Informarla con la mediana, por si hay valores extremos :: La mediana pide orden, y las regiones no lo tienen.
- Dejarla, porque describe la región típica :: No hay una región 2.41.
:::
:::pista
¿Qué pasaría con la media si se cambiara el código de dos regiones?
:::
:::solución
Los códigos son arbitrarios, así que la media también lo es. Una variable nominal se describe con porcentajes.
:::
### Escala del uno al cinco
Un informe dice que el distrito A, con media 4.0 en satisfacción, está "el doble de satisfecho" que el B, con media 2.0. ¿Cuál es el problema?
:::opciones
- La escala empieza en 1 y su cero no existe, así que un cociente no significa nada :: Correcto. Con las mismas respuestas en una escala de 0 a 4, las medias serían 3.0 y 1.0, y el cociente sería 3.
- Faltan los errores estándar :: También hacen falta, pero no arreglan la frase.
- Ninguno, 4 es el doble de 2 :: Lo es como número. Como satisfacción, depende de dónde empiece la escala.
:::
:::pista
Resta 1 a todas las respuestas y vuelve a dividir.
:::
:::solución
Al correr la escala un punto, las medias pasan de 4 y 2 a 3 y 1. El cociente cambia de 2 a 3 sin que nadie haya cambiado de opinión. La diferencia entre las dos medias sí se conserva: 2 puntos.
:::

## Cuándo no vale
- **La clasificación orienta, no prohíbe.** Promediar una escala de acuerdo es común y a veces útil. Se declara como supuesto y se muestra también la distribución: [[likert|escalas de tipo Likert]].
- **El mismo dato cambia de tipo según cómo se preguntó.** La edad en años es de razón y la edad en tramos es ordinal. Conviene preguntar lo más detallado que se responda bien, porque después se puede agrupar y no al revés.
- **Los códigos de no respuesta no son valores.** Un 88 o un 99 en una columna numérica infla la media. Se declaran como faltantes antes de calcular.

## En R
```r
base <- data.frame(region = c(1, 3, 2, 2, 1), satisf = c(4, 2, 3, 99, 4), agua = c(1, 0, 1, 1, 0))
base$region <- factor(base$region, 1:3, c("costa", "sierra", "selva"))
base$satisf[base$satisf == 99] <- NA
base$satisf <- factor(base$satisf, 1:4, ordered = TRUE)
prop.table(table(base$region))    # 0.4 0.4 0.2
mean(base$agua)                   # 0.6
```

## Para el informe
"El 65 % de los hogares tiene agua en casa (n = 200)." En una variable nominal u ordinal van los porcentajes de todas las categorías, en el orden del cuestionario.

## Dónde leerlo
<a href="https://openintro-ims.netlify.app/data-hello" target="_blank" rel="noreferrer">Introduction to Modern Statistics</a>, capítulo 1, en inglés y gratuito, para los tipos de variable.
