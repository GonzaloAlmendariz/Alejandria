---
en: Akaike information criterion (AIC), Bayesian information criterion (BIC)
simbolos: ["AIC", "BIC"]
alias: [AIC, BIC, criterio de Akaike, criterio de información, criterio bayesiano, comparación de modelos, selección de modelos]
preguntas: ["¿Cómo elijo entre dos modelos?", "¿Qué AIC es bueno?"]
respuesta: "El AIC y el BIC miden qué tan bien ajusta un modelo y le cobran cada coeficiente. El más bajo es mejor, solo entre modelos con los mismos datos."
formula: |
  $$\text{AIC}=\n{1}{-2\ell}+\n{2}{2p}\qquad\text{BIC}=-2\ell+\n{3}{p\ln n}$$
  1 abajo | qué tan mal explica los datos
  2 abajo | el cobro: 2 por coeficiente
  3 arriba | cobra más, y más todavía con muchos casos
  lee | el AIC es menos dos veces la log verosimilitud, más dos por el número de coeficientes; el BIC cobra logaritmo de n en lugar de dos.
figura: criterios
confunde:
  - [validacion-cruzada, "Buscan lo mismo que el AIC: el error en datos nuevos. El AIC es un atajo de una sola cuenta. La validación cruzada es más lenta y supone menos."]
  - [tres-pruebas, "La razón de verosimilitudes compara dos modelos, uno dentro del otro, y da un valor p. El AIC compara cualquier grupo de modelos y no da un valor p."]
---
## La idea
Al agregar un coeficiente, la [[verosimilitud]] siempre sube. La pregunta es si sube más de lo que subiría por azar. Los dos criterios ponen un precio fijo por coeficiente:

- **AIC** cobra 2. Busca el modelo que mejor **predice**. Con muchos casos tiende a dejar alguna variable de más.
- **BIC** cobra $\ln n$: 4.6 con cien casos y 6.9 con mil. Busca el modelo **más simple** que explica los datos.

Agregar una variable conviene si $-2\ell$ baja más que su precio. Traducido a un valor p, para un solo coeficiente:

| Criterio | Precio | Equivale a aceptar con $p$ menor que |
|:--|--:|--:|
| AIC | 2 | 0.16 |
| BIC, 100 casos | 4.6 | 0.03 |
| BIC, 500 casos | 6.2 | 0.013 |

**El número suelto no dice nada.** Un AIC de 1430 no es alto ni bajo. Importa la diferencia con otro modelo: menos de 2 es un empate; más de 10, una ventaja clara.

## Un ejemplo resuelto
Tres modelos para predecir la asistencia escolar, con los mismos 500 hogares:

| Modelo | $p$ | $-2\ell$ | AIC | BIC |
|:--|--:|--:|--:|--:|
| A: ingreso | 2 | 620.0 | 624.0 | 632.4 |
| B: A y educación | 3 | 604.0 | **610.0** | **622.6** |
| C: B y cuatro más | 7 | 598.0 | 612.0 | 641.5 |

De A a B, $-2\ell$ baja 16 por un coeficiente: conviene con los dos criterios. De B a C baja 6 por cuatro coeficientes. El AIC cobra 8 y el BIC, 24.9: ninguno lo acepta.

## Problemas
### Cálculo del AIC
Un modelo con 4 coeficientes tiene $\ell=-210$. ¿Cuánto vale su AIC?
:::respuesta 428
Correcto.
:::
:::si 420
Falta cobrar los coeficientes.
:::
:::si 424
Cobraste 1 por coeficiente. Son 2.
:::
:::pista
$-2\ell=420$.
:::
:::solución
$420+2\cdot4=428$.
:::
### Cálculo del BIC
Un modelo con 4 coeficientes y $\ell=-210$ se ajustó con 100 casos. ¿Cuánto vale su BIC? Usa $\ln100=4.605$.
:::respuesta 438.4
Correcto.
:::
:::si 428
Ese es el AIC.
:::
:::si 424.6
Cobraste un solo coeficiente.
:::
:::pista
$420+4\cdot4.605$.
:::
:::solución
$420+18.42=438.4$.
:::
### Datos faltantes en una variable
El modelo A usa 1000 personas y su AIC es 1430. El modelo B agrega el ingreso, que falta en 150 personas, y su AIC es 1210. ¿Cuál conviene?
:::opciones
- No se puede decir: se calcularon con personas distintas :: Correcto. Con 150 personas menos, el AIC baja aunque el modelo no mejore.
- El B, porque su AIC es menor :: Bajó porque hay menos casos que explicar.
- El A, porque usa más personas :: Puede ser, pero no lo dice esta comparación.
:::
:::pista
¿Qué pasa con $-2\ell$ si se quitan personas?
:::
:::solución
Se ajustan los dos con las mismas 850 personas y se comparan ahí. Es un error fácil de cometer, porque el programa quita los casos incompletos sin preguntar.
:::

## Cuándo no vale
- **No elige qué controlar en una evaluación.** Una variable que confunde va en el modelo aunque suba el AIC, y un [[malos|mal control]] no va aunque lo baje.
- **No se compara** un modelo del ingreso con uno del logaritmo del ingreso: son resultados distintos.
- **Con pocos casos por coeficiente,** el AIC cobra poco. Hay una versión corregida, el AICc.
- **En una encuesta con diseño,** la verosimilitud usual no corresponde. En R, `AIC` sobre un `svyglm` usa una versión que toma en cuenta el diseño.

## En R
```r
420 + c(2 * 4, 4 * log(100))                    # 428 438.4
2 * (1 - pnorm(sqrt(c(2, log(100), log(500))))) # 0.157 0.032 0.013
AIC(lm(mpg ~ wt, mtcars), lm(mpg ~ wt + hp, mtcars), lm(mpg ~ wt + hp + drat, mtcars))
# 166.0 156.7 156.7: los dos ultimos empatan
```

## Para el informe
Va en el anexo: "Se compararon tres modelos con los mismos 500 hogares. El que incluye ingreso y educación tiene el menor AIC (610, frente a 612 y 624)."

## Dónde leerlo
<a href="https://arxiv.org/pdf/1101.0891" target="_blank" rel="noreferrer">To Explain or to Predict?</a>, de Galit Shmueli, en inglés: por qué el mejor modelo para explicar puede no ser el mejor para predecir, y qué criterio corresponde a cada uno.
