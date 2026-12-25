---
en: missing value codes, don't know, not applicable
simbolos: [q, K]
alias: [no sabe, no responde, no aplica, código 99, código 999, valores perdidos, celdas vacías, NA, NS/NR, casos válidos, missing codes]
preguntas: ["¿Por qué la edad promedio me sale 59?", "¿Una celda vacía es un cero?"]
respuesta: "Un 99 que significa \"no sabe\" es un número para la computadora y entra al promedio. Se convierte en faltante y se guarda la razón."
formula: |
  $$\n{1}{(1-q)\,\bar x}+\n{2}{q\,K}$$
  1 abajo | las respuestas de verdad
  2 arriba | los que llevan el código
  lee | el promedio que se calcula es el de las respuestas de verdad por su parte, más el código por la suya.
figura: codigos-especiales
confunde:
  - [faltantes, "Ahí se decide qué hacer con los datos que faltan. Aquí, antes, se cuida que la computadora sepa que faltan."]
---
## La idea
Los programas de encuestas guardan "No sabe" como 98, 99, 888 o −1. Si nadie lo avisa, el programa de análisis los suma como si fueran respuestas.

**Hay cinco razones para que falte un dato,** y no son lo mismo:

| Razón | Qué significa |
|:--|:--|
| No aplica | No se le preguntó, porque no correspondía |
| No sabe | Se le preguntó y no sabe |
| No responde | Se le preguntó y no quiso |
| No se preguntó | Debía preguntarse y se saltó: es un error |
| No se midió | La pregunta no estaba en esa ronda |

En la base conviene dejar el valor como faltante y guardar la razón en otra columna. **Una celda vacía sola no dice cuál de las cinco es.**

**La razón decide el denominador.** "No aplica" sale de la base del porcentaje. "No sabe" puede ser un resultado: que el 30 % no sepa dónde denunciar es justo lo que se quería averiguar.

**Un vacío tampoco es un cero.** Quien no contestó cuánto gasta en salud no gastó cero.

## Un ejemplo resuelto
La edad promedio de quienes contestaron es 40 años. Un 2 % no la dio y quedó con el código 999. Con $q$, la parte con código, y $K$, el código:
:::anota
$$\n{1}{0.98\cdot40}+\n{2}{0.02\cdot999}=39.2+19.98=\n{3}{59.2}$$
1 abajo | las edades de verdad
2 arriba | dos de cada cien, con 999
3 abajo | años, que no tiene nadie
:::

Dos personas de cada cien subieron el promedio 19 años. Con el código 99 daría 41.2, y eso es peor: nadie lo notaría.

## Problemas
### Satisfacción con código 99
La satisfacción va de 1 a 5 y quienes contestaron promedian 4. Un 5 % tiene el código 99 y nadie lo quitó. ¿Qué promedio sale?
:::respuesta 8.75 0.01
Correcto. Más alto que el máximo de la escala.
:::
:::si 4
Ese es el correcto. La pregunta es cuál calcula el programa.
:::
:::pista
$0.95\cdot4$, más la parte del código.
:::
:::solución
$3.8+0.05\cdot99=3.8+4.95=8.75$. Mirar el mínimo y el máximo de cada variable lo descubre en un segundo.
:::
### Base del porcentaje
De 1000 personas, 400 tienen hijos. De ellas, 300 los vacunaron, 60 no y 40 no saben. ¿Qué porcentaje de quienes tienen hijos dice que los vacunó?
:::respuesta 75 % 0.1
Correcto.
:::
:::si 30
Dividiste entre las 1000. A 600 no se les preguntó, porque no tienen hijos.
:::
:::si 83.3
Quitaste a los que no saben. Se puede informar así, pero la pregunta es sobre todos los que tienen hijos.
:::
:::pista
¿Cuántos tienen hijos?
:::
:::solución
$300/400=75\,\%$. Al lado se dice que 10 % no sabe.
:::
### Celdas vacías
Una columna "número de hijos" está vacía en 35 % de los casos. ¿Qué se hace primero?
:::opciones
- Buscar en el cuestionario cuándo se saltaba la pregunta :: Correcto. Si solo se preguntaba a mujeres, casi todos los vacíos son "no aplica".
- Poner cero, porque vacío es ninguno :: Quizá para algunos sea cierto. Para los que no contestaron, se inventa.
- Borrar esas personas :: Se perdería un tercio de la base por algo que quizá esté bien.
:::
:::pista
¿A quién se le hacía la pregunta?
:::
:::solución
Se cuentan los vacíos entre quienes debían contestar. Ese es el porcentaje que preocupa.
:::

## Cuándo no vale
- **Si el código es una respuesta posible.** 98 años existe. En ingreso, 999 también. Por eso se prefieren códigos negativos o fuera de todo rango.
- **Si "No sabe" es la respuesta.** En una pregunta de conocimiento se cuenta como respuesta, igual que las demás.
- **Quitar los códigos no arregla quién falta.** Si los más ricos no dicen su ingreso, el promedio limpio sigue siendo bajo: [[faltantes|datos faltantes]].
- **Si la base viene de SPSS,** los códigos marcados como perdidos llegan vacíos salvo que se pida otra cosa: [[leer-sav]]. Qué hace R con los vacíos está en [[vacios-r]].

## En R
```r
edad <- c(rep(40, 98), 999, 999); mean(edad)                             # 59.18
edad[edad %in% c(98, 99, 998, 999)] <- NA; mean(edad, na.rm = TRUE)      # 40
sapply(data.frame(edad), range, na.rm = TRUE)                            # mirar mínimo y máximo de cada columna
```
Los paquetes `haven` y `labelled` guardan varias razones de un faltante, como en Stata o SPSS.

## Para el informe
"Base: 400 personas con hijos. El 10 % no sabe y se muestra aparte. Los códigos de no respuesta se excluyeron de los promedios."

## Dónde leerlo
<a href="https://kbroman.org/Paper_DataOrg/manuscript.html" target="_blank" rel="noreferrer">Data organization in spreadsheets</a>, de Broman y Woo, en inglés: por qué no usar números para lo que falta ni dejar celdas en blanco. También el capítulo 5 de <a href="https://worldbank.github.io/dime-data-handbook/processing.html" target="_blank" rel="noreferrer">Development Research in Practice</a>.
