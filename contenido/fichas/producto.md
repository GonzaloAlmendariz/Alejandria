---
en: matrix multiplication, transpose, identity matrix
simbolos: [AB, "X'X"]
alias: [producto de matrices, multiplicación de matrices, multiplicar matrices, transpuesta, matriz identidad, x prima x, crossprod, composición]
preguntas: ["¿Cómo se multiplican dos matrices?", "¿Qué hay dentro de X'X?"]
respuesta: "Multiplicar dos matrices es hacer un movimiento después de otro. En AB, primero actúa B. El orden importa."
formula: '(AB)_{ij}=\sum_k a_{ik}b_{kj}'
figura: producto
confunde:
  - [matriz, "Allá una matriz mueve un punto. Aquí se juntan dos movimientos en uno."]
---
## La idea
Mueves la hoja con $B$ y después con $A$. El resultado es otro movimiento lineal, así que tiene su propia matriz. Esa es $AB$. Se lee de derecha a izquierda: $AB\mathbf v=A(B\mathbf v)$.

**Cómo se calcula.** La flecha $\mathbf j$ va primero a la columna $\mathbf b_j$, y después $A$ la lleva a $A\mathbf b_j$. Entonces:
$$\text{columna } j \text{ de } AB = A\,\mathbf b_j$$
Mirando una sola casilla, es **fila de $A$ por columna de $B$**:
$$(AB)_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}+\cdots$$

**Tres reglas.**
- **Tamaños:** en $(m\times k)(k\times p)$ los números de adentro deben coincidir, y sale $m\times p$.
- **El orden importa:** casi siempre $AB\ne BA$. Pero los paréntesis no: $(AB)C=A(BC)$, porque los dos son hacer $C$, luego $B$, luego $A$.
- **La identidad** no cambia nada: $AI=IA=A$.

**La transpuesta,** $A'$, cambia filas por columnas. Cumple $(AB)'=B'A'$: la casilla $(i,j)$ de $(AB)'$ es la fila $j$ de $A$ por la columna $i$ de $B$, que es la fila $i$ de $B'$ por la columna $j$ de $A'$.

**La que más vas a ver es $X'X$.** Cada casilla multiplica dos columnas de tu base, persona por persona, y suma. Con una columna de unos y otra $x$:
$$X'X=\begin{pmatrix}n&\sum x_i\\\sum x_i&\sum x_i^2\end{pmatrix}\qquad X'\mathbf y=\begin{pmatrix}\sum y_i\\\sum x_iy_i\end{pmatrix}$$
Por muchas personas que haya, toda la regresión cabe en esas dos tablas pequeñas.

## Un ejemplo resuelto
**Primero inclinar, después girar.** Inclinar lleva $\mathbf j$ a $(1,1)$. Girar un cuarto de vuelta lleva $(a,b)$ a $(-b,a)$.
$$\underbrace{\begin{pmatrix}0&-1\\1&0\end{pmatrix}}_{\text{girar}}\underbrace{\begin{pmatrix}1&1\\0&1\end{pmatrix}}_{\text{inclinar}}=\begin{pmatrix}0&-1\\1&1\end{pmatrix}$$
Al revés sale $\begin{pmatrix}1&-1\\1&0\end{pmatrix}$. Otra hoja.

**Las tablas de una regresión.** Hijos 1, 2, 3 y horas 1, 2, 6:
$$X'X=\begin{pmatrix}3&6\\6&14\end{pmatrix}\qquad X'\mathbf y=\begin{pmatrix}9\\23\end{pmatrix}$$
El 14 es $1+4+9$. El 23 es $1\cdot1+2\cdot2+3\cdot6$.

## Problemas
### Una casilla
$A=\begin{pmatrix}2&1\\0&3\end{pmatrix}$ y $B=\begin{pmatrix}1&4\\5&-2\end{pmatrix}$. ¿Qué número va arriba a la derecha en $AB$?
:::respuesta 6
Correcto.
:::
:::si 4
Multiplicaste casilla por casilla. Es fila por columna.
:::
:::si 13
Hiciste $BA$.
:::
:::pista
Fila 1 de $A$: $(2,1)$. Columna 2 de $B$: $(4,-2)$.
:::
:::solución
$2\cdot4+1\cdot(-2)=6$.
:::
### ¿De qué tamaño?
$X$ tiene 800 personas y 4 columnas. ¿Cuántas casillas tiene $X'X$?
:::respuesta 16
Correcto. Es de $4\times4$.
:::
:::si 640000
Esa sería $XX'$.
:::
:::si 3200
Esas son las casillas de $X$.
:::
:::pista
$(4\times800)(800\times4)$.
:::
:::solución
$4\cdot4=16$.
:::
### Leer la diagonal
Una columna de $X$ vale 1 si la persona es mujer y 0 si no. Hay 480 mujeres entre 900 personas. ¿Qué número aparece en su lugar de la diagonal de $X'X$?
:::respuesta 480
Correcto. Uno al cuadrado sigue siendo uno.
:::
:::si 230400
Se suman los cuadrados de cada persona, no se eleva el total.
:::
:::si 900
Ese es el de la columna de unos.
:::
:::pista
$\sum x_i^2$ con $x_i$ igual a 0 o 1.
:::
:::solución
480. La diagonal cuenta personas.
:::

## Cuándo no vale
- **No se simplifica como con números.** De $AB=AC$ no sale $B=C$ si $A$ aplasta algo.
- **$(A+B)^2$ no es $A^2+2AB+B^2$,** porque $AB$ y $BA$ son distintos.
- **En R, el asterisco no es este producto.** `A * B` multiplica casilla por casilla. El producto es `A %*% B`.

## En R
```r
G <- matrix(c(0, 1, -1, 0), 2)     # girar
I <- matrix(c(1, 0, 1, 1), 2)      # inclinar
G %*% I                            # primero inclina
I %*% G                            # primero gira

X <- cbind(1, c(1, 2, 3))
crossprod(X)                       # X'X: 3, 6, 6, 14
crossprod(X, c(1, 2, 6))           # X'y: 9 y 23
```

## Dónde leerlo
Strang, <a href="https://www.ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/resource-index" target="_blank" rel="noreferrer">curso 18.06SC del MIT</a>, en inglés.
