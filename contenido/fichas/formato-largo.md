---
en: long and wide format, tidy data
simbolos: ["h_i"]
alias: [formato largo, formato ancho, datos ordenados, tidy data, pivotar, pivot_longer, pivot_wider, reshape, pasar columnas a filas, unidad de análisis]
preguntas: ["¿Una fila por hogar o una por persona?", "¿Por qué el promedio cambia si paso la base a formato largo?"]
respuesta: "En el ancho, cada hogar es una fila y sus miembros son columnas. En el largo, cada miembro es una fila. Al cambiar, un promedio puede cambiar de significado."
formula: |
  $$\frac{\n{1}{\sum h_i\cdot h_i}}{\n{2}{\sum h_i}}\;\ge\;\n{3}{\bar h}$$
  1 arriba | cada hogar aparece una vez por miembro
  2 abajo | filas del formato largo
  3 abajo | el promedio con una fila por hogar
  lee | el tamaño promedio visto desde las personas es mayor o igual que el tamaño promedio de los hogares.
figura: formato-largo
confunde:
  - [entre-dentro, "Ahí se reparte la variación entre los hogares y dentro de ellos. Aquí se decide qué es una fila, antes de calcular nada."]
---
## La idea
La misma información cabe de dos maneras.

**Ancho:** una fila por hogar.

| hogar | edad_1 | edad_2 | edad_3 |
|:--|--:|--:|--:|
| A | 41 | 38 | 9 |
| B | 67 | | |

**Largo:** una fila por persona.

| hogar | persona | edad |
|:--|--:|--:|
| A | 1 | 41 |
| A | 2 | 38 |
| A | 3 | 9 |
| B | 1 | 67 |

El ancho es cómodo para digitar. El largo es cómodo para casi todo lo demás: contar, agrupar, graficar y unir. Una celda vacía del ancho no es un dato que falte: el hogar B no tiene segunda persona.

**La regla de una tabla ordenada** es una columna por variable, una fila por caso y una sola clase de caso por tabla. Si hay datos del hogar y de sus miembros, son dos tablas con una clave común.

**El cuidado al pasar de una a otra.** En el largo, lo que es del hogar se repite en cada miembro. Si promedias el ingreso del hogar en esa tabla, un hogar de ocho cuenta ocho veces.

## Un ejemplo resuelto
Las cuatro casas tienen 1, 3, 4 y 8 personas. El tamaño $h_i$ promedio es 4. En formato largo hay 16 filas, y cada una lleva el tamaño de su casa:
:::anota
$$\frac{\n{1}{1\cdot1+3\cdot3+4\cdot4+8\cdot8}}{\n{2}{16}}=\frac{90}{16}=\n{3}{5.63}$$
1 arriba | cada casa, tantas veces como miembros
2 abajo | filas, una por persona
3 arriba | el tamaño visto desde las personas
:::

Los dos números son correctos. 4 es el tamaño de la casa promedio. 5.63 es en qué tamaño de casa vive la persona promedio. El error es escribir uno con el nombre del otro.

## Problemas
### Tamaño promedio del hogar
Tres hogares tienen 1, 2 y 6 personas. La base está en formato largo. ¿Cuál es el tamaño promedio de los hogares?
:::respuesta 3 0.05
Correcto.
:::
:::si 4.56
Promediaste las nueve filas. El hogar de seis contó seis veces.
:::
:::pista
Deja una sola fila por hogar antes de promediar.
:::
:::solución
$(1+2+6)/3=3$. Con las nueve filas daría $41/9=4.56$.
:::
### Filas al alargar
Cada una de 500 personas calificó 6 productos, en 6 columnas. Se pasa a formato largo, con una fila por calificación. ¿Cuántas filas tiene?
:::respuesta 3000 0.5
Correcto.
:::
:::si 506
Se multiplica: cada persona se convierte en seis filas.
:::
:::pista
¿Cuántas calificaciones hay en total?
:::
:::solución
$500\cdot6=3000$. Comprobar este número es la mejor revisión del paso.
:::
### Margen con filas repetidas
Con esas 3000 filas, alguien calcula el margen de error de la calificación promedio como si fueran 3000 personas. ¿Qué pasa?
:::opciones
- Suele salir más chico que el real, porque son 500 personas :: Correcto. Quien califica alto un producto suele calificar alto los demás. Se agrupa por persona.
- Está bien: son 3000 datos :: Son 3000 datos de 500 personas que contestan parecido a sí mismas.
- Sale más grande que el real :: Más filas achican el margen, no lo agrandan.
:::
:::pista
¿Las seis calificaciones de una persona son independientes?
:::
:::solución
Al pasar a largo no se gana información. La persona queda como conglomerado: [[agrupados]].
:::

## Cuándo no vale
- **Para una tabla que se va a leer,** el ancho es mejor. Nadie compara tres rondas saltando entre filas.
- **Las preguntas de respuesta múltiple** se alargan con cuidado: la base del porcentaje siguen siendo las personas, no las menciones.
- **Al volver a ancho,** si una clave se repite, el programa se queda con uno de los valores o los junta en una lista. Se revisa antes: [[clave-base|la clave]].
- **Al calcular porcentajes** con varias filas por persona, se divide entre personas: [[varias-menciones]].

## En R
```r
h <- c(1, 3, 4, 8); largo <- data.frame(casa = rep(1:4, h), tam = rep(h, h))
c(nrow(largo), mean(largo$tam), mean(largo$tam[!duplicated(largo$casa)]))    # 16, 5.625 y 4
ancho <- data.frame(id = 1:2, p1 = c(4, 5), p2 = c(3, 1))
reshape(ancho, direction = "long", varying = c("p1", "p2"), v.names = "nota", idvar = "id", timevar = "producto")
```
Con `tidyr`: `pivot_longer(ancho, p1:p2, names_to = "producto", values_to = "nota")` y, de vuelta, `pivot_wider()`.

## Para el informe
"El tamaño promedio del hogar se calculó con una fila por hogar. Los datos de cada miembro están en una tabla aparte, unida por el código de hogar."

## Dónde leerlo
<a href="https://learning.nceas.ucsb.edu/2024-06-delta/session_06.html" target="_blank" rel="noreferrer">Tidy Data</a>, del curso de NCEAS, en inglés: qué es una tabla ordenada y cómo separar las unidades en tablas. Sobre hojas de cálculo, <a href="https://kbroman.org/Paper_DataOrg/manuscript.html" target="_blank" rel="noreferrer">Data organization in spreadsheets</a>, de Broman y Woo.
