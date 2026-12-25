---
en: run chart
simbolos: []
alias: [gráfico de corrida, run chart, serie con mediana, rachas, cruces de la mediana, seguimiento sin límites]
preguntas: ["Tengo doce meses de datos. ¿Hubo un cambio?", "¿Cuántos meses seguidos arriba son demasiados?"]
respuesta: "Se dibujan los datos en orden con su mediana. Una racha demasiado larga, o muy pocos cruces de la línea, indican que algo cambió."
confunde:
  - [grafico-control, "Tiene límites y detecta un mes extremo. Aquí solo hay una línea, y se detecta un cambio que dura."]
  - [rangos, "Allí cuenta el orden de tamaño de los datos. Aquí, el orden en el tiempo."]
---
## La idea
Es el primer gráfico que conviene hacer: los datos en orden y una línea en la **mediana**. No pide una curva normal ni calcular una desviación.

Si nada cambió, cada mes cae arriba o abajo de la mediana como una moneda. Eso permite contar dos cosas:

1. **La racha más larga.** Con $n$ meses, una racha de más de $\log_2(n)+3$, redondeado, es rara.
1. **Los cruces.** Con monedas, la línea cruza la mediana cerca de la mitad de las veces. Muy pocos cruces quieren decir que los datos se quedaron de un lado y después del otro.

| Meses útiles | Racha máxima normal | Cruces mínimos normales |
|--:|--:|--:|
| 10 | 6 | 2 |
| 12 | 7 | 3 |
| 20 | 7 | 6 |
| 24 | 8 | 8 |

**Los meses que caen justo en la mediana no cuentan** ni para la racha ni para los cruces.

**Lo que casi todos hacen en su lugar** es comparar este mes con el anterior, o con el mismo mes del año pasado. Son dos puntos, y dos puntos siempre son distintos.

## Un ejemplo resuelto
Días de espera para una cita, en doce meses. Datos inventados: 14, 16, 15, 17, 13, 16, 11, 12, 10, 13, 11 y 12. En el séptimo mes se cambió la forma de dar citas.

- **Mediana:** 13. Dos meses caen justo ahí, y quedan diez útiles.
- **Racha más larga:** cinco arriba. Con diez meses se tolera hasta seis.
- **Cruces:** uno solo. Se esperaban al menos dos.

:::anota
$$P(\text{0 o 1 cruce})=\frac{\n{1}{1+9}}{\n{2}{2^9}}=2\,\%$$
1 arriba | maneras de tener ninguno o uno
2 abajo | nueve pasos entre diez meses
:::

**Hay una señal de cambio.** Los primeros seis meses quedaron arriba y los últimos, abajo.

## Problemas
### Racha más larga
Hay 32 semanas útiles. ¿Hasta cuántas seguidas del mismo lado se consideran normales?
:::respuesta 8 0 semanas
Correcto. Nueve ya sería una señal.
:::
:::si 5
Ese es $\log_2(32)$. Falta sumar 3.
:::
:::pista
$2^5=32$.
:::
:::solución
$5+3=8$. El límite crece despacio: con el doble de datos sube uno.
:::
### Cruces esperados
Una serie tiene 21 meses útiles y nada cambió. ¿Cuántas veces se espera que cruce la mediana?
:::respuesta 10 0 veces
Correcto.
:::
:::si 21
Hay 20 pasos entre 21 meses, y solo la mitad cruza.
:::
:::pista
En cada paso, cruzar es una moneda.
:::
:::solución
$20/2=10$.
:::
### Comparación con el mes anterior
Un tablero marca en rojo cada mes que sale peor que el anterior. ¿Qué problema tiene?
:::opciones
- Marca rojo cerca de la mitad de los meses aunque nada cambie :: Correcto. El equipo aprende a no mirarlo o a inventar razones.
- Ninguno, porque avisa a tiempo :: Avisa todo el tiempo, y casi siempre de nada.
- Que debería comparar con el mismo mes del año pasado :: Sigue siendo una comparación entre dos puntos.
:::
:::pista
¿Cuántas veces un número al azar es menor que el anterior?
:::
:::solución
Un aviso que suena la mitad de las veces no distingue nada. La serie completa sí.
:::

## Cuándo no vale
- **Con menos de diez meses** no hay forma de ver una racha.
- **No avisa de un solo mes malo.** Un punto lejísimos cuenta igual que uno apenas arriba. Para eso está el [[grafico-control]].
- **Con una tendencia de siempre,** como una población que crece, la mediana no representa nada.

## En R
```r
x <- c(14, 16, 15, 17, 13, 16, 11, 12, 10, 13, 11, 12)
lado <- sign(x - median(x)); lado <- lado[lado != 0]; n <- length(lado)
c(racha = max(rle(lado)$lengths), tope = round(log2(n) + 3))          # 5 y 6
c(cruces = sum(diff(lado) != 0), minimo = qbinom(.05, n - 1, .5))     # 1 y 2
```

## Para el informe
"La espera bajó de forma sostenida desde julio: la serie cruza la mediana una sola vez en doce meses, menos de lo que se esperaría si nada hubiera cambiado."

## Dónde leerlo
La <a href="https://anhoej.github.io/qicharts2/articles/qicharts2.html" target="_blank" rel="noreferrer">guía del paquete qicharts2</a> explica estas dos reglas y recomienda empezar por este gráfico. En inglés.
