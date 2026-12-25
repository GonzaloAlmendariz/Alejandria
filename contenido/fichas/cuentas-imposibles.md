---
en: GRIM test, granularity of means
simbolos: ["m", "k"]
alias: [prueba GRIM, GRIM test, promedio imposible, porcentaje imposible, detectar errores en un informe, revisar cifras de un informe, cifras inventadas en un informe]
preguntas: ["¿Puede existir este promedio con 25 personas?", "¿Cómo reviso un informe sin tener la base?"]
respuesta: "Si las respuestas son números enteros, el promedio solo puede tomar ciertos valores. Con pocas personas, muchas cifras publicadas son imposibles, y se nota con una división."
formula: |
  $$\frac{\n{1}{81}}{\n{2}{25}}=3.24\qquad\frac{\n{3}{82}}{25}=3.28$$
  1 arriba | una suma posible de puntos
  2 abajo | personas
  3 arriba | la suma siguiente: no hay nada en medio
  lee | ochenta y uno entre veinticinco, tres punto veinticuatro; ochenta y dos, tres punto veintiocho.
figura: cuentas-imposibles
calculadora: cuentas-imposibles
apuesta:
  p: "Un informe dice que 25 docentes, con notas de 1 a 5, dieron un promedio de 3.27. ¿Puede ser?"
  o: ["No, ese promedio no existe con 25", "Sí, está entre 1 y 5", "Sí, si hubo notas con decimales redondeadas"]
  x: "Con 25 notas enteras, los promedios saltan de 0.04 en 0.04."
confunde:
  - [inventadas, "Busca entrevistas falsas dentro de la base. Aquí no hace falta la base, solo el informe."]
  - [redondeo-total, "**\"Si no cuadra, es por el redondeo.\"** El redondeo ya está en la cuenta. Lo que se busca es una cifra que ni redondeando sale."]
---
## Notación
Un informe dice: "Los 25 docentes calificaron el taller de 1 a 5, con notas enteras. El promedio fue 3.27". Es un caso inventado.

- $n$ | **Cuántas personas respondieron.** | $25$
- $m$ | **El promedio publicado,** con dos decimales. | $3.27$
- $k$ | **La suma de todas las notas:** un número entero. | $81$ u $82$

## Definición y supuestos
Un promedio es **posible** si hay un entero $k$ para el que $k/n$, redondeado a dos decimales, da $m$.

Se supone que:
1. Cada respuesta es un número entero.
1. Todas las personas del grupo respondieron esa pregunta.
1. Es un promedio simple, sin pesos.
1. Se redondeó de la manera usual.

Los porcentajes también son promedios, de unos y ceros. Para ellos vale lo mismo.

## Teorema
### a. Dónde buscar
Si $m$ es posible, sale con uno de los dos enteros vecinos de $n\,m$.
### b. Cuántas terminaciones existen
Con $n$ hasta 100, solo $n$ de las 100 terminaciones de dos decimales son posibles.
### c. Cuánto detecta
Una cifra con la terminación puesta al azar resulta imposible con probabilidad
:::anota
$$1-\n{1}{\frac{n}{100}}$$
1 abajo | terminaciones que sí existen
:::

## Demostración
**El plan.** Los promedios posibles están separados por $1/n$. (a) usa que redondear mueve muy poco. (b) cuenta cuántos caben entre un entero y el siguiente.

### 1. Los vecinos
Redondear a dos decimales mueve una cifra 0.005 como máximo. Entonces $k/n$ está a no más de 0.005 de $m$, y $k$ está a no más de $0.005\,n$ de $n\,m$. Con $n$ hasta 100 eso es medio punto, y solo alcanza a los enteros vecinos. Con $n$ mayor, si un entero sirve, el más cercano a $n\,m$ también sirve. **Queda probado (a).**
:::casas
$25\cdot3.27=81.75$. Los vecinos son 81 y 82, que dan 3.24 y 3.28. Ninguno es 3.27.
:::
### 2. Contar terminaciones
Entre 3 y 4 hay $n$ promedios posibles: $3,\;3+\frac1n,\;3+\frac2n$ y así, hasta antes de 4. Si $n$ es menor que 100, dos vecinos están a más de 0.01 y no pueden redondearse a lo mismo. Con $n=100$ son justo las 100 terminaciones. **Queda probado (b).**
:::casas
Con 25 docentes, las terminaciones son 0.00, 0.04, 0.08 y así, hasta 0.96: son 25.
:::
### 3. Al azar
De 100 terminaciones, $n$ existen. Una elegida al azar no existe con probabilidad $(100-n)/100$. **Queda probado (c).**
:::casas
Con 25 docentes se detectan 3 de cada 4 cifras puestas al azar.
:::

## Un ejemplo resuelto
Un proveedor entrega esta tabla sobre un taller con notas enteras de 1 a 5. Los datos son inventados.

| Grupo | Personas | Promedio | Vecinos posibles | ¿Existe? |
|:--|--:|--:|:--|:--|
| Directores | 12 | 4.25 | $51/12=4.25$ | Sí |
| Docentes | 25 | 3.27 | 3.24 y 3.28 | **No** |
| Padres | 40 | 3.90 | $156/40=3.90$ | Sí |

:::anota
$$25\cdot3.27=\n{1}{81.75}$$
1 arriba | la suma tendría que ser un entero
:::

**No prueba que alguien inventó.** Tal vez respondieron 22 y no 25: $72/22=3.27$. O alguien copió mal. Lo que prueba es que el promedio y el número de personas no pueden ser ciertos a la vez. Se pregunta, con la cuenta adjunta.

En 71 artículos de psicología que se pudieron revisar así, la mitad tenía al menos un promedio imposible. La mayoría de las causas encontradas fueron descuidos: tamaños de grupo mal escritos, errores al copiar, una fórmula mal puesta.

## Problemas
### El promedio más cercano
Dieciséis personas dieron notas enteras. El informe dice 3.30, y no puede ser. ¿Cuál es el promedio posible más cercano, con dos decimales?
:::respuesta 3.31 0.001
Correcto.
:::
:::si 3.25
Ese es el otro vecino, $52/16$. Está más lejos de 3.30.
:::
:::si 3.3
Ese es el del informe. Haría falta una suma de 52.8 puntos.
:::
:::pista
$16\cdot3.30=52.8$. Prueba con 53.
:::
:::solución
$53/16=3.3125$, que se escribe 3.31.
:::
### Cuánto se detecta
Con 20 personas y notas enteras, ¿qué porcentaje de las cifras con dos decimales puestos al azar resulta imposible?
:::respuesta 80 %
Correcto.
:::
:::si 20
Esas son las que existen.
:::
:::pista
Parte (c).
:::
:::solución
$1-20/100=80\,\%$.
:::
### Una escala de varias preguntas
Doce personas contestan 5 preguntas con notas enteras. Se publica el promedio de todas las respuestas, con dos decimales. ¿Cuántas de las 100 terminaciones son posibles?
:::respuesta 60
Correcto.
:::
:::si 12
Se promedian todas las respuestas, no a las 12 personas. Cada una dio 5.
:::
:::si 17
Se multiplican personas por preguntas.
:::
:::pista
¿Cuántas notas enteras se suman?
:::
:::solución
Se suman $12\cdot5=60$ notas, así que hay 60 terminaciones. Con 20 preguntas ya no se detectaría nada.
:::
### Un porcentaje
En un grupo focal de 8 personas, "el 60 % prefiere la opción A". ¿Qué dices?
:::opciones
- No puede ser: con 8 personas sale 62.5 % o 50 % :: Correcto. Además, con 8 personas se dice "5 de 8".
- Está bien, es más de la mitad :: Ninguna cantidad de personas entre 8 da 60 %.
- Está bien, redondearon 62.5 :: Redondeado sería 63 o 62. Si se redondea a decenas, hay que decirlo.
:::
:::pista
¿Cuánto es $5/8$? ¿Y $4/8$?
:::
:::solución
Con 8 personas, los porcentajes van de 12.5 en 12.5. El 60 % exigiría 4.8 personas.
:::
### Con muchas personas no sirve
Demuestra que con 100 personas o más, todo promedio con dos decimales es posible.
:::pista
¿A qué distancia de $m$ está el promedio posible más cercano?
:::
:::solución
Los promedios posibles están separados por $1/n$. El más cercano a $m$ está a no más de la mitad, $1/(2n)$. Con $n\ge100$ eso es 0.005 o menos, y al redondear da $m$. Con muchas personas esta prueba no dice nada.
:::

## Cuándo no vale
- **Con pesos,** como en casi toda encuesta con muestra probabilística, los promedios pueden tomar cualquier valor.
- **Si las respuestas no son enteras,** como edad en años con meses, soles o tiempo.
- **Si faltaron respuestas en esa pregunta,** el $n$ correcto es otro. Es la explicación más común.
- **Con porcentajes de un decimal** sirve hasta cerca de 1000 personas; sin decimales, hasta 100.

## En R
```r
posible <- function(m, n, d = 2) {
  k <- round(m * n) + (-1:1)
  any(abs(round(k / n, d) - m) < 1e-9)
}
posible(3.27, 25); posible(3.27, 22)                 # FALSE y TRUE
posible(0.60, 8); posible(4.25, 12)                  # FALSE y TRUE
mean(!sapply(300:399 / 100, posible, n = 20))        # 0.80
```

## Para el informe
"El promedio de 3.27 no corresponde a 25 respuestas enteras: los valores posibles más cercanos son 3.24 y 3.28. Agradeceremos confirmar cuántas personas respondieron esa pregunta."

## Dónde leerlo
<a href="https://peerj.com/preprints/2064.pdf" target="_blank" rel="noreferrer">Brown y Heathers</a> proponen la prueba, explican sus límites y cuentan qué pasó al pedir los datos. En inglés.

## Explícalo sin mirar
1. Por qué el promedio de enteros avanza a saltos.
1. Cómo se revisa una cifra con una multiplicación.
1. Por qué deja de servir con 100 personas.
1. Qué se le escribe al autor.
:::modelo Cómo se revisa una cifra con una multiplicación.
Se multiplica el promedio por el número de personas. Debería salir casi un entero. Si no sale, se prueban los dos enteros vecinos, se dividen entre las personas y se mira si alguno, redondeado, da la cifra publicada.
- Promedio por personas.
- Los dos enteros vecinos.
- Volver a dividir y redondear.
falta | Acusar a alguien de inventar, cuando pudo ser un $n$ mal escrito.
:::
