---
en: forest plot
simbolos: []
alias: [gráfico de bosque, forest plot, diagrama de bosque, gráfico de un metaanálisis, rombo del metaanálisis, leer un metaanálisis]
preguntas: ["¿Qué significan los cuadrados y el rombo?", "Varios estudios cruzan el cero. ¿El resultado total también?"]
respuesta: "Cada fila es un estudio: el cuadrado es su efecto y la línea, su intervalo. El rombo de abajo es el promedio de todos, y su ancho, su intervalo."
figura: grafico-bosque
confunde:
  - [metaanalisis, "Allí está la cuenta del promedio. Aquí, cómo se lee el gráfico que la muestra."]
  - [sesgo-publicacion, "El gráfico de embudo usa los mismos estudios para buscar los que faltan. El de bosque muestra lo que dice cada uno."]
---
## La idea
Es el gráfico que resume un metaanálisis. Se lee de izquierda a derecha y de arriba abajo:

| Parte | Lo que dice |
|:--|:--|
| Cuadrado | El efecto que halló un estudio |
| Tamaño del cuadrado | Su peso en el promedio |
| Línea horizontal | Su intervalo de 95 % |
| Línea vertical en 0 | Ningún efecto. En razones, va en 1 |
| Rombo | El promedio. Sus puntas son el intervalo |

**En qué fijarse, en orden:**
1. **El rombo.** ¿Toca la línea de ningún efecto? ¿Es un efecto que importe?
1. **Las filas entre sí.** Si los intervalos casi no se superponen, los estudios encontraron cosas distintas y el promedio dice menos.
1. **Los pesos.** Si un estudio aporta más de la mitad, el promedio es casi ese estudio.

**Una línea larga llama la atención y es la que menos sabe.** El cuadrado grande con línea corta es el estudio preciso.

**Con razones,** el eje suele ir en escala logarítmica: 0.5 y 2 quedan a la misma distancia de 1.

## Un ejemplo resuelto
Cinco evaluaciones inventadas de un programa de tutorías. El efecto está en desviaciones estándar.

| Estudio | Efecto | Error estándar | Intervalo | Peso |
|:--|--:|--:|--:|--:|
| Arequipa | 0.10 | 0.05 | 0.00 a 0.20 | 55 % |
| Cusco | 0.25 | 0.10 | 0.05 a 0.45 | 14 % |
| Ica | 0.40 | 0.20 | 0.01 a 0.79 | 3 % |
| Lima | 0.05 | 0.08 | −0.11 a 0.21 | 22 % |
| Puno | 0.30 | 0.15 | 0.01 a 0.59 | 6 % |
| **Promedio** | **0.13** | **0.04** | **0.06 a 0.21** | |

El peso es uno entre el error al cuadrado:
:::anota
$$\frac{\n{1}{1/0.05^2}}{\n{2}{725.7}}=\frac{400}{725.7}=55\,\%$$
1 arriba | Arequipa
2 abajo | la suma de los cinco
:::

Ica tiene el efecto más grande y casi no pesa. Arequipa y Lima, los precisos, dan efectos chicos, y el rombo queda cerca de ellos. **Quien mire solo los cuadrados más lejanos se llevará la idea equivocada.**

## Problemas
### Error estándar leído del gráfico
En un gráfico de bosque, la línea de un estudio va de 1 a 8.84. ¿Cuál es su error estándar?
:::respuesta 2 0.01
Correcto.
:::
:::si 3.92
Esa es la mitad de la línea. Un intervalo de 95 % tiene 1.96 errores a cada lado.
:::
:::pista
El largo total son 3.92 errores estándar.
:::
:::solución
$(8.84-1)/3.92=2$. Así se recupera el error de un informe que solo da el intervalo.
:::
### Peso de un estudio
Tres estudios tienen errores estándar de 1, 2 y 2. ¿Qué porcentaje del promedio aporta el primero?
:::respuesta 66.7 0.1 %
Correcto.
:::
:::si 50
Eso reparte según uno entre el error. El peso usa el error al cuadrado.
:::
:::pista
Los pesos son 1, 0.25 y 0.25.
:::
:::solución
$1/1.5=66.7$ %. El primero tiene la mitad del error y cuatro veces el peso de cada uno de los otros.
:::
### Lectura del conjunto
En un gráfico, las líneas de seis estudios cruzan el cero y el rombo no. ¿Qué quiere decir?
:::opciones
- Que juntos dan suficiente precisión para ver un efecto que ninguno veía solo :: Correcto. Es una de las razones para juntarlos.
- Que hay un error, porque seis estudios sin efecto no pueden dar uno :: Un intervalo que cruza el cero no dice que no hay efecto. Dice que no alcanza para verlo.
- Que el programa funciona en los seis lugares :: Se ve el promedio. En alguno puede no funcionar.
:::
:::pista
¿Qué le pasa al ancho cuando se juntan datos?
:::
:::solución
Seis resultados pequeños hacia el mismo lado son poca evidencia por separado y bastante juntos.
:::

## Cuándo no vale
- **El rombo no dice qué pasará en otro lugar.** Para eso se dibuja además el intervalo de predicción: [[heterogeneidad]].
- **Un gráfico ordenado no arregla estudios malos.** Conviene poner al lado la calidad de cada uno.
- **Si los estudios se eligieron porque salieron bien,** todos los cuadrados caerán a un lado: [[sesgo-publicacion]].

## En R
```r
library(metafor)
lugar <- c("Arequipa", "Cusco", "Ica", "Lima", "Puno")
y <- c(.10, .25, .40, .05, .30); ee <- c(.05, .10, .20, .08, .15)
m <- rma(yi = y, sei = ee, method = "FE", slab = lugar)
round(c(m$b, m$ci.lb, m$ci.ub), 2)       # 0.13, de 0.06 a 0.21
round(weights(m))                        # 55, 14, 3, 22 y 6
forest(m, order = "obs")
```

## Para el informe
"Cinco evaluaciones dieron un efecto promedio de 0.13 desviaciones (IC 95 %: 0.06 a 0.21). La de Arequipa, la más precisa, aporta más de la mitad del peso."

## Dónde leerlo
La <a href="https://doing-meta.guide/forest" target="_blank" rel="noreferrer">guía de Harrer y otros</a> muestra cómo dibujarlo en R y qué más se le puede agregar. En inglés.
