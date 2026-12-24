---
en: matrix, linear transformation
simbolos: [A, Ax]
alias: [matriz, matrices, transformación lineal, matrix transformation, linear map, matriz por vector, identidad, columnas de una matriz, multiplicar matriz]
preguntas: ["¿Qué es una matriz?", "¿Qué hace una matriz con el espacio?"]
respuesta: "Una matriz dice adónde va a parar cada flecha de la base. Con eso queda dicho adónde va todo lo demás."
formula: |
  $$A\mathbf v=\n{1}{v_1}\,\n{2}{\mathbf a_1}+\n{3}{v_2}\,\n{4}{\mathbf a_2}+\cdots$$
  1 arriba | cuánto avanzas por la primera
  2 abajo | adónde fue la primera flecha
  3 arriba | cuánto por la segunda
  4 abajo | adónde fue la segunda
  lee | para saber adónde va un punto, usa sus mismos coeficientes con las flechas movidas.
figura: matriz
calculadora: matriz
apuesta:
  p: "Estiras las tres flechas de un cubo al doble, sin inclinarlas. ¿Cuántas veces crece su volumen?"
  o: ["8", "2", "6"]
  x: "Dos veces a lo largo, dos a lo ancho y dos a lo alto. Las direcciones se multiplican entre sí."
confunde:
  - [determinante, "**\"Para saber qué hace una matriz hay que calcular adónde va cada punto.\"** Es falso. Basta con saber adónde van las flechas de la base, que son sus columnas. El determinante es un solo número: cuánto crece el área o el volumen."]
---
## Notación
:::anota
$$\n{1}{a}_{\n{2}{2}\,\n{3}{1}}$$
1 arriba | un número de la matriz $A$
2 abajo | fila 2
3 abajo | columna 1
:::

- $\mathbf i,\mathbf j,\mathbf k$ | **Las flechas de partida,** de largo uno, una por eje. | $(1,0,0)$ y las otras
- $\mathbf v$ | **Un punto cualquiera.** | $(3,2)$
- $A$ | **La matriz.** | 
- $\mathbf a_j$ | **Su columna $j$:** adónde fue la flecha $j$. | $(2,1)$
- $a_{ij}$ | **El número** de la fila $i$ y la columna $j$. | 
- $T(\mathbf v)$ | **Adónde va $\mathbf v$.** | $(4,5)$
- $c$ | **Un número que multiplica a toda la flecha.** |
- $\mathbf p+t\,\mathbf d$ | **Una recta:** un punto, una dirección y cuánto avanzas en ella. |

## Definición y supuestos
Imagina que el espacio es una hoja cuadriculada. La estiras, la giras o la inclinas sin romperla ni curvarla, y dejas el centro quieto. Un movimiento $T$ así es **lineal**: respeta las sumas y los múltiplos.
:::anota
$$\n{1}{T(\mathbf u+\mathbf v)}=\n{2}{T(\mathbf u)+T(\mathbf v)}$$
1 arriba | sumar primero y mover después
2 abajo | mover primero y sumar después: da igual
:::
$$T(c\,\mathbf v)=c\,T(\mathbf v)$$

La **matriz** de $T$ anota en sus columnas adónde fueron a parar las flechas de partida. El producto se define como una combinación de esas columnas:
$$A\mathbf v=v_1\mathbf a_1+v_2\mathbf a_2+\cdots$$

La matriz que no mueve nada es la **identidad**, $I$: unos en la diagonal y ceros en lo demás.

## Teorema
### a. Flechas de partida
Si $T$ es lineal y las columnas de $A$ son $T(\mathbf i),T(\mathbf j),\dots$, entonces $T(\mathbf v)=A\mathbf v$ para **todo** $\mathbf v$.
### b. Cálculo por filas
La coordenada $i$ de $A\mathbf v$ es
:::anota
$$\n{1}{a_{i1}}\,v_1+\n{2}{a_{i2}}\,v_2+\cdots$$
1 arriba | fila $i$, primer número
2 abajo | fila $i$, segundo número
:::
### c. Toda matriz es un movimiento lineal
Toda matriz da un movimiento lineal. Deja el centro en su lugar, y las rectas paralelas siguen paralelas.

## Demostración
**El plan.** Hay infinitos puntos, y no se puede anotar adónde va cada uno. Pero todo punto es una combinación de las flechas de la base, y un movimiento lineal respeta las combinaciones. Basta con saber adónde van esas flechas. Al mirar una sola coordenada del resultado sale el cálculo por filas.

### 1. Punto como combinación
$\mathbf v=v_1\mathbf i+v_2\mathbf j$: avanza $v_1$ por la primera y $v_2$ por la segunda.
:::usa combinacion ficha
Todo punto es una combinación de las flechas de partida.
:::
:::cuenta El punto (3, 2)
$3\,(1,0)+2\,(0,1)=(3,2)$.
:::
### 2. Punto después del movimiento
Como $T$ respeta sumas y múltiplos,
:::anota
$$T(\mathbf v)=\n{1}{v_1T(\mathbf i)+v_2T(\mathbf j)}=\n{2}{v_1\mathbf a_1+v_2\mathbf a_2}=A\mathbf v$$
1 arriba | los mismos coeficientes, con las flechas ya movidas
2 abajo | las columnas de $A$ son justo eso
:::
Los coeficientes no cambiaron: tres de la roja y dos de la azul siguen siendo tres y dos, pero de las nuevas. **Queda probado (a).** Con más dimensiones hay más sumandos.
:::cuenta En la hoja
Si $\mathbf i$ fue a $(2,1)$ y $\mathbf j$ a $(-1,1)$, el punto $(3,2)$ va a $3(2,1)+2(-1,1)=(4,5)$.
:::
### 3. Una coordenada del resultado
En $v_1\mathbf a_1+v_2\mathbf a_2$, la coordenada $i$ toma el número $i$ de cada columna: $v_1a_{i1}+v_2a_{i2}$. Es la fila $i$ multiplicada por $\mathbf v$. **Queda probado (b).**
:::cuenta En la hoja
Las filas de $A$ son $(2,-1)$ y $(1,1)$. Salen $2\cdot3-1\cdot2=4$ y $1\cdot3+1\cdot2=5$, el mismo $(4,5)$.
:::
### 4. Linealidad de cualquier matriz
Usa (b) en cada fila: $\sum_j a_{ij}(u_j+v_j)=\sum_j a_{ij}u_j+\sum_j a_{ij}v_j$, y $\sum_j a_{ij}(cv_j)=c\sum_j a_{ij}v_j$. Es lineal.

Con $\mathbf v=\mathbf 0$ sale $\mathbf 0$: el centro no se mueve. Una recta es $\mathbf p+t\,\mathbf d$, y va a $A\mathbf p+t\,A\mathbf d$. Dos paralelas comparten $\mathbf d$, así que siguen compartiendo $A\mathbf d$. **Queda probado (c).**
:::cuenta El doble del punto
$(6,4)$ va a $(12-4,\;6+4)=(8,10)$, el doble de $(4,5)$.
:::
:::nota Dirección que se pierde
Cuando $A\mathbf d=\mathbf 0$, la recta entera cae en un punto. Es lo que pasa al aplastar.
:::

## Un ejemplo resuelto
**Matriz como movimiento.** Las columnas son $(2,1)$ y $(-1,1)$.
:::anota
$$\begin{pmatrix}2&-1\\1&1\end{pmatrix}\begin{pmatrix}3\\2\end{pmatrix}=\n{1}{3\begin{pmatrix}2\\1\end{pmatrix}}+\n{2}{2\begin{pmatrix}-1\\1\end{pmatrix}}=\begin{pmatrix}4\\5\end{pmatrix}$$
1 arriba | tres veces la primera columna
2 abajo | dos veces la segunda
:::
Por filas sale igual: $2\cdot3-1\cdot2=4$ y $1\cdot3+1\cdot2=5$.

**Matriz de datos.** Tres hogares con 1, 2 y 3 personas, y la recta $2+3x$:
:::anota
$$\n{1}{\begin{pmatrix}1&1\\1&2\\1&3\end{pmatrix}}\n{2}{\begin{pmatrix}2\\3\end{pmatrix}}=\n{3}{\begin{pmatrix}5\\8\\11\end{pmatrix}}$$
1 abajo | la base: una fila por hogar
2 arriba | los coeficientes
3 abajo | una predicción por hogar
:::
Es la misma operación. Entran dos números, los coeficientes, y salen tres, las predicciones. Tu base también es un movimiento: lleva cada lista de coeficientes a sus predicciones.

**Los tamaños** se leen filas por columnas. Una de $3\times2$ recibe 2 números y entrega 3.

## Problemas
### Matriz por un punto
Las columnas de $A$ son $(1,2)$ y $(3,-1)$. ¿Cuál es la primera coordenada de $A$ por $(2,1)$?
:::respuesta 5
Correcto. El punto va a $(5,3)$.
:::
:::si 4
Usaste las columnas como si fueran filas.
:::
:::si 3
Esa es la segunda coordenada.
:::
:::pista
$2\,(1,2)+1\,(3,-1)$.
:::
:::solución
:::anota
$$2\cdot\n{1}{1}+1\cdot\n{2}{3}=5$$
1 arriba | el primero de la columna $(1,2)$
2 abajo | el primero de la columna $(3,-1)$
:::
:::
### Giro de un cuarto de vuelta
Al girar la hoja un cuarto de vuelta hacia la izquierda, $\mathbf i$ va a $(0,1)$ y $\mathbf j$ a $(-1,0)$. ¿Cuál es la primera coordenada del punto $(3,1)$ después del giro?
:::respuesta -1
Correcto. Va a $(-1,3)$.
:::
:::si 1
Revisa el signo: la flecha azul terminó hacia la izquierda.
:::
:::si 3
Esa es la segunda coordenada.
:::
:::pista
$3(0,1)+1(-1,0)$.
:::
:::solución
$3\cdot0+1\cdot(-1)=-1$.
:::
### Tamaño del producto
Tu base tiene 1200 personas y 5 columnas. ¿Cuántos números debe tener $\mathbf b$ para poder calcular $X\mathbf b$?
:::respuesta 5
Correcto. Uno por columna. El resultado tiene 1200.
:::
:::si 1200
Eso es lo que sale. Lo que entra es un coeficiente por columna.
:::
:::pista
$X\mathbf b$ es una combinación de las columnas.
:::
:::solución
Cada columna se multiplica por un número de $b$. Son 5 columnas, así que $b$ tiene 5 números.
:::
### Movimiento que no es lineal
:::opciones
- Correr toda la hoja dos pasos a la derecha :: Correcto. Mueve el centro, y una matriz nunca lo mueve.
- Reflejarla en un espejo que pasa por el centro :: Es lineal: una flecha cambia de signo.
- Aplastarla sobre una recta que pasa por el centro :: Es lineal. No se puede deshacer, pero respeta sumas y múltiplos.
:::
:::pista
¿Adónde va el cero?
:::
:::solución
Correr todo. En una regresión, de ese corrimiento se encarga la columna de unos.
:::
### Imagen de un punto a partir de otros dos
Un movimiento lineal lleva $(1,1)$ a $(3,1)$ y $(1,-1)$ a $(1,3)$. ¿Cuál es la primera coordenada de adonde va $(3,1)$?
:::respuesta 7
Correcto. La matriz tiene columnas $(2,2)$ y $(1,-1)$.
:::
:::pista
$(3,1)=2\,(1,1)+1\,(1,-1)$.
:::
:::solución
:::anota
$$2\,\n{1}{(3,1)}+\n{2}{(1,3)}=(7,5)$$
1 arriba | adonde fue $(1,1)$
2 abajo | adonde fue $(1,-1)$
:::

No hizo falta escribir la matriz.
:::

## Cuándo no vale
- **Lo que curva o corre la hoja no es una matriz.** Un logaritmo, por ejemplo, curva.
- **No todo se puede deshacer.** Si la hoja quedó aplastada, muchos puntos cayeron en el mismo lugar.
- **Una tabla cualquiera no es una matriz útil.** Si sus columnas son nombres o códigos, multiplicarla no quiere decir nada.

## En R
```r
A <- matrix(c(2, 1, -1, 1), nrow = 2)   # R llena por columnas
A %*% c(3, 2)                           # 4 y 5
diag(3)                                 # la identidad

X <- cbind(1, c(1, 2, 3))
X %*% c(2, 3)                           # 5, 8, 11
```

## Dónde leerlo
- Margalit y Rabinoff, <a href="https://textbooks.math.gatech.edu/ila/" target="_blank" rel="noreferrer">Interactive Linear Algebra</a>, gratis y con figuras que se mueven, en inglés.
- Strang, <a href="https://www.ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/resource-index" target="_blank" rel="noreferrer">curso 18.06SC del MIT</a>, en inglés.
- 3Blue1Brown, Essence of Linear Algebra, videos 3 y 6, con la misma idea en movimiento.

## Explícalo sin mirar
1. Qué dice cada columna de una matriz.
1. Por qué basta saber adónde van las flechas de partida.
1. Las dos maneras de multiplicar una matriz por un punto.
1. En qué se parece tu base de datos a un movimiento.
