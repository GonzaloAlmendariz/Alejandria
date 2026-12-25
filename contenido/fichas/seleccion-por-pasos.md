---
en: stepwise regression, automatic variable selection
simbolos: []
alias: [stepwise regression, regresión paso a paso, selección automática de variables, forward selection, backward elimination, eliminar las no significativas, quedarse con las significativas]
preguntas: ["¿Puedo dejar solo las variables significativas?", "¿El programa puede elegir las variables por mí?"]
respuesta: "Probar muchas variables y dejar las significativas garantiza encontrar algo, aunque no haya nada. Los valores p y los márgenes del modelo final ya no significan lo que dicen."
formula: |
  $$1-\n{1}{0.95^{20}}=\n{2}{64\,\%}$$
  1 abajo | que ninguna de 20 salga por azar
  2 arriba | que salga al menos una
  lee | uno menos cero punto noventa y cinco a la veinte, sesenta y cuatro por ciento.
figura: seleccion-por-pasos
confunde:
  - [criterios, "Comparan pocos modelos pensados antes. El problema aparece al dejar que la cuenta recorra cientos."]
  - [contraccion, "**\"Lasso hace lo mismo que elegir por pasos.\"** También deja variables fuera, y a la vez achica los coeficientes que quedan. Sirve para predecir."]
---
## La idea
Hay 40 variables y un resultado. El programa ofrece un botón: agrega la más significativa, quita la que deja de serlo y repite. Entrega un modelo limpio, con todas sus variables con asterisco. **El asterisco era el requisito para entrar, no un hallazgo.**

Tres cosas se rompen:

- **Los valores p.** Cada uno supone que la variable se eligió antes de mirar. Aquí se eligió porque su p era bajo.
- **Los coeficientes.** Entran las variables a las que el azar favoreció, y por eso salen más grandes de lo que son.
- **Los márgenes de error.** No cuentan que se probaron cuarenta cosas. Salen angostos.

**También se quedan fuera variables verdaderas.** Si dos se parecen, entra una y la otra no, casi por sorteo. Con otra muestra entraría la otra.

En una simulación con 100 variables sin ninguna relación, el modelo completo daba un 5 % de falsos hallazgos, como debe ser. Después de elegir por pasos era 9.5 %, y más de 15 % con muestras chicas.

**Hacerlo a mano es lo mismo.** "Corrí el modelo y quité las que no salían" es elegir por pasos, sin el botón.

## Un ejemplo resuelto
Un informe prueba 20 variables para explicar quién abandona un programa. Ninguna tiene relación. Son datos inventados.

:::anota
$$\n{1}{20\cdot0.05}=1\qquad\n{2}{1-0.95^{20}}=64\,\%$$
1 arriba | falsos hallazgos que se esperan
2 abajo | probabilidad de encontrar al menos uno
:::

**En 6 de cada 10 informes así habrá "un factor de abandono".** El texto que lo explica se escribirá solo, porque siempre se encuentra una razón.

**Qué se hace en su lugar:**

| Para | Camino |
|:--|:--|
| Explicar o medir un efecto | Elegir las variables antes, por lo que se sabe del tema. Dejarlas todas, significativas o no |
| Predecir | Un método con multa, probado en datos aparte: [[contraccion]] |
| Explorar | Decir cuántas se probaron y tratar lo hallado como una idea por comprobar |

## Problemas
### Falsos hallazgos esperados
Se prueban 60 variables sin ninguna relación, con el límite de 5 %. ¿Cuántas saldrán significativas, en promedio?
:::respuesta 3 0.02 variables
Correcto.
:::
:::si 0
Ninguna tiene relación, y el azar deja pasar 5 de cada 100.
:::
:::si 57
Esas son las que no saldrían.
:::
:::pista
$60\cdot0.05$.
:::
:::solución
$3$. Con las tres se puede escribir una historia convincente.
:::
### Al menos una
Se prueban 10 variables sin relación, independientes entre sí. ¿Cuál es la probabilidad de que al menos una salga significativa con el límite de 5 %?
:::respuesta 40.1 0.6 %
Correcto.
:::
:::si 50
Sumaste diez veces 5 %. Así cuentas dos veces los casos en que salen dos.
:::
:::si 5
Ese es el riesgo con una sola.
:::
:::si 60
Esa es la probabilidad de que no salga ninguna.
:::
:::pista
$1-0.95^{10}$.
:::
:::solución
$1-0.599=40.1\,\%$.
:::
### Un control que no sale
En un modelo sobre ingresos, la edad se incluyó porque la teoría la pide. Su valor p es 0.30. ¿Se quita?
:::opciones
- No: se eligió por una razón y sigue controlando :: Correcto. Que no se distinga de cero no significa que valga cero.
- Sí, porque no es significativa :: Eso es elegir por pasos con una sola variable. Cambia los demás valores p.
- Sí, si mejora el $R^2$ ajustado :: También es dejar que los datos elijan el modelo.
:::
:::pista
¿Qué habría pasado si el p hubiera salido 0.04?
:::
:::solución
Quitarla puede mover el coeficiente que interesa: [[omitida]]. Se deja y se informa.
:::

## Cuándo no vale
- **Si solo importa predecir** y se comprueba en datos que no participaron, el daño es menor. Hay métodos mejores que los pasos.
- **Con muchísimos casos y pocas variables** la elección casi no cambia nada.
- **Comparar dos o tres modelos pensados antes** no es elegir por pasos: [[criterios]].
- **Si se eligió por pasos en una mitad** y se estimó en la otra, los valores p de la segunda sí valen.

## En R
```r
20 * 0.05; round(1 - 0.95^c(10, 20), 3)          # 1; 0.401 0.642
set.seed(7); hallazgos <- replicate(300, {
  d <- as.data.frame(matrix(rnorm(100 * 21), 100)); names(d)[1] <- "y"
  sum(summary(lm(y ~ ., d))$coefficients[-1, 4] < .05)
})
mean(hallazgos); mean(hallazgos > 0)             # cerca de 1 y de 0.64
```

## Para el informe
"Las variables del modelo se definieron antes del análisis, a partir de estudios previos. Se muestran todas, también las que no resultaron significativas."

## Dónde leerlo
<a href="https://freerangestats.info/blog/2024/09/14/stepwise" target="_blank" rel="noreferrer">Peter Ellis</a> tiene la simulación completa en R, y <a href="https://www.stata.com/support/faqs/statistics/stepwise-regression-problems/" target="_blank" rel="noreferrer">una página de Stata</a> reúne las críticas más conocidas. En inglés.
