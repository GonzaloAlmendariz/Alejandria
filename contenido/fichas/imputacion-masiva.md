---
en: mass imputation
simbolos: ["m(x)"]
alias: [imputación masiva, mass imputation, predecir en otra encuesta, llevar una pregunta a otra encuesta, completar una encuesta con otra, integración de encuestas]
preguntas: ["La encuesta grande no preguntó mi tema. ¿Puedo usarla?", "¿Cómo uso un panel para predecir en una encuesta sorteada?"]
respuesta: "En los voluntarios se aprende cómo depende la respuesta de la edad o la educación. Con eso se predice para cada persona de una encuesta con sorteo."
formula: |
  $$\bar y=\frac{\sum\n{1}{w_i}\,\n{2}{m(x_i)}}{\sum w_i}$$
  1 abajo | peso en la encuesta con sorteo
  2 arriba | respuesta que se predice para esa persona
  lee | el promedio con pesos de lo que se predice para cada persona de la encuesta con sorteo.
figura: imputacion-masiva
confunde:
  - [combinar, "**\"Lo que se predijo cuenta como una respuesta.\"** Es falso. Nadie de la encuesta con sorteo contestó esa pregunta. En la otra ficha sí contestaron, y eso permite corregir la predicción. Aquí no hay con qué corregirla."]
---
## La idea
Hay dos encuestas y a cada una le falta algo:

| | Tiene tu pregunta | Hubo sorteo |
|:--|:--|:--|
| Panel voluntario | Sí | No |
| Encuesta nacional | No | Sí |

**Se usa cada una para lo que sirve.** En el panel se aprende la relación: "por cada año más de estudios, la nota de confianza sube medio punto". En la encuesta nacional se sabe cuántos años de estudio tiene la gente. Se predice para cada persona y se promedia con sus pesos.

**Por qué no basta el promedio del panel.** En el panel hay más gente con estudios. La relación puede ser correcta y el promedio, no.

**El supuesto.** La relación tiene que ser la misma en las dos poblaciones. No se puede comprobar con estos datos, porque en la encuesta nacional nadie contestó.

**Un caso real.** Se juntó un panel de 9301 voluntarios con dos encuestas oficiales de Estados Unidos. En el panel, la gente bebía 5.30 días al mes en promedio. Al llevarlo a las dos encuestas salió 4.99 y 4.93.

## Un ejemplo resuelto
Son datos inventados. En el panel se halló la recta $m(x)=2+0.5x$, donde $x$ son los años de estudio. El panel tiene 14 en promedio, y su confianza media es $2+0.5\cdot14=9$.

En la encuesta con sorteo hay tres personas:

| Años | Peso | Predicción |
|--:|--:|--:|
| 6 | 100 | 5 |
| 11 | 200 | 7.5 |
| 16 | 100 | 10 |

:::anota
$$\bar y=\frac{100\cdot5+200\cdot7.5+100\cdot10}{\n{1}{400}}=7.5$$
1 abajo | suma de los pesos
:::
**La estimación es 7.5 y no 9.** Con una recta alcanza con saber el promedio de años: $2+0.5\cdot11=7.5$.

**El error tiene dos partes.** Una, de la encuesta con sorteo. Otra, de la recta, que se aprendió en el panel. Si se olvida la segunda, el margen sale demasiado angosto.

## Problemas
### Predicción con pesos
En el panel se halló $m(x)=10+2x$. En la encuesta con sorteo hay dos personas: una con $x=3$ y peso 50, y otra con $x=8$ y peso 150. ¿Cuál es el promedio estimado?
:::respuesta 23.5
Correcto.
:::
:::si 21
Promediaste las dos predicciones sin los pesos.
:::
:::si 6.75
Ese es el promedio de $x$. Falta llevarlo a la recta.
:::
:::pista
Las predicciones son 16 y 26.
:::
:::solución
$$\frac{50\cdot16+150\cdot26}{200}=23.5$$
:::
### Relación aprendida en otra gente
El panel tiene solo a personas con 11 años de estudio o más. En la encuesta nacional, un tercio tiene menos de 6. ¿Qué pasa con ese tercio?
:::opciones
- Su predicción sale de prolongar la recta, sin datos que la respalden :: Correcto. Puede ser cierta o no. Se informa aparte, o se limita el resultado.
- Nada, la recta vale para todos :: Vale donde se vio. Más abajo, es una suposición.
- Se les da peso cero y no se dice :: El resultado ya no sería del país.
:::
:::pista
¿A quién se parecen en el panel?
:::
:::solución
La primera.
:::
### Uso de los datos predichos
La encuesta nacional ya tiene una columna con la confianza predicha. Alguien quiere cruzarla con la región. ¿Se puede?
:::opciones
- Solo si la región estuvo en la relación que se aprendió :: Correcto. Si no estuvo, la columna no sabe nada de la región. Solo muestra que hay más estudios en una que en otra.
- Sí, ya es una variable más :: Parece una respuesta y es una cuenta hecha con los años de estudio.
- No, porque es un dato falso :: Sirve para lo que se hizo: el promedio general.
:::
:::pista
¿De qué salió cada valor de esa columna?
:::
:::solución
La primera. Además, los valores predichos varían menos que las respuestas de verdad. Calcular con ellos una desviación da un número demasiado chico.
:::

## Cuándo no vale
- **La relación cambia entre los voluntarios y los demás.** Es lo que no se puede ver.
- **Se elige mal la $x$.** En el caso real, al sumar una variable sobre voluntariado, un resultado pasó de 45.8 % a 40.2 %.
- **Las dos encuestas preguntan $x$ de distinto modo.** Una edad por tramos no es la misma edad.
- **Se puede agregar la pregunta a la encuesta con sorteo.** Aunque sea a pocas personas, sirve para [[combinar|corregir la predicción]].

## En R
```r
m <- function(x, a, b) a + b * x
c(ejemplo = weighted.mean(m(c(6, 11, 16), 2, .5), c(100, 200, 100)), panel = m(14, 2, .5))    # 7.5 9.0
weighted.mean(m(c(3, 8), 10, 2), c(50, 150))          # 23.5
```

## Para el informe
:::anota
"La confianza media se estima en {1:7.5}. Se predijo {2:con los años de estudio, a partir de un panel de voluntarios}, para las personas de la encuesta nacional. {3:Supone que la relación entre estudios y confianza es la misma en las dos}."
1 arriba | no se preguntó, se predijo
2 abajo | con qué
3 abajo | el supuesto
:::

## Dónde leerlo
- <a href="https://arxiv.org/pdf/1812.10694" target="_blank" rel="noreferrer">Kim, Park, Chen y Wu (2021)</a>, abierto y en inglés. El método, su error y el caso con el panel y las dos encuestas.
