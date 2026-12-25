---
en: inverse-variance weighting of survey estimates
simbolos: ["α", "V₁", "V₂"]
alias: [combinar dos encuestas, promedio por varianza inversa, varianza inversa, ponderar por precisión, juntar dos estimaciones, composite estimator, inverse variance]
preguntas: ["Tengo dos encuestas del mismo dato, ¿cómo las junto?", "¿Le doy más peso a la más precisa?", "¿Por qué el promedio de varias encuestas sale bajo?"]
respuesta: "Es juntar dos estimaciones independientes del mismo dato y dar más peso a la de menos varianza. Con conteos de cosas raras, ese promedio sale bajo."
formula: |
  $$\hat t=\n{1}{\alpha}\,\hat t_1+(1-\alpha)\,\hat t_2,\quad\alpha=\frac{\n{2}{V_2}}{\n{3}{V_1+V_2}}$$
  1 abajo | peso de la primera
  2 arriba | la varianza de la otra
  3 abajo | las dos varianzas
  lee | mientras más varía la segunda, más se le cree a la primera.
figura: varianza-inversa
confunde:
  - [juntar-rondas, "**\"Se promedian las dos, porque miden lo mismo.\"** Es falso si una es mucho menos precisa: le pasa su error a la otra. En la otra ficha se unen las bases de varios años. Aquí solo se tienen los dos resultados."]
---
## La idea
Dos encuestas del mismo mes estiman cuántos hogares tienen conexión a gas. Cada una trae su error. Un promedio simple desperdicia la buena.

**El mejor peso es la varianza al revés.** Si una varía cuatro veces más que la otra, cuenta cuatro veces menos. La varianza del resultado es menor que cualquiera de las dos:
:::anota
$$V=\frac{V_1\,V_2}{V_1+V_2}\;<\;\n{1}{V_1}$$
1 abajo | hasta la encuesta mala ayuda un poco
:::

**La trampa.** Esa regla pide las varianzas verdaderas, y solo se tienen las estimadas. Cuando se cuenta algo raro, las dos cosas van juntas: la muestra que por azar encontró pocos casos estima un total bajo **y también una varianza baja**. Se le da más peso justo por haber salido baja.

Un estudio de 2026 lo midió con simulaciones. Con un dato muy desigual, juntar tres encuestas así daba 25 % menos que el valor real. Con un dato parejo, el error era casi nulo.

**La corrección que propone** es dar peso según la estimación dividida entre su varianza:
:::anota
$$\alpha=\frac{\n{1}{\hat t_1/\hat V_1}}{\hat t_1/\hat V_1+\hat t_2/\hat V_2}$$
1 arriba | una varianza baja por tener un total bajo ya no da ventaja
:::
En el caso extremo el error bajó de 25 % a 13 %. Ayuda, y no lo quita todo.

## Un ejemplo resuelto
Son datos inventados. Una encuesta estima 100 mil hogares, con error estándar 20. Otra, 160 mil, con error 40.

| Regla | Peso de la primera | Total |
|:--|--:|--:|
| Mitad y mitad | 0.50 | 130 |
| Varianza inversa | 0.80 | 112 |
| Estimación entre varianza | 0.71 | 117 |

:::anota
$$\alpha=\frac{\n{1}{1600}}{400+1600}=0.80\qquad EE=\sqrt{\frac{400\cdot1600}{2000}}=17.9$$
1 arriba | $40^2$, la de la otra
:::
**Si la gente con gas está repartida por todo el país, se usa 112.** Si se concentra en pocos barrios, se usa 117 y se dice por qué.

## Problemas
### Combinación de dos encuestas
Una encuesta estima 50 con error estándar 3, y otra, 60 con error 4. ¿Cuánto da la combinación por varianza inversa?
:::respuesta 53.6
Correcto.
:::
:::si 55
Ese es el promedio simple.
:::
:::si 56.4
Pusiste los pesos al revés. La más precisa pesa más.
:::
:::si 54.3
Usaste los errores estándar. Van al cuadrado.
:::
:::pista
$\alpha=16/25$.
:::
:::solución
$$0.64\cdot50+0.36\cdot60=53.6$$
El error estándar es $\sqrt{144/25}=2.4$, menor que 3.
:::
### Encuestas que no coinciden
Dos encuestas estiman 20 % y 45 %, con errores estándar de 2 puntos. ¿Se combinan?
:::opciones
- No, primero se averigua por qué difieren :: Correcto. La diferencia es de casi 9 errores estándar. Miden cosas distintas, o una tiene un sesgo.
- Sí, y da 32.5 % :: Ese número no describe a ninguna de las dos poblaciones.
- Sí, con un error estándar de 1.4 :: El cálculo supone que las dos aciertan en promedio. Aquí es poco creíble.
:::
:::pista
El error estándar de la diferencia es $\sqrt{4+4}=2.8$.
:::
:::solución
La primera. Se comparan la pregunta, el modo, la población y las fechas.
:::

## Cuándo no vale
- **Una tiene sesgo.** La varianza no lo muestra. Una muestra enorme sin sorteo se llevaría todo el peso: ve [[combinar|combinación con una muestra sorteada]].
- **Las dos comparten gente** o distritos. No son independientes, y falta una covarianza.
- **Una varianza estimada es cero,** porque no se encontró ningún caso. Ninguna de las dos reglas funciona. Se usa el tamaño de muestra.
- **Los dos diseños son parecidos.** Entonces pesar por tamaño de muestra es sencillo y no tiene la trampa.
- **Son estudios de lugares distintos.** El efecto puede variar de verdad: [[metaanalisis|metaanálisis]].

## En R
```r
t <- c(100, 160); V <- c(20, 40)^2
junta <- function(w) sum(w * t) / sum(w)
round(c(mitad = mean(t), inversa = junta(1 / V), corregida = junta(t / V), EE = sqrt(1 / sum(1 / V))), 1)   # 130 112 117.1 17.9
round(weighted.mean(c(50, 60), 1 / c(9, 16)), 1)                                                       # 53.6
```

## Para el informe
:::anota
"Se combinaron las dos encuestas {1:dando más peso a la más precisa}. El resultado es 112 mil hogares {2:(EE 17.9)}. Las estimaciones por separado, {3:100 y 160 mil, se presentan en el anexo}."
1 arriba | la regla, dicha
2 abajo | menor que el de cada una
3 abajo | para que se pueda revisar
:::

## Dónde leerlo
- <a href="https://www150.statcan.gc.ca/n1/pub/12-001-x/2026001/article/00009-eng.pdf" target="_blank" rel="noreferrer">Grafström, Prentius y Ranlund (2026), Statistics Canada</a>, abierto y en inglés. La trampa, la corrección y las simulaciones.
