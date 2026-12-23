---
en: dot product, angle, cosine
simbolos: ["x'y", "cos θ"]
alias: [producto punto, producto escalar, producto interno, coseno, ángulo entre variables, similitud coseno, correlación como ángulo]
preguntas: ["¿Qué es el producto punto?", "¿Qué tiene que ver la correlación con un ángulo?"]
respuesta: "Multiplicar dos columnas persona por persona y sumar. Dice cuánto apuntan al mismo lado. Sin sus promedios, el coseno del ángulo es la correlación."
formula: '\mathbf x\cdot\mathbf y=\sum x_iy_i=\lVert\mathbf x\rVert\lVert\mathbf y\rVert\cos\theta'
figura: punto
calculadora: punto
apuesta:
  p: "Dos variables, sin su promedio, son flechas en ángulo recto. ¿Cuánto vale su correlación?"
  o: ["Cero", "Uno", "Menos uno"]
  x: "La correlación es el coseno del ángulo, y el coseno de 90 grados es cero."
confunde:
  - [covarianza, "Es el producto punto de las columnas sin su promedio, dividido entre n − 1."]
---
## Notación
- $\mathbf x,\ \mathbf y$ | **Dos columnas,** con un número por persona. | $(1,2,3)$ y $(1,2,6)$
- $\mathbf x\cdot\mathbf y$ | **El producto punto.** Es un solo número. | $23$
- $\lVert\mathbf x\rVert$ | **El largo.** | $\sqrt{14}$
- $\theta$ | **El ángulo** entre las dos flechas, de 0 a 180 grados. |
- $\tilde{\mathbf x},\ \tilde{\mathbf y}$ | **Las columnas sin su promedio.** | $(-1,0,1)$ y $(-2,-1,3)$
- $r$ | **La correlación.** | $0.945$

## Definición y supuestos
$$\mathbf x\cdot\mathbf y=x_1y_1+x_2y_2+\dots+x_ny_n$$
En matrices se escribe $\mathbf x'\mathbf y$. Las dos columnas deben tener el mismo largo de lista y a las mismas personas en el mismo orden.

Salen de la definición, sumando término por término:
- $\mathbf x\cdot\mathbf x=\lVert\mathbf x\rVert^2$
- $\mathbf x\cdot\mathbf y=\mathbf y\cdot\mathbf x$
- $\mathbf x\cdot(a\mathbf y+b\mathbf z)=a\,\mathbf x\cdot\mathbf y+b\,\mathbf x\cdot\mathbf z$

## Teorema
### a. La distancia entre dos flechas
$$\lVert\mathbf y-\mathbf x\rVert^2=\lVert\mathbf x\rVert^2+\lVert\mathbf y\rVert^2-2\,\mathbf x\cdot\mathbf y$$
### b. El ángulo
$$\mathbf x\cdot\mathbf y=\lVert\mathbf x\rVert\,\lVert\mathbf y\rVert\cos\theta$$
### c. La correlación es un coseno
$$r=\cos\theta\ \text{ entre }\ \tilde{\mathbf x}\text{ y }\tilde{\mathbf y}$$

## Demostración
### 1. Abrir el cuadrado
$$(\mathbf y-\mathbf x)\cdot(\mathbf y-\mathbf x)=\mathbf y\cdot\mathbf y-2\,\mathbf x\cdot\mathbf y+\mathbf x\cdot\mathbf x$$
**Queda probado (a).**
:::usa dos-maneras
El producto de una flecha por sí misma es su largo al cuadrado.
:::
### 2. La misma distancia, con el ángulo
Dos flechas siempre caben en un plano. Dibuja el triángulo con lados $\mathbf x$, $\mathbf y$ y $\mathbf y-\mathbf x$. Desde la punta de $\mathbf y$ baja a plomo sobre la recta de $\mathbf x$. Avanzó $\lVert\mathbf y\rVert\cos\theta$ y subió $\lVert\mathbf y\rVert\operatorname{sen}\theta$. Por Pitágoras,
$$\begin{aligned}\lVert\mathbf y-\mathbf x\rVert^2&=(\lVert\mathbf y\rVert\operatorname{sen}\theta)^2\\&\quad+(\lVert\mathbf x\rVert-\lVert\mathbf y\rVert\cos\theta)^2\end{aligned}$$
### 3. Abrir y juntar
Como $\operatorname{sen}^2\theta+\cos^2\theta=1$,
$$\lVert\mathbf y-\mathbf x\rVert^2=\lVert\mathbf x\rVert^2+\lVert\mathbf y\rVert^2-2\lVert\mathbf x\rVert\lVert\mathbf y\rVert\cos\theta$$
Compara con (a): lo único distinto es el último término, así que son iguales. **Queda probado (b).**
:::cuenta Con (3, 0) y (2, 2)
El producto es 6. Los largos, $3$ y $2.83$. El coseno es $6/8.49=0.707$: 45 grados.
:::
### 4. Quitar el promedio
$\tilde{\mathbf x}\cdot\tilde{\mathbf y}=\sum(x_i-\bar x)(y_i-\bar y)=(n-1)S_{xy}$. Y cada largo es $\sqrt{n-1}$ veces su desviación estándar. Al dividir, $n-1$ se cancela:
$$\cos\theta=\frac{S_{xy}}{S_xS_y}=r$$
**Queda probado (c).**
:::usa covarianza
La covarianza es la suma de los productos de desvíos entre $n-1$.
:::
:::nota De regalo
Un coseno va de −1 a 1. Por eso una correlación nunca pasa de 1.
:::

## Un ejemplo resuelto
Hijos 1, 2, 3 y horas de cuidado 1, 2, 6. Sin el promedio: $(-1,0,1)$ y $(-2,-1,3)$.

1. **Producto:** $2+0+3=5$. Entonces $S_{xy}=5/2=2.5$.
1. **Largos:** $\sqrt2$ y $\sqrt{14}$.
1. **Coseno:** $5/\sqrt{28}=0.945$. Es la correlación.
1. **Ángulo:** 19 grados. Las dos flechas apuntan casi igual.

| Correlación | Ángulo |
|---|---|
| 1 | 0° |
| 0.866 | 30° |
| 0.5 | 60° |
| 0 | 90° |
| −1 | 180° |

## Problemas
### Calcular
$(2,3,-1)\cdot(4,-1,2)$.
:::respuesta 3
Correcto.
:::
:::si 13
Perdiste los signos: hay dos productos negativos.
:::
:::pista
$8-3-2$.
:::
:::solución
3.
:::
### Encontrar el ángulo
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
$\cos\theta=0.5$, que es el coseno de 60 grados.
:::
### Sumar flechas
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
$9+16+2\cdot6$.
:::
:::solución
37. Es la misma cuenta que la varianza de una suma.
:::
### ¿Qué ángulo?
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
### Con el promedio puesto
Dos preguntas de escala, de 1 a 5, sin quitarles el promedio, forman un ángulo de 20 grados. ¿Quiere decir que están muy correlacionadas?
:::pista
¿Hacia dónde apunta casi toda la flecha de una pregunta cuyos números son todos positivos?
:::
:::solución
No. Las dos apuntan sobre todo hacia la columna de unos, porque todos sus números son positivos. Por eso el ángulo es chico aunque no tengan relación. Primero se quita el promedio.
:::

## Cuándo no vale
- **Correlación cero no es "sin relación".** Solo dice que no hay relación en línea recta.
- **Hay que quitar los promedios** para leer el coseno como correlación.
- **Una columna que no varía** queda en cero al quitar su promedio. No tiene dirección, y la correlación no existe.
- **Con pesos,** el producto es $\sum w_ix_iy_i$, y el ángulo cambia.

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
