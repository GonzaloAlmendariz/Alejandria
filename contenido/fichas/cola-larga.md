---
en: heavy tails, Pareto distribution
simbolos: ["α"]
alias: [cola pesada, colas pesadas, heavy tails, distribución de Pareto, Pareto distribution, regla 80/20, ley de potencias, power law, pocos casos concentran el total]
preguntas: ["Un solo hogar cambia el promedio de toda la encuesta. ¿Qué hago?", "¿De dónde sale que el 20 % concentra el 80 %?"]
respuesta: "En ingresos, daños o empresas, unos pocos casos llevan buena parte del total. Ahí el promedio de la muestra salta y su margen de error engaña."
formula: |
  $$\n{1}{0.20}^{\,1-1/\n{2}{1.16}}=80\,\%$$
  1 abajo | la parte más rica
  2 abajo | qué tan rápido baja la cola
  lee | cero punto dos, elevado a uno menos uno entre uno punto uno seis: ochenta por ciento.
figura: cola-larga
confunde:
  - [atipicos, "**\"Es un atípico, se quita.\"** En una cola larga los valores enormes son parte de la población. Quitarlos borra parte del total."]
  - [gini, "El Gini mide cuánta desigualdad hay. Aquí se ve qué le hace esa desigualdad a una estimación."]
---
## La idea
En una campana nadie mide tres metros. En los ingresos, sí hay quien gana mil veces más que otro. **Una cola larga baja tan despacio que lo enorme no es imposible, solo poco común.**

El modelo más simple es el de **Pareto**. Por encima de un mínimo $m$:
:::anota
$$P(X>x)=\Bigl(\n{1}{\frac mx}\Bigr)^{\n{2}{\alpha}}$$
1 arriba | el mínimo entre el valor
2 arriba | cuanto más chico, más larga la cola
:::

**Cuánto se concentra** depende solo de $\alpha$. La parte $q$ más rica lleva $q^{1-1/\alpha}$ del total:

| $\alpha$ | El 20 % de arriba lleva | El 1 % de arriba lleva |
|--:|--:|--:|
| 3 | 34 % | 5 % |
| 2 | 45 % | 10 % |
| 1.5 | 58 % | 22 % |
| 1.16 | 80 % | 53 % |

**Con $\alpha$ de 2 o menos la varianza es infinita.** El error estándar que calcula el programa es un número, pero no mide nada estable. Con 1 o menos, ni el promedio existe.

## Un ejemplo resuelto
Una población con mínimo 1 y $\alpha=1.5$ tiene un promedio de 3. Se sacan 5000 muestras de mil casos cada una, por computadora:

| | Resultado |
|:--|--:|
| Promedios por debajo del real | 67 % |
| Intervalos de 95 % que aciertan | 76 % |
| Parte del total que lleva un solo caso, en 1 de cada 10 muestras | 14 % o más |

:::anota
$$\frac{\alpha}{\alpha-1}=\frac{\n{1}{1.5}}{\n{2}{0.5}}=3$$
1 arriba | el promedio existe
2 abajo | si alfa se acerca a 1, se dispara
:::

**La mayoría de las encuestas sale baja, y unas pocas, altísimas.** No es sesgo en promedio. Es que casi nunca cae un caso enorme en la muestra, y sin él falta parte del total.

**Qué se hace en la práctica:** informar la mediana, cubrir a los más grandes con un censo aparte, y mirar cuánto cambia el resultado al quitar un caso.

## Problemas
### Más de cinco veces el mínimo
Los daños por inundación siguen una Pareto con mínimo de 1000 soles y $\alpha=2$. ¿Qué porcentaje pasa de 5000?
:::respuesta 4 0.05 %
Correcto.
:::
:::si 20
Falta elevar a alfa.
:::
:::si 96
Esos son los que no pasan.
:::
:::pista
$(1000/5000)^2$.
:::
:::solución
$0.2^2=4\,\%$.
:::
### Parte del 4 % más grande
Las ventas de las empresas siguen una Pareto con $\alpha=2$. ¿Qué porcentaje del total vende el 4 % más grande?
:::respuesta 20 0.2 %
Correcto. Cinco veces lo que le tocaría.
:::
:::si 4
Eso sería si todas vendieran lo mismo.
:::
:::si 0.16
Elevaste al cuadrado. El exponente es $1-1/2$.
:::
:::pista
$0.04^{0.5}$.
:::
:::solución
$\sqrt{0.04}=0.20$.
:::
### Un hogar enorme
En una encuesta de gasto, un hogar aporta el 40 % del total de su distrito. Se revisó y el dato es correcto. ¿Qué se hace?
:::opciones
- Se informa la mediana, y el total con y sin ese hogar :: Correcto. También se puede recortar su peso y decirlo.
- Se borra, porque es un atípico :: Es real, y en la población hay otros como él.
- Nada, el error estándar ya lo tiene en cuenta :: Con una cola así, ese error estándar también depende de ese hogar.
:::
:::pista
¿Qué pasaría en otra muestra sin ese hogar?
:::
:::solución
Para la próxima ronda se arma un estrato con los hogares o empresas más grandes, y se los visita a todos: [[recorte]].
:::

## Cuándo no vale
- **No todo lo inclinado tiene cola larga.** Muchos ingresos se describen mejor con una [[lognormal]] en el centro y una Pareto solo arriba.
- **Alfa se estima con los pocos casos más altos,** y depende de dónde se ponga el corte. Se prueba con varios.
- **El 80/20 no es una ley.** Es lo que sale con un alfa de 1.16. En cada caso se calcula.

## En R
```r
a <- c(3, 2, 1.5, 1.16)
round(100 * 0.20^(1 - 1 / a)); round(100 * 0.01^(1 - 1 / a))    # 34 45 58 80 y 5 10 22 53
set.seed(2)
m <- replicate(5000, mean(runif(1000)^(-1 / 1.5)))
mean(m < 3)                                                      # cerca de 0.67
acierta <- replicate(5000, { x <- runif(1000)^(-1 / 1.5); abs(mean(x) - 3) < 1.96 * sd(x) / sqrt(1000) })
mean(acierta)                                                    # cerca de 0.76
```

## Para el informe
"El 1 % de las empresas concentra una quinta parte de las ventas. Por eso se informa la mediana y las grandes se encuestaron todas."

## Dónde leerlo
El comienzo del libro de Nair, Wierman y Zwart explica <a href="https://assets.cambridge.org/97813165/11732/excerpt/9781316511732_excerpt.pdf" target="_blank" rel="noreferrer">qué es una cola pesada y por qué no es una rareza</a>. En inglés.
