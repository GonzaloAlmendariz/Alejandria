---
en: benchmark forecasts, naive, seasonal naive, drift
simbolos: ["h"]
alias: [pronóstico, pronosticar, proyección, método ingenuo, naive, pronóstico de referencia, benchmark, proyectar ventas]
preguntas: ["¿Cómo hago una proyección sencilla?", "¿Cómo sé si un modelo complicado vale la pena?"]
respuesta: "El último dato, el del mismo mes del año pasado o la línea entre el primero y el último ya son pronósticos. Un modelo solo sirve si les gana."
formula: |
  $$\hat y_{T+h}=\n{1}{y_T}+\n{2}{h}\cdot\n{3}{\frac{y_T-y_1}{T-1}}$$
  1 abajo | el último dato
  2 arriba | cuántos periodos adelante
  3 arriba | lo que cambió en promedio por periodo
  lee | el pronóstico con deriva es el último dato más h por el cambio promedio.
figura: pronostico-simple
confunde:
  - [prediccion, "Ahí se predice a una persona nueva con las demás. Aquí, el futuro de una misma serie, y la duda crece con la distancia."]
---
## La idea
Antes de usar un modelo se calculan cuatro pronósticos que no necesitan ninguno:

| Método | El próximo valor será | Conviene cuando |
|:--|:--|:--|
| Promedio | el promedio de todo | la serie va y viene sobre un nivel fijo |
| Último dato | igual al último | cambia de nivel sin aviso, como un precio |
| Mismo mes del año pasado | igual a ese mes | manda la estación |
| Deriva | el último más el cambio promedio | sube o baja a paso parejo |

Son la **vara para medir** lo demás. Muchos modelos de pago no le ganan al mismo mes del año pasado.

**La duda crece con la distancia.** Si cada paso tiene un error de tamaño $s$ y los errores no se relacionan, tras $h$ pasos las varianzas se suman. Para el último dato:
:::anota
$$\text{margen}=1.96\cdot\n{1}{s}\cdot\n{2}{\sqrt h}$$
1 abajo | desviación de los cambios de un periodo
2 arriba | cuatro pasos: el doble de margen
:::

## Un ejemplo resuelto
La serie inventada de atenciones por trimestre: 16, 24, 22, 30, 24, 32, 30, 38. Se quiere el próximo, un primer trimestre.

- **Promedio:** 27.
- **Último dato:** 38.
- **Mismo trimestre del año pasado:** 24.
- **Deriva:** $38+(38-16)/7=41.1$.

Los cuatro son muy distintos, y dicen qué falta. El primer trimestre siempre es bajo, así que 38 y 41 exageran. La serie sube 8 por año, así que 24 se queda corto. Sumando lo que se sabe de cada uno sale $24+8=32$.

Un modelo que diga cerca de 32 está aprovechando las dos cosas. Uno que diga 40 no vio la estación.

## Problemas
### Pronóstico con deriva
Una serie de 11 meses empezó en 40 y va en 60. ¿Cuánto pronostica la deriva para dentro de 3 meses?
:::respuesta 66
Correcto.
:::
:::si 65.45
Dividiste entre 11. Entre 11 meses hay 10 cambios.
:::
:::si 62
Avanzaste un solo mes.
:::
:::pista
El cambio promedio es $20/10$.
:::
:::solución
$60+3\cdot2=66$.
:::
### Margen a cuatro meses
Se pronostica con el último dato. Los cambios de un mes a otro tienen una desviación estándar de 5. ¿Cuál es el margen al 95 % para dentro de 4 meses?
:::respuesta 19.6
Correcto.
:::
:::si 9.8
Ese es el margen para el mes que viene.
:::
:::si 39.2
Multiplicaste por 4. Lo que se suma son las varianzas, así que el margen crece con la raíz.
:::
:::pista
$1.96\cdot5\cdot\sqrt4$.
:::
:::solución
$1.96\cdot5\cdot2=19.6$.
:::
### Modelo que se quiere vender
Una empresa ofrece un modelo de demanda con un error promedio de 9 %. ¿Qué se le pide antes de comprarlo?
:::opciones
- El error que habría tenido repetir el mismo mes del año pasado :: Correcto. Si es 8 %, el modelo no aporta nada.
- Que explique el algoritmo :: Puede interesar después. Primero hay que saber si sirve.
- Que baje de 5 % :: Ninguna cifra es buena o mala sin comparar. Hay series fáciles y difíciles.
:::
:::pista
¿Cuál es la alternativa gratis?
:::
:::solución
Los dos errores se miden en los mismos meses, y en meses que el modelo no usó: [[error-pronostico|error de un pronóstico]].
:::

## Cuándo no vale
- **Si algo va a cambiar,** como una ley o una tienda nueva, ninguna regla del pasado lo sabe. Se arman escenarios y se dice que lo son.
- **La deriva depende de dos datos.** Si el primero o el último fue raro, la línea también.
- **Muy lejos,** la deriva da valores imposibles: porcentajes sobre 100 o ventas negativas.
- **El margen supone errores sin relación.** Si un mes alto suele seguir a otro alto, se queda corto.
- **Con varios pronósticos a la mano** conviene promediarlos: [[combinar-pronosticos]]. Si deben sumar un total, [[pronosticos-suman]].

## En R
```r
y <- c(16, 24, 22, 30, 24, 32, 30, 38); n <- length(y)
c(promedio = mean(y), ultimo = y[n], anio_pasado = y[n - 3], deriva = y[n] + (y[n] - y[1]) / (n - 1))
# 27 38 24 41.14
1.96 * 5 * sqrt(1:4)                                                     # 9.8 13.9 17.0 19.6
```

## Para el informe
"Se proyectan 3200 atenciones para el primer trimestre. Repetir el dato del año pasado daría 2400, y seguir la tendencia sin mirar la época, 4100. El cálculo junta las dos cosas."

## Dónde leerlo
<a href="https://otexts.com/fpp2/toolbox.html" target="_blank" rel="noreferrer">Forecasting: Principles and Practice, capítulo 3</a>, de Hyndman y Athanasopoulos, en inglés: los métodos de referencia, con sus intervalos.
