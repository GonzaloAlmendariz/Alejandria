---
en: rotation sampling, sampling on two occasions
simbolos: ["u", "ρ"]
alias: [rotación de la muestra, esquema de rotación, panel rotativo óptimo, muestreo en dos ocasiones, sampling on two occasions, rotation scheme, matched sample, qué parte renovar]
preguntas: ["¿Qué parte de la muestra conviene cambiar en cada ronda?", "¿La ronda pasada mejora el dato de esta?"]
respuesta: "Consiste en cambiar solo una parte de la muestra en cada ronda. Lo que se sabe de la gente que sigue permite aprovechar la ronda anterior completa."
formula: |
  $$V(\hat{\bar y}_2)=\n{1}{\frac{S^2}n}\cdot\n{2}{\frac{1-u\rho^2}{1-u^2\rho^2}}$$
  1 abajo | sin usar la ronda anterior
  2 arriba | lo que queda al usarla
  lee | la varianza de siempre, multiplicada por uno menos u por ro al cuadrado, dividido entre uno menos u al cuadrado por ro al cuadrado. La u es la parte nueva.
figura: rotacion-muestra
apuesta:
  p: "Solo interesa el promedio de este mes. Las respuestas de una persona se parecen mucho de un mes a otro. ¿Qué conviene?"
  o: ["Repetir una parte y cambiar otra", "Repetir a todos", "Cambiar a todos"]
  x: "Los que repiten conectan con la ronda pasada, y los nuevos traen información que no se tenía."
confunde:
  - [rondas, "**\"Mientras más gente se repite, más preciso es todo.\"** Es falso. Eso vale para medir el cambio. Para el promedio de hoy, repetir a todos da lo mismo que no repetir a nadie. En la otra ficha está el cambio. Aquí, el nivel."]
---
## Notación
Una encuesta mensual inventada mide las horas de trabajo. Cada mes contestan 1000 personas. La mitad viene del mes anterior.

- $u$ | **Parte nueva de la muestra.** | $0.5$
- $\hat{\bar y}_n$ | **Promedio de los nuevos.** | $41.0$
- $\hat{\bar y}_r$ | **Estimación con los repetidos,** corregida con el mes anterior. | $40.4$
- $\hat{\bar y}_2$ | **Estimación final** del segundo mes. | $40.6$

### Símbolos de fichas anteriores
- $n$ | **Entrevistas por mes.** | $1000$
- $S^2$ | **Varianza de las respuestas.** | $100$
- $\rho$ | **Correlación** entre lo que contesta una persona en los dos meses. | $0.8$

## Definición y supuestos
1. La población es muy grande y cada mes se entrevista a $n$ personas.
1. Se elige al azar quiénes se repiten, entre los del primer mes.
1. La varianza $S^2$ es igual en los dos meses.
1. La correlación $\rho$ se conoce de rondas anteriores.
1. Preguntar otra vez no cambia la respuesta.

**La estimación con los repetidos.** Se compara su promedio del mes pasado con el de toda la muestra de ese mes. Si estaban por debajo, se les suma la diferencia por $\rho$:
:::anota
$$\hat{\bar y}_r=\n{1}{\bar y_{2,r}}+\rho\,\n{2}{(\bar y_1-\bar y_{1,r})}$$
1 arriba | repetidos, este mes
2 abajo | cuánto se alejaban de todos el mes pasado
:::

## Teorema
### a. La mejor combinación
Al juntar nuevos y repetidos, cada uno con peso según su precisión:
$$V(\hat{\bar y}_2)=\frac{S^2}n\cdot\frac{1-u\rho^2}{1-u^2\rho^2}$$
### b. La parte nueva que más conviene
:::anota
$$u^*=\frac1{1+\n{1}{\sqrt{1-\rho^2}}}$$
1 abajo | entre 0 y 1, así que $u^*$ es al menos la mitad
:::
### c. La varianza con esa parte
$$V=\frac{S^2}n\cdot\frac{1+\sqrt{1-\rho^2}}2$$

## Demostración
**El plan.** Hay dos estimaciones independientes del mismo promedio: la de los nuevos y la de los repetidos. Se calcula cuánta información trae cada una y se suman. Después se busca la $u$ que da más información.

### 1. Los nuevos
Son $un$ personas elegidas al azar. La varianza de su promedio es $\dfrac{S^2}{un}$.
:::usa error-estandar ficha
La varianza de un promedio es la de las respuestas entre el número de personas.
:::
:::cuenta Con la mitad nueva
$100/500=0.2$.
:::
### 2. Los repetidos
Son $(1-u)n$. Al descontar lo que ya se sabía de ellos, cada uno varía menos. Queda, además, el error de $\bar y_1$, que usa a las $n$ personas del primer mes:
:::anota
$$V(\hat{\bar y}_r)=\n{1}{\frac{S^2(1-\rho^2)}{(1-u)n}}+\n{2}{\frac{\rho^2S^2}n}=\frac{S^2}n\cdot\frac{1-u\rho^2}{1-u}$$
1 arriba | lo que el mes pasado no explica
2 abajo | el error del mes pasado
:::
:::usa estimador-regresion ficha
Al descontar una variable con correlación ρ, la varianza se multiplica por 1 − ρ².
:::
:::cuenta Con la mitad repetida
$\frac{100\cdot0.36}{500}+\frac{0.64\cdot100}{1000}=0.072+0.064=0.136$.
:::
### 3. La suma de la información
La información es uno entre la varianza. La de dos estimaciones independientes se suma:
$$\frac n{S^2}\left[u+\frac{1-u}{1-u\rho^2}\right]=\frac n{S^2}\cdot\frac{1-u^2\rho^2}{1-u\rho^2}$$
Al dar vuelta esa fracción sale la varianza. **Queda probado (a).**
:::usa varianza-inversa ficha
Al combinar con pesos según la precisión, las precisiones se suman.
:::
:::cuenta Con la mitad nueva
$\frac1{0.2}+\frac1{0.136}=12.35$, y $1/12.35=0.081$. Es el 81 % de $100/1000$.
:::
### 4. La mejor parte nueva
Se busca la $u$ que hace menor la fracción de (a). Al derivar e igualar a cero queda
$$\rho^2u^2-2u+1=0$$
Una de las dos soluciones está entre 0 y 1:
$$u^*=\frac{1-\sqrt{1-\rho^2}}{\rho^2}=\frac1{1+\sqrt{1-\rho^2}}$$
**Queda probado (b).** Al ponerla en (a) y simplificar sale (c).
:::usa minimo ficha
En el punto más bajo, la derivada es cero.
:::
:::cuenta Con ρ = 0.8
$\sqrt{1-0.64}=0.6$. Queda $u^*=1/1.6=0.625$, y la varianza es $1.6/2=0.80$ de la usual.
:::

## Un ejemplo resuelto
Este mes, los 500 nuevos trabajan 41.0 horas en promedio. Los 500 repetidos, 40.0. El mes pasado, los repetidos tenían 39.0 y toda la muestra, 39.5:
$$\hat{\bar y}_r=40.0+0.8\,(39.5-39.0)=40.4$$
:::anota
$$\hat{\bar y}_2=\n{1}{0.405}\cdot41.0+\n{2}{0.595}\cdot40.4=40.6$$
1 arriba | $5/12.35$, el peso de los nuevos
2 abajo | $7.35/12.35$, el de los repetidos
:::
El error estándar es $\sqrt{0.081}=0.28$ horas. Con un promedio simple sería 0.32.

**La mitad nueva casi alcanza lo mejor.** Con 62.5 % nuevos la varianza baja a 0.80, y con 50 %, a 0.81. Como además se quiere medir el cambio, suele convenir repetir la mitad o más.

## Problemas
### Varianza con repetidos
La correlación entre dos rondas es 0.9 y se renueva la mitad de la muestra. ¿Qué parte de la varianza usual queda para el promedio actual?
:::respuesta 0.746 0.002
Correcto.
:::
:::si 0.595
Ese es solo el numerador. Falta dividir entre $1-0.25\cdot0.81$.
:::
:::si 0.19
Es $1-\rho^2$. Valdría si toda la muestra repitiera y el promedio del mes pasado no tuviera error.
:::
:::pista
$u\rho^2=0.405$ y $u^2\rho^2=0.2025$.
:::
:::solución
$$\frac{1-0.405}{1-0.2025}=0.746$$
:::
### Parte nueva de la muestra
La correlación es 0.6 y solo importa el promedio actual. ¿Qué porcentaje de la muestra conviene renovar?
:::respuesta 55.6 0.1 %
Correcto.
:::
:::si 44.4
Esa es la parte que se repite.
:::
:::si 80
Es $\sqrt{1-0.36}$. Falta ponerla en $1/(1+0.8)$.
:::
:::pista
$\sqrt{1-0.6^2}=0.8$.
:::
:::solución
$$u^*=\frac1{1+0.8}=0.556$$
Con poca correlación conviene cambiar casi la mitad, y la ganancia es de 10 %.
:::
### Estimación con los repetidos
Los repetidos gastan este mes 210 soles en promedio. El mes pasado gastaban 190, y toda la muestra, 200. La correlación es 0.7 y la varianza es igual en los dos meses. ¿Cuál es la estimación con los repetidos?
:::respuesta 217 soles
Correcto.
:::
:::si 210
Falta corregir. El mes pasado los repetidos gastaban menos que el total.
:::
:::si 203
La corrección tiene el signo al revés. Si estaban por debajo, se suma.
:::
:::pista
$0.7\cdot(200-190)$.
:::
:::solución
$$210+0.7\cdot10=217$$
:::
### Repetir a todos
Una encuesta mide el promedio de cada mes, y no el cambio. Un jefe propone entrevistar siempre a las mismas personas para ganar precisión. ¿Qué se le dice?
:::opciones
- Que para el promedio del mes no se gana nada :: Correcto. Con $u=0$ la fracción vale 1. La ronda pasada no agrega información, porque es la misma gente.
- Que se gana, porque ya se las conoce :: Lo que se sabe de ellas no dice nada nuevo de los demás.
- Que se pierde precisión :: Para el promedio queda igual. Lo que se pierde es otra cosa: la gente se cansa y deja de contestar.
:::
:::pista
Pon $u=0$ en la fórmula.
:::
:::solución
La primera. Tampoco se gana con $u=1$, porque nadie conecta con la ronda pasada.
:::

## Cuándo no vale
- **La gente cambia por contestar otra vez.** Los repetidos dejan de medir lo mismo que los nuevos: ve [[costumbre-panel|costumbre en un panel]].
- **Se quiere el cambio.** Ahí conviene repetir más: ve [[rondas|cambio entre dos rondas]].
- **Hay muchos temas.** Cada uno tiene su correlación y su mejor $u$. Se elige un punto medio, y cerca de la mitad casi nunca sale mal.
- **Se repiten zonas y no personas.** La correlación entre los vecinos de una misma zona es mucho menor.
- **El reparto cambia cada ronda.** Una serie es más fácil de leer si la parte repetida es siempre igual.

## En R
```r
v <- function(u, r) (1 - u * r^2) / (1 - u^2 * r^2)
u <- function(r) 1 / (1 + sqrt(1 - r^2))
round(c(mitad = v(.5, .8), mejor = v(u(.8), .8), u = u(.8)), 3)      # 0.810 0.800 0.625
round(c(v(.5, .9), 100 * u(.6)), 3)                                  # 0.746 55.556
w <- c(1 / .2, 1 / .136); round(sum(w * c(41, 40.4)) / sum(w), 1)    # 40.6
```

## Para el informe
:::anota
"Cada mes se renueva {1:la mitad de las viviendas}. La estimación del mes {2:usa también la información del mes anterior}, lo que reduce el error estándar {3:un 10 %}."
1 arriba | el esquema de rotación
2 abajo | por qué no es un promedio simple
3 abajo | $\sqrt{0.81}=0.90$
:::

## Dónde leerlo
- <a href="https://archive.nptel.ac.in/content/storage2/courses/111104073/Module12/Lecture39.pdf" target="_blank" rel="noreferrer">Clase abierta sobre muestreo en dos ocasiones</a>, en inglés. La misma cuenta con otra notación.
- <a href="https://unstats.un.org/unsd/demographic/meetings/egm/Sampling_1203/docs/no_3.pdf" target="_blank" rel="noreferrer">Naciones Unidas, sobre marcos y muestras maestras</a>, abierto y en inglés. Por qué se busca repetir solo una parte.

## Explícalo sin mirar
1. Por qué repetir a todos no mejora el promedio de hoy.
1. Qué aportan los nuevos y qué aportan los repetidos.
1. Cómo se corrige el promedio de los repetidos.
1. Por qué para el cambio conviene otra cosa.
:::modelo Por qué repetir a todos no mejora el promedio de hoy.
La ronda pasada ayuda solo si vio a personas que hoy no están. Con ellas se sabe si los que siguen eran distintos del total.
- Si se repiten todos, los del mes pasado y los de hoy son la misma gente.
- No hay diferencia que corregir.
- La varianza queda igual a la de siempre.
falta | Decir que la gente se cansa. Eso es un problema de las respuestas, y pasa aunque la cuenta saliera a favor.
:::
