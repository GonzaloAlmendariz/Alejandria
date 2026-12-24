---
en: singular value decomposition, SVD
simbolos: [SVD, "UDV'"]
alias: [descomposición en valores singulares, valores singulares, singular value decomposition, aproximación de rango bajo, comprimir una imagen, biplot]
preguntas: ["¿Qué hace la computadora cuando pides componentes principales?"]
respuesta: "Descompone cualquier tabla en capas, de la más importante a la menos. Cada capa es una columna por una fila."
formula: |
  $$\n{1}{X}=\n{2}{U}\,\n{3}{D}\,\n{4}{V'}$$
  1 arriba | tu tabla: personas por preguntas
  2 abajo | patrones entre las personas
  3 arriba | cuánto pesa cada patrón, de mayor a menor
  4 abajo | patrones entre las preguntas
  lee | la tabla es el producto de tres: patrones de personas, su importancia y patrones de preguntas.
figura: svd
confunde:
  - [espectral, "**\"Es una técnica distinta de los componentes principales.\"** Es falso. Con la tabla centrada da las mismas direcciones, y trabaja con la tabla completa. El teorema espectral necesita una matriz simétrica."]
---
## La idea
Una tabla de datos rara vez es cuadrada. La **SVD** la escribe como una suma de capas:
:::anota
$$X=\n{1}{d_1}\,\n{2}{\mathbf u_1}\n{3}{\mathbf v_1'}+d_2\,\mathbf u_2\mathbf v_2'+\dots$$
1 arriba | el peso de la primera capa
2 abajo | un número por persona
3 arriba | un número por pregunta
lee | la tabla es una suma de capas, y cada capa es una columna por una fila.
:::
- $\mathbf v_j$ son direcciones entre las **preguntas**, perpendiculares.
- $\mathbf u_j$ son direcciones entre las **personas**, perpendiculares.
- $d_j\ge0$, de mayor a menor, es cuánto pesa la capa. Se llama **valor singular**.

**Es lo mismo que los componentes.** Si $X$ está centrada, con $n$ filas, la matriz de covarianzas es $\tfrac1{n-1}X'X$. Sus direcciones propias son las $\mathbf v_j$, y sus valores propios, $\lambda_j=\dfrac{d_j^2}{n-1}$. `prcomp` usa la SVD directamente porque redondea menos que calcular $X'X$.

**Quedarse con las primeras capas** da la mejor aproximación de la tabla con esa cantidad de capas. Es el teorema de Eckart y Young, que aquí se usa sin demostrarlo.

## Demostración
**El plan.** La tabla no es simétrica y puede no ser cuadrada, así que no se le aplica el teorema espectral. A $X'X$ sí. De ahí salen las direcciones de las preguntas, y al multiplicarlas por $X$, las de las personas. Al final se comprueba que las capas reconstruyen la tabla.

### Existencia de las capas
$X'X$ es simétrica y no tiene valores propios negativos, porque $\mathbf a'X'X\mathbf a=\lVert X\mathbf a\rVert^2$. Por el teorema espectral tiene direcciones perpendiculares $\mathbf v_j$, con valores que llamamos $d_j^2$.

Para los que no son cero, define $\mathbf u_j=X\mathbf v_j/d_j$. Son perpendiculares y de largo 1:
:::anota
$$\mathbf u_i'\mathbf u_j=\frac{\mathbf v_i'\,\n{1}{X'X\mathbf v_j}}{d_id_j}=\frac{\n{1}{d_j^2}\,\n{2}{\mathbf v_i'\mathbf v_j}}{d_id_j}$$
1 arriba | es dirección propia: solo se estira $d_j^2$ veces
2 arriba | cero si son distintas: forman ángulo recto
:::
que es 1 si $i=j$ y 0 si no. Las dos matrices, $X$ y $\sum d_j\mathbf u_j\mathbf v_j'$, hacen lo mismo con cada $\mathbf v_j$, y esas flechas forman una base. Entonces son iguales. **Queda probado.**
:::usa espectral
Garantiza que las $\mathbf v_j$ existen.
:::

## Un ejemplo resuelto
$$X=\begin{pmatrix}2&2\\1&-1\end{pmatrix},\qquad X'X=\begin{pmatrix}5&3\\3&5\end{pmatrix}$$
1. **Valores propios de $X'X$:** 8 y 2. Entonces $d_1=2.83$ y $d_2=1.41$.
1. **Direcciones:** $(1,1)$ y $(1,-1)$, entre $\sqrt2$.
1. **Primera capa:** $\bigl(\begin{smallmatrix}2&2\\0&0\end{smallmatrix}\bigr)$. **Segunda:** $\bigl(\begin{smallmatrix}0&0\\1&-1\end{smallmatrix}\bigr)$.

:::anota
$$\n{1}{\begin{pmatrix}2&2\\1&-1\end{pmatrix}}=\n{2}{\begin{pmatrix}2&2\\0&0\end{pmatrix}}+\n{3}{\begin{pmatrix}0&0\\1&-1\end{pmatrix}}$$
1 arriba | la tabla entera
2 abajo | la capa 1 recoge 8 de los 10
3 arriba | la capa 2, los otros 2
:::
La primera sola conserva $8/10=80\,\%$ de la suma de cuadrados. Lo que falta es justo $d_2^2$.

## Problemas
### De valor singular a valor propio
En una tabla centrada de 51 personas, el primer valor singular es 20. ¿Cuánta varianza tiene el primer componente?
:::respuesta 8
Correcto.
:::
:::si 400
Falta dividir entre $n-1$.
:::
:::pista
El valor propio es una varianza. El valor singular es una longitud, sin elevar ni dividir.
:::
:::pista
$20^2/50$.
:::
:::solución
:::anota
$$\frac{\n{1}{20^2}}{\n{2}{51-1}}=\frac{400}{50}=8$$
1 arriba | el valor singular, al cuadrado
2 abajo | personas menos una, como en toda varianza
:::
:::
### Porcentaje que conserva la primera capa
Los valores singulares son 6, 3 y 2. ¿Qué porcentaje de la suma de cuadrados conserva la primera capa?
:::respuesta 73.5 0.3 %
Correcto.
:::
:::si 54.5
Se elevan al cuadrado antes de dividir.
:::
:::pista
Eleva cada valor al cuadrado antes de comparar.
:::
:::pista
$36/(36+9+4)$.
:::
:::solución
:::anota
$$\frac{\n{1}{6^2}}{\n{2}{6^2+3^2+2^2}}=\frac{36}{49}=73.5\,\%$$
1 arriba | la primera capa
2 abajo | las tres capas
:::
:::
### Un valor singular igual a cero
Una tabla de 50 filas y 3 columnas tiene valores singulares 6, 3 y 0. ¿Qué indica el cero?
:::opciones
- Que una columna depende de las otras :: Correcto. Con dos capas se reconstruye la tabla completa.
- Que una columna está llena de ceros :: Puede no haber ninguna. Basta con que una columna sea combinación de las demás.
- Que la primera capa conserva dos tercios de la tabla :: El cero no indica eso. Además, la proporción se calcula con los cuadrados: 80 %.
:::
:::pista
¿Cuántas capas hacen falta para reconstruir la tabla?
:::
:::solución
El rango es 2, el número de valores singulares distintos de cero. La primera capa conserva $36/(36+9)=0.80$.
:::

## Cuándo no vale
- **Sin centrar, la primera capa es casi el promedio.** Para componentes, centra antes.
- **No acepta datos faltantes.** Hay que decidir antes qué hacer con quien no contestó.

## En R
```r
X <- matrix(c(2, 1, 2, -1), 2)
s <- svd(X)
s$d                                     # 2.83 y 1.41
s$d[1] * s$u[, 1] %*% t(s$v[, 1])       # la primera capa
```

## Dónde leerlo
<a href="https://textbooks.math.gatech.edu/ila/" target="_blank" rel="noreferrer">Interactive Linear Algebra, de Georgia Tech</a>, en inglés, explica las direcciones propias en que se apoya.
