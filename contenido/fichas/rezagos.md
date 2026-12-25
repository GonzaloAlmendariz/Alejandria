---
en: distributed lag, long-run multiplier
simbolos: []
alias: [rezagos, efecto con rezago, distributed lag, efecto inmediato y de largo plazo, multiplicador de largo plazo, Koyck, efecto acumulado en el tiempo, adstock]
preguntas: ["La campaña fue en marzo. ¿Hasta cuándo dura su efecto?", "¿El efecto total es más que el del primer mes?"]
respuesta: "Un cambio de hoy puede seguir actuando los meses siguientes. El efecto total suma todos, y puede ser varias veces el inmediato."
figura: rezagos
confunde:
  - [suavizamiento, "Usa los mismos pesos que se achican, para pronosticar. Aquí describen cuánto dura un efecto."]
  - [exposicion-choque, "Allí el efecto depende de quién estuvo expuesto. Aquí, de cuánto tiempo pasó."]
---
## La idea
Una campaña de marzo vende algo en marzo, algo en abril y un poco en mayo. Mirar solo marzo se queda corto.

**La forma más simple de escribirlo:** cada mes conserva una parte de lo del mes anterior.
:::anota
$$y_t=\n{1}{\phi}\,y_{t-1}+\n{2}{\beta}\,x_t+\dots$$
1 arriba | lo que queda del mes pasado
2 abajo | efecto inmediato
:::

Un impulso de una sola vez deja $\beta$ el primer mes, $\beta\phi$ el segundo, $\beta\phi^2$ el tercero. Sumados:
:::anota
$$\frac{\n{1}{\beta}}{\n{2}{1-\phi}}$$
1 arriba | el primer mes
2 abajo | con $\phi=0.6$, el total es 2.5 veces
:::

**El mismo número contesta otra pregunta:** cuánto subirá $y$ al final si $x$ sube y se queda arriba.

**La otra forma** es poner $x$ de este mes, del anterior y del anterior a ese, cada uno con su coeficiente. Es más libre y pide más datos: como esos valores se parecen entre sí, los coeficientes salen inestables. Su suma suele ser más confiable que cada uno.

## Un ejemplo resuelto
Una campaña inventada, con $\beta=2$ y $\phi=0.6$. Las ventas están en miles, por cada mil soles gastados una sola vez.

| Mes | 1 | 2 | 3 | 4 | 5 |
|:--|--:|--:|--:|--:|--:|
| Efecto del mes | 2.00 | 1.20 | 0.72 | 0.43 | 0.26 |
| Acumulado | 2.00 | 3.20 | 3.92 | 4.35 | 4.61 |

:::anota
$$\frac{2}{\n{1}{1-0.6}}=5$$
1 abajo | lo que se pierde cada mes
:::

**El primer mes muestra el 40 % del efecto.** A los cinco meses se ve el 92 %. Si el informe se cierra en marzo, dirá que la campaña rindió menos de la mitad de lo que rindió.

## Problemas
### Efecto total
Un gasto tiene un efecto inmediato de 3 y cada mes se conserva la cuarta parte. ¿Cuál es el efecto total?
:::respuesta 4 0.005
Correcto.
:::
:::si 3.75
Faltan los meses siguientes al segundo.
:::
:::pista
$3/(1-0.25)$.
:::
:::solución
$4$. Con tan poca memoria, dos meses ya muestran casi todo: 3.75 de 4.
:::
### Parte visible a los tres meses
Cada mes se conserva la mitad del efecto anterior. ¿Qué porcentaje del efecto total se ha visto al cabo de tres meses?
:::respuesta 87.5 0.1 %
Correcto.
:::
:::si 50
Eso se ve el primer mes.
:::
:::pista
$1-0.5^3$.
:::
:::solución
$0.5+0.25+0.125=0.875$.
:::
### Meses de medición
Un piloto de capacitación se evalúa el mismo mes en que termina, y no se ve efecto en los ingresos. ¿Qué conviene decir?
:::opciones
- Que no hubo efecto inmediato, y que el ingreso suele tardar; falta medir después :: Correcto. Conviene fijar los meses de medición antes de empezar.
- Que el programa no sirve :: Se midió un solo punto de un efecto que puede crecer.
- Que el efecto aparecerá más adelante :: Es posible y no se sabe. No se afirma sin medir.
:::
:::pista
¿Cuándo se espera que actúe?
:::
:::solución
El calendario de medición sale de cómo se cree que funciona el programa.
:::

## Cuándo no vale
- **Si los errores de un mes dependen de los del anterior,** $\phi$ sale mal estimado, y con él el efecto total.
- **Si $\phi$ está cerca de 1,** un error pequeño cambia mucho el total: con 0.90 es 10 veces y con 0.95, 20.
- **La forma supone que el efecto solo baja.** Algunos empiezan en cero y crecen.
- **Si el gasto se decide según las ventas,** la relación va en los dos sentidos.

## En R
```r
e <- 2 * .6^(0:4); round(rbind(e, cumsum(e)), 2)     # acumulado: 4.61
2 / (1 - .6)                                         # 5
round(cumsum(e)[c(1, 5)] / 5, 2)                     # 0.40 y 0.92
```

## Para el informe
"Cada mil soles de publicidad se asocian con 2 mil en ventas el mismo mes y con 5 mil en total. Cerca del 90 % del efecto se ve en los primeros cinco meses."

## Dónde leerlo
Un <a href="https://reed.edu:443/economics/parker/312/tschapters/S13_Ch_3.pdf" target="_blank" rel="noreferrer">capítulo de Jeffrey Parker</a> desarrolla estos modelos y sus problemas. Para pronosticar con rezagos, <a href="https://otexts.com/fpp2/lagged-predictors.html" target="_blank" rel="noreferrer">el libro de Hyndman y Athanasopoulos</a>. En inglés.
