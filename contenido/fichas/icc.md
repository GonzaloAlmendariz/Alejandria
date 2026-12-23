---
en: intraclass correlation coefficient
simbolos: [ICC, "ρ", roh]
alias: [correlación intraclase, coeficiente de correlación intraclase, rho, roh, tasa de homogeneidad, homogeneidad, intraclass correlation, parecido entre vecinos, δ]
preguntas: ["¿Cuánto se parecen los vecinos?", "¿Cómo mido si mis manzanas son homogéneas?"]
respuesta: "Mide cuánto se parecen dos personas del mismo grupo. Va de casi cero, si dan igual que dos cualesquiera, a uno, si son idénticas."
formula: '\text{ICC}=1-\frac B{B-1}\cdot\frac{\text{SC}_{\text{dentro}}}{\text{SC}_{\text{total}}}'
figura: mudanza
apuesta:
  p: "La mitad de los hogares de la Ciudad se muda al azar. Nadie cambia lo que gasta. ¿Qué pasa con el error de elegir cuatro manzanas completas?"
  o: [Baja, "Queda igual, porque el gasto es el mismo", Sube]
  x: "Al mezclarse, cada manzana se parece más a la ciudad entera. Elegir unas u otras importa menos."
confunde:
  - [covarianza, "Allí se correlacionan dos variables de la misma persona. Aquí, la misma variable en dos personas del mismo grupo."]
  - [entre-dentro, "Es la misma partición de la varianza, puesta en la escala de una correlación."]
---
## Notación
Las cuatro casas gastan 2, 4, 6 y 8. A y B forman una manzana; C y D, la otra.
- $C$ | **Cuántos grupos hay.** | $2$
- $B$ | **Cuántas unidades tiene cada grupo,** todas iguales. $N=CB$. | $2$
- $y_{gj}$ | **El dato de la unidad $j$ del grupo $g$.** | $2,4\mid6,8$
- $d_{gj}=y_{gj}-\bar y_{\mathcal U}$ | **Cuánto se aparta del promedio de todos.** | $-3,-1\mid1,3$
- $\text{SC}_{\text{total}}$ | **Suma de cuadrados total.** $\sum_g\sum_jd_{gj}^2$ | $20$
- $\text{SC}_{\text{dentro}}$ | **Cuadrados respecto al promedio de cada grupo.** | $1+1+1+1=4$
- $\text{ICC}$ | **La correlación intraclase.** | $1-2\cdot\tfrac4{20}=0.6$

## Definición y supuestos
La **correlación intraclase** es la correlación entre dos unidades distintas elegidas al azar de un mismo grupo:
$$\text{ICC}=\frac{\text{promedio de }d_{gj}\,d_{gk}\text{ sobre las parejas del mismo grupo}}{\text{promedio de }d_{gj}^2\text{ sobre todos}}$$

Se supone que todos los grupos tienen el mismo tamaño $B\ge2$ y que no todos los datos son iguales. Es una propiedad de la población y de cómo está repartida, no de tu muestra.

## Teorema
### a. Una cuenta corta
$$\text{ICC}=1-\frac B{B-1}\cdot\frac{\text{SC}_{\text{dentro}}}{\text{SC}_{\text{total}}}$$
### b. Sus límites
$$-\frac1{B-1}\le\text{ICC}\le1$$
### c. Fija la distancia entre grupos
$$\frac{\text{SC}_{\text{entre}}}{\text{SC}_{\text{total}}}=\frac{1+(B-1)\,\text{ICC}}B$$

## Demostración
### 1. Elevar al cuadrado la suma de un grupo
En un grupo, la suma de los $d$ es $B(\bar y_{\mathcal Ug}-\bar y_{\mathcal U})$. Al cuadrado, una suma da sus cuadrados más todos los productos de parejas:
$$B^2(\bar y_{\mathcal Ug}-\bar y_{\mathcal U})^2=\sum_jd_{gj}^2+\sum_{j\ne k}d_{gj}d_{gk}$$
:::usa sumatorias
$(a+b)^2=a^2+b^2+2ab$, con cualquier número de sumandos.
:::
:::cuenta En las cuatro casas
Primera manzana: $(-4)^2=16=(9+1)+2\cdot3$.
:::
### 2. Juntar los grupos
Suma sobre $g$. A la izquierda queda $B\cdot\text{SC}_{\text{entre}}$, porque $\text{SC}_{\text{entre}}=\sum_gB(\bar y_{\mathcal Ug}-\bar y_{\mathcal U})^2$. A la derecha, la suma de cuadrados total más todos los productos:
$$\sum_g\sum_{j\ne k}d_{gj}d_{gk}=B\,\text{SC}_{\text{entre}}-\text{SC}_{\text{total}}$$
:::cuenta En las cuatro casas
$2\cdot16-20=12$. Los productos son $3,3,3,3$.
:::
### 3. Pasar a promedios
Hay $CB(B-1)$ parejas ordenadas y $CB$ datos. Al dividir los dos promedios, $CB$ se cancela:
$$\text{ICC}=\frac{B\,\text{SC}_{\text{entre}}-\text{SC}_{\text{total}}}{(B-1)\,\text{SC}_{\text{total}}}$$
Despeja $\text{SC}_{\text{entre}}/\text{SC}_{\text{total}}$ y sale **(c)**.
:::cuenta En las cuatro casas
$12/(1\cdot20)=0.6$.
:::
### 4. Usar lo de dentro
Reemplaza $\text{SC}_{\text{entre}}=\text{SC}_{\text{total}}-\text{SC}_{\text{dentro}}$. El numerador queda $(B-1)\text{SC}_{\text{total}}-B\,\text{SC}_{\text{dentro}}$. Divide. **Queda probado (a).**
:::usa entre-dentro
El total es lo de entre más lo de dentro.
:::
### 5. Los extremos
$\text{SC}_{\text{dentro}}$ está entre 0 y el total. Si es 0, todos los del grupo son idénticos y la ICC es 1. Si es todo el total, los grupos tienen el mismo promedio y sale $1-\tfrac B{B-1}=-\tfrac1{B-1}$. **Queda probado (b).**
:::nota Una correlación negativa
Aparece cuando los grupos son más variados que la población al azar, como hogares donde siempre hay un adulto y un niño. Con grupos grandes, el límite de abajo es casi cero.
:::

## Un ejemplo resuelto
**La Ciudad.** De la suma de cuadrados total, 22.4 % está dentro de las 36 manzanas de 25 hogares.
$$\text{ICC}=1-\frac{25}{24}\cdot0.224\approx0.77$$
Es enorme. Está así para que el efecto se vea. En la realidad:

| Contexto | ICC |
|---|---|
| Muchas variables de hogares, según Naciones Unidas | 0.03 a 0.05 |
| Consumo mensual, Laos y Camboya | 0.07 a 0.21 |
| Logro escolar en primaria, Perú | 0.35 a 0.45 |

:::nota Dónde se ve la diferencia
En el control de la figura, 0.28 se parece a un colegio y 0.05, a un barrio. Desde el capítulo 7, la Ciudad usa 0.28.
:::

## Problemas
### Tres manzanas
Tres manzanas de dos hogares gastan (10, 12), (14, 16) y (18, 20). El promedio es 15. ¿Cuánto vale la ICC?
:::respuesta 0.8286 0.005
Correcto: los vecinos se parecen mucho.
:::
:::si 0.9143
Olvidaste el factor $B/(B-1)$, que aquí es 2.
:::
:::si 0.1714
Falta restar de 1.
:::
:::pista
Dentro: cada hogar está a 1 del promedio de su manzana. Total: $25+9+1+1+9+25$.
:::
:::solución
$\text{SC}_{\text{dentro}}=6$ y $\text{SC}_{\text{total}}=70$. $1-2\cdot\tfrac6{70}\approx0.829$.
:::
### El límite de abajo
¿Cuál es el valor más bajo que puede tener la ICC con grupos de 5?
:::respuesta -0.25
Correcto: −1/4.
:::
:::si -1
Eso solo se alcanza con grupos de 2.
:::
:::si 0
Puede ser negativa, si los de un mismo grupo son más distintos entre sí que dos cualesquiera.
:::
:::pista
$-1/(B-1)$.
:::
:::solución
$-1/4=-0.25$.
:::
### ¿Qué ICC es mayor?
En una encuesta por manzanas, ¿cuál de estas variables tendrá la ICC más alta?
:::opciones
- Si la vivienda tiene desagüe :: Correcto. La red llega a toda la manzana o no llega.
- La edad de quien responde :: En casi todas las manzanas vive gente de todas las edades.
- Si la persona es zurda :: No hay razón para que los zurdos vivan juntos.
:::
:::pista
¿Qué cosa comparten los vecinos por vivir donde viven?
:::
:::solución
La primera. Por eso cada variable tiene su propio efecto de diseño.
:::
### De la ICC a los promedios
Con grupos de 10 y una ICC de 0.2, ¿qué porcentaje de la suma de cuadrados total está entre grupos?
:::respuesta 28
Correcto. Aunque la ICC fuera cero, sería 10 %: los promedios de grupos armados al azar también difieren.
:::
:::si 20
La ICC no es directamente esa proporción. Usa la parte (c).
:::
:::pista
$(1+9\cdot0.2)/10$.
:::
:::solución
$(1+1.8)/10=0.28$.
:::
### Mudarse no cambia el total
Explica con (c) por qué, si mudas hogares sin cambiar su gasto, $\text{SC}_{\text{total}}$ queda igual y la ICC baja solo si los promedios de manzana se acercan.
:::pista
¿De qué depende $\text{SC}_{\text{total}}$?
:::
:::solución
$\text{SC}_{\text{total}}$ usa los datos y su promedio general, sin mirar en qué manzana está cada uno. En (c), con $B$ y el total fijos, la ICC sube y baja junto con $\text{SC}_{\text{entre}}$, que mide cuánto difieren los promedios de manzana.
:::

## Cuándo no vale
- **Con grupos de distinto tamaño** hay varias versiones y no coinciden del todo. Los programas suelen estimarla con un [[multinivel|modelo multinivel]].
- **Estimada con pocos grupos es muy insegura.** Con 10 manzanas puede salir 0.02 o 0.20 por casualidad.
- **No viaja intacta de un país a otro,** ni de una variable a otra.

## En R
```r
icc <- function(y, g) {            # grupos del mismo tamaño
  B <- length(y) / length(unique(g))
  1 - B / (B - 1) * sum((y - ave(y, g))^2) / sum((y - mean(y))^2)
}
icc(c(2, 4, 6, 8), c(1, 1, 2, 2))  # 0.6
```

## Para el informe
"La correlación intraclase del gasto dentro de las manzanas fue de 0.08."

## Dónde leerlo
@lohr(5.2) la define con conglomerados iguales y la usa para comparar diseños.

## Explícalo sin mirar
1. Qué pareja de personas compara la ICC.
1. Por qué puede ser negativa.
1. Por qué los promedios de grupos armados al azar también son distintos.
1. Una variable con ICC alta y otra con ICC casi cero, de tus encuestas.
