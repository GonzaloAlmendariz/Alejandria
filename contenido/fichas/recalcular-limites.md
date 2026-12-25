---
en: rebasing control limits
simbolos: []
alias: [recalcular los límites, rebasing, límites nuevos, cambiar la línea del centro, cuándo mover los límites, fases de un gráfico de control]
preguntas: ["Mejoramos hace ocho meses. ¿Cambio los límites?", "¿Cada cuánto se recalculan los límites?"]
respuesta: "Los límites se cambian cuando hubo una señal, se sabe qué la causó y el nuevo nivel se mantiene. No se cambian por fecha ni con cada dato."
confunde:
  - [grafico-control, "Allí se calculan los primeros límites. Aquí se decide cuándo dejan de servir."]
  - [quiebre-serie, "Busca en qué fecha cambió una serie. Aquí ya se conoce el motivo y se pregunta si mover la referencia."]
---
## La idea
Los límites describen cómo funciona el servicio. Si el servicio cambió de verdad, los de antes ya no lo describen. Si no cambió, moverlos borra las señales.

**Se recalculan solo si la respuesta es sí a las cuatro:**
1. ¿Hay una señal clara, y no un mes suelto?
1. ¿Se sabe qué la causó?
1. ¿El cambio se quiere conservar?
1. ¿Se espera que siga?

| Costumbre | Qué pasa |
|:--|:--|
| No recalcular nunca | El gráfico mide contra un pasado que ya no existe y no avisa si se pierde parte de lo ganado |
| Recalcular cada mes con todos los datos | Un deterioro lento mueve los límites con él y nunca suena |
| Recalcular al primer indicio | Se fija como normal un mes de suerte |

**Si empeoró y se sabe por qué, no se mueven.** Fijar como normal un nivel malo es darlo por aceptado. Se corrige la causa.

**En el gráfico se dibujan los dos tramos,** con una nota de qué cambió. Así se ve la mejora.

## Un ejemplo resuelto
Citas cumplidas, en porcentaje. Con los primeros doce meses el promedio fue 63.7 y los límites, de 54 a 73.3. Se empezó a llamar el día anterior, y los ocho meses siguientes fueron 71, 74, 70, 73, 75, 72, 71 y 74. Los datos son inventados.

**Hay señal:** ocho seguidos sobre el centro. **Se sabe la causa,** se quiere conservar, y las llamadas ya son parte del trabajo.

- **Promedio nuevo:** 72.5.
- **Cambios de un mes a otro:** 3, 4, 3, 2, 3, 1 y 3. Promedio de 2.71.

:::anota
$$72.5\pm\n{1}{2.66}\cdot2.71$$
1 abajo | $3/1.128$
:::

Los límites van de **65.3 a 79.7.** Un mes de 62 antes era de lo más normal. Ahora sería una señal de que algo se perdió, y con los límites viejos nadie la vería.

## Problemas
### Límite de abajo nuevo
Después de un cambio, el promedio es 80 y el cambio medio de un mes a otro, 3. ¿Cuál es el nuevo límite de abajo?
:::respuesta 72 0.1
Correcto.
:::
:::si 71
Se multiplica por 2.66, no por 3. El 2.66 ya incluye las tres desviaciones.
:::
:::pista
$80-2.66\cdot3$.
:::
:::solución
$80-7.98=72$.
:::
### Límites con las dos épocas juntas
Una serie de 20 meses tiene 18 cambios de 2 puntos entre meses y un salto de 12, cuando empezó el programa. ¿Cuál es el cambio medio?
:::respuesta 2.53 0.01 puntos
Correcto.
:::
:::si 2
Eso deja fuera el salto.
:::
:::pista
Son 19 cambios en total.
:::
:::solución
$(18\cdot2+12)/19=2.53$. El salto casi no ensancha los límites, y por eso el gráfico lo detecta. Si se usara la desviación de los veinte meses, sería tan grande que lo escondería.
:::
### Mes récord
Un equipo tuvo su mejor mes y la dirección pide poner ese valor como nueva referencia. ¿Qué le dices?
:::opciones
- Que un mes no muestra un nivel nuevo; se espera a ver si se mantiene y se pregunta qué lo causó :: Correcto. El siguiente probablemente vuelva hacia el promedio.
- Que está bien, porque así el equipo se exige más :: La referencia describe lo que pasa. Una meta es otra cosa, y se dibuja aparte.
- Que se recalcule todo con ese mes incluido :: Un dato movería poco el centro y no responde a lo que piden.
:::
:::pista
¿Cuáles de las cuatro condiciones se cumplen?
:::
:::solución
El mejor mes de muchos siempre tiene algo de suerte. Es [[regresion-media|regresión a la media]].
:::

## Cuándo no vale
- **Con menos de unos ocho o diez meses nuevos,** los límites son provisionales y así se rotulan.
- **Si lo que cambió fue la manera de medir,** se empieza otra serie. No es una mejora ni un deterioro.
- **Un gráfico con cinco tramos en dos años** ya no muestra nada: o hay demasiados cambios o se recalcula de más.

## En R
```r
x <- c(71, 74, 70, 73, 75, 72, 71, 74); mr <- mean(abs(diff(x)))
round(c(mean(x), mr, mean(x) - 2.66 * mr, mean(x) + 2.66 * mr), 1)   # 72.5, 2.7, 65.3 y 79.7
(18 * 2 + 12) / 19                                                   # 2.53
```

## Para el informe
"Desde que se llama a los pacientes, las citas cumplidas pasaron de 63.7 a 72.5 % y se mantienen ahí hace ocho meses. Los límites se recalcularon con ese periodo."

## Dónde leerlo
La <a href="https://www.england.nhs.uk/wp-content/uploads/2019/12/making-data-count-strengthening-your-decisions.pdf" target="_blank" rel="noreferrer">guía del servicio de salud inglés</a> describe tres costumbres al mover los límites y recomienda la prudente. En inglés.
