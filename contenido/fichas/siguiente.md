---
en: marginal change, diminishing returns
simbolos: ["1/n²"]
alias: [cambio marginal, costo marginal, rendimiento decreciente, una unidad más, marginal, duplicar la muestra, una encuesta más, una entrevista más, diminishing returns]
preguntas: ["¿Cuánto gano con una entrevista más?", "¿Conviene duplicar la muestra?"]
respuesta: "Una entrevista más reduce la varianza casi tanto como indica la derivada. Cada nueva entrevista la reduce menos que la anterior."
formula: |
  $$\n{1}{\frac1n}-\n{2}{\frac1{n+1}}=\n{3}{\frac1{n(n+1)}}$$
  1 arriba | con las entrevistas que tienes
  2 abajo | con una más
  3 arriba | lo que baja con esa
  lee | uno dividido entre $n$, menos uno dividido entre $n$ más uno: eso baja con una entrevista más.
figura: siguiente
calculadora: siguiente
apuesta:
  p: "Duplicas la muestra. ¿Cuánto baja el error estándar?"
  o: ["29 %", "50 %", "100 %"]
  x: "Se divide entre la raíz de 2, que es 1.41. Para bajarlo a la mitad hay que cuadruplicar."
confunde:
  - [derivada, "**\"Cada entrevista más reduce lo mismo la varianza.\"** Es falso. La número 101 la reduce unas 92 veces menos que la número 11. La derivada da la pendiente en un punto. Aquí se avanza una unidad completa."]
---
## Notación
- $n$ | **Entrevistas** que ya tienes. | 10
- $V(n)$ | **La varianza del promedio,** $S^2/n$, sin corrección por población finita. |
- $V(n)-V(n+1)$ | **Lo que baja la varianza con la siguiente.** Es el cambio exacto. |
- $-V'(n)$ | **Lo que dice la derivada:** $S^2/n^2$. |
- $k$ | **Por cuánto se multiplica la muestra.** | 2 o 4

### Símbolos de fichas anteriores
- $S,\;S^2$ | **La desviación estándar y la varianza** de la gente en la población. |

:::anota
$$\n{1}{V}(\n{2}{n})=\frac{\n{3}{S^2}}{\n{4}{n}}$$
1 arriba | qué tanto se mueve el promedio
2 abajo | con tantas entrevistas
3 arriba | qué tan distintas son las personas
4 abajo | más gente, menos movimiento
:::

## Definición y supuestos
El **cambio marginal** es lo que cambia al agregar una unidad. En economía se calcula con la derivada, y muchas veces se tratan como iguales. Hay una diferencia: una entrevista más es un paso de tamaño 1, y la derivada habla de pasos que se achican hacia cero.

Supuestos: muestra simple y grande respecto de lo que se agrega. $S^2$ no cambia con $n$.

## Teorema
### a. Reducción exacta de la varianza
:::anota
$$\n{1}{V(n)}-\n{2}{V(n+1)}=\frac{S^2}{\n{3}{n(n+1)}}$$
1 arriba | la varianza de ahora
2 abajo | la varianza con una entrevista más
3 abajo | crece casi como $n^2$: cada una ahorra menos
lee | la siguiente entrevista baja la varianza en la variedad de la gente, dividida entre las que tienes por las que tendrás.
:::
### b. Diferencia con la derivada
:::anota
$$\n{1}{\frac{S^2}{(n+1)^2}}\ <\ \n{2}{\frac{S^2}{n(n+1)}}\ <\ \n{3}{\frac{S^2}{n^2}}$$
1 arriba | la derivada al terminar el paso
2 abajo | la reducción exacta
3 arriba | la derivada al empezar el paso
:::
La derivada dice $\tfrac{n+1}n$ veces lo que ahorra. El error relativo es $1/n$.
### c. Reducción del error a la mitad
Hay que multiplicar la muestra por 4. Al duplicarla, el error estándar se divide entre $\sqrt2$: baja 29 %.

## Demostración
**El plan.** Las tres partes salen de operar con fracciones que tienen $n$ abajo. Primero se resta la varianza con $n$ y con $n+1$. Luego esa resta se compara con la derivada, que mira un solo punto. Al final se cambia $n$ por $kn$ y se ve qué pasa con la raíz.

### 1. Resta de fracciones
:::anota
$$\frac1n-\frac1{n+1}=\frac{\n{1}{(n+1)-n}}{\n{2}{n(n+1)}}=\frac{\n{3}{1}}{n(n+1)}$$
1 arriba | multiplicas en cruz
2 abajo | el mismo denominador para las dos
3 arriba | las $n$ se cancelan
:::
Multiplica por $S^2$. **Queda probado (a).**
:::cuenta Con 4 y con 100
De 4 a 5: $0.25-0.20=0.05$. La derivada dice $1/16=0.0625$. De 100 a 101: 0.00009901 contra 0.0001.
:::
### 2. Cotas de la reducción
Como $n<n+1$, $n\cdot n<n(n+1)<(n+1)(n+1)$. Al invertir, el orden se da vuelta. Los extremos son la derivada en $n$ y en $n+1$, sin el signo. La división entre $\tfrac1{n^2}$ y $\tfrac1{n(n+1)}$ da $\tfrac{n+1}n=1+\tfrac1n$. **Queda probado (b).**
:::usa derivada a
La derivada de $1/n$ es $-1/n^2$.
:::
:::cuenta De 4 a 5
$\tfrac1{25}=0.04$, $\tfrac1{20}=0.05$ y $\tfrac1{16}=0.0625$. La derivada dice $0.0625/0.05=1.25$ veces lo que ahorra, y $1+\tfrac14=1.25$.
:::
:::nota Origen de la diferencia
La curva se va aplanando. La derivada usa la pendiente del comienzo del paso, que es la más empinada.
:::
### 3. Cambio de escala
El error estándar es $S/\sqrt n$. Con $k$ veces más entrevistas:
:::anota
$$\frac S{\sqrt{\n{1}{k}n}}=\n{2}{\frac S{\sqrt n}}\cdot\n{3}{\frac1{\sqrt k}}$$
1 abajo | cuántas veces agrandas la muestra
2 arriba | el error que tenías
3 abajo | en cuánto se queda
:::
Con $k=2$ queda $1/1.414=0.707$ del original. Con $k=4$, la mitad. **Queda probado (c).**

## Un ejemplo resuelto
La desviación del gasto es de 9 soles. Cada entrevista cuesta 50.

| Muestra | Error estándar | Agregar 100 lo baja en | Cuesta |
|---|---|---|---|
| 100 | 0.90 | 0.26 | 5000 |
| 400 | 0.45 | 0.05 | 5000 |
| 900 | 0.30 | 0.015 | 5000 |

Con 900 entrevistas, los mismos 5000 soles bajan el error diecisiete veces menos que con 100. En algún punto conviene gastarlos en otra cosa: volver a buscar a los que no contestaron, o probar mejor el cuestionario.

## Problemas
### Varianza con la entrevista número 10
Tienes 9 entrevistas y $S^2=90$. ¿Cuánto baja la varianza del promedio con la número 10?
:::respuesta 1
Correcto.
:::
:::si 1.11
Eso dice la derivada, $90/81$.
:::
:::pista
Calcula la varianza del promedio con cada tamaño y compara las dos.
:::
:::pista
$90/9-90/10$.
:::
:::solución
:::anota
$$\n{1}{\frac{90}9}-\n{2}{\frac{90}{10}}=10-9=1$$
1 arriba | con nueve entrevistas
2 abajo | con diez
:::
:::
### Diferencia porcentual con la derivada
Con $n=50$, ¿en qué porcentaje se pasa la derivada?
:::respuesta 2 %
Correcto. Con muestras del tamaño usual, casi no se nota.
:::
:::si 0.02
En porcentaje.
:::
:::pista
$1/n$.
:::
:::solución
$1/50=2\,\%$.
:::
### Margen de 4 a 2 puntos
Con 600 entrevistas el margen es de 4 puntos. ¿Cuántas hacen falta para bajarlo a 2?
:::respuesta 2400
Correcto.
:::
:::si 1200 raiz-del-tamano
El margen baja con la raíz.
:::
:::pista
A la mitad, el cuádruple.
:::
:::solución
$4\cdot600=2400$.
:::
### Zona para la siguiente entrevista
Tienes 10 entrevistas en la costa y 40 en la sierra, dos zonas de igual tamaño e igual desviación. ¿Dónde baja más el error la siguiente?
:::opciones
- En la costa :: Correcto. Ahorra según 1/110, contra 1/1640: quince veces más.
- En la sierra, porque ahí ya hay equipo :: Eso habla del costo. En precisión, en la sierra una entrevista más ya aporta poco.
- Da igual :: La curva es mucho más empinada con 10 que con 40.
:::
:::pista
¿En qué zona es más empinada la curva?
:::
:::solución
En la costa.
:::
### Ampliación de 1500 a 1800
Te piden agregar 300 entrevistas a una encuesta de 1500. ¿Qué le muestras?
:::pista
Compara el margen antes y después.
:::
:::solución
El margen pasa de $98/\sqrt{1500}=2.53$ a $98/\sqrt{1800}=2.31$ puntos. Son 0.2 puntos por 300 entrevistas. Si la tasa de respuesta es baja, ese dinero rinde más en revisitas, porque reducen un sesgo que el margen no muestra.
:::

## Cuándo no vale
- **Con conglomerados,** agregar en las mismas manzanas rinde todavía menos.
- **Si hay sesgo,** más entrevistas no lo bajan. Solo vuelven más preciso un número equivocado.
- **Con poblaciones chicas,** la corrección finita hace que las últimas entrevistas rindan más.

## En R
```r
n <- c(4, 100)
1/n - 1/(n + 1)          # 0.05 y 0.000099
1/n^2                    # 0.0625 y 0.0001

ee <- function(n) 9 / sqrt(n)
ee(c(100, 400, 900)) - ee(c(200, 500, 1000))   # 0.26, 0.05, 0.015
```

## Para el informe
:::anota
"{1:Agregar 300 entrevistas} reduciría el margen {2:de 2.5 a 2.3 puntos}.
1 arriba | lo que cuesta
2 abajo | lo que se gana, junto a lo que cuesta
:::
Se recomienda usar esos recursos en segundas visitas."

## Dónde leerlo
@lohr(2.7) trata el tamaño de la muestra y qué se gana al agrandarla.

## Explícalo sin mirar
1. Por qué la derivada no es lo que cambia con una unidad más.
1. Por qué la derivada da un valor mayor en esta curva.
1. Qué pasa al duplicar la muestra.
