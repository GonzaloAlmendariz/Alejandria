---
en: dot product, angle, cosine
simbolos: ["x'y", "cos θ"]
alias: [producto punto, producto escalar, producto interno, coseno, ángulo entre variables, similitud coseno, correlación como ángulo]
preguntas: ["¿Qué es el producto punto?", "¿Qué tiene que ver la correlación con un ángulo?"]
respuesta: "Es multiplicar dos columnas persona por persona y sumar. Dice cuánto apuntan al mismo lado. Sin sus promedios, el coseno del ángulo es la correlación."
formula: |
  $$\mathbf x\cdot\mathbf y=\n{1}{\sum x_iy_i}=\n{2}{\lVert\mathbf x\rVert\lVert\mathbf y\rVert}\n{3}{\cos\theta}$$
  1 arriba | multiplica persona por persona y suma
  2 abajo | los dos largos
  3 arriba | 1 si apuntan igual, 0 en ángulo recto
  lee | suma los productos persona por persona: da los dos largos por el coseno del ángulo.
figura: punto
calculadora: punto
apuesta:
  p: "Dos variables, sin su promedio, son flechas en ángulo recto. ¿Cuánto vale su correlación?"
  o: ["Cero", "Uno", "Menos uno"]
  x: "La correlación es el coseno del ángulo, y el coseno de 90 grados es cero."
confunde:
  - [covarianza, "**\"Un producto punto grande indica una relación fuerte.\"** Es falso. También crece con el largo de las flechas, que depende de las unidades. Para la relación se mira el coseno. La covarianza es el producto punto de las columnas sin su promedio, dividido entre n − 1."]
---
## Notación
:::anota
$$\n{1}{\mathbf x\cdot\mathbf y}\qquad\n{2}{\lVert\mathbf x\rVert}\qquad\n{3}{\tilde{\mathbf x}}$$
1 arriba | el punto: multiplica y suma
2 abajo | las rayas dobles: cuánto mide
3 arriba | la ondita: ya le quitaste el promedio
:::

- $\mathbf x,\ \mathbf y$ | **Dos columnas,** con un número por persona. | $(1,2,3)$ y $(1,2,6)$
- $\mathbf x\cdot\mathbf y$ | **El producto punto.** Es un solo número. | $23$
- $\lVert\mathbf x\rVert$ | **El largo.** | $\sqrt{14}$
- $\theta$ | **El ángulo** entre las dos flechas, de 0 a 180 grados. |
- $\tilde{\mathbf x},\ \tilde{\mathbf y}$ | **Las columnas sin su promedio.** | $(-1,0,1)$ y $(-2,-1,3)$
- $r$ | **La correlación.** | $0.945$
- $S_{xy},\;S_x,\;S_y$ | **La covarianza y las dos desviaciones estándar,** entre $n-1$. | $2.5$, $1$ y $2.65$

## Definición y supuestos
:::anota
$$\mathbf x\cdot\mathbf y=\n{1}{x_1y_1}+x_2y_2+\dots+\n{2}{x_ny_n}$$
1 arriba | los dos números de la primera persona
2 abajo | y así, hasta la última
:::
En matrices se escribe $\mathbf x'\mathbf y$. Las dos columnas deben tener el mismo largo de lista y a las mismas personas en el mismo orden.

Salen de la definición, sumando término por término:
- $\mathbf x\cdot\mathbf x=\lVert\mathbf x\rVert^2$
- $\mathbf x\cdot\mathbf y=\mathbf y\cdot\mathbf x$
- $\mathbf x\cdot(a\mathbf y+b\mathbf z)=a\,\mathbf x\cdot\mathbf y+b\,\mathbf x\cdot\mathbf z$

## Teorema
### a. Distancia entre dos flechas
:::anota
$$\n{1}{\lVert\mathbf y-\mathbf x\rVert^2}=\lVert\mathbf x\rVert^2+\lVert\mathbf y\rVert^2-\n{2}{2\,\mathbf x\cdot\mathbf y}$$
1 arriba | la distancia entre las dos puntas
2 abajo | apuntan parecido: están más cerca
:::
### b. Producto punto y ángulo
:::anota
$$\mathbf x\cdot\mathbf y=\n{1}{\lVert\mathbf x\rVert}\,\n{2}{\lVert\mathbf y\rVert\cos\theta}$$
1 arriba | el largo de $x$
2 abajo | la sombra de $y$ sobre $x$
:::
### c. Correlación como coseno
:::anota
$$\n{1}{r}=\n{2}{\cos\theta}\ \text{ entre }\ \n{3}{\tilde{\mathbf x}\text{ y }\tilde{\mathbf y}}$$
1 arriba | la correlación
2 abajo | va de −1 a 1
3 arriba | las columnas sin su promedio
:::

## Demostración
**El plan.** Con muchas coordenadas, el ángulo entre dos flechas no se puede medir en un dibujo. Pero la distancia entre sus puntas se calcula de dos maneras: con las coordenadas y con el triángulo que forman. Al igualarlas se despeja el coseno. (c) aplica ese resultado a las columnas sin su promedio.

### 1. Desarrollo del cuadrado
:::anota
$$(\mathbf y-\mathbf x)\cdot(\mathbf y-\mathbf x)=\n{1}{\mathbf y\cdot\mathbf y}-\n{2}{2\,\mathbf x\cdot\mathbf y}+\mathbf x\cdot\mathbf x$$
1 arriba | el largo de $y$, al cuadrado
2 abajo | el cruce sale dos veces
:::
**Queda probado (a).**
:::usa dos-maneras a
El producto de una flecha por sí misma es su largo al cuadrado.
:::
:::cuenta Con (3, 0) y (2, 2)
La resta es $(-1,2)$ y su largo al cuadrado, $5$. Con la fórmula, $8-2\cdot6+9=5$.
:::
### 2. Distancia a partir del ángulo
Dos flechas siempre caben en un plano. Dibuja el triángulo con lados $\mathbf x$, $\mathbf y$ y $\mathbf y-\mathbf x$.

:::boceto sombra 4 3 50

Desde la punta de $\mathbf y$ baja en ángulo recto hasta la recta de $\mathbf x$. Avanzó $\lVert\mathbf y\rVert\cos\theta$ y subió $\lVert\mathbf y\rVert\operatorname{sen}\theta$. Por Pitágoras,
:::anota
$$\begin{aligned}\lVert\mathbf y-\mathbf x\rVert^2&=(\n{1}{\lVert\mathbf y\rVert\operatorname{sen}\theta})^2\\&\quad+(\n{2}{\lVert\mathbf x\rVert-\lVert\mathbf y\rVert\cos\theta})^2\end{aligned}$$
1 arriba | lo que sube
2 abajo | lo que le falta a la sombra para llegar a la punta
:::
:::cuenta Con (3, 0) y (2, 2)
La sombra mide 2 y la altura, 2. Falta $3-2=1$ hasta la punta de $\mathbf x$: $2^2+1^2=5$.
:::
### 3. Simplificación
Como $\operatorname{sen}^2\theta+\cos^2\theta=1$,
$$\lVert\mathbf y-\mathbf x\rVert^2=\lVert\mathbf x\rVert^2+\lVert\mathbf y\rVert^2-2\lVert\mathbf x\rVert\lVert\mathbf y\rVert\cos\theta$$
Compara con (a): lo único distinto es el último término, así que son iguales. **Queda probado (b).**
:::cuenta Con (3, 0) y (2, 2)
El producto es 6. Los largos, $3$ y $2.83$. El coseno es $6/8.49=0.707$: 45 grados.
:::
### 4. Columnas sin su promedio
$\tilde{\mathbf x}\cdot\tilde{\mathbf y}=\sum(x_i-\bar x)(y_i-\bar y)=(n-1)S_{xy}$. Y cada largo es $\sqrt{n-1}$ veces su desviación estándar. Al dividir, $n-1$ se cancela:
:::anota
$$\cos\theta=\frac{\n{1}{S_{xy}}}{\n{2}{S_xS_y}}=\n{3}{r}$$
1 arriba | la covarianza
2 abajo | las dos desviaciones estándar
3 arriba | la correlación
:::
**Queda probado (c).**
:::usa covarianza ficha
La covarianza es la suma de los productos de desvíos entre $n-1$.
:::
:::cuenta Con (1, 2, 3) y (1, 2, 6)
Sin su promedio, el producto es $2+0+3=5$. Los largos son $\sqrt2$ y $\sqrt{14}$: $5/5.29=0.945$.
:::
:::nota Límites de la correlación
Un coseno va de −1 a 1. Por eso una correlación nunca pasa de 1.
:::

## Un ejemplo resuelto
Hijos 1, 2, 3 y horas de cuidado 1, 2, 6. Sin el promedio: $(-1,0,1)$ y $(-2,-1,3)$.

1. **Producto:** $2+0+3=5$. Entonces $S_{xy}=5/2=2.5$.
1. **Largos:** $\sqrt2$ y $\sqrt{14}$.
1. **Coseno,** que es la correlación:

:::anota
$$\frac{\n{1}{5}}{\n{2}{\sqrt2\cdot\sqrt{14}}}=\n{3}{0.945}$$
1 arriba | el producto punto
2 abajo | los dos largos
3 arriba | casi 1: apuntan casi igual
:::

El ángulo es de 19 grados.

| Correlación | Ángulo |
|---|---|
| 1 | 0° |
| 0.866 | 30° |
| 0.5 | 60° |
| 0 | 90° |
| −1 | 180° |

## Problemas
### Producto punto de dos listas
$(2,3,-1)\cdot(4,-1,2)$.
:::respuesta 3
Correcto.
:::
:::si 13
Faltaron los signos: hay dos productos negativos.
:::
:::pista
$8-3-2$.
:::
:::solución
Se multiplica lugar por lugar y se suma: $2\cdot4+3\cdot(-1)+(-1)\cdot2=8-3-2=3$.
:::
### Ángulo entre dos flechas
Las flechas miden 3 y 4, y su producto punto es 6. ¿Cuántos grados hay entre ellas?
:::respuesta 60
Correcto.
:::
:::si 0.5
Ese es el coseno. ¿Qué ángulo lo tiene?
:::
:::pista
$\cos\theta=6/12$.
:::
:::solución
:::anota
$$\cos\theta=\frac{\n{1}{6}}{\n{2}{3\cdot4}}=\n{3}{0.5}$$
1 arriba | el producto punto
2 abajo | los dos largos
3 arriba | es el coseno de 60 grados
:::
:::
### Largo de una suma
Con las mismas dos flechas, ¿cuánto vale $\lVert\mathbf x+\mathbf y\rVert^2$?
:::respuesta 37
Correcto.
:::
:::si 25
Eso sería si formaran un ángulo recto.
:::
:::si 13
Ese es el de la resta. En la suma, el doble producto se suma.
:::
:::pista
Abre el cuadrado como en $(a+b)^2$. El producto punto ya lo tienes.
:::
:::pista
$9+16+2\cdot6$.
:::
:::solución
Sale 37. Es el mismo cálculo que la varianza de una suma.
:::
### Ángulo de una correlación negativa
Dos preguntas tienen correlación de $-0.5$. ¿Qué ángulo forman, sin sus promedios?
:::opciones
- 120 grados :: Correcto. El coseno de 120 es −0.5. Apuntan más bien a lados contrarios.
- 60 grados :: Ese tiene coseno de 0.5, sin el signo menos.
- 90 grados :: Ahí la correlación es cero.
:::
:::pista
Un coseno negativo es de un ángulo de más de 90 grados.
:::
:::solución
120 grados.
:::
### Ángulo sin quitar el promedio
Dos preguntas de escala, de 1 a 5, sin quitarles el promedio, forman un ángulo de 20 grados. ¿Quiere decir que están muy correlacionadas?
:::pista
¿Hacia dónde apunta casi toda la flecha de una pregunta cuyos números son todos positivos?
:::
:::solución
No. Las dos apuntan sobre todo hacia la columna de unos, porque todos sus números son positivos. Por eso el ángulo es chico aunque no tengan relación. Primero se quita el promedio.
:::

## Cuándo no vale
- **Una correlación cero solo indica que no hay relación en línea recta.** Puede haber otra relación.
- **Hay que quitar los promedios** para leer el coseno como correlación.
- **Una columna que no varía** queda en cero al quitar su promedio. No tiene dirección, y la correlación no existe.
- **Con pesos,** el ángulo cambia, porque el producto es otro:

:::anota
$$\sum \n{1}{w_i}\,x_iy_i$$
1 arriba | cuántas personas representa cada una
:::

## En R
```r
x <- c(1, 2, 3); y <- c(1, 2, 6)
sum(x * y)                              # 23

u <- x - mean(x); v <- y - mean(y)
k <- sum(u * v) / sqrt(sum(u^2) * sum(v^2))
k                                       # 0.945
cor(x, y)                               # lo mismo
acos(k) * 180 / pi                      # 19 grados
```

## Dónde leerlo
- Margalit y Rabinoff, <a href="https://textbooks.math.gatech.edu/ila/" target="_blank" rel="noreferrer">Interactive Linear Algebra</a>, gratis y con figuras que se mueven, en inglés.
- Strang, <a href="https://www.ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/resource-index" target="_blank" rel="noreferrer">curso 18.06SC del MIT</a>, en inglés.

## Explícalo sin mirar
1. Cómo se calcula un producto punto.
1. Qué ángulo corresponde a una correlación de 1, 0 y −1.
1. Por qué una correlación no puede pasar de 1.
