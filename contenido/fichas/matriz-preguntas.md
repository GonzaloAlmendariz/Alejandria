---
en: grid question, matrix question, non-differentiation
simbolos: []
alias: [pregunta en cuadro, matriz de preguntas, batería de preguntas, grilla, grid question, matrix question, respuestas en línea recta, falta de diferenciación]
preguntas: ["¿Pongo las preguntas en un cuadro o una por una?", "¿Cómo se ve un cuadro en el celular?"]
respuesta: "Un cuadro junta varias preguntas con la misma escala. Se llena rápido, y también se presta a marcar toda una columna. En el celular va una por una."
formula: |
  $$\text{igualdad}=\sum_c\Bigl(\frac{\n{1}{f_c}}{\n{2}{k}}\Bigr)^2$$
  1 arriba | filas marcadas en esa columna
  2 abajo | filas del cuadro
  lee | para cada columna, la parte de las filas que se marcó ahí, al cuadrado. Después se suman.
figura: matriz-preguntas
confunde:
  - [respuestas-apuradas, "**\"Marcó lo mismo en todas, así que no leyó.\"** Es falso cuando de verdad piensa lo mismo de todas. En la otra ficha se decide qué hacer con quien contesta sin leer. Aquí se decide cómo mostrar las preguntas para que pase menos."]
---
## La idea
Cinco servicios, la misma escala. En un cuadro ocupan media página:

| | Muy malo | Malo | Bueno | Muy bueno |
|:--|:-:|:-:|:-:|:-:|
| Agua | ○ | ● | ○ | ○ |
| Limpieza | ○ | ● | ○ | ○ |
| Alumbrado | ○ | ● | ○ | ○ |
| Parques | ○ | ● | ○ | ○ |
| Seguridad | ○ | ● | ○ | ○ |

**Es rápido porque se lee la escala una sola vez.** Por eso mismo la mano baja por la columna.

**En el celular no se ve completo.** Hay que mover la pantalla, y la escala queda fuera de la vista. En España se repartió por sorteo a 1608 personas entre computadora, celular con cuadro y celular con una pregunta por pantalla. Lo que varían las respuestas dentro de un cuadro de calificaciones:

| | Primera vez | Segunda vez |
|:--|--:|--:|
| Computadora, cuadro | 6.43 | 5.97 |
| Celular, cuadro | 5.94 | 5.49 |
| Celular, una por una | **6.98** | **6.63** |

**Una por una, la gente distingue más** entre preguntas, y en el celular tardó casi lo mismo que con el cuadro.

**Si se usa un cuadro:** pocas filas, cinco o siete como mucho. Filas de dos tonos, para no saltar de línea. Las filas en orden sorteado.

## Un ejemplo resuelto
Son datos inventados. Rosa marca "Malo" en 4 filas y "Bueno" en 1. Son 5 filas:
:::anota
$$\Bigl(\n{1}{\frac45}\Bigr)^2+\Bigl(\n{2}{\frac15}\Bigr)^2=0.68$$
1 arriba | cuatro en una columna
2 abajo | una en otra
:::
**La igualdad es 0.68.** Vale 1 si marcó todo en la misma columna. Con cinco filas, bajar de 0.2 es imposible.

Se calcula para cada persona. Si el 4 % tiene un 1 cuando va una por una y el 11 % cuando va en cuadro, el formato puso los 7 puntos de diferencia, siempre que el formato se haya sorteado.

## Problemas
### Igualdad de una persona
En un cuadro de 5 filas, Luis marcó 3 filas en "Bueno" y 2 en "Malo". ¿Cuánto vale su igualdad?
:::respuesta 0.52
Correcto.
:::
:::si 0.6
Es la parte de la columna más usada. Falta elevar al cuadrado y sumar la otra.
:::
:::si 1
Sumaste las partes sin elevarlas. Siempre da 1.
:::
:::pista
$0.6^2$ y $0.4^2$.
:::
:::solución
$$0.6^2+0.4^2=0.36+0.16=0.52$$
:::
### Cuadro de doce filas
Una encuesta web lleva un cuadro de 12 filas y 7 columnas. La mitad contesta desde el celular. ¿Qué conviene?
:::opciones
- Una pregunta por pantalla en el celular, y dos cuadros cortos en la computadora :: Correcto. Cada uno ve algo que cabe en su pantalla. Se anota desde qué equipo contestó.
- Bajar el tamaño de la letra para que quepa :: Nadie acierta el círculo con el dedo.
- Dejarlo, porque ahorra espacio :: Ahorra espacio y cuesta calidad.
:::
:::pista
¿Qué ve la persona cuando va por la fila 9?
:::
:::solución
La primera.
:::
### Una fila escrita al revés
En el cuadro hay cuatro frases buenas sobre el servicio y una mala. Alguien marca "Muy de acuerdo" en las cinco. ¿Qué indica?
:::opciones
- Que probablemente no leyó: las respuestas se contradicen :: Correcto. Es una señal. Se mira junto con el tiempo que tardó.
- Que está muy contento :: Entonces no estaría de acuerdo con la frase mala.
- Que hay que borrarlo :: Primero se miran otras señales, y se calcula con y sin esas personas.
:::
:::pista
¿Puede estar de acuerdo con las cinco a la vez?
:::
:::solución
La primera. Las frases al revés también confunden a quien sí lee, así que se usa una, sin "no".
:::

## Cuándo no vale
- **Las filas se parecen de verdad.** Si los cinco servicios son malos, la igualdad alta es la respuesta correcta.
- **En persona.** El encuestador lee cada fila y anota. El cuadro es solo su hoja de trabajo.
- **Las preguntas piden pensar cada una.** Un cuadro invita a ir rápido. Las que más importan van solas.
- **Cambia el formato entre rondas.** El cambio mueve las respuestas. Ve [[cambio-pregunta|cambio en una pregunta]].

## En R
```r
igualdad <- function(marcas) sum((table(marcas) / length(marcas))^2)
c(Rosa = igualdad(c(2, 2, 2, 2, 3)), Luis = igualdad(c(3, 3, 3, 2, 2)), todas = igualdad(rep(2, 5)))    # 0.68 0.52 1.00
```

## Para el informe
:::anota
"Las cinco calificaciones se mostraron {1:una por pantalla en el celular y en un cuadro en la computadora}. {2:El 4 % marcó lo mismo en las cinco}. {3:Sin esas personas, el orden de los servicios no cambia}."
1 arriba | qué vio cada uno
2 abajo | cuántos en línea recta
3 abajo | si eso mueve algo
:::

## Dónde leerlo
- <a href="https://www.upf.edu/documents/3966940/3986764/RECSM_wp046.pdf" target="_blank" rel="noreferrer">Revilla, Toninelli y Ochoa (2015)</a>, abierto y en inglés. El experimento de España.
- <a href="https://www.iser.essex.ac.uk/wp-content/uploads/files/working-papers/iser/2017-05.pdf" target="_blank" rel="noreferrer">Wenz (2017)</a>, abierto y en inglés. En pantallas chicas, el 5.6 % marcó todo igual, y en tabletas grandes, el 1.2 %. Ahí cada quien eligió su equipo.
