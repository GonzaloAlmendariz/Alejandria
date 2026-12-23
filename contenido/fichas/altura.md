---
en: rate of change, slope
simbolos: ["Δy/Δx"]
alias: [pendiente, tasa de cambio, ritmo de cambio, slope, rate of change, puntos por mes, velocidad de cambio, altura de una curva]
preguntas: ["¿Qué es la pendiente?", "¿Cuál es la diferencia entre el nivel y el ritmo de cambio?"]
respuesta: "La altura dice cuánto hay. La pendiente dice cuánto cambia por cada unidad que avanzas, y siempre lleva dos unidades: puntos por mes, soles por año."
formula: '\text{pendiente}=\frac{f(b)-f(a)}{b-a}'
figura: altura
calculadora: altura
apuesta:
  p: "Un alcalde tiene 60 % de aprobación y pierde 3 puntos al mes. Otro tiene 30 % y gana 2. Si siguen así, ¿cuándo se cruzan?"
  o: ["En 6 meses", "En 15 meses", "Nunca, la ventaja es muy grande"]
  x: "La distancia es de 30 puntos y se cierra a 5 por mes."
confunde:
  - [derivada, "Aquí la pendiente es de un tramo. Allá, de un solo punto."]
---
## Notación
- $x$ | **Lo que avanza:** meses, encuestas, años de estudio. |
- $f(x)$ | **La altura:** cuánto hay en $x$. | 60 % en el mes 0
- $\Delta x$ | **Un avance.** Se lee "delta equis". | 1 mes
- $\Delta y$ | **Lo que cambió la altura** en ese avance. | $-3$ puntos
- $m$ | **La pendiente:** $\Delta y/\Delta x$. | $-3$ puntos por mes

## Definición y supuestos
La **pendiente** entre $a$ y $b$ es
$$m=\frac{f(b)-f(a)}{b-a}$$
Es positiva si sube y negativa si baja. Sus unidades son las de $f$ entre las de $x$: sin ellas no se puede leer.

La altura y la pendiente son dos preguntas distintas. Se puede estar alto y bajando.

## Teorema
### a. Una recta tiene una sola pendiente
Si $f(x)=c+mx$, la pendiente vale $m$ en cualquier tramo.
### b. Con las pendientes se recupera la altura
$$f(\text{final})=f(\text{inicio})+\sum_k m_k\,\Delta x_k$$
### c. La pendiente total es un promedio
La de todo el recorrido es el promedio de las de cada tramo, pesadas por su ancho.

## Demostración
### 1. En una recta
$$\frac{(c+mb)-(c+ma)}{b-a}=\frac{m(b-a)}{b-a}=m$$
**Queda probado (a).**
### 2. Sumar los cambios
En cada tramo, $m_k\Delta x_k=f(x_k)-f(x_{k-1})$. Al sumarlos, cada altura del medio aparece una vez sumando y otra restando:
$$\bigl(f(x_1)-f(x_0)\bigr)+\bigl(f(x_2)-f(x_1)\bigr)+\dots=f(x_K)-f(x_0)$$
**Queda probado (b).**
:::usa sumatorias
Una suma en la que lo del medio se cancela.
:::
:::cuenta Tres tramos
Empieza en 40. Dos meses a $+5$, uno a $-4$ y tres a $+1$: $40+10-4+3=49$.
:::
### 3. Dividir entre el ancho total
$$\frac{f(x_K)-f(x_0)}{\sum\Delta x_k}=\frac{\sum m_k\Delta x_k}{\sum\Delta x_k}$$
Es un promedio con pesos $\Delta x_k$. **Queda probado (c).**
:::nota Se va a repetir
Sumar pendiente por ancho es la idea de la integral, en el capítulo 18.
:::

## Un ejemplo resuelto
**Dos alcaldes.** A tiene 60 % y pierde 3 puntos por mes. B tiene 30 % y gana 2.
- Alturas después de $t$ meses: $60-3t$ y $30+2t$.
- Se igualan cuando $30=5t$: en 6 meses, los dos con 42 %.
- En el mes 3, A todavía está más alto (51 contra 36) y va peor.

**El margen de error.** Con 400 encuestas es de 4.9 puntos y con 900, de 3.3.
$$\frac{3.3-4.9}{900-400}=-0.0032\ \text{puntos por encuesta}$$
Son 0.32 puntos menos por cada 100 encuestas, **en promedio**. Las primeras cien de ese tramo ayudaron más que las últimas.

## Problemas
### Calcular
En una región, la anemia infantil fue de 26 % el primer año, 27.5 % el segundo y 29 % el tercero. ¿Cuál fue la pendiente entre el primero y el tercero, en puntos por año?
:::respuesta 1.5
Correcto.
:::
:::si 3
Ese es el cambio total. Falta dividir entre los años.
:::
:::pista
$(29-26)/2$.
:::
:::solución
1.5 puntos por año.
:::
### Recuperar la altura
Una aprobación empieza en 50. Baja 4 puntos por mes durante 3 meses y luego sube 2 por mes durante 5. ¿En cuánto termina?
:::respuesta 48
Correcto.
:::
:::si 68
La primera pendiente es negativa.
:::
:::pista
$50-12+10$.
:::
:::solución
48.
:::
### Un promedio con pesos
En ese mismo caso, ¿cuál fue la pendiente de los 8 meses?
:::respuesta -0.25
Correcto.
:::
:::si -1
Promediaste $-4$ y $2$ sin mirar cuánto duró cada una.
:::
:::pista
De 50 a 48 en 8 meses.
:::
:::solución
$-2/8=-0.25$ puntos por mes.
:::
### ¿Quién va mejor?
Un titular dice: "La inflación bajó de 8 % a 6 %". ¿Qué pasó con los precios?
:::opciones
- Siguieron subiendo, más despacio :: Correcto. La inflación ya es una pendiente. Bajó la pendiente, no la altura.
- Bajaron 2 % :: Para eso la inflación tendría que ser negativa.
- Se quedaron iguales :: Con 6 % de inflación, suben.
:::
:::pista
¿La inflación es una altura o un ritmo?
:::
:::solución
Siguieron subiendo.
:::
### Sin las unidades
Un informe dice: "La pendiente es 0.04". ¿Qué le preguntarías?
:::pista
¿De qué, y por cada cuánto?
:::
:::solución
Las dos unidades. 0.04 puntos por encuesta, 0.04 soles por año y 0.04 de proporción por año de estudio son cosas muy distintas. Al pasar de meses a años, además, se multiplica por 12.
:::

## Cuándo no vale
- **La pendiente de un tramo no dice qué pasó adentro.** Pudo subir y bajar.
- **Seguir la recta más allá de los datos** es apostar a que nada cambia. La aprobación del ejemplo llegaría a cero en 20 meses.
- **En una encuesta,** las dos alturas tienen error. La pendiente entre ellas también, y suele ser grande.

## En R
```r
y <- c(60, 57, 54, 51)
diff(y)                       # cambio por mes: -3, -3, -3
cumsum(c(60, diff(y)))        # recupera la altura

(3.3 - 4.9) / (900 - 400)     # -0.0032
```

## Dónde leerlo
<a href="https://math.libretexts.org/Bookshelves/Calculus/Active_Calculus_(Boelkins_et_al.)" target="_blank" rel="noreferrer">Active Calculus</a>, en inglés. Empieza por la velocidad promedio.

## Explícalo sin mirar
1. En qué se diferencian la altura y la pendiente.
1. Qué unidades tiene una pendiente.
1. Cómo se vuelve de las pendientes a la altura.
