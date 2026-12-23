---
en: bias-variance decomposition, mean squared error
simbolos: [ECM, MSE, RMSE]
alias: [error cuadrático medio, sesgo y varianza, exactitud y precisión, MSE, RMSE, bias variance tradeoff, estimador sesgado, encoger, shrinkage]
preguntas: ["¿Es mejor un estimador insesgado o uno preciso?", "¿Por qué más encuestas no arreglan una pregunta mala?"]
respuesta: "Un estimador falla por dos caminos: apunta a otro lado, o tiembla. El error total suma los dos, y solo el segundo baja con más encuestas."
formula: '\text{ECM}(\hat\theta)=V(\hat\theta)+\operatorname{sesgo}(\hat\theta)^2'
figura: triangulo-ecm
calculadora: sesgo-varianza
apuesta:
  p: "Una pregunta mal redactada infla el resultado en 5 puntos. Pasas de 600 a 2400 encuestas. ¿Cuánto mejora tu error total típico?"
  o: [Unas 3 décimas de punto, Se reduce a la mitad, Se reduce a la cuarta parte]
  x: "El error estándar sí baja a la mitad, de 2.04 a 1.02. Pero manda el sesgo: el total pasa de 5.40 a 5.10."
confunde:
  - [error-estandar, "El error estándar es solo la parte que tiembla. No sabe si apuntas bien."]
---
## Notación
En las cuatro casas quieres el promedio real, que es 5. Pero sorteas dos casas y te quedas con la que gasta más.
- $\theta$ | **El valor real.** | $5$
- $\hat\theta$ | **Tu estimador.** Cambia de muestra en muestra. | $4,6,8,6,8,8$
- $E(\hat\theta)$ | **Hacia dónde apunta.** | $6.67$
- $\operatorname{sesgo}(\hat\theta)=E(\hat\theta)-\theta$ | **Cuánto se desvía la puntería.** | $1.67$
- $V(\hat\theta)$ | **Cuánto tiembla,** alrededor de su propio promedio. | $2.22$
- $\text{ECM}(\hat\theta)=E[(\hat\theta-\theta)^2]$ | **Error cuadrático medio:** la distancia al valor real, al cuadrado, en promedio. | $5$
- $b$ | **El sesgo, medido en errores estándar.** |

## Definición y supuestos
La varianza mide la distancia al **promedio del estimador**. El error cuadrático medio mide la distancia al **valor real**. Son iguales solo si no hay sesgo.

La parte (a) no supone nada, salvo que la varianza exista. La (b) supone que el estimador sigue la curva normal, algo razonable en muestras grandes.

## Teorema
### a. Dos caminos para fallar
$$\text{ECM}(\hat\theta)=V(\hat\theta)+\operatorname{sesgo}(\hat\theta)^2$$
### b. El intervalo ya no promete 95 %
Con un sesgo de $b$ errores estándar, el intervalo atrapa el valor real con probabilidad
$$\Phi(1.96-b)-\Phi(-1.96-b)$$
### c. Un poco de sesgo puede ayudar
Si $\hat\theta$ es insesgado, con $\theta\ne0$ y $V>0$, existe un $k<1$ tal que $k\hat\theta$ tiene menor ECM.

## Demostración
### 1. Pasar por el promedio del estimador
Escribe $\hat\theta-\theta=\bigl[\hat\theta-E(\hat\theta)\bigr]+\bigl[E(\hat\theta)-\theta\bigr]$. El segundo corchete es el sesgo, y no es aleatorio.
### 2. Elevar al cuadrado y promediar
$$\text{ECM}=E\bigl[(\hat\theta-E\hat\theta)^2\bigr]+\operatorname{sesgo}^2+2\operatorname{sesgo}\cdot\underbrace{E(\hat\theta-E\hat\theta)}_{0}$$
El último es cero porque los desvíos respecto al propio promedio se cancelan. **Queda probado (a).**
:::usa esperanza
Una constante sale de la esperanza.
:::
:::cuenta En las cuatro casas
Distancias a 5, al cuadrado: 1, 1, 9, 1, 9 y 9. Su promedio es 5, igual que $2.22+1.67^2$.
:::
### 3. Dónde cae el intervalo
El intervalo atrapa $\theta$ si $|\hat\theta-\theta|\le1.96\,\operatorname{SE}$. Divide entre el error estándar: $\tfrac{\hat\theta-\theta}{\operatorname{SE}}$ es normal con centro en $b$ y desviación 1. La probabilidad de que esté entre −1.96 y 1.96 es la de (b). **Queda probado (b).**
:::usa intervalo
Con $b=0$ da 95 %.
:::
### 4. Encoger
$k\hat\theta$ tiene varianza $k^2V$ y sesgo $(k-1)\theta$. Su ECM es $k^2V+(1-k)^2\theta^2$. Es una parábola en $k$. Junta los términos y completa el cuadrado:
$$(V+\theta^2)\Bigl(k-\frac{\theta^2}{V+\theta^2}\Bigr)^2+\frac{V\theta^2}{V+\theta^2}$$
El menor valor está en $k=\tfrac{\theta^2}{V+\theta^2}$, que es menor que 1. **Queda probado (c).**
:::nota No es una receta directa
Ese $k$ depende de $\theta$, que no conoces. Pero abre la puerta: las [[areas|áreas pequeñas]] y los [[multinivel|modelos multinivel]] encogen y ganan.
:::

## Un ejemplo resuelto
Un porcentaje real de 50 y una pregunta que infla 5 puntos.

| Encuestas | Error estándar | Error total típico | El intervalo atrapa |
|---|---|---|---|
| 600 | 2.04 | 5.40 | 31 % |
| 1200 | 1.44 | 5.20 | 7 % |
| 2400 | 1.02 | 5.10 | 0.2 % |

El error total típico es la raíz del ECM. **Más encuestas dan un intervalo que falla casi siempre:** es más angosto y sigue en el lugar equivocado.

## Problemas
### Dos encuestas
La A tiene sesgo de 1 punto y error estándar de 3. La B, sesgo de 2 y error de 2. ¿Cuál es el error total típico de la mejor de las dos?
:::respuesta 2.83 0.02
Correcto: es la B, aunque su sesgo sea mayor.
:::
:::si 3.16
Esa es la A.
:::
:::si 4
Sumaste sin elevar al cuadrado.
:::
:::pista
$\sqrt{1+9}$ y $\sqrt{4+4}$.
:::
:::solución
3.16 y 2.83.
:::
### Cuánto pesa cada parte
Un estimador tiene error estándar de 2 y sesgo de 4. ¿Qué porcentaje del ECM viene del sesgo?
:::respuesta 80
Correcto: 16 de 20.
:::
:::si 66.7
Compararse sin elevar al cuadrado engaña. Son 16 contra 4.
:::
:::pista
$\dfrac{16}{16+4}$.
:::
:::solución
80 %.
:::
### Sin tocar el sesgo
Un sesgo de 3 puntos no se puede corregir. Hoy el error estándar es 4. ¿Hasta cuánto puede bajar, como mínimo, el error total típico si aumentas la muestra sin límite?
:::respuesta 3
Correcto. Ese es el piso.
:::
:::si 0
Solo la varianza se va a cero.
:::
:::pista
¿Qué queda en (a) si $V=0$?
:::
:::solución
$\sqrt{0+9}=3$. Hoy es 5.
:::
### ¿Dónde está el problema?
Repites una encuesta diez veces con el mismo cuestionario. Los diez resultados son casi idénticos. ¿Qué puedes decir?
:::opciones
- Que la varianza es chica, y nada sobre el sesgo :: Correcto. Una regla mal graduada también da siempre lo mismo.
- Que el sesgo es chico :: Para verlo hace falta un dato externo, como un registro.
- Que el error total es chico :: Falta la mitad de la cuenta.
:::
:::pista
¿Con qué se compara la varianza, y con qué el sesgo?
:::
:::solución
La primera.
:::
### El divisor de la varianza
Muestra que el estimador que divide entre $n$ en vez de $n-1$ es sesgado, y di hacia dónde. ¿Podría tener menor ECM?
:::pista
$E(s^2)=S^2$, y el otro es $\tfrac{n-1}ns^2$.
:::
:::solución
Su esperanza es $\tfrac{n-1}nS^2$, menor que $S^2$: se queda corto. Es un caso de (c), con $k=\tfrac{n-1}n$. Con datos normales, su ECM sí es menor. Aun así se usa $n-1$, porque la varianza se usa para calcular errores estándar y ahí conviene no quedarse corto.
:::

## Cuándo no vale
- **El ECM trata igual pasarse y quedarse corto.** Si uno de los dos cuesta más, por ejemplo al calcular vacunas, hace falta otra medida.
- **El sesgo casi nunca se conoce.** Se acota con datos externos, con un experimento de redacción o con [[segunda-visita|una segunda visita]].

## En R
```r
ecm <- function(se, sesgo) sqrt(se^2 + sesgo^2)
se  <- 100 * sqrt(.25 / c(600, 1200, 2400))
round(ecm(se, 5), 2)                       # 5.40 5.20 5.10
b <- 5 / se
round(pnorm(1.96 - b) - pnorm(-1.96 - b), 3)   # 0.312 0.066 0.002
```

## Para el informe
"El margen de error solo mide el azar de la selección. No incluye posibles sesgos de medición o de falta de respuesta."

## Dónde leerlo
@lohr(2.2) lo presenta con muestras y @lohr(15.2) lo usa para comparar muestras elegidas sin sorteo.

## Explícalo sin mirar
1. La diferencia entre varianza y error cuadrático medio.
1. Por qué un intervalo angosto puede fallar más que uno ancho.
1. Cuándo aceptarías un poco de sesgo.
1. Qué tendrías que conocer para medir el sesgo.
