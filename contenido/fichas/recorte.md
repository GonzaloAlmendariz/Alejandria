---
en: weight trimming
simbolos: [ECM, MSE]
alias: [recortar pesos, trimming, pesos extremos, peso máximo, tope de pesos, winsorizar pesos, weight trimming, limitar pesos]
preguntas: ["¿Puedo ponerle un tope a los pesos?", "¿Qué hago con un peso enorme?"]
respuesta: "Ponerle un tope a los pesos cambia un poco de sesgo por mucha menos varianza. A veces conviene, y siempre se declara."
formula: '\text{ECM}=\text{varianza}+\text{sesgo}^2'
figura: recorte
confunde:
  - [desiguales, "Allí se mide cuánto cuestan los pesos desiguales. Aquí se decide si aceptar un sesgo para pagar menos."]
---
## La idea
Diez entrevistas que pesan 50 cada una pueden decidir el promedio de cien. Si una de esas diez personas es rara, tu resultado salta.

Un **recorte** baja los pesos más grandes a un tope y reparte lo que sobra entre los demás, para que el total no cambie. El grupo que pesaba mucho queda por debajo de su parte real, y eso es un sesgo. A cambio, el resultado depende menos de esas diez personas.

Conviene cuando el error cuadrático medio baja: la varianza que ahorras es más que el sesgo al cuadrado que agregas. El problema es que el sesgo no se ve en tus datos con claridad: depende de cuánto se distingue en verdad ese grupo.

**Antes de recortar,** mira de dónde viene el peso. Un peso de 50 por el diseño es legítimo. Un peso de 50 porque quedó una sola persona en una celda se arregla juntando celdas.

## Un ejemplo resuelto
Mil personas en dos mitades. Entrevistaste a 90 de la primera y a 10 de la segunda, con pesos 5.56 y 50. La desviación es 10 en las dos, y los promedios se diferencian en 5.

| Tope | Parte de la segunda | Sesgo | Error estándar | Raíz del ECM |
|---|---|---|---|---|
| Sin tope | 50 % | 0 | 1.67 | 1.67 |
| 40 | 40 % | −0.5 | 1.41 | 1.50 |
| 20 | 20 % | −1.5 | 1.05 | 1.83 |

Un recorte moderado ayuda. Uno fuerte empeora.

## Problemas
### Con el tope de 40
Rehaz la fila del medio. La varianza es $S^2\bigl[\tfrac{0.6^2}{90}+\tfrac{0.4^2}{10}\bigr]$ con $S=10$. ¿Cuánto vale el error cuadrático medio?
:::respuesta 2.25
Correcto: 2 de varianza y 0.25 de sesgo al cuadrado.
:::
:::si 2
Falta el sesgo al cuadrado: $(0.4-0.5)\cdot5=-0.5$.
:::
:::si 1.5
Esa es la raíz. Aquí se pide sin raíz.
:::
:::pista
$100\,(0.004+0.016)$ y el sesgo es −0.5.
:::
:::solución
$2+0.25=2.25$. Sin tope era 2.78.
:::
### ¿Y si los grupos son muy distintos?
Con las mismas entrevistas, la diferencia entre las mitades es 20 en vez de 5. ¿Conviene el tope de 40?
:::opciones
- No, el sesgo de 2 cuesta más de lo que ahorra :: Correcto. El ECM sería $2+4=6$, contra 2.78 sin tope.
- Sí, la varianza baja igual que antes :: La varianza sí baja igual. El sesgo ahora es cuatro veces mayor.
- Da igual :: El error cuadrático medio se duplica.
:::
:::pista
El sesgo es $(0.4-0.5)\cdot20$.
:::
:::solución
La primera. Donde los grupos se distinguen mucho, los pesos hacen falta.
:::

## Cuándo no vale
- **No elijas el tope mirando qué resultado sale.** Fija la regla antes, por ejemplo la mediana más seis veces la distancia entre cuartiles.
- **Después de recortar, los totales ya no calzan.** Hay que volver a calibrar, y a veces repetir.
- **El tope sirve para unas variables y no para otras.** Un peso es uno solo para toda la encuesta.

## En R
```r
library(survey)
d2 <- trimWeights(d, upper = 40, strict = TRUE)
summary(weights(d2))

ecm <- function(p, D) 100 * ((1 - p)^2 / 90 + p^2 / 10) + ((p - .5) * D)^2
sqrt(ecm(c(.5, .4, .2), D = 5))    # 1.67 1.50 1.83
```

## Para el informe
"Los pesos se limitaron a un máximo de seis veces la mediana y se calibraron de nuevo. El recorte afectó a 14 entrevistas."

## Dónde leerlo
@lohr(8.6) cierra con las ventajas y los costos de ajustar pesos. El error cuadrático medio se demuestra en el capítulo 9.
