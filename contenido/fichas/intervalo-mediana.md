---
en: distribution-free confidence interval for the median
simbolos: []
alias: [margen de error de una mediana, distribution-free interval, estadísticos de orden, order statistics]
preguntas: ["¿Cómo pongo un margen a una mediana?", "¿Hace falta suponer una curva normal?"]
respuesta: "Se usan dos datos de la propia lista, a igual cantidad de lugares de cada extremo. La binomial dice con qué confianza la mediana está entre ellos."
formula: |
  $$P\left(\n{1}{y_{(j)}}\le\text{Me}\le\n{2}{y_{(n+1-j)}}\right)$$
  1 arriba | el dato en el lugar $j$, desde abajo
  2 abajo | el del lugar $j$, desde arriba
  lee | la probabilidad de que la mediana de la población esté entre esos dos datos.
figura: intervalo-mediana
apuesta:
  p: "Seis entrevistas al azar. ¿Qué probabilidad hay de que la mediana de la población esté entre la respuesta más baja y la más alta?"
  o: ["Cerca de 97 %", "Cerca de 50 %", "No se sabe sin la forma de los datos"]
  x: "Solo falla si las seis cayeron del mismo lado, como seis caras seguidas o seis sellos."
confunde:
  - [mediana-pesos, "Allí la muestra tiene pesos y conglomerados. Aquí cada persona entra con la misma probabilidad y por separado."]
  - [rango-casi-todos, "Ese rango quiere contener a casi toda la gente. Este, a la mediana."]
---
## Notación
Los mismos diez hogares inventados, ordenados: 40, 45, 50, 52, 55, 58, 60, 65, 70 y 405 soles por semana.

- $j$ | **Lugar del límite de abajo.** El de arriba está a la misma distancia del final. | $2$
- $B$ | **Cuántos datos cayeron por debajo de la mediana de la población.** | $4$

### Símbolos de fichas anteriores
- $\text{Me}$ | **Mediana.** Aquí, la de la población, que no se conoce. |
- $y_{(k)}$ | **El dato que ocupa el lugar $k$.** | $y_{(2)}=45$
- $\binom nk$ | **Formas de elegir $k$ de $n$.** | $\binom{10}{1}=10$

## Definición y supuestos
Cada dato es como una moneda: cae por debajo o por encima de la mediana con probabilidad $1/2$.
:::anota
$$\n{1}{B}\sim\text{Binomial}\left(n,\n{2}{\tfrac12}\right)$$
1 arriba | datos por debajo
2 abajo | por la definición de mediana
:::

1. Los datos son una muestra al azar, uno por persona.
1. Ningún dato coincide justo con la mediana. Si hay empates, la confianza real es igual o mayor.
1. **No se supone ninguna forma,** ni siquiera que haya una media.

## Teorema
### a. Confianza exacta
:::anota
$$1-2\sum_{k=0}^{j-1}\n{1}{\binom nk}\n{2}{\frac1{2^n}}$$
1 abajo | formas de tener $k$ debajo
2 arriba | probabilidad de cada una
:::
### b. Con muchos datos
El lugar del límite de abajo es, cerca de 95 %, $\;n/2-0.98\sqrt n$.
### c. Sirve en cualquier escala
Si se pasa a logaritmos, los límites son los logaritmos de los límites.

## Demostración
**El plan.** El intervalo solo falla si demasiados datos cayeron del mismo lado de la mediana. Eso se cuenta como lanzamientos de moneda.

### 1. Cuándo falla
La mediana queda por debajo de $y_{(j)}$ cuando menos de $j$ datos cayeron por debajo de ella, es decir, $B\le j-1$. Por el otro lado pasa lo mismo con los datos de arriba. Los dos casos tienen la misma probabilidad, porque la moneda es pareja, y no pueden ocurrir a la vez. Se restan de 1. **Queda probado (a).**
:::usa binomial
La probabilidad de $k$ aciertos en $n$ intentos es la cantidad de formas por la probabilidad de cada una.
:::
:::cuenta Diez datos, lugar 2
$P(B\le1)=(1+10)/1024=0.0107$. La confianza es $1-2\cdot0.0107=97.9\,\%$.
:::
### 2. Con muchos datos
$B$ tiene promedio $n/2$ y desviación $\sqrt n/2$. Con forma casi normal, el límite de abajo queda 1.96 desviaciones por debajo:
:::anota
$$\frac n2-\n{1}{1.96}\cdot\n{2}{\frac{\sqrt n}{2}}$$
1 abajo | para 95 %
2 arriba | desviación de $B$
:::
**Queda probado (b).**
:::cuenta Cien datos
$50-9.8=40.2$. Se toman los lugares 40 y 61. La cuenta exacta da 96.5 %.
:::
### 3. Otra escala
El logaritmo respeta el orden: el dato del lugar $j$ sigue en el lugar $j$, y la mediana sigue siendo la mediana. $\text{Me}$ está entre dos datos cuando su logaritmo está entre los logaritmos. **Queda probado (c).**
:::cuenta De ida y vuelta
Los límites 45 y 70 tienen logaritmos 3.81 y 4.25. Al volver con la exponencial quedan 45 y 70 otra vez.
:::

## Un ejemplo resuelto
Con $n=10$ y $j=2$, el intervalo va del segundo al penúltimo dato: **de 45 a 70 soles,** con 97.9 % de confianza.

| | Estimación | Intervalo |
|:--|--:|:--|
| Mediana | 56.5 | 45 a 70 |
| Media, con la distribución t | 90 | 11 a 169 |

El dato de 405 no entra en el primero. En el segundo, sube la estimación y triplica el ancho.

**¿Y 95 % justo?** No se puede. Con $j=3$ baja a 89 %. Los lugares son enteros y la confianza va a saltos:
:::anota
$$\n{1}{j=2}:\;97.9\,\%\qquad\n{2}{j=3}:\;89.1\,\%$$
1 abajo | un poco más de lo pedido
2 abajo | no alcanza
:::
Se elige el que pasa de 95 y se informa su confianza real.

## Problemas
### Seis entrevistas
Con seis datos, el intervalo va del menor al mayor. ¿Cuál es su confianza?
:::respuesta 96.9 0.06 %
Correcto.
:::
:::si 98.4
Contaste un solo lado. También falla si los seis cayeron por debajo.
:::
:::pista
Falla con seis caras o con seis sellos.
:::
:::solución
$1-2/64=0.969$.
:::
### Ocho datos, sin los extremos
Con ocho datos, el intervalo va del segundo al séptimo. ¿Cuál es su confianza?
:::respuesta 93 0.06 %
Correcto. No llega a 95: con ocho datos hay que usar el menor y el mayor.
:::
:::si 99.2
Es la que va del primero al último.
:::
:::pista
$P(B\le1)=(1+8)/256$.
:::
:::solución
$1-2\cdot9/256=0.930$.
:::
### Lugar para una muestra grande
En una encuesta simple de 400 personas, ¿en qué lugar está el límite de abajo para la mediana, con 95 % de confianza? Redondea al entero de abajo.
:::respuesta 180 0.001
Correcto. El de arriba es el lugar 221.
:::
:::si 160
Usaste $1.96\sqrt n$. La desviación de una moneda es la mitad de $\sqrt n$.
:::
:::pista
$200-0.98\cdot20$.
:::
:::solución
$200-19.6=180.4$, y se toma 180.
:::
### Encuesta por manzanas
La muestra tiene 60 manzanas con 10 hogares en cada una. ¿Se puede usar este intervalo?
:::opciones
- No, los hogares de una manzana se parecen :: Correcto. No son 600 monedas separadas. El intervalo saldría muy angosto.
- Sí, porque no supone ninguna forma :: No supone la forma, pero sí que los datos son independientes.
- Sí, si se ordenan los 600 datos juntos :: Ordenar no quita el parecido entre vecinos.
:::
:::pista
Revisa el primer supuesto.
:::
:::solución
Para eso está [[mediana-pesos]], que usa el diseño de la muestra.
:::
### Los extremos con pocos datos
Demuestra que con cinco datos ningún intervalo de este tipo llega a 95 % de confianza.
:::pista
Calcula el más ancho posible.
:::
:::solución
El más ancho va del menor al mayor, con $j=1$. Falla si los cinco caen del mismo lado: $2/2^5=6.25\,\%$. Su confianza es 93.75 %. Cualquier otro es más angosto y falla más. Hacen falta seis datos.
:::

## Cuándo no vale
- **La muestra tiene pesos o conglomerados.** Es lo usual en encuestas de hogares.
- **Muchos dieron la misma respuesta.** Con edades o montos redondos, los dos límites pueden coincidir. Es correcto, pero dice poco.
- **Se quiere comparar dos medianas.** No se miran dos intervalos: se estima la diferencia, como en [[diferencia-tipica]].

## En R
```r
g <- c(40, 45, 50, 52, 55, 58, 60, 65, 70, 405); n <- length(g)
j <- qbinom(0.025, n, 0.5)                     # 2
sort(g)[c(j, n + 1 - j)]                       # 45 y 70
round(1 - 2 * pbinom(c(2, 3) - 1, n, 0.5), 3)  # 0.979 con j = 2 y 0.891 con j = 3
t.test(g)$conf.int                             # 10.6 a 169.4, para la media
```

## Para el informe
"El gasto mediano es de 56.5 soles por semana (intervalo de 97.9 % de confianza: 45 a 70). El intervalo no supone una forma para la distribución del gasto."

## Dónde leerlo
Un <a href="https://www.afit.edu/STAT/statcoe_files/Confidence Intervals for the Median and other Percentiles.pdf" target="_blank" rel="noreferrer">informe del instituto tecnológico AFIT</a> hace la cuenta paso a paso con 20 datos, para la mediana y otros percentiles. En inglés.

## Explícalo sin mirar
1. En qué casos falla el intervalo.
1. Por qué no hace falta suponer una forma.
1. Por qué no se puede pedir 95 % exacto.
:::modelo Por qué no hace falta suponer una forma.
Por definición, la mediana deja la mitad de la población a cada lado. Cada dato sorteado cae por debajo con probabilidad de un medio, sea cual sea la forma. Entonces contar cuántos cayeron por debajo es como contar caras de una moneda, y esa cuenta no usa los valores.
- La mitad de la gente está debajo de la mediana.
- Cada dato es una moneda pareja.
- Solo importa el orden de los datos.
falta | Que los datos tienen que ser independientes.
:::
