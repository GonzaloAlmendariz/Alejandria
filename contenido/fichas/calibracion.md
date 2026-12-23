---
en: calibration, raking, poststratification
simbolos: ["w", "λ"]
alias: [calibrar, raking, rake, posestratificación, postestratificación, iterative proportional fitting, ajuste a totales conocidos, estimador de regresión, GREG, poststratification, ajustar al censo, factores de expansión calibrados]
preguntas: ["¿Cómo hago que mi muestra calce con el censo?", "¿Qué diferencia hay entre raking y posestratificación?", "¿Con qué variables conviene calibrar?"]
respuesta: "Mueve los pesos lo menos posible hasta que la muestra reproduzca totales que ya conoces, como mujeres, jóvenes o matrícula."
formula: '\sum_{i\in\mathcal S}w_ix_i=X,\quad w\text{ cerca de }d'
figura: calibracion
calculadora: calibracion
apuesta:
  p: "Calibraste por sexo y edad, y la muestra ya calza exacto con el censo. ¿Quedó corregido lo que preguntas?"
  o: ["Solo la parte que se explica por sexo y edad", "Sí, por completo", "No, calibrar no cambia ningún resultado"]
  x: "Lo que sexo y edad no explican sigue igual que antes. Si quienes desconfían contestan menos, a igual sexo y edad, el sesgo se queda."
confunde:
  - [estratos, "Los estratos se fijan antes de sortear. Posestratificar hace la cuenta después, con los grupos ya revueltos."]
  - [cubo, "El cubo consigue que los totales calcen al sortear. Calibrar los hace calzar al final."]
---
## Notación
Cien encuestados de una población de 900. Son 60 mujeres y 30 jóvenes.
- $d_i$ | **El peso del diseño,** antes de ajustar. | $9$
- $w_i$ | **El peso calibrado.** | $6$ a $15$
- $x_i$ | **Lo que conoces de cada persona:** un 1, si es mujer, si es joven. | $(1,\,1,\,0)$
- $X$ | **Los totales verdaderos** de esas variables. | $900,\,480,\,390$
- $\lambda$ | **Los multiplicadores,** uno por cada total. | $0,\,-\tfrac13,\,\tfrac23$
- $\lambda'x_i$ | **La suma de cada multiplicador por su variable.** | $-\tfrac13$, una mujer mayor
- $e_i$ | **Lo que $x$ no explica de $y$** en la persona $i$. |

## Definición y supuestos
**Calibrar** es buscar los pesos que cumplen
$$\sum_{i\in\mathcal S}w_ix_i=X$$
y que están lo más cerca posible de los del diseño. El método **lineal** mide la distancia con
$$D(w)=\sum_{i\in\mathcal S}\frac{(w_i-d_i)^2}{d_i}$$

El **raking** mide la distancia de otra manera y da pesos siempre positivos. Se calcula calzando un total, después otro, y repitiendo. La **posestratificación** usa un solo juego de grupos que no se cruzan.

Se supone que los totales $X$ son correctos y miden lo mismo que tu pregunta, y que las ecuaciones tienen solución.

## Teorema
### a. Los pesos más cercanos
Si unos pesos de la forma $w_i=d_i(1+\lambda'x_i)$ cumplen los totales, son los que tienen menor $D$, y son los únicos.
### b. Con grupos que no se cruzan
$$w_i=d_i\cdot\frac{N_h}{\widehat N_h}$$
$\widehat N_h$ es la suma de los $d_i$ del grupo.
### c. Solo queda lo que $x$ no explica
Si escribes $y_i=\beta'x_i+e_i$, con cualquier $\beta$,
$$\sum_{\mathcal S}w_iy_i-\sum_{\mathcal U}y_i=\sum_{\mathcal S}w_ie_i-\sum_{\mathcal U}e_i$$

## Demostración
### 1. Comparar con otros pesos
Sean $v_i$ otros pesos que también cumplen los totales. Escribe $v_i-d_i=(v_i-w_i)+(w_i-d_i)$, eleva al cuadrado, divide entre $d_i$ y suma:
$$D(v)=D(w)+\sum\frac{(v_i-w_i)^2}{d_i}+2\sum\frac{(v_i-w_i)(w_i-d_i)}{d_i}$$
### 2. El término cruzado es cero
Como $w_i-d_i=d_i\lambda'x_i$, los $d_i$ se cancelan:
$$\sum(v_i-w_i)\,\lambda'x_i=\lambda'\Bigl(\sum v_ix_i-\sum w_ix_i\Bigr)=\lambda'(X-X)=0$$
:::nota La misma idea de siempre
Un cuadrado se parte en dos y el cruce desaparece. Pasó con entre y dentro, y volverá en la proyección.
:::
### 3. El menor es $w$
Queda $D(v)=D(w)+\sum(v_i-w_i)^2/d_i$. Lo que se suma nunca es negativo, y solo es cero si $v=w$. **Queda probado (a).**
### 4. Un juego de grupos
Con un indicador por grupo, $\lambda'x_i=\lambda_h$ es igual para todos los del grupo $h$. El total pide $(1+\lambda_h)\widehat N_h=N_h$, y de ahí sale el factor. **Queda probado (b).**
:::usa estratos
Dentro de cada grupo el promedio no cambia. Cambia cuánto pesa cada grupo.
:::
### 5. Lo que $x$ explica sale exacto
$\sum_{\mathcal S}w_iy_i=\beta'\sum_{\mathcal S}w_ix_i+\sum_{\mathcal S}w_ie_i$. El primer sumando es $\beta'X$, que es también lo que vale en la población. Al restar se cancela. **Queda probado (c).**
:::cuenta Un caso extremo
Si $y$ fuera exactamente una suma de efectos de sexo y edad, todos los $e_i$ serían cero y el total saldría sin error.
:::

## Un ejemplo resuelto
Con peso 9 para todos, la muestra representa 540 mujeres y 270 jóvenes. El censo dice 480 y 390, de 900.

| | Mayores | Jóvenes |
|---|---|---|
| Hombres encuestados | 30 | 10 |
| Mujeres encuestadas | 40 | 20 |

Llama $g$, $m$ y $j$ a lo que se suma al peso de todos, de las mujeres y de los jóvenes:
$$\begin{aligned}100g+60m+30j&=0\\60g+60m+20j&=-60\\30g+20m+30j&=120\end{aligned}$$
La solución es $g=0$, $m=-3$, $j=6$. Los pesos quedan en 9 para hombres mayores, 15 para hombres jóvenes, 6 para mujeres mayores y 12 para mujeres jóvenes. Comprueba: $40\cdot6+20\cdot12=480$ y $10\cdot15+20\cdot12=390$.

Con raking salen 8.67, 15.98, 6.25 y 11.51. Llega a los mismos totales con otra idea de distancia.

:::nota El precio
Los pesos eran iguales y ya no lo son. Los cien casos valen ahora como 90, si el peso no va con lo que mides.
:::

## Problemas
### Un solo juego de grupos
Con peso 20 para todos, tu muestra representa 1200 hombres. El padrón dice 1500. ¿Cuál es el peso nuevo de cada hombre?
:::respuesta 25
Correcto.
:::
:::si 16
Al revés: la muestra tenía pocos hombres, así que cada uno debe pesar más.
:::
:::pista
$20\cdot\dfrac{1500}{1200}$.
:::
:::solución
$20\cdot1.25=25$.
:::
### Un paso de raking
Cien casos con peso 10: mujeres 40 en la sede A y 20 en la B; hombres 30 y 10. La población tiene 500 mujeres y 500 hombres. Después de calzar el sexo, ¿cuánto suman los pesos de la sede A? La población tiene ahí 600.
:::respuesta 708.3 0.5
Correcto. Ahora hay que achicar la sede A, y eso descuadra el sexo otra vez.
:::
:::si 700
Ese es el total antes de ajustar.
:::
:::pista
Las mujeres se multiplican por $\tfrac{500}{600}$ y los hombres por $\tfrac{500}{400}$.
:::
:::solución
$400\cdot\tfrac56+300\cdot\tfrac54=333.3+375=708.3$.
:::
### ¿Con qué calibrar?
Encuesta sobre consumo de frutas. Tienes totales confiables de tres variables. ¿Cuál ayuda más?
:::opciones
- Nivel de ingresos :: Correcto. Probablemente explica parte de lo que se come y también de quién contesta.
- Mes de nacimiento :: No explica casi nada, y cada variable de más desordena los pesos.
- Número de cuestionario :: No es una característica de la población.
:::
:::pista
Por (c), el error que queda es el de lo que $x$ no explica.
:::
:::solución
La primera.
:::
### Un total equivocado
El padrón que usas dice 480 mujeres y en realidad son 450. Calibras. ¿Qué pasa con tu estimación del número de mujeres?
:::opciones
- Sale 480, sin error de muestreo y equivocada :: Correcto. Calibrar cree en el total que le das.
- Sale cerca de 450, porque la muestra manda :: Después de calibrar, la muestra ya no tiene voz sobre esa variable.
- Sale el promedio de los dos :: No se promedian. La restricción es exacta.
:::
:::pista
¿Qué ecuación deben cumplir los pesos?
:::
:::solución
La primera. Por eso importa de qué año y de qué población son los totales.
:::
### Un peso negativo
Muestra que el método lineal puede dar pesos negativos y que la posestratificación nunca.
:::pista
Mira $1+\lambda'x_i$ cuando hay varias variables.
:::
:::solución
En el método lineal, el factor es $1+\lambda_1x_1+\lambda_2x_2+\dots$. Si dos correcciones hacia abajo caen en la misma persona, por ejemplo $-0.6$ y $-0.7$, el factor es $-0.3$. En posestratificación el factor es $N_h/\widehat N_h$, cociente de dos números positivos. El raking multiplica factores positivos, así que tampoco da negativos.
:::

## Cuándo no vale
- **No arregla lo que las variables no explican.** Lee otra vez la apuesta.
- **Con muchas variables y pocos casos** los pesos se disparan. Se juntan categorías o se [[recorte|recortan]].
- **La pregunta tiene que coincidir.** Si el censo cuenta "personas de 18 a más" y tú preguntaste a jefes de hogar, el total no sirve.
- **El error estándar se calcula con los residuos.** Aquí se enuncia. En la práctica se declara la calibración y el programa lo hace.

## En R
```r
library(survey)
base <- data.frame(mujer = rep(c(0, 0, 1, 1), c(30, 10, 40, 20)),
                   joven = rep(c(0, 1, 0, 1), c(30, 10, 40, 20)))
d <- svydesign(ids = ~1, weights = ~rep(9, 100), data = base)
cal <- calibrate(d, ~mujer + joven,
                 c(`(Intercept)` = 900, mujer = 480, joven = 390))
unique(weights(cal))                      # 9 15 6 12
rk <- calibrate(d, ~mujer + joven, calfun = "raking",
                c(`(Intercept)` = 900, mujer = 480, joven = 390))
unique(round(weights(rk), 2))             # 8.67 15.98 6.25 11.51
```

## Para el informe
"Los pesos se calibraron con raking a los totales de sexo, edad y región del censo. El efecto de diseño por ponderación es 1.11."

## Dónde leerlo
@lohr(8.6) trata posestratificación y raking. @lohr(4.2) presenta la regresión, que es el otro lado de la misma cuenta, y @lohr(4.4), la posestratificación en su caso más simple.

## Explícalo sin mirar
1. Qué dos cosas se piden a la vez a los pesos calibrados.
1. Por qué ningún otro juego de pesos queda más cerca.
1. Qué parte de tu error se va y cuál se queda.
1. Una variable que pondrías y otra que no, en tu próxima encuesta.
