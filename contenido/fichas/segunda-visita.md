---
en: double sampling for nonresponse, callbacks
simbolos: ["n₂", k]
alias: [segunda visita, revisita, callback, submuestra de no respondientes, dos fases, double sampling, hansen hurwitz, insistir, seguimiento a quienes no contestan, regresar]
preguntas: ["¿Vale la pena volver a las casas donde nadie abrió?", "¿Cómo combino a quienes contestaron tarde?"]
respuesta: "Sortea a unos cuantos de quienes no contestaron, consíguelos cueste lo que cueste y dales el peso de todos los que faltaron."
formula: '\bar y=\frac{n_1}n\,\bar y_1+\frac{n_2}n\,\bar y_{2m}'
figura: segunda-visita
confunde:
  - [no-responde, "El ajuste por celdas supone cómo son quienes faltan. Aquí les preguntas a algunos."]
---
## La idea
Visitaste $n$ casas. Contestaron $n_1$ y faltaron $n_2$. En vez de salir a buscar casas nuevas, sortea $m$ de las $n_2$ y dedícales todo: otro horario, otro encuestador, un incentivo.

Esas $m$ son una muestra aleatoria simple de quienes faltaron. Su promedio $\bar y_{2m}$ estima el de todos ellos sin sesgo, así que
$$\bar y=\frac{n_1}n\,\bar y_1+\frac{n_2}n\,\bar y_{2m}$$
tiene en promedio el mismo valor que tendrías si hubieran contestado todos. **No hay que suponer nada sobre por qué no contestaron.** Es el mismo razonamiento de siempre: el sorteo hace el trabajo.

El precio es varianza, porque cada una de las $m$ habla por $k=n_2/m$. A la varianza de la muestra completa se le suma $\dfrac{(k-1)}n\,W_2S_2^2$, donde $W_2$ y $S_2^2$ son la parte y la varianza de quienes no contestan.

**La condición es dura:** las $m$ tienen que contestar, o casi todas. Por eso conviene que sean pocas y con mucho esfuerzo.

## Un ejemplo resuelto
De 1000 casas contestan 600, y el 40 % usa el servicio. Sorteas 100 de las 400 restantes y logras entrevistarlas: lo usa el 55 %.
$$\bar y=0.6\cdot40+0.4\cdot55=46\,\%$$
Cada una de las 100 pesa por 4. Con solo los primeros habrías dicho 40, con un margen angosto de ±3.9.

## Problemas
### Combinar
De 500 sorteados contestan 350, con un gasto promedio de 24 soles. De los 150 que faltan sorteas 30 y los consigues: gastan 34. ¿Cuál es tu estimación?
:::respuesta 27
Correcto.
:::
:::si 24.79
Juntaste a los 380 como si pesaran igual. Los 30 hablan por 150.
:::
:::si 29
Promediaste los dos grupos por igual.
:::
:::pista
$0.7\cdot24+0.3\cdot34$.
:::
:::solución
$16.8+10.2=27$.
:::
### Dónde poner el dinero
Contestó la mitad. Te alcanza para 200 encuestas fáciles en casas nuevas o para conseguir a 50 de los que faltaron. ¿Qué conviene?
:::opciones
- Los 50 que faltaron, sorteados :: Correcto, salvo que tengas buenas razones para creer que son iguales a los demás. Es lo único que te dice algo sobre la mitad que no conoces.
- Las 200 nuevas, porque son más :: Traen más gente de la que sí contesta. El intervalo se angosta alrededor del valor equivocado.
- Repartir mitad y mitad :: Las nuevas siguen sin decir nada de quienes faltan.
:::
:::pista
¿Cuál de las dos opciones baja el sesgo?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si los de la segunda vuelta tampoco contestan,** vuelves a tener que suponer.
- **Si el encuestador elige a quiénes volver a buscar,** ya no es un sorteo, y tenderá a los más fáciles.
- **Contestar tarde puede cambiar la respuesta,** si la pregunta depende de la fecha.

## En R
```r
library(survey)
# peso extra solo para la segunda vuelta
base$peso2 <- base$peso * ifelse(base$vuelta == 2, 400 / 100, 1)
# o con las dos fases declaradas
d <- twophase(id = list(~1, ~1), strata = list(NULL, ~vuelta),
              subset = ~entrevistado, data = base)
```

## Para el informe
"De los 400 hogares sin respuesta se sorteó una submuestra de 100, visitada hasta cinco veces en distintos horarios. Se obtuvo la entrevista en 96."

## Dónde leerlo
@lohr(8.3) la presenta entre las formas de tratar la falta de respuesta.
