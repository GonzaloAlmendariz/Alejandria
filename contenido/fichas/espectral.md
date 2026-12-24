---
en: spectral theorem, symmetric matrix
simbolos: ["QΛQ'"]
alias: [teorema espectral, matriz simétrica, diagonalizar, diagonalización, descomposición espectral, spectral theorem, spectral decomposition, elipse]
preguntas: ["¿Por qué los componentes siempre salen perpendiculares?"]
respuesta: "Una matriz simétrica solo estira o encoge en direcciones perpendiculares entre sí. Por eso una nube de datos siempre tiene ejes en ángulo recto."
formula: |
  $$S=\n{1}{\lambda_1}\n{2}{\mathbf v_1\mathbf v_1'}+\dots+\n{3}{\lambda_k\mathbf v_k\mathbf v_k'}$$
  1 arriba | cuánto pesa la primera dirección
  2 abajo | una capa hecha con una sola flecha
  3 arriba | la última capa, en ángulo recto con las demás
  lee | la matriz es una suma de capas, cada una con su dirección y su peso.
figura: espectral
confunde:
  - [svd, "**\"Cualquier matriz tiene ejes en ángulo recto.\"** Es falso. Tiene que ser simétrica. Con las demás se usa la SVD, que da unos ejes para las filas y otros para las columnas."]
---
## La idea
Toda matriz simétrica se puede leer en tres pasos, de derecha a izquierda:
:::anota
$$S=\n{1}{Q}\,\n{2}{\Lambda}\,\n{3}{Q'}$$
1 arriba | 3. gira de vuelta
2 abajo | 2. estira por los ejes
3 arriba | 1. gira hasta alinear los ejes
:::
$Q$ tiene las direcciones propias en sus columnas y $\Lambda$, los valores propios en la diagonal. Como $Q$ es un giro, $Q'Q=I$.

**Teorema espectral.** Si $S$ es simétrica de $k$ por $k$, tiene $k$ direcciones propias perpendiculares entre sí, con valores propios reales.

Con esto, muchas cuentas se vuelven simples:
:::anota
$$S^{-1}=Q\n{1}{\Lambda^{-1}}Q'\qquad S^{1/2}=Q\n{2}{\Lambda^{1/2}}Q'$$
1 arriba | uno entre cada valor propio
2 abajo | la raíz de cada valor propio
:::

- $\mathbf a'S\mathbf a\ge0$ siempre, si ningún valor es negativo. Es lo que pasa con las covarianzas, porque ninguna varianza es negativa.

## Demostración
**El plan.** Con $k$ variables ya no conviene resolver una ecuación, como en el caso de 2 por 2. Se busca la flecha donde $\mathbf u'S\mathbf u$ es mayor y se prueba que es propia, porque en un máximo la derivada es cero. Después se repite la búsqueda entre las flechas perpendiculares a ella, hasta terminar.

### Primera dirección propia
Busca el mayor valor de $\mathbf u'S\mathbf u$ entre las flechas de largo 1. Ese máximo existe, porque la función es continua y el conjunto es cerrado y acotado. Llama $\mathbf v_1$ a la flecha que lo alcanza y $\lambda_1$ al valor.

Muévete un poco desde $\mathbf v_1$ hacia una $\mathbf w$ perpendicular de largo 1:
:::anota
$$\mathbf u=\n{1}{\cos t}\,\mathbf v_1+\n{2}{\operatorname{sen}t}\,\mathbf w$$
1 arriba | al empezar vale 1: estás en $\mathbf v_1$
2 abajo | al empezar vale 0, y crece al girar
:::
La derivada en $t=0$ es $2\,\mathbf w'S\mathbf v_1$, y en un máximo vale cero. Entonces $S\mathbf v_1$ es perpendicular a toda $\mathbf w$ perpendicular a $\mathbf v_1$. Solo puede estar en la recta de $\mathbf v_1$: $S\mathbf v_1=\lambda_1\mathbf v_1$.
:::usa minimo a
En un máximo de adentro, la pendiente es cero.
:::
### Direcciones siguientes
Si $\mathbf w$ es perpendicular a $\mathbf v_1$:
:::anota
$$S\mathbf w\cdot\mathbf v_1=\mathbf w\cdot\n{1}{S\mathbf v_1}=\lambda_1\,\n{2}{\mathbf w\cdot\mathbf v_1}=0$$
1 arriba | $S$ pasa al otro lado porque es simétrica
2 abajo | ángulo recto: cero
:::
$S$ no saca ninguna flecha del espacio perpendicular a $\mathbf v_1$. Ahí adentro repite el primer paso, con una dimensión menos, hasta terminar. **Queda probado.**

## Un ejemplo resuelto
$S=\bigl(\begin{smallmatrix}5&3\\3&5\end{smallmatrix}\bigr)$, con $\mathbf v_1=\tfrac{1}{\sqrt2}(1,1)$, $\lambda_1=8$, $\mathbf v_2=\tfrac1{\sqrt2}(1,-1)$, $\lambda_2=2$.
:::anota
$$\n{1}{8}\cdot\begin{pmatrix}0.5&0.5\\0.5&0.5\end{pmatrix}+\n{2}{2}\cdot\begin{pmatrix}0.5&-0.5\\-0.5&0.5\end{pmatrix}=\begin{pmatrix}\n{3}{5}&3\\3&5\end{pmatrix}$$
1 arriba | la capa de la suma pesa más
2 abajo | la capa de la diferencia
3 arriba | $8\cdot0.5+2\cdot0.5$
:::
**La raíz de $S$,** con $\sqrt8=2.83$ y $\sqrt2=1.41$, es $\bigl(\begin{smallmatrix}2.12&0.71\\0.71&2.12\end{smallmatrix}\bigr)$. Multiplicada por sí misma da $S$.

## Problemas
### Valores propios de la inversa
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
### Traza del cuadrado
¿Cuál es la traza de $S^2$?
:::respuesta 68
Correcto.
:::
:::si 100
Primero se eleva cada valor y después se suma.
:::
:::pista
Al elevar una matriz al cuadrado, sus valores propios también se elevan.
:::
:::pista
$8^2+2^2$.
:::
:::solución
:::anota
$$\n{1}{8^2}+\n{2}{2^2}=68$$
1 arriba | estirar 8 veces, dos veces seguidas
2 abajo | estirar 2 veces, dos veces seguidas
:::
:::
### Matriz con un valor propio negativo
Una matriz simétrica tiene valores propios 6, 1 y $-0.5$. ¿Puede ser de covarianzas?
:::opciones
- No :: Correcto. En la tercera dirección la varianza sería negativa.
- Sí, porque es simétrica :: Es necesario, pero no suficiente.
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
