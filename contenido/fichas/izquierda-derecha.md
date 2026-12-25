---
en: left-right self-placement
simbolos: []
alias: [escala de izquierda a derecha, posición política, ubicación ideológica, autoubicación ideológica, ideología, left-right scale, political self-placement]
preguntas: ["¿Cómo pregunto la posición política?", "¿Un 5 es el centro?"]
respuesta: "Es una pregunta que pide ubicarse entre izquierda y derecha con un número. Depende mucho de si la escala tiene un centro, y una parte grande no se ubica."
formula: |
  $$y=\n{1}{\frac{10}9}\,(\n{2}{x}-1)$$
  1 abajo | estira nueve pasos a diez
  2 arriba | nota en la escala de 1 a 10
  lee | la nota de 0 a 10 es diez novenos por la nota de 1 a 10 menos uno.
figura: izquierda-derecha
confunde:
  - [escalas, "**\"De 1 a 10, el 5 es el centro.\"** Es falso: la mitad está en 5.5, donde no hay número. En la otra ficha se ve cuántos puntos usar. Aquí, que un centro escondido corre a la gente."]
---
## La idea
"En política se habla de izquierda y derecha. ¿Dónde se ubica usted?" Parece una pregunta simple. Tiene tres problemas.

**El centro.** De 1 a 10 hay diez números y ninguno es la mitad, que es 5.5. Mucha gente cree que es el 5 y lo marca para decir "centro". Queda contada un poco a la izquierda. De 0 a 10 sí hay un centro: el 5.

**Los que no se ubican.** En España, en más de mil encuestas del centro oficial de sondeos, respondió cerca del 76 %. Uno de cada cuatro no se ubicó. Son personas que no usan esas palabras, que no confían o a quienes no les interesa. **Se reportan siempre.** Si no, los porcentajes describen a otra población.

**Lo que significan las palabras.** Para uno, derecha es mercado. Para otro, orden o religión. La misma nota puede juntar a gente que no está de acuerdo en casi nada. Conviene preguntar también por temas concretos.

**Los rótulos mueven a la gente.** Cambiar "extrema izquierda" por "muy a la izquierda", o quitar el centro, lleva respuestas a las puntas.

## Un ejemplo resuelto
Son datos inventados. Una encuesta vieja usó de 1 a 10 y tiene promedio 5.2. La nueva usa de 0 a 10. Para compararlas:
:::anota
$$\frac{10}9\,(\n{1}{5.2}-1)=\n{2}{4.67}$$
1 arriba | promedio de 1 a 10
2 abajo | en la escala de 0 a 10
:::
**La cuenta ajusta los números, y no lo que la gente hizo con ellos.** Quien marcó 5 para decir "centro" queda en 4.44. Si el promedio de la encuesta nueva es 4.9, quizás nadie cambió de opinión.

**Cómo se reporta,** con 1000 entrevistas:

| | Personas | Del total | De los que se ubican |
|---|--:|--:|--:|
| Izquierda (0 a 3) | 180 | 18 % | 23.7 % |
| Centro (4 a 6) | 380 | 38 % | 50 % |
| Derecha (7 a 10) | 200 | 20 % | 26.3 % |
| No se ubica | 240 | 24 % | |

"La mitad del país es de centro" sale de la última columna. **En la muestra es el 38 %.**

## Problemas
### Del 1 al 10 al 0 al 10
Una persona marcó 10 y otra 5.5 en una escala de 1 a 10. ¿Cuánto vale la segunda en la escala de 0 a 10?
:::respuesta 5
Correcto. La mitad de una queda en la mitad de la otra.
:::
:::si 5.5
Así no coinciden los extremos: el 1 tiene que volverse 0.
:::
:::si 4.5
Restaste 1 y faltó estirar: $4.5\cdot10/9$.
:::
:::pista
$\frac{10}9(5.5-1)$.
:::
:::solución
$$\frac{10}9\cdot4.5=5$$
:::
### Centro entre los que se ubican
De 1000 entrevistas, 200 personas no se ubican y 240 marcan el centro. ¿Qué porcentaje de los que se ubican marca el centro?
:::respuesta 30
Correcto. Del total, es 24 %. Se dan los dos.
:::
:::si 24
Ese es del total.
:::
:::si 20
Esos son los que no se ubican.
:::
:::pista
$240/800$.
:::
:::solución
$$\frac{240}{1000-200}=30\,\%$$
:::
### El país giró
Entre dos encuestas, el promedio pasó de 5.4 a 5.0 y un diario titula "El país gira a la izquierda". La primera iba de 1 a 10 y la segunda, de 0 a 10. ¿Qué se responde?
:::opciones
- Que las escalas son distintas: 5.4 equivale a 4.9, así que no hay giro :: Correcto. $\frac{10}9\cdot4.4=4.89$.
- Que 0.4 es poco para hablar de un giro :: Puede serlo o no. Antes hay que ponerlas en la misma escala.
- Que tiene razón :: Comparó números de dos escalas que empiezan en lugares distintos.
:::
:::pista
¿Dónde empieza cada escala?
:::
:::solución
La primera. Y ni así quedan iguales, porque el centro se marca distinto en cada una.
:::

## Cuándo no vale
- **Predecir el voto.** Ayuda, y se vota también por personas, por regiones o en contra de alguien.
- **Comparar países.** "Derecha" quiere decir cosas distintas en cada uno.
- **Poner "no sabe" en el centro.** Son grupos diferentes. Mezclarlos infla el centro.
- **Publicar por distrito.** Con pocas entrevistas se podría saber quién contestó qué. La posición política es un dato sensible.

## En R
```r
a0a10 <- function(x) 10 / 9 * (x - 1)
round(a0a10(c(1, 5, 5.2, 5.4, 5.5, 10)), 2)          # 0.00 4.44 4.67 4.89 5.00 10.00
n <- c(izquierda = 180, centro = 380, derecha = 200)
round(100 * n / sum(n), 1)                           # 23.7 50.0 26.3
```

## Para el informe
:::anota
"El 24 % {1:no se ubicó}. {2:Entre quienes sí, la mitad marcó de 4 a 6}. {3:La escala va de 0 a 10, con 5 como centro. No se compara con 2020, que iba de 1 a 10}."
1 arriba | primero los que no
2 abajo | la base del porcentaje
3 abajo | por qué no hay serie
:::

## Dónde leerlo
- <a href="https://www.uv.es/pegivir/files/papers/s11135-023-01825-2.pdf" target="_blank" rel="noreferrer">Aybar, Pérez y Pavía, 2024, Universitat de València</a>, abierto, en inglés. Veinte escalas usadas en España y cuánto cambia el resultado con cada una.
