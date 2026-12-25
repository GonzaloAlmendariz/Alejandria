---
en: intraclass correlation coefficient
simbolos: [ICC, "ρ", roh]
alias: [correlación intraclase, coeficiente de correlación intraclase, rho, roh, tasa de homogeneidad, homogeneidad, intraclass correlation, parecido entre vecinos, δ]
preguntas: ["¿Cuánto se parecen los vecinos?", "¿Cómo mido si mis manzanas son homogéneas?"]
respuesta: "Mide cuánto se parecen dos personas del mismo grupo. Va de casi cero, si dan igual que dos cualesquiera, a uno, si son idénticas."
formula: |
  $$\n{1}{\text{ICC}}=\n{2}{1}-\n{3}{\frac B{B-1}}\cdot\n{4}{\frac{\text{SC}_{\text{dentro}}}{\text{SC}_{\text{total}}}}$$
  1 arriba | cuánto se parecen los de un mismo grupo
  2 abajo | empiezas en "idénticos"
  3 arriba | un ajuste: con grupos de 25 es 1.04
  4 abajo | quitas la parte de las diferencias que hay dentro del grupo
  lee | uno menos la parte de las diferencias que está dentro de los grupos, multiplicada antes por $B$ entre $B$ menos uno.
figura: mudanza
apuesta:
  p: "La mitad de los hogares de la Ciudad se muda al azar. Nadie cambia lo que gasta. ¿Qué pasa con el error de elegir cuatro manzanas completas?"
  o: [Baja, "Queda igual, porque el gasto es el mismo", Sube]
  x: "Al mezclarse, cada manzana se parece más a la ciudad entera. Elegir unas u otras importa menos."
confunde:
  - [entre-dentro, "**\"Una correlación de 0.05 se puede ignorar.\"** Es falso si hay muchas entrevistas por grupo. Con 20 por manzana, la varianza casi se duplica. La otra ficha tiene la misma partición de la varianza. Aquí se pone en la escala de una correlación."]
  - [covarianza, "Allí se correlacionan dos variables de la misma persona. Aquí, la misma variable en dos personas del mismo grupo."]
---
## Notación
Las cuatro casas gastan 2, 4, 6 y 8. A y B forman una manzana; C y D, la otra.
:::anota
$$\n{1}{d}_{\n{2}{g}\n{3}{j}}=\n{4}{y_{gj}}-\bar y_{\mathcal U}$$
1 arriba | cuánto se aparta del promedio de todos
2 abajo | en qué manzana vive
3 abajo | cuál de las casas de esa manzana
4 arriba | lo que gasta esa casa
:::
- $C$ | **Cuántos grupos hay.** | $2$
- $B$ | **Cuántas unidades tiene cada grupo,** todas iguales. $N=CB$. | $2$
- $y_{gj}$ | **El dato de la unidad $j$ del grupo $g$.** | $2,4\mid6,8$
- $d_{gj}=y_{gj}-\bar y_{\mathcal U}$ | **Cuánto se aparta del promedio de todos.** | $-3,-1\mid1,3$
- $\text{SC}_{\text{total}}$ | **Suma de cuadrados total.** $\sum_g\sum_jd_{gj}^2$ | $20$
- $\text{SC}_{\text{dentro}}$ | **Cuadrados respecto al promedio de cada grupo.** | $1+1+1+1=4$
- $\text{ICC}$ | **La correlación intraclase.** | $1-2\cdot\tfrac4{20}=0.6$
- $\text{SC}_{\text{entre}}$ | **Cuadrados entre los promedios de los grupos y el general,** contados una vez por unidad. | $16$

### Símbolos de fichas anteriores
- $g,\;j,\;k$ | **El grupo y dos de sus unidades.** |
- $\bar y_{\mathcal Ug},\;\bar y_{\mathcal U}$ | **El promedio real del grupo y el de todos.** | $3$ y $7$, y $5$

## Definición y supuestos
La **correlación intraclase** es la correlación entre dos unidades distintas elegidas al azar de un mismo grupo:
:::anota
$$\text{ICC}=\frac{\n{1}{\text{promedio de }d_{gj}\,d_{gk}\text{, por parejas de vecinos}}}{\n{2}{\text{promedio de }d_{gj}^2\text{, de todos}}}$$
1 arriba | suma si los dos gastan de más, o los dos de menos
2 abajo | lo más que podría sumar: cada quien consigo mismo
lee | cuando un vecino está por encima del promedio, qué tan seguido y qué tanto lo está el otro.
:::

Se supone que todos los grupos tienen el mismo tamaño $B\ge2$ y que no todos los datos son iguales. Es una propiedad de la población y de cómo está repartida, no de tu muestra.

## Teorema
### a. Fórmula con la variación dentro
:::anota
$$\text{ICC}=1-\frac B{B-1}\cdot\frac{\n{1}{\text{SC}_{\text{dentro}}}}{\n{2}{\text{SC}_{\text{total}}}}$$
1 arriba | diferencias entre vecinos
2 abajo | diferencias entre todos
:::
### b. Valores posibles
:::anota
$$\n{1}{-\frac1{B-1}}\le\text{ICC}\le\n{2}{1}$$
1 arriba | vecinos lo más distintos que se puede
2 abajo | vecinos idénticos
:::
### c. Relación con la variación entre grupos
:::anota
$$\n{1}{\frac{\text{SC}_{\text{entre}}}{\text{SC}_{\text{total}}}}=\frac{\n{2}{1}+\n{3}{(B-1)\,\text{ICC}}}B$$
1 abajo | la parte que es diferencia entre manzanas
2 arriba | cada casa consigo misma
3 arriba | más lo que se parece a cada vecino
:::

## Demostración
**El plan.** La correlación intraclase se define con parejas de vecinos, que son muchísimas. Pero el cuadrado de la suma de un grupo ya contiene todos sus productos de parejas, y no hace falta recorrerlas. Con eso la ICC se escribe con las sumas de cuadrados entre y dentro, y de esa fórmula salen las tres partes.

### 1. Cuadrado de la suma de un grupo
En un grupo, la suma de los $d$ es $B(\bar y_{\mathcal Ug}-\bar y_{\mathcal U})$. Al cuadrado, una suma da sus cuadrados más todos los productos de parejas:
:::anota
$$\n{1}{B^2(\bar y_{\mathcal Ug}-\bar y_{\mathcal U})^2}=\n{2}{\sum_jd_{gj}^2}+\n{3}{\sum_{j\ne k}d_{gj}d_{gk}}$$
1 abajo | la suma del grupo, al cuadrado
2 arriba | cada casa por sí misma
3 abajo | cada casa por cada vecina: aquí está el parecido
:::
:::usa sumatorias
$(a+b)^2=a^2+b^2+2ab$, con cualquier número de sumandos.
:::
:::cuenta En las cuatro casas
Primera manzana: $(-4)^2=16=(9+1)+2\cdot3$.
:::
### 2. Suma de los grupos
Suma sobre $g$. A la izquierda queda $B\cdot\text{SC}_{\text{entre}}$, porque $\text{SC}_{\text{entre}}=\sum_gB(\bar y_{\mathcal Ug}-\bar y_{\mathcal U})^2$. A la derecha, la suma de cuadrados total más todos los productos:
:::anota
$$\n{1}{\sum_g\sum_{j\ne k}d_{gj}d_{gk}}=\n{2}{B\,\text{SC}_{\text{entre}}}-\n{3}{\text{SC}_{\text{total}}}$$
1 abajo | todas las parejas de vecinos, de todas las manzanas
2 arriba | lo que quedó a la izquierda
3 abajo | los cuadrados, que pasan restando
:::
:::cuenta En las cuatro casas
$2\cdot16-20=12$. Los productos son $3,3,3,3$.
:::
### 3. Número de parejas
Son $C$ manzanas de $B$ casas, y cada casa tiene $B-1$ vecinas:
:::anota
$$\text{ICC}=\frac{\bigl(B\,\text{SC}_{\text{entre}}-\text{SC}_{\text{total}}\bigr)/\n{1}{CB(B-1)}}{\text{SC}_{\text{total}}/\n{2}{CB}}$$
1 arriba | cuántas parejas hay
2 abajo | cuántas casas hay
:::
:::anota
$$\text{ICC}=\frac{B\,\text{SC}_{\text{entre}}-\text{SC}_{\text{total}}}{\n{1}{(B-1)}\,\text{SC}_{\text{total}}}$$
1 abajo | $CB$ se cancela y solo queda esto
:::
Despeja $\text{SC}_{\text{entre}}/\text{SC}_{\text{total}}$ y sale **(c)**.
:::cuenta En las cuatro casas
$12/(1\cdot20)=0.6$.
:::
### 4. Sustitución de la variación dentro
Lo de entre es el total menos lo de dentro. Reemplaza:
:::anota
$$\text{ICC}=\frac{\n{1}{(B-1)\,\text{SC}_{\text{total}}}-\n{2}{B\,\text{SC}_{\text{dentro}}}}{(B-1)\,\text{SC}_{\text{total}}}$$
1 arriba | es igual al divisor: da el 1
2 arriba | esto da la resta
:::

**Queda probado (a).**
:::usa entre-dentro a
El total es lo de entre más lo de dentro.
:::
:::cuenta En las cuatro casas
$\dfrac{1\cdot20-2\cdot4}{1\cdot20}=\dfrac{12}{20}=0.6$.
:::
### 5. Valores extremos
$\text{SC}_{\text{dentro}}$ está entre 0 y el total. Si es 0, todos los del grupo son idénticos y la ICC es 1. Si es todo el total, los grupos tienen el mismo promedio y sale $1-\tfrac B{B-1}=-\tfrac1{B-1}$. **Queda probado (b).**
:::cuenta Grupos de dos
Con $B=2$, el mínimo es $1-\tfrac21=-1$. Pasa si cada manzana junta a 2 con 8 y a 4 con 6: las dos promedian 5.
:::
:::nota Correlación negativa
Aparece cuando los grupos son más variados que la población al azar, como hogares donde siempre hay un adulto y un niño. Con grupos grandes, el límite de abajo es casi cero.
:::

## Un ejemplo resuelto
**La Ciudad.** De la suma de cuadrados total, 22.4 % está dentro de las 36 manzanas de 25 hogares.
:::anota
$$\text{ICC}=1-\n{1}{\frac{25}{24}}\cdot\n{2}{0.224}\approx\n{3}{0.77}$$
1 arriba | manzanas de 25 hogares
2 abajo | la parte que es diferencia entre vecinos
3 arriba | se parecen muchísimo
:::
Es enorme. Está así para que el efecto se vea. En la realidad:

| Contexto | ICC |
|---|---|
| Muchas variables de hogares, según Naciones Unidas | 0.03 a 0.05 |
| Consumo mensual, Laos y Camboya | 0.07 a 0.21 |
| Logro escolar en primaria, Perú | 0.35 a 0.45 |

:::nota Valores de la figura
En el control de la figura, 0.28 se parece a un colegio y 0.05, a un barrio. Desde el capítulo 7, la Ciudad usa 0.28.
:::

:::repite
- Hogares por manzana | 25 | 20 | 10 | 5
- Parte dentro de las manzanas, en % | 22.4 | 90 | 80 | 60
- Corrección por tamaño :: los hogares entre los hogares menos uno | 1.042 | 1.053 | 1.111 | [1.25]
- Parte corregida :: la corrección por la parte de adentro | 0.233 | 0.947 | [0.889] | [0.75]
- Correlación intraclase :: 1 menos la parte corregida | 0.77 | [0.05] | [0.11] | [0.25]
si Correlación intraclase | 0.78 | 0.1000 | 0.2000 | 0.40 | Restaste la parte de adentro sin corregir. Primero va por la corrección.
:::

## Problemas
### ICC con tres manzanas
Tres manzanas de dos hogares gastan (10, 12), (14, 16) y (18, 20). El promedio es 15. ¿Cuánto vale la ICC?
:::respuesta 0.8286 0.005
Correcto: los vecinos se parecen mucho.
:::
:::si 0.9143 n-menos-1
Olvidaste el factor $B/(B-1)$, que aquí es 2.
:::
:::si 0.1714
Falta restar de 1.
:::
:::pista
Dentro: cada hogar está a 1 del promedio de su manzana. Total: $25+9+1+1+9+25$.
:::
:::solución
:::anota
$$1-\n{1}{2}\cdot\frac{\n{2}{6}}{\n{3}{70}}\approx0.829$$
1 abajo | $B/(B-1)$, con parejas
2 arriba | seis hogares, cada uno a 1 del promedio de su manzana
3 abajo | $25+9+1+1+9+25$
:::
:::
### Valor mínimo de la ICC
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
### Comparación de la ICC de tres variables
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
### Variación entre grupos a partir de la ICC
Con grupos de 10 y una ICC de 0.2, ¿qué porcentaje de la suma de cuadrados total está entre grupos?
:::respuesta 28 %
Correcto. Aunque la ICC fuera cero, sería 10 %: los promedios de grupos armados al azar también difieren.
:::
:::si 20
La ICC no es directamente esa proporción. Usa la parte (c).
:::
:::pista
Usa la parte (c): la parte entre grupos depende del tamaño del grupo y de la ICC.
:::
:::pista
$(1+9\cdot0.2)/10$.
:::
:::solución
:::anota
$$\frac{\n{1}{1}+\n{2}{9\cdot0.2}}{10}=0.28$$
1 arriba | con ICC cero quedaría solo esto: 10 %
2 abajo | nueve compañeros, cada uno parecido en 0.2
:::
:::
### Efecto de la mudanza en la ICC
Explica con (c) por qué, si mudas hogares sin cambiar su gasto, $\text{SC}_{\text{total}}$ queda igual y la ICC baja solo si los promedios de manzana se acercan.
:::pista
¿De qué depende $\text{SC}_{\text{total}}$?
:::
:::solución
$\text{SC}_{\text{total}}$ usa los datos y su promedio general, sin mirar en qué manzana está cada uno. En (c), con $B$ y el total fijos, la ICC sube y baja junto con $\text{SC}_{\text{entre}}$, que mide cuánto difieren los promedios de manzana.
:::

## Cuándo no vale
- **Con grupos de distinto tamaño** hay varias versiones y no coinciden del todo. Los programas suelen estimarla con un [[multinivel|modelo multinivel]].
- **Con pocos grupos se estima con mucho error.** Con 10 manzanas puede salir 0.02 o 0.20 por casualidad.
- **Con mediciones repetidas,** los vecinos son los meses: [[autocorrelacion|datos en el tiempo]].
- **Cambia de un país a otro,** y de una variable a otra.
- **El resultado es de sí o no.** La diferencia entre grupos se lee mejor con la [[momios-mediana]].

:::anota
$$\text{ICC con 10 manzanas}:\;\n{1}{0.02}\;\text{o}\;\n{2}{0.20}$$
1 arriba | con 20 por manzana, la varianza sube a 1.4 veces
2 abajo | la misma encuesta: a 4.8 veces
:::

## En R
```r
icc <- function(y, g) {            # grupos del mismo tamaño
  B <- length(y) / length(unique(g))
  1 - B / (B - 1) * sum((y - ave(y, g))^2) / sum((y - mean(y))^2)
}
icc(c(2, 4, 6, 8), c(1, 1, 2, 2))  # 0.6
```

## Para el informe
:::anota
"La correlación intraclase {1:del gasto} dentro de las manzanas fue de {2:0.08}."
1 arriba | cada variable tiene la suya
2 abajo | parece poco; con 20 por manzana, la varianza sube a 2.5 veces
:::

## Dónde leerlo
@lohr(5.2) la define con conglomerados iguales y la usa para comparar diseños.

## Explícalo sin mirar
1. Qué pareja de personas compara la ICC.
1. Por qué puede ser negativa.
1. Por qué los promedios de grupos armados al azar también son distintos.
1. Una variable con ICC alta y otra con ICC casi cero, de tus encuestas.
:::modelo Por qué la ICC puede ser negativa.
La ICC compara a dos personas del mismo grupo con dos personas cualesquiera. Es negativa si las del mismo grupo se parecen menos que dos al azar. Con los valores 2 y 8 en un grupo, y 4 y 6 en el otro, los dos promedios son 5. Toda la variación está dentro y la ICC es −1.
- Es una correlación entre parejas del mismo grupo.
- Negativa quiere decir más distintas que dos cualesquiera.
- Tiene un límite: $-1/(B - 1)$.
falta | Leerla como un porcentaje de la varianza, que nunca sería negativo.
:::
