---
en: recall period, telescoping
simbolos: [d, "τ", "δ", "λ"]
alias: [período de recuerdo, periodo de referencia, periodo de recuerdo, telescopio, telescoping, olvido, omisión, recall period, reference period, últimos siete días, últimos doce meses, encuesta de gastos]
preguntas: ["¿Pregunto por los últimos siete días o por el último mes?", "¿Por qué los gastos cambian según el período que se pregunta?"]
respuesta: "Es el tiempo por el que preguntas. Si es corto, se cuelan hechos de antes. Si es largo, se olvidan. Uno intermedio compensa los dos errores."
formula: |
  $$\n{1}{\text{sesgo relativo}}=\n{2}{\frac{\tau}{d}}-\n{3}{\frac{\delta d}{2}}$$
  1 abajo | cuánto se equivoca, como parte del valor real
  2 arriba | lo que se cuela de antes: pesa más en un período corto
  3 abajo | lo que se olvida: pesa más en un período largo
  lee | lo que entra de más, repartido entre los días, menos lo que se olvida, que crece con los días.
figura: recuerdo
apuesta:
  p: "Cambias la pregunta de \"los últimos 14 días\" a \"los últimos 7 días\". La gente gasta lo mismo. ¿Qué pasa con el gasto diario que estimas?"
  o: [Sube, Queda igual, Baja]
  x: "Se olvida menos y pesa más lo que se cuela de antes. Las dos cosas empujan hacia arriba. En un experimento en Tanzania, el gasto en alimentos fue cerca de 7 % menor con 14 días que con 7."
confunde:
  - [sesgo-varianza, "**\"Mientras más corto el período, mejor se recuerda y más exacto es el dato.\"** Es falso para períodos muy cortos, porque lo que se cuela de antes pesa más y además casi nadie compró en esos días. La otra ficha separa sesgo y varianza en general. Aquí los dos dependen del período que eliges."]
---
## Notación
Una casa hace compras a lo largo del mes. Le preguntas cuántas hizo en los últimos $d$ días y conviertes la respuesta a compras por día.

- $d$ | **El período de recuerdo,** en días. | 
- $\lambda$ | **Las compras reales por día.** Se lee "lambda". | $20/30$ entre las cuatro
- $\tau$ | **Telescopio** (*telescoping*): cuántos días de compras anteriores se cuelan en el período. Se lee "tau". | 
- $\delta$ | **Olvido:** qué parte de las compras se deja de contar por cada día que pasa. Se lee "delta". |
- $m(t)=1-\delta t$ | **La parte de las compras de hace $t$ días que se recuerda.** |
- $R$ | **Las compras declaradas** en el período. |
- $\hat\lambda=R/d$ | **Tu estimación** de las compras por día. |
- $d_0$ | **El período en que los dos errores se compensan.** |

### Símbolos de fichas anteriores
- $n$ | **Cuántos hogares entrevistas.** | $4$
- $E,\;V$ | **Esperanza y varianza.** |
- $\text{ECM}$ | **Error cuadrático medio:** varianza más sesgo al cuadrado. |

:::anota
$$m(10)=1-\n{1}{0.02}\cdot\n{2}{10}=\n{3}{0.80}$$
1 abajo | se olvida un 2 % más por cada día
2 arriba | compras de hace diez días
3 abajo | se recuerdan ocho de cada diez
:::

## Definición y supuestos
Hay dos errores de memoria con signo contrario:

- **Omisión:** la compra ocurrió dentro del período y no se menciona.
- **Telescopio:** la compra ocurrió antes y se recuerda como más reciente, así que se cuenta.

Este es un modelo para razonar, y no una ley de la memoria. Supone que:
1. Las compras ocurren al mismo ritmo $\lambda$ todos los días.
1. El olvido crece en línea recta, con $\delta d\le1$.
1. Lo que se cuela de antes equivale siempre a $\tau$ días de compras, sea cual sea el período.
1. Para (c), las compras de cada hogar varían como un conteo de Poisson, con varianza igual a su promedio, y los hogares son independientes.

## Teorema
### a. Sesgo según el período
:::anota
$$\frac{E(\hat\lambda)-\lambda}{\lambda}=\n{1}{\frac\tau d}-\n{2}{\frac{\delta d}2}$$
1 arriba | baja cuando alargas el período
2 abajo | sube cuando lo alargas
:::
### b. Período en que se compensan
:::anota
$$d_0=\sqrt{\frac{2\n{1}{\tau}}{\n{2}{\delta}}}$$
1 arriba | si se cuela mucho, conviene un período más largo
2 abajo | si se olvida rápido, uno más corto
:::
### c. Varianza según el período
Si los errores de memoria se compensan, con $n$ hogares,
:::anota
$$V(\hat\lambda)=\frac{\lambda}{\n{1}{n}\,\n{2}{d}}$$
1 abajo | más hogares
2 abajo | más días por hogar: hacen el mismo trabajo
:::

## Demostración
**El plan.** Se cuentan las compras declaradas: las del período que se recuerdan más las que se cuelan. El olvido cambia día a día, así que se suma sobre todo el período. Al dividir entre $d$ salen los dos errores de (a). Igualarlos da (b), y (c) usa que en un conteo la varianza es igual al promedio.

### 1. Compras declaradas
De las compras de hace $t$ días se recuerda la parte $1-\delta t$. En promedio, de hoy hasta hace $d$ días se recuerda lo que corresponde a la mitad del camino, $1-\delta d/2$:
:::anota
$$E(R)=\n{1}{\lambda d}\Bigl(1-\n{2}{\frac{\delta d}2}\Bigr)+\n{3}{\lambda\tau}$$
1 abajo | las que ocurrieron
2 arriba | el olvido promedio del período
3 abajo | las que se cuelan de antes
:::
:::usa pedacitos ficha
Sumar una recta de 0 a $d$ es calcular el área de un trapecio: ancho por altura media.
:::
:::cuenta En las cuatro casas
Hacen 2, 4, 6 y 8 compras en 30 días: 20 en total, $\lambda=0.667$ por día. Con $d=6$, $\delta=0.02$ y $\tau=1$: ocurrieron 4, se recuerdan $4\cdot0.94=3.76$ y se cuelan $0.667$. Declaran $4.43$.
:::
### 2. División entre los días
Divide $E(R)$ entre $d$, resta $\lambda$ y divide entre $\lambda$:
:::anota
$$\frac{E(\hat\lambda)}\lambda-1=\Bigl(\n{1}{1}-\frac{\delta d}2\Bigr)+\frac\tau d-\n{2}{1}$$
1 arriba | las compras reales
2 abajo | se cancelan y quedan los dos errores
:::
**Queda probado (a).**
:::cuenta En las cuatro casas
$4.43/6=0.738$ por día, contra $0.667$. Sobra $10.7\,\%$, que es $\tfrac16-\tfrac{0.02\cdot6}2=0.167-0.060$.
:::
### 3. Compensación
El sesgo es cero cuando los dos errores son iguales. Multiplica por $2d$ y despeja:
:::anota
$$\frac\tau d=\frac{\delta d}2\;\Rightarrow\;2\tau=\delta\n{1}{d^2}\;\Rightarrow\;d_0=\sqrt{\frac{2\tau}\delta}$$
1 arriba | por eso al final lleva raíz
:::
**Queda probado (b).**
:::cuenta En las cuatro casas
Con $\tau=1$ y $\delta=0.02$, $d_0=\sqrt{2/0.02}=10$ días. Ahí se cuela $10\,\%$ y se olvida $10\,\%$.
:::
### 4. Varianza de un conteo
Si los errores se compensan, cada hogar declara en promedio $\lambda d$ compras. En un conteo de Poisson la varianza es ese mismo número. Al promediar $n$ hogares se divide entre $n$, y al pasar a compras por día, entre $d^2$:
:::anota
$$V(\hat\lambda)=\frac1{\n{1}{d^2}}\cdot\frac{\n{2}{\lambda d}}{n}=\frac\lambda{nd}$$
1 abajo | la varianza se divide entre el cuadrado
2 arriba | una $d$ se cancela
:::
**Queda probado (c).**
:::usa varianzas ficha
La varianza de un promedio de datos independientes es la de un dato entre $n$.
:::
:::cuenta Un hogar promedio de las cuatro casas
Hace 5 compras en 30 días, $\lambda=0.167$. Con 100 hogares y 7 días, $V=0.167/700$ y el error estándar es $0.0154$, un 9 % del valor. Con 30 días baja a $0.0075$, un 4 %.
:::

## Un ejemplo resuelto
Quieres el gasto en alimentos. De un estudio anterior sabes que se cuela un día de consumo, $\tau=1$, y que se olvida 2 % más por cada día, $\delta=0.02$.

| Período | Se cuela | Se olvida | Sesgo |
|:--|:--|:--|:--|
| 7 días | +14.3 % | −7.0 % | +7.3 % |
| 10 días | +10.0 % | −10.0 % | 0 % |
| 14 días | +7.1 % | −14.0 % | −6.9 % |
| 30 días | +3.3 % | −30.0 % | −26.7 % |

:::anota
$$\n{1}{\frac17}-\n{2}{\frac{0.02\cdot7}2}=0.143-0.070=\n{3}{0.073}$$
1 arriba | un día de más, repartido en siete
2 abajo | olvido promedio en la semana
3 arriba | dirías 107 soles por cada 100
:::

Entre 7 y 14 días la estimación cambia 14 puntos **sin que nadie haya cambiado su consumo**. Por eso dos encuestas con períodos distintos no se comparan.

:::nota Medidas reales
En Addis Abeba se comparó "los últimos 7 días" con "desde la visita anterior", hecha 7 días antes. Sin esa visita, el valor de los alimentos salió 16 % más alto, casi un día más de consumo. En Tanzania, preguntar por 14 días en lugar de 7 redujo el gasto declarado en alimentos cerca de 7 %.
:::

## Problemas
### Sesgo con un mes
Se cuela medio día de compras y se olvida 1 % más por cada día. Preguntas por los últimos 30 días. ¿De cuánto es el sesgo, en porcentaje del valor real? Usa signo menos si es hacia abajo.
:::respuesta -13.33 0.15 %
Correcto. En un mes el olvido domina.
:::
:::si -28.33
Usaste el olvido del día más lejano, 30 %. En promedio se olvida la mitad de eso.
:::
:::si -15
Ese es solo el olvido. Falta lo que se cuela de antes.
:::
:::pista
Lo que se cuela es $0.5/30$.
:::
:::pista
El olvido promedio es $0.01\cdot30/2$.
:::
:::solución
:::anota
$$\n{1}{\frac{0.5}{30}}-\n{2}{\frac{0.01\cdot30}2}=0.0167-0.15=-0.1333$$
1 arriba | casi nada, repartido en un mes
2 abajo | la mitad del olvido máximo
:::
:::
### Período que compensa
Se cuelan dos días de compras y se olvida 4 % más por cada día. ¿Con qué período se compensan los dos errores, en días?
:::respuesta 10 días
Correcto.
:::
:::si 7.07
Falta el 2 que multiplica a $\tau$.
:::
:::si 100
Falta la raíz.
:::
:::pista
Iguala $\tau/d$ con $\delta d/2$.
:::
:::solución
$$d_0=\sqrt{\frac{2\cdot2}{0.04}}=\sqrt{100}=10$$
:::
### Gastos poco frecuentes
Quieres estimar el gasto en refrigeradoras. ¿Qué período conviene?
:::opciones
- Doce meses, con una fecha que sirva de referencia :: Correcto. Es una compra que se recuerda bien y casi nadie la hizo esta semana.
- Los últimos siete días, porque se recuerda mejor :: Casi todos dirán cero. La varianza sería enorme.
- El mismo de los alimentos, para no confundir :: Cada tipo de gasto se olvida a su ritmo. Se usan períodos distintos y se convierten después.
:::
:::pista
¿De cada mil hogares, cuántos compraron una refrigeradora esta semana?
:::
:::solución
La primera.
:::
### Comparación entre dos encuestas
La encuesta A preguntó por 7 días y la B, por 30. El gasto mensual de A es 20 % mayor. ¿Qué se concluye?
:::opciones
- Que no se sabe si gastan más, porque cambió la forma de medir :: Correcto. Una diferencia así puede salir solo del período.
- Que los hogares de A gastan 20 % más :: Solo si las dos hubieran preguntado igual.
- Que A está mal, porque un período corto exagera :: B también puede estar mal, hacia abajo. Falta una medida de referencia.
:::
:::pista
¿Qué sesgo se espera con 7 días y cuál con 30?
:::
:::solución
La primera.
:::
### El mejor período con pocos hogares
Explica por qué, con una muestra pequeña, puede convenir un período más largo que $d_0$.
:::pista
Mira de qué depende la varianza en (c).
:::
:::pista
El error total junta la varianza y el cuadrado del sesgo.
:::
:::solución
La varianza es $\lambda/(nd)$: con pocos hogares es grande, y alargar el período la reduce. Cerca de $d_0$ el sesgo es casi cero y su cuadrado, más pequeño todavía. Alargar un poco $d$ agrega muy poco sesgo al cuadrado y quita varianza, así que el error total baja. Con miles de hogares la varianza ya es pequeña y conviene quedarse en $d_0$.
:::

## Cuándo no vale
- **$\tau$ y $\delta$ cambian con lo que preguntas.** Una operación se recuerda años y un café se olvida en un día. No uses los valores del ejemplo.
- **El olvido no siempre crece en línea recta.** Suele ser rápido al inicio y después más lento. La dirección de los errores es la misma, y los números cambian.
- **Los errores pueden no compensarse en cada hogar,** aunque se compensen en el promedio. Para estudiar desigualdad o pobreza eso importa.
- **Una fecha de referencia cambia todo.** Preguntar "desde la visita anterior" o "desde Fiestas Patrias" reduce lo que se cuela, y entonces conviene un período más corto.

## En R
```r
sesgo <- function(d, tau = 1, delta = .02) tau / d - delta * d / 2
round(100 * sesgo(c(7, 10, 14, 30)), 1)      # 7.3 0.0 -6.9 -26.7
sqrt(2 * 1 / .02)                             # 10 días

# error total según el período, con 100 hogares
ecm <- function(d, lam = 1/6, n = 100) lam / (n * d) + (lam * sesgo(d))^2
optimize(ecm, c(3, 40))$minimum               # algo más de 10
```

## Para el informe
:::anota
"El gasto en alimentos se preguntó por {1:los últimos 7 días} y el de bienes durables, por los últimos 12 meses. {2:Las cifras no son comparables} con las de 2022, que usó 30 días."
1 arriba | cada gasto, con su período
2 abajo | el cambio de período mueve el resultado
:::

## Dónde leerlo
- @lohr(16.3) trata los errores de medición.
- El experimento de Addis Abeba es de <a href="https://cgspace.cgiar.org/server/api/core/bitstreams/9c1569ce-9d40-4012-97f1-aca743bcc020/content" target="_blank" rel="noreferrer">Abate y otros (2020)</a>. El de Tanzania, de <a href="https://openknowledge.worldbank.org/bitstreams/103d46c2-f8d1-522d-b6ee-2d90007ae74e/download" target="_blank" rel="noreferrer">Beegle y otros</a>, con ocho formas de preguntar por el consumo.
- La oficina de estadísticas laborales de Estados Unidos resume <a href="https://www.bls.gov/cex/research_papers/pdf/recall-period.pdf" target="_blank" rel="noreferrer">lo que se sabe sobre el período de recuerdo</a>. Todo está en inglés. El modelo con $\tau$ y $\delta$ es una simplificación hecha para esta ficha.

## Explícalo sin mirar
1. Qué dos errores de memoria hay y en qué dirección va cada uno.
1. Por qué lo que se cuela de antes pesa más en un período corto.
1. Por qué dos encuestas con períodos distintos no se comparan.
1. Cuándo conviene un período más largo que el que elimina el sesgo.
:::modelo Por qué lo que se cuela pesa más en un período corto.
Si se cuela más o menos un día de compras, en una semana es uno de siete días y en un mes, uno de treinta. La cantidad que entra es la misma, pero se reparte entre menos días y el resultado por día sale más alto.
- Lo que se cuela no crece con el período.
- Al dividir entre pocos días, pesa más.
- El olvido va en la otra dirección.
falta | Decir que un período corto no tiene sesgo. Tiene menos olvido y más hechos que se cuelan.
:::
