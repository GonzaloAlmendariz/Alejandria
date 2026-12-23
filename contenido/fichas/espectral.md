---
en: spectral theorem, symmetric matrix
simbolos: ["QΛQ'"]
alias: [teorema espectral, matriz simétrica, diagonalizar, diagonalización, descomposición espectral, spectral theorem, spectral decomposition, elipse]
preguntas: ["¿Por qué los componentes siempre salen perpendiculares?"]
respuesta: "Una matriz simétrica solo estira o encoge en direcciones perpendiculares entre sí. Por eso una nube de datos siempre tiene ejes en ángulo recto."
formula: "S=\\lambda_1\\mathbf v_1\\mathbf v_1'+\\dots+\\lambda_k\\mathbf v_k\\mathbf v_k'"
figura: espectral
confunde:
  - [svd, "La SVD hace lo mismo con cualquier matriz, aunque no sea simétrica ni cuadrada."]
---
## La idea
Toda matriz simétrica se puede leer en tres pasos: **gira, estira por los ejes, gira de vuelta**.
$$S=Q\Lambda Q'$$
$Q$ tiene las direcciones propias en sus columnas y $\Lambda$, los valores propios en la diagonal. Como $Q$ es un giro, $Q'Q=I$.

**Teorema espectral.** Si $S$ es simétrica de $k$ por $k$, tiene $k$ direcciones propias perpendiculares entre sí, con valores propios reales.

Con esto, muchas cuentas se vuelven simples:
- $S^{-1}=Q\Lambda^{-1}Q'$: invierte cada valor.
- $S^{1/2}=Q\Lambda^{1/2}Q'$: saca la raíz de cada uno.
- $\mathbf a'S\mathbf a\ge0$ siempre, si ningún valor es negativo. Es lo que pasa con las covarianzas, porque ninguna varianza es negativa.

## Demostración
### Encontrar la primera
Busca el mayor valor de $\mathbf u'S\mathbf u$ entre las flechas de largo 1. Ese máximo existe, porque la función no da saltos y el conjunto es cerrado y acotado. Llama $\mathbf v_1$ a la flecha que lo alcanza y $\lambda_1$ al valor.

Muévete un poco desde $\mathbf v_1$ hacia una $\mathbf w$ perpendicular de largo 1: $\mathbf u=\cos t\,\mathbf v_1+\operatorname{sen}t\,\mathbf w$. La derivada en $t=0$ es $2\,\mathbf w'S\mathbf v_1$, y en un máximo vale cero. Entonces $S\mathbf v_1$ es perpendicular a toda $\mathbf w$ perpendicular a $\mathbf v_1$. Solo puede estar en la recta de $\mathbf v_1$: $S\mathbf v_1=\lambda_1\mathbf v_1$.
:::usa minimo
En un máximo de adentro, la pendiente es cero.
:::
### Repetir con lo que queda
Si $\mathbf w\perp\mathbf v_1$, entonces $S\mathbf w\cdot\mathbf v_1=\mathbf w\cdot S\mathbf v_1=\lambda_1\mathbf w\cdot\mathbf v_1=0$. $S$ no saca a nadie del espacio perpendicular a $\mathbf v_1$. Ahí adentro repite el primer paso, con una dimensión menos, hasta terminar. **Queda probado.**

## Un ejemplo resuelto
$S=\bigl(\begin{smallmatrix}5&3\\3&5\end{smallmatrix}\bigr)$, con $\mathbf v_1=\tfrac{1}{\sqrt2}(1,1)$, $\lambda_1=8$, $\mathbf v_2=\tfrac1{\sqrt2}(1,-1)$, $\lambda_2=2$.
$$8\cdot\begin{pmatrix}0.5&0.5\\0.5&0.5\end{pmatrix}+2\cdot\begin{pmatrix}0.5&-0.5\\-0.5&0.5\end{pmatrix}=\begin{pmatrix}5&3\\3&5\end{pmatrix}$$
**La raíz de $S$,** con $\sqrt8=2.83$ y $\sqrt2=1.41$, es $\bigl(\begin{smallmatrix}2.12&0.71\\0.71&2.12\end{smallmatrix}\bigr)$. Multiplicada por sí misma da $S$.

## Problemas
### La inversa por este camino
¿Cuál es el valor propio más grande de $S^{-1}$ en el ejemplo?
:::respuesta 0.5
Correcto. Es el de la dirección que menos varía.
:::
:::si 0.125
Ese es el más chico: $1/8$.
:::
:::pista
Los valores se invierten.
:::
:::solución
$1/2$.
:::
### Elevar al cuadrado
¿Cuál es la traza de $S^2$?
:::respuesta 68
Correcto.
:::
:::si 100
Primero se eleva cada valor y después se suma.
:::
:::pista
$8^2+2^2$.
:::
:::solución
$64+4=68$.
:::
### ¿Es una matriz de covarianzas?
Una matriz simétrica tiene valores propios 6, 1 y $-0.5$. ¿Puede ser de covarianzas?
:::opciones
- No :: Correcto. En la tercera dirección la varianza sería negativa.
- Sí, porque es simétrica :: Hace falta, pero no alcanza.
- Sí, si la traza es positiva :: Cada dirección tiene que cumplir por separado.
:::
:::pista
¿Qué es $\mathbf v'S\mathbf v$?
:::
:::solución
No. A veces pasa al armar una tabla de correlaciones con pares de personas distintos en cada casilla.
:::

## Cuándo no vale
- **Solo con matrices simétricas.** En las otras las direcciones pueden no ser perpendiculares, o no existir.
- **Si dos valores son iguales,** hay un plano entero de direcciones y el programa elige dos cualquiera.

## En R
```r
S <- matrix(c(5, 3, 3, 5), 2)
e <- eigen(S); Q <- e$vectors
Q %*% diag(e$values) %*% t(Q)         # S
Q %*% diag(sqrt(e$values)) %*% t(Q)   # la raíz
```

## Dónde leerlo
<a href="https://textbooks.math.gatech.edu/ila/" target="_blank" rel="noreferrer">Interactive Linear Algebra, de Georgia Tech</a>, en inglés, el capítulo de valores propios.
