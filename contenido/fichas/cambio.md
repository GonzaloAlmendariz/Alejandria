---
en: change of variables, transformation of a random variable
simbolos: ["|dx/dy|"]
alias: [cambio de variable, transformación de una variable, densidad del logaritmo, lognormal, distribución lognormal, jacobiano, transformar una densidad]
preguntas: ["¿Cómo cambia una densidad cuando transformo la variable?"]
respuesta: "La probabilidad de cada tramo no cambia, pero el tramo se estira o se encoge. La altura se corrige con cuánto se estiró."
formula: |
  $$\n{1}{f_Y(y)}=\n{2}{f_X(x)}\,\n{3}{\Bigl|\frac{dx}{dy}\Bigr|}$$
  1 arriba | la altura en la escala nueva
  2 abajo | la altura en la escala vieja, en el mismo punto
  3 arriba | cuánto de la vieja cabe en un paso de la nueva
  lee | la altura nueva es la altura vieja por el ancho viejo que cabe en un paso nuevo.
figura: cambio
confunde:
  - [delta, "**\"Basta con reemplazar x en la fórmula de la densidad.\"** Es falso, salvo que solo se sume una constante. Falta corregir la altura con cuánto se estiró cada tramo. El método delta transforma el error de un estimador con una recta. Aquí se transforma toda la densidad, exacta."]
---
## La idea
Pasas el ingreso a logaritmo. Las mismas personas quedan en otra escala: el tramo de 1000 a 2000 soles y el de 10 000 a 20 000 ahora miden igual.

En cada tramo hay la misma gente que antes:
:::anota
$$\n{1}{f_Y(y)}\,\n{2}{|dy|}=\n{3}{f_X(x)\,|dx|}$$
1 arriba | altura nueva
2 abajo | ancho nuevo; las barras quitan el signo
3 arriba | la misma gente, en la escala vieja
lee | altura por ancho da lo mismo antes y después.
:::
Divide entre $|dy|$ y sale la fórmula. Si la transformación estira el tramo, la densidad baja. Si lo encoge, sube.

## Demostración
**El plan.** La altura de una densidad depende de la escala, así que no se puede trasladar tal cual. La probabilidad acumulada sí se conserva, porque por debajo quedan las mismas personas. Se igualan las dos acumuladas y se deriva para volver a la altura.

Sea $Y=g(X)$ con $g$ creciente, y $x=g^{-1}(y)$. Entonces
:::anota
$$\begin{aligned}F_Y(y)&=\n{1}{P(g(X)\le y)}\\[16pt]&=\n{2}{P(X\le x)}\\[16pt]&=F_X(x)\end{aligned}$$
1 derecha | quedar debajo en la escala nueva
2 derecha | son las mismas personas en la vieja
:::
Deriva respecto de $y$ con la cadena:
:::anota
$$f_Y(y)=\n{1}{f_X(x)}\cdot\n{2}{\frac{dx}{dy}}$$
1 arriba | la derivada de $F_X$, lo de afuera
2 abajo | la derivada de $x$, lo de adentro
:::

Si $g$ es decreciente, $F_Y(y)=1-F_X(x)$, sale un signo menos y $\tfrac{dx}{dy}$ es negativa. Con el valor absoluto, la fórmula es la misma. **Queda probado.**
:::usa densidad b
La derivada de la acumulada es la densidad.
:::

## Un ejemplo resuelto
**De una densidad que crece a una plana.** $f_X(x)=2x$ entre 0 y 1, y $Y=X^2$.
Al revés, $x=\sqrt y$, con derivada $\dfrac1{2\sqrt y}$.
:::anota
$$f_Y(y)=\n{1}{2\sqrt y}\cdot\n{2}{\frac1{2\sqrt y}}=\n{3}{1}$$
1 arriba | $2x$, escrito con $y$
2 abajo | cuánto se estiró el tramo
3 arriba | constante: la misma altura en todas partes
:::

$Y$ es uniforme. Siempre pasa cuando transformas con la propia acumulada, porque $F_X(x)=x^2$.

**El ingreso y su logaritmo.** Supón que $\ln(\text{ingreso})$ es normal, con promedio 7 y desviación 0.8. El ingreso se llama **lognormal**:

| | En soles |
|---|---|
| Lo más frecuente, $e^{7-0.64}$ | 578 |
| Mediana, $e^7$ | 1097 |
| Promedio, $e^{7+0.32}$ | 1510 |

:::anota
$$\n{1}{e^{7}}=1097\qquad e^{7\n{2}{+0.32}}=1510$$
1 arriba | deshace el logaritmo: la mediana
2 abajo | la mitad de $0.8^2$: lo que suben los ingresos muy altos
:::

La mediana pasa por la transformación sin cambiar de lugar: quien está al medio sigue al medio. El promedio, no. Por eso $e$ elevado al promedio de los logaritmos **no** es el ingreso promedio.

## Problemas
### Altura de la densidad transformada
$X$ es uniforme entre 0 y 1, e $Y=X^2$. ¿Cuánto vale la densidad de $Y$ en 0.25?
:::respuesta 1
Correcto. Cerca de cero es mucho más alta.
:::
:::si 2
Falta el 2 del denominador: $1/(2\sqrt y)$.
:::
:::pista
Primero halla qué valor de $X$ da ese valor de $Y$. Después mira qué tan rápido crece $x^2$ ahí.
:::
:::pista
$1/(2\sqrt{0.25})$.
:::
:::solución
:::anota
$$\n{1}{1}\cdot\frac1{2\,\n{2}{\sqrt{0.25}}}=\frac1{2\cdot0.5}=1$$
1 arriba | la altura de $X$, que es constante
2 abajo | el punto en la escala vieja: 0.5
:::
:::
### Exponencial del promedio de logaritmos
El promedio del logaritmo del gasto es 6.2, y su distribución es simétrica. ¿Qué es $e^{6.2}=493$?
:::opciones
- La mediana del gasto :: Correcto. Con una distribución simétrica, el promedio del logaritmo es su mediana, y la mediana se conserva.
- El promedio del gasto :: Ese es mayor: los gastos muy altos lo suben.
- Lo más frecuente :: Eso también se mueve al transformar.
:::
:::pista
¿Quién está al medio antes y después?
:::
:::solución
La mediana.
:::
### Densidad al estirar
$X$ es uniforme entre 0 y 2, con densidad 0.5. Se define $Y=3X$. ¿Cuánto vale la densidad de $Y$ en 4?
:::respuesta 0.1667 0.002
Correcto. El intervalo mide el triple y la altura baja a la tercera parte.
:::
:::si 0.5
Esa es la densidad de $X$. Falta corregir la altura.
:::
:::si 1.5
La altura se divide entre 3, porque el intervalo se estira.
:::
:::pista
$Y$ toma valores entre 0 y 6. El área debe seguir siendo 1.
:::
:::solución
$f_Y(4)=0.5/3=0.167$. Es lo mismo que $1/6$, la altura de una uniforme entre 0 y 6.
:::

## Cuándo no vale
- **Si dos valores van al mismo lugar,** como con el cuadrado de números negativos y positivos, hay que sumar los dos.
- **Con ceros no hay logaritmo.** Sumar 1 antes cambia los resultados según la unidad.

## En R
```r
y <- 1000
dlnorm(y, 7, 0.8)            # densidad del ingreso
dnorm(log(y), 7, 0.8) / y    # lo mismo, con la fórmula
exp(7 + 0.8^2 / 2)           # promedio: 1510
```

## Dónde leerlo
<a href="https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials" target="_blank" rel="noreferrer">MIT, curso 18.05</a>, en inglés, la clase 5.
