---
en: sensitivity analysis, honest DiD, breakdown value
simbolos: [M]
alias: [análisis de sensibilidad, sensitivity analysis, honestdid, rambachan roth, valor de quiebre, breakdown, robustez, qué tan robusto es, desviación de tendencias paralelas]
preguntas: ["¿Qué tan distintas tendrían que ser las tendencias para anular mi resultado?", "¿Cómo muestro que mi resultado es robusto?"]
respuesta: "El análisis de sensibilidad calcula cuánto tendría que fallar el supuesto para que tu conclusión cambie."
formula: |
  $$\n{1}{\hat\theta}\pm(\n{2}{1.96\,\text{EE}}+\n{3}{M\,\delta})$$
  1 arriba | tu resultado
  2 abajo | el error por haber tomado una muestra
  3 arriba | lo que puede fallar el supuesto
  lee | el resultado, más y menos el error de la muestra y lo que puede fallar el supuesto.
figura: aguanta
calculadora: aguanta
confunde:
  - [paralelas, "**\"El resultado solo sirve si el supuesto se cumple exactamente.\"** Es falso. La conclusión puede mantenerse aunque falle un poco, y aquí se calcula cuánto. En la otra ficha se discute si el supuesto es creíble."]
---
## La idea
Las tendencias paralelas casi nunca se cumplen exactamente. Por eso conviene saber **cuánto puede fallar** el supuesto.

Una regla de medida natural está en los años previos. Busca el mayor salto que dio la brecha entre dos años seguidos cuando todavía no había programa. Llámalo $\delta$. Ese movimiento ocurrió por otras razones, así que algo parecido pudo ocurrir justo después.

Supón que la tendencia se desvió, después del programa, como máximo $M$ veces ese salto. Entonces el efecto está entre $\hat\theta-M\delta$ y $\hat\theta+M\delta$, y a eso se le suma el error de muestreo.

**El valor de quiebre** es el $M$ con el que el intervalo toca el cero:
:::anota
$$M^*=\frac{\n{1}{|\hat\theta|}-\n{2}{1.96\,\text{EE}}}{\n{3}{\delta}}$$
1 arriba | qué tan lejos del cero está
2 arriba | el margen por el azar
3 abajo | el mayor salto antes del programa
lee | cuántas veces cabe el mayor salto en lo que queda del efecto.
:::

- Con $M^*=2$, la tendencia tendría que desviarse el doble del mayor salto previo. Es un resultado sólido.
- Con $M^*=0.3$, basta un tercio de lo que ya pasó una vez. Es un resultado poco sólido.

No hay un corte que separe lo bueno de lo malo. Se informa, y quien lee decide.

## Un ejemplo resuelto
El efecto un año después es de 5 puntos, con error estándar de 1. En los años previos, las brechas se movieron 0.5, −2 y 1. El mayor salto es $\delta=2$.

- **Sin desvío** ($M=0$): $5\pm1.96$, de 3.0 a 7.0.
- **Igual al mayor salto previo** ($M=1$): $5\pm3.96$, de 1.0 a 9.0. Todavía es positivo.
- **Quiebre:** en $M^*$, el intervalo toca el cero.

:::anota
$$M^*=\frac{\n{1}{5-1.96}}{\n{2}{2}}=\n{3}{1.52}$$
1 arriba | el efecto, menos el margen por el azar
2 abajo | el mayor salto previo
3 arriba | el desvío que admite
:::

"El resultado se sostiene mientras la tendencia no se desvíe más de una vez y media lo máximo que se desvió antes."

:::nota Un caso peruano
En el estudio de Juntos y el castigo físico, el resultado se mantiene con desvíos de hasta cerca del 60 % del mayor desvío previo, y los autores lo informan.
:::

## Problemas
### Valor de quiebre
Efecto de 3.5, error estándar de 0.8 y mayor salto previo de 2.5. ¿Cuánto vale $M^*$?
:::respuesta 0.773 0.005
Correcto.
:::
:::si 1.4
Falta descontar el error de muestreo.
:::
:::pista
$3.5-1.96\cdot0.8$.
:::
:::solución
:::anota
$$\frac{3.5-\n{1}{1.568}}{\n{2}{2.5}}=0.77$$
1 arriba | 1.96 por 0.8
2 abajo | el mayor salto previo
:::
:::
### Comparación de dos estudios
El estudio A da 8 puntos con quiebre de 0.4. El B, 3 puntos con quiebre de 2. ¿Qué concluyes?
:::opciones
- Que el signo de B es más confiable :: Correcto. El tamaño del efecto y su solidez son cosas distintas.
- Que A es mejor, porque el efecto es mayor :: Un desvío de menos de la mitad del que ya se vio lo anula.
- Que A no tiene efecto :: Que sea poco sólido no quiere decir que sea cero.
:::
:::pista
¿Qué mide el quiebre?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Este cálculo es la versión simple.** Trata a $\delta$ como si se conociera, y también tiene error. El paquete HonestDiD lo toma en cuenta y deja que el desvío crezca con los años.
- **Con muy pocos años previos,** $\delta$ sale chico porque hubo pocas ocasiones de ver un salto.
- **La misma idea se usa en una regresión.** Ahí se calcula qué tan fuerte tendría que ser la variable omitida: [[no-medido|sensibilidad a un factor no medido]].

## En R
```r
quiebre <- function(efecto, ee, salto) (abs(efecto) - 1.96 * ee) / salto
quiebre(5, 1, 2)                       # 1.52

library(HonestDiD)                     # la versión completa
```

## Para el informe
:::anota
"El resultado se mantiene con desvíos de hasta {1:1.5 veces} el mayor que se observó en {2:los años previos al programa}."
1 arriba | el valor de quiebre
2 abajo | 2 puntos, en este caso
:::

## Dónde leerlo
La <a href="https://arxiv.org/pdf/2503.13323v3" target="_blank" rel="noreferrer">guía de Baker y otros</a> resume el método de Rambachan y Roth. El caso de <a href="https://bettercarenetwork.org/sites/default/files/2026-01/peru_cash_transfer_punishment.pdf" target="_blank" rel="noreferrer">Juntos</a> lo aplica.
