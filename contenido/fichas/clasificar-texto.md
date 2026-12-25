---
en: supervised text classification, semi-automated coding
simbolos: ["P", "S"]
alias: [clasificación automática, codificación automática, codificar con un programa, aprendizaje supervisado de textos, semi-automated coding, F1, text classification]
preguntas: ["¿Puede un programa codificar mis respuestas abiertas?", "¿Cuántas codifico a mano primero?", "¿Qué tan seguro tiene que estar el programa?"]
respuesta: "El equipo codifica una parte, el programa aprende de ella y clasifica el resto. Las respuestas en que duda vuelven a una persona. El acierto se mide con respuestas apartadas."
formula: |
  $$F_1=\frac{2\,\n{1}{P}\,\n{2}{S}}{P+S}$$
  1 arriba | de lo que marcó, cuánto era
  2 arriba | de lo que era, cuánto encontró
  lee | efe uno es dos veces la precisión por la sensibilidad, dividido entre su suma.
figura: clasificar-texto
confunde:
  - [clasificacion, "Ahí están las medidas de acierto con una sola categoría. Aquí se usan para decidir qué respuestas deja uno en manos del programa."]
  - [temas-automaticos, "Aquí las categorías las define el equipo antes. Allá el programa propone grupos y alguien les pone nombre después."]
---
## La idea
Hay 6000 respuestas abiertas y codificarlas todas a mano toma semanas. Se puede repartir el trabajo:
1. Dos personas codifican unas 500, **elegidas al azar**, y resuelven sus desacuerdos.
1. Se apartan algunas, por ejemplo 150, que el programa no ve.
1. El programa aprende de las demás qué palabras van con cada código.
1. Se mide su acierto en las apartadas, **código por código**.
1. Clasifica el resto y dice qué tan seguro está de cada respuesta. Las dudosas las lee una persona.

**Cuánto ahorra.** En un estudio con dos encuestas, el programa aprendió de 500 respuestas. Clasificando todo acertaba en unas 2 de cada 3. Dejándole solo aquellas en que estaba más seguro, acertaba en 8 de cada 10 y se hacía cargo de la mitad.

**Cuándo compensa.** Depende de la cantidad. Unos autores hablan de 1500 respuestas como mínimo y otros, con más de veinte códigos, de unas 10\,000. Con pocas, es más rápido leerlas.

**Las medidas.** La **precisión** $P$ dice cuántas de las marcadas eran de verdad. La **sensibilidad** $S$, cuántas de las que eran encontró. El $F_1$ las junta y se parece más a la menor de las dos.

## Un ejemplo resuelto
De 6000 respuestas inventadas, 500 se codificaron a mano. De las otras 5500, el programa está seguro en el 60 %.
:::anota
$$500+\n{1}{0.40}\times5500=\n{2}{2700}$$
1 abajo | dudosas, que lee una persona
2 arriba | a mano, en vez de 6000
:::

En las 150 apartadas, para el código "salud" marcó 40 y acertó en 34. Había 50.
:::anota
$$P=\frac{34}{40}=0.85,\quad S=\frac{34}{50}=0.68,\quad F_1=\n{1}{0.756}$$
1 abajo | más cerca de 0.68 que el promedio
:::

Encuentra dos de cada tres respuestas de salud. El porcentaje de "salud" saldría bajo, así que hay que corregirlo: [[codificacion-automatica]].

## Problemas
### Respuestas para leer
De 4000 respuestas, 500 se codifican a mano para entrenar. El programa queda a cargo del 60 % de las demás. ¿Cuántas lee el equipo en total?
:::respuesta 1900 1
Correcto.
:::
:::si 1400
Faltan las 500 del comienzo.
:::
:::si 1600
Aplicaste el 40 % a las 4000. Las 500 ya estaban leídas.
:::
:::pista
$500+0.40\times3500$.
:::
:::solución
$500+1400=1900$.
:::
### Precisión y sensibilidad juntas
En un código, la precisión es 0.80 y la sensibilidad 0.50. ¿Cuánto vale el $F_1$?
:::respuesta 0.615 0.003
Correcto.
:::
:::si 0.65
Ese es el promedio simple. El $F_1$ castiga más a la medida que está baja.
:::
:::pista
$2\cdot0.80\cdot0.50/1.30$.
:::
:::solución
$0.80/1.30=0.615$.
:::
### Acierto de 92 %
Un proveedor dice que su programa acierta en el 92 % de las respuestas al marcar "discriminación". Solo el 7 % de las respuestas habla de eso. ¿Qué se le pide?
:::opciones
- La precisión y la sensibilidad de ese código :: Correcto. Marcar siempre "no" ya acertaría en el 93 %.
- Un acierto de al menos 95 % :: Con una categoría rara ese número tampoco dice si encuentra los casos.
- Nada, 92 % es alto :: Es menos de lo que se logra sin leer ninguna respuesta.
:::
:::pista
¿Cuánto acierta un programa que nunca marca "discriminación"?
:::
:::solución
La primera. Y se mide en respuestas de tu estudio, no en las del proveedor.
:::

## Cuándo no vale
- **Si la parte codificada no se eligió al azar,** el programa aprende de respuestas que no se parecen al resto.
- **Con códigos raros,** no hay de dónde aprender. Un equipo que probó 21 códigos pidió al menos 40 respuestas de cada uno.
- **Si cambia la pregunta, el año o el país,** se vuelve a medir. Lo aprendido no se traslada solo.
- **No arregla un libro de códigos confuso.** Aprende la confusión.

## En R
```r
f1 <- function(p, s) 2 * p * s / (p + s)
round(c(f1(34 / 40, 34 / 50), f1(.8, .5)), 3)                            # 0.756 y 0.615
500 + .4 * (6000 - 500)                                                  # 2700
```

## Para el informe
"Dos personas codificaron 500 respuestas al azar. Un programa clasificó las que podía asignar con más de 70 % de seguridad y las demás se leyeron. En 150 respuestas apartadas, el $F_1$ por código fue de 0.68 a 0.94."

## Dónde leerlo
Schonlau y Couper, <a href="https://ojs.ub.uni-konstanz.de/srm/article/view/6213" target="_blank" rel="noreferrer">Semi-automated categorization of open-ended questions</a>, en inglés, propone repartir el trabajo según la seguridad del programa. Un caso con 5000 respuestas y 21 códigos está en <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9403118" target="_blank" rel="noreferrer">Frontiers in Big Data</a>.
