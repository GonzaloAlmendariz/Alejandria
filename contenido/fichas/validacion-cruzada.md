---
en: cross-validation
simbolos: ["k"]
alias: [validación cruzada, cross validation, validación con datos apartados, dejar uno fuera, leave one out, k grupos, k-fold]
preguntas: ["¿Cómo sé si mi modelo predice bien?", "¿Cómo pruebo un modelo sin tener más datos?"]
respuesta: "Se aparta una parte de los datos, se ajusta el modelo con el resto y se predice lo apartado. Se repite hasta predecir así todos los casos."
formula: |
  $$\text{error}=\sqrt{\frac1n\sum\bigl(y_i-\n{1}{\hat y_{(-i)}}\bigr)^2}$$
  1 abajo | la predicción de un modelo que no vio a $i$
  lee | el error es la raíz del promedio de las diferencias al cuadrado entre cada valor y lo que predijo un modelo que no lo usó.
figura: validacion-cruzada
confunde:
  - [boot-no, "El remuestreo mide cuánto cambia una estimación de una muestra a otra. La validación cruzada mide qué tan bien se predice un caso nuevo."]
  - [sobreajuste, "El sobreajuste es el problema. La validación cruzada es la manera de verlo sin datos nuevos."]
---
## La idea
Probar un modelo con los datos que lo formaron es como tomar un examen con las mismas preguntas de la práctica. Lo honesto es usar preguntas nuevas. Si no hay más datos, se fabrican: se aparta una parte.

1. Se reparten los casos al azar en $k$ grupos, casi siempre 5 o 10.
1. Se ajusta el modelo con todos menos el primero, y se predice el primero.
1. Se repite con cada grupo.
1. Se juntan los errores de todos los casos.

El modelo final se ajusta después con todos los datos. La validación solo dijo cuánto se puede esperar de él.

**Dejar uno fuera** es el caso extremo, con $k=n$. En una regresión no hace falta repetir nada. Cada error sale del residuo usual:
:::anota
$$y_i-\hat y_{(-i)}=\frac{\n{1}{e_i}}{1-\n{2}{h_i}}$$
1 arriba | el residuo de siempre
2 abajo | la palanca del caso
:::

**Lo apartado tiene que ser de verdad nuevo.** Es donde más se falla:

- Si hay aulas o barrios, se aparta el **aula entera**. Un compañero de aula ya da pistas.
- Si las variables se eligieron mirando los datos, la elección va **dentro** de cada vuelta.
- Si se predice el futuro, se aparta lo **último**, no casos sueltos.

## Un ejemplo resuelto
En las cuatro casas, la recta tiene errores −1, −1, 2 y 0. Las palancas son 0.54, 0.25, 0.32 y 0.89. Al dejar fuera cada casa:

| Casa | Residuo | Error al predecirla sin verla |
|:--|--:|--:|
| A | −1 | $-1/0.464=-2.15$ |
| B | −1 | $-1/0.75=-1.33$ |
| C | 2 | $2/0.679=2.95$ |
| D | 0 | 0 |

El error típico parecía $\sqrt{6/4}=1.22$ soles. El de la validación es 1.94: un 59 % más.

## Problemas
### Error de cuatro grupos
En una validación con 4 grupos del mismo tamaño, los errores cuadráticos medios fueron 9, 16, 10 y 13. ¿Cuál es el error típico de predicción?
:::respuesta 3.46
Correcto.
:::
:::si 12
Ese es el promedio de los cuadrados. Falta la raíz.
:::
:::si 48
Sumaste. Primero va el promedio.
:::
:::pista
Promedio y después raíz.
:::
:::solución
$\sqrt{(9+16+10+13)/4}=\sqrt{12}=3.46$, en las unidades del resultado.
:::
### Dejar uno fuera
Un caso tiene residuo 4 y palanca 0.2. ¿Qué error tendría la predicción de un modelo ajustado sin él?
:::respuesta 5
Correcto.
:::
:::si 4
Ese modelo sí lo vio.
:::
:::si 3.2
Multiplicaste por $1-h$. Se divide: sin el caso, la recta se aleja de él.
:::
:::pista
$e/(1-h)$.
:::
:::solución
$4/0.8=5$. Cuanta más palanca tiene un caso, más esconde su error el residuo usual.
:::
### Alumnos de la misma aula
Se predice el puntaje de 900 alumnos en 30 aulas. La validación aparta alumnos al azar y el modelo tiene una columna por aula. El error sale muy bajo. ¿Qué pasará con aulas nuevas?
:::opciones
- El error será mayor, porque el modelo ya conocía a cada aula :: Correcto. Hay que apartar aulas completas.
- Será igual, porque se usó validación cruzada :: Se validó la predicción de alumnos nuevos en aulas conocidas, que es otra pregunta.
- Será menor, porque hay 900 alumnos :: Para predecir aulas cuentan las 30 aulas.
:::
:::pista
¿Qué sabe el modelo de un aula que nunca vio?
:::
:::solución
Lo apartado tiene que parecerse a lo que se va a predecir. Si se usará en aulas nuevas, se apartan aulas.
:::

## Cuándo no vale
- **No corrige un sesgo de la muestra.** Si la muestra no representa a la población, los grupos apartados tampoco.
- **Con muy pocos casos,** el resultado cambia mucho según el reparto. Se repite con varios repartos y se promedia.
- **Si se prueban cientos de modelos,** el mejor de la validación también tuvo suerte. Se guarda un último conjunto que nadie tocó.
- **No dice si un efecto es causal.** Dice si predice.
- **Con datos en el tiempo,** no se reparten los casos al azar. Se corta la serie y se prueba con lo que vino después: [[error-pronostico|error de un pronóstico]].
- **Si los datos se prepararon antes de separarlos,** el resultado sale demasiado bueno: [[fuga-datos]].

## En R
```r
x <- c(1, 3, 2, 6); y <- c(2, 4, 6, 8); m <- lm(y ~ x)
resid(m) / (1 - hatvalues(m))                              # -2.15 -1.33 2.95 0
sapply(1:4, function(i) y[i] - predict(lm(y ~ x, subset = -i), data.frame(x = x[i])))  # igual
sqrt(mean((resid(m) / (1 - hatvalues(m)))^2))              # 1.94
```

## Para el informe
"Con validación cruzada de 10 grupos, formados por escuelas completas, el error típico al predecir el puntaje de un alumno es de 14 puntos."

## Dónde leerlo
<a href="https://openintro-ims.netlify.app/inf-model-mlr" target="_blank" rel="noreferrer">Introduction to Modern Statistics</a>, capítulo 25, en inglés: comparación de dos modelos con validación cruzada.
