---
en: singular value decomposition, SVD
simbolos: [SVD, "UDV'"]
alias: [descomposición en valores singulares, valores singulares, singular value decomposition, aproximación de rango bajo, comprimir una imagen, biplot]
preguntas: ["¿Qué hace la computadora cuando pides componentes principales?"]
respuesta: "Parte cualquier tabla en capas, de la más importante a la menos. Cada capa es una columna por una fila."
formula: "X=UDV'"
figura: svd
confunde:
  - [espectral, "Esa necesita una matriz simétrica. La SVD sirve para cualquier tabla."]
---
## La idea
Una tabla de datos rara vez es cuadrada. La **SVD** la escribe como una suma de capas:
$$X=d_1\,\mathbf u_1\mathbf v_1'+d_2\,\mathbf u_2\mathbf v_2'+\dots$$
- $\mathbf v_j$ son direcciones entre las **preguntas**, perpendiculares.
- $\mathbf u_j$ son direcciones entre las **personas**, perpendiculares.
- $d_j\ge0$, de mayor a menor, es cuánto pesa la capa. Se llama **valor singular**.

**Es lo mismo que los componentes.** Si $X$ está centrada, con $n$ filas, la matriz de covarianzas es $\tfrac1{n-1}X'X$. Sus direcciones propias son las $\mathbf v_j$, y sus valores propios, $\lambda_j=\dfrac{d_j^2}{n-1}$. `prcomp` usa la SVD directamente porque redondea menos que calcular $X'X$.

**Quedarse con las primeras capas** da la mejor imitación de la tabla con esa cantidad de capas. Es el teorema de Eckart y Young, que aquí se usa sin demostrarlo.

## Demostración
### De dónde salen las capas
$X'X$ es simétrica y no tiene valores propios negativos, porque $\mathbf a'X'X\mathbf a=\lVert X\mathbf a\rVert^2$. Por el teorema espectral tiene direcciones perpendiculares $\mathbf v_j$, con valores que llamamos $d_j^2$.

Para los que no son cero, define $\mathbf u_j=X\mathbf v_j/d_j$. Son perpendiculares y de largo 1:
$$\mathbf u_i'\mathbf u_j=\frac{\mathbf v_i'X'X\mathbf v_j}{d_id_j}=\frac{d_j^2\,\mathbf v_i'\mathbf v_j}{d_id_j}$$
que es 1 si $i=j$ y 0 si no. Las dos matrices, $X$ y $\sum d_j\mathbf u_j\mathbf v_j'$, hacen lo mismo con cada $\mathbf v_j$, y esas flechas forman una base. Entonces son iguales. **Queda probado.**
:::usa espectral
Garantiza que las $\mathbf v_j$ existen.
:::

## Un ejemplo resuelto
$$X=\begin{pmatrix}2&2\\1&-1\end{pmatrix},\qquad X'X=\begin{pmatrix}5&3\\3&5\end{pmatrix}$$
1. **Valores propios de $X'X$:** 8 y 2. Entonces $d_1=2.83$ y $d_2=1.41$.
1. **Direcciones:** $(1,1)$ y $(1,-1)$, entre $\sqrt2$.
1. **Primera capa:** $\bigl(\begin{smallmatrix}2&2\\0&0\end{smallmatrix}\bigr)$. **Segunda:** $\bigl(\begin{smallmatrix}0&0\\1&-1\end{smallmatrix}\bigr)$.

La primera sola conserva $8/10=80\,\%$ de la suma de cuadrados. Lo que falta, 2, es justo $d_2^2$.

## Problemas
### De singular a propio
En una tabla centrada de 51 personas, el primer valor singular es 20. ¿Cuánta varianza tiene el primer componente?
:::respuesta 8
Correcto.
:::
:::si 400
Falta dividir entre $n-1$.
:::
:::pista
$20^2/50$.
:::
:::solución
$400/50=8$.
:::
### Cuánto se conserva
Los valores singulares son 6, 3 y 2. ¿Qué porcentaje de la suma de cuadrados conserva la primera capa?
:::respuesta 73.5 0.3
Correcto.
:::
:::si 54.5
Se elevan al cuadrado antes de dividir.
:::
:::pista
$36/(36+9+4)$.
:::
:::solución
$36/49=73.5\,\%$.
:::

## Cuándo no vale
- **Sin centrar, la primera capa es casi el promedio.** Para componentes, centra antes.
- **No acepta huecos.** Hay que decidir antes qué hacer con quien no contestó.

## En R
```r
X <- matrix(c(2, 1, 2, -1), 2)
s <- svd(X)
s$d                                     # 2.83 y 1.41
s$d[1] * s$u[, 1] %*% t(s$v[, 1])       # la primera capa
```

## Dónde leerlo
<a href="https://textbooks.math.gatech.edu/ila/" target="_blank" rel="noreferrer">Interactive Linear Algebra, de Georgia Tech</a>, en inglés, explica las direcciones propias en que se apoya.
