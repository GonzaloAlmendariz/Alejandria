---
en: eigenvalues and eigenvectors
simbolos: ["Av = λv", "λ"]
alias: [valores propios, vectores propios, autovalores, autovectores, eigenvalor, eigenvector, eigenvalue, eigenvalues, direcciones propias, ecuación característica]
preguntas: ["¿Qué es un valor propio?", "¿Qué es un vector propio?"]
respuesta: "Una matriz desvía casi todas las flechas. Unas pocas salen por la misma recta por la que entraron: el valor propio dice cuánto se estiraron."
formula: |
  $$\n{1}{A}\n{2}{\mathbf v}=\n{3}{\lambda}\n{2}{\mathbf v}$$
  1 abajo | la matriz: mueve todas las flechas
  2 arriba | una flecha que sale por la misma recta
  3 abajo | cuánto se estiró; se lee "lambda"
  lee | al aplicar la matriz, la flecha sigue en su recta y solo cambia de largo.
figura: propios
calculadora: propios
apuesta:
  p: "Confianza en el Congreso y en el Poder Judicial, las dos con varianza 5 y covarianza 3. Con un solo número por persona, ¿cuál diferencia más a la gente?"
  o: ["La suma de las dos", "La confianza en el Congreso", "La diferencia entre las dos"]
  x: "Quien confía en una suele confiar en la otra. Al sumarlas, esas diferencias se juntan. Al restarlas, se cancelan."
confunde:
  - [determinante, "**\"Si el determinante es grande, la matriz estira mucho en todas las direcciones.\"** Es falso. Es el producto de los valores propios, y uno grande compensa a uno chico. Con 8 y 2 da 16, igual que con 4 y 4."]
---
## Notación
- $A$ | **Una matriz cuadrada.** | $S$, la de varianzas y covarianzas
- $\mathbf v$ | **Un vector propio:** una flecha que no cambia de recta. Nunca es la flecha cero. | $(1,1)$
- $\lambda$ | **Su valor propio.** Se lee "lambda". | 8
- $I$ | **La identidad:** unos en la diagonal, ceros afuera. |
- $\operatorname{tr}A$ | **La traza:** la suma de la diagonal. | $5+5=10$
- $S$ | **La matriz de varianzas y covarianzas** del ejemplo. Es simétrica. |
- $a,\;b,\;c,\;d$ | **Las cuatro casillas** de una matriz cualquiera de 2 por 2. |
- $\mathbf u$ | **Una dirección cualquiera,** de largo 1. |
- $\mathbf v_1,\;\mathbf v_2$ | **Los dos vectores propios.** El primero lleva el valor propio más grande. |
- $c_1,\;c_2$ | **Cuánto de cada vector propio** tiene $\mathbf u$. Sus cuadrados suman 1. | $0.854$ y $0.146$, al cuadrado

### Símbolos de fichas anteriores
- $\det$ | **El determinante:** cuántas veces crece el área. | $16$
- $\mathbf u'$ | **La columna $\mathbf u$ puesta en fila.** |

La matriz de varianzas y covarianzas, casilla por casilla:
:::anota
$$S=\begin{pmatrix}\n{1}{5}&\n{2}{3}\\3&\n{3}{5}\end{pmatrix}$$
1 arriba | varianza de la confianza en el Congreso
2 arriba | cuánto suben juntas; abajo se repite
3 abajo | varianza de la del Poder Judicial
:::

## Definición y supuestos
$\mathbf v\ne\mathbf 0$ es un **vector propio** de $A$, con **valor propio** $\lambda$, si al pasar por la matriz solo cambia de largo. Con la $S$ del ejemplo:
:::anota
$$\begin{pmatrix}5&3\\3&5\end{pmatrix}\n{1}{\begin{pmatrix}1\\1\end{pmatrix}}=\n{2}{\begin{pmatrix}8\\8\end{pmatrix}}=\n{3}{8}\begin{pmatrix}1\\1\end{pmatrix}$$
1 arriba | entra en diagonal
2 abajo | $5+3$ en cada fila
3 arriba | sale en la misma diagonal, 8 veces más larga
lee | multiplicar esta flecha por la matriz da lo mismo que multiplicarla por un número.
:::
Se cumple solo para algunas flechas, no para todas. Si $\mathbf v$ sirve, también sirve cualquier múltiplo: lo que importa es la recta. Aquí se usan de largo 1.

Para los puntos (b) y (c), $S$ es **simétrica**, como toda matriz de covarianzas: la casilla $(1,2)$ es igual a la $(2,1)$.

## Teorema
### a. Ecuación de los valores propios
$\lambda$ es un valor propio si y solo si $\det(A-\lambda I)=0$. En una de 2 por 2,
:::anota
$$\lambda^2-\n{1}{(\operatorname{tr}A)}\,\lambda+\n{2}{\det A}=0$$
1 arriba | la suma de la diagonal
2 abajo | cuánto agranda las áreas
:::
Por eso suman la traza, y multiplicados dan el determinante.
### b. Caso simétrico de 2 por 2
Los dos valores existen, y si son distintos, sus direcciones son perpendiculares.
### c. Dirección de mayor varianza
Si $S$ es la matriz de covarianzas, la varianza de los datos en la dirección $\mathbf u$ de largo 1 es $\mathbf u'S\mathbf u$.
:::anota
$$\n{1}{\mathbf u'}\n{2}{S}\,\n{1}{\mathbf u}\le\n{3}{\lambda_1}$$
1 arriba | hacia dónde miras la nube
2 abajo | cómo varían y se mueven juntas las preguntas
3 abajo | el valor propio más grande: de ahí no pasa
:::
Lo mayor que puede valer es el valor propio más grande, y eso pasa en su vector.

## Demostración
**El plan.** Se buscan a la vez un número y una flecha, y no se pueden despejar juntos. Primero se halla para qué números hay una flecha que $A-\lambda I$ manda a cero, y eso lo contesta el determinante. Luego la simetría obliga al ángulo recto. Medida en esos ejes, la varianza es un promedio de los valores propios, y un promedio no pasa del mayor.

### 1. Ecuación igualada a cero
$A\mathbf v=\lambda\mathbf v$ es lo mismo que $(A-\lambda I)\mathbf v=\mathbf 0$. La $I$ hace falta porque a una matriz no se le puede restar un número.
:::cuenta Con el ejemplo
$S-8I=\begin{pmatrix}-3&3\\3&-3\end{pmatrix}$. Por $(1,1)$ da $(0,0)$.
:::
### 2. Determinante igual a cero
Eso pide una flecha que no sea cero y que $A-\lambda I$ mande al cero. Existe justo cuando la matriz aplasta, o sea, cuando su determinante es cero. En $\bigl(\begin{smallmatrix}a&b\\c&d\end{smallmatrix}\bigr)$:
:::anota
$$\n{1}{(a-\lambda)(d-\lambda)}-\n{2}{bc}=\lambda^2-\n{3}{(a+d)}\lambda+\n{4}{(ad-bc)}$$
1 arriba | la diagonal, con $\lambda$ restado
2 abajo | la otra diagonal
3 arriba | la traza
4 abajo | el determinante
:::
Las dos soluciones de esa ecuación suman $a+d$ y su producto es $ad-bc$. **Queda probado (a).**
:::usa inversa
Si el determinante no es cero, hay inversa, y lo único que va al cero es el cero.
:::
:::cuenta Con el ejemplo
$\lambda^2-10\lambda+16=0$. Las soluciones son 8 y 2: suman 10 y multiplicadas dan 16.
:::
### 3. Existencia
Con $c=b$, al resolver la ecuación queda dentro de la raíz:
:::anota
$$(a+d)^2-4(ad-b^2)=\n{1}{(a-d)^2}+\n{2}{4b^2}$$
1 arriba | un cuadrado nunca es negativo
2 abajo | este tampoco: la raíz siempre existe
:::
:::cuenta Con el ejemplo
$(5-5)^2+4\cdot3^2=36$. Un cuadrado más otro nunca es negativo, así que siempre hay raíz.
:::
### 4. Ángulo recto
Como $S$ es simétrica, $(S\mathbf v_1)\cdot\mathbf v_2=\mathbf v_1\cdot(S\mathbf v_2)$. Cada lado se estira con su propio valor:
:::anota
$$\n{1}{\lambda_1}\,\n{2}{\mathbf v_1\cdot\mathbf v_2}=\n{3}{\lambda_2}\,\n{2}{\mathbf v_1\cdot\mathbf v_2}$$
1 arriba | por ejemplo, 8
2 abajo | el mismo número a los dos lados
3 arriba | por ejemplo, 2: solo coinciden si ese número es cero
:::
Si $\lambda_1\ne\lambda_2$, el producto punto tiene que ser cero. **Queda probado (b).**
:::usa perpendicular
Producto punto cero quiere decir ángulo recto.
:::
:::cuenta Con el ejemplo
$(1,1)\cdot(1,-1)=1-1=0$. Las direcciones son 45° y 135°.
:::
### 5. Varianza máxima
Escribe $\mathbf u=c_1\mathbf v_1+c_2\mathbf v_2$, con $c_1^2+c_2^2=1$. Entonces
:::anota
$$\mathbf u'S\mathbf u=\n{1}{\lambda_1}c_1^2+\n{2}{\lambda_2}c_2^2\le\lambda_1\n{3}{(c_1^2+c_2^2)}=\lambda_1$$
1 arriba | el valor grande
2 abajo | cámbialo por el grande y la suma solo puede crecer
3 arriba | vale 1: la flecha mide 1
:::
Se alcanza con $c_1=1$. **Queda probado (c).**
:::usa var-combinacion a
La varianza de una combinación es $\mathbf a'S\mathbf a$.
:::
:::cuenta A 22.5 grados
:::anota
$$8\cdot\n{1}{0.854}+2\cdot\n{2}{0.146}=\n{3}{7.12}$$
1 arriba | $\cos^2(22.5^\circ)$: casi todo va por la primera dirección
2 abajo | lo que falta para 1
3 arriba | menos que 8
:::
:::

## Un ejemplo resuelto
$$S=\begin{pmatrix}5&3\\3&5\end{pmatrix}$$
1. **La ecuación:** $(5-\lambda)^2-9=0$.
1. **Los valores:** $5-\lambda=\pm3$. Salen 8 y 2.
1. **Para 8:** $-3v_1+3v_2=0$, así que $v_1=v_2$. Es $(1,1)$: la suma.
1. **Para 2:** $3v_1+3v_2=0$. Es $(1,-1)$: la diferencia.
1. **Revisar:** $8+2=5+5$ y $8\cdot2=25-9$.

| Dirección | Varianza | Qué hace $S$ con la flecha |
|---|---|---|
| 0°, solo Congreso | 5 | La desvía a 31° |
| **45°, la suma** | **8** | **La deja en 45°** |
| 90°, solo Poder Judicial | 5 | La desvía a 59° |
| **135°, la diferencia** | **2** | **La deja en 135°** |

**Cómo se lee.** La primera dirección es una confianza general. La segunda, a cuál de las dos le cree más.
:::anota
$$\frac{\n{1}{8}}{\n{2}{8+2}}=\n{3}{80\,\%}$$
1 arriba | la varianza de la suma
2 abajo | toda la varianza, que también es $5+5$
3 arriba | la parte que recoge un solo número
:::

## Problemas
### Matriz con diagonal constante
$S$ tiene 6 en la diagonal y 2 afuera. ¿Cuál es el valor propio más grande?
:::respuesta 8
Correcto. El otro es 4.
:::
:::si 6
Esa es la varianza de una sola variable.
:::
:::pista
Prueba con la suma de las dos variables y con su diferencia. ¿Cuál se estira más?
:::
:::pista
Suma: $6+2$. Diferencia: $6-2$.
:::
:::solución
$6+2=8$.
:::
### Valor propio a partir de la traza
Una matriz de 2 por 2 tiene diagonal 7 y 4. Uno de sus valores propios es 9. ¿Cuál es el otro?
:::respuesta 2
Correcto.
:::
:::si 28
Suman la traza. No multiplican la diagonal.
:::
:::pista
Suman 11.
:::
:::solución
$11-9=2$.
:::
### Comprobación de un vector propio
$A=\bigl(\begin{smallmatrix}2&1\\0&3\end{smallmatrix}\bigr)$ y $\mathbf v=(1,1)$. ¿Cuál es su valor propio?
:::respuesta 3
Correcto. $A\mathbf v=(3,3)$.
:::
:::si 2
Multiplica: la primera fila da $2+1$.
:::
:::pista
Calcula $A\mathbf v$ y compáralo con $\mathbf v$.
:::
:::solución
:::anota
$$\begin{pmatrix}2&1\\0&3\end{pmatrix}\begin{pmatrix}1\\1\end{pmatrix}=\n{1}{\begin{pmatrix}3\\3\end{pmatrix}}=\n{2}{3}\begin{pmatrix}1\\1\end{pmatrix}$$
1 abajo | $2+1$ arriba y $0+3$ abajo
2 arriba | tres veces la misma flecha
:::
:::
### Covarianza negativa
Las varianzas siguen en 5 y la covarianza pasa a $-3$. ¿Qué dirección diferencia más a la gente?
:::opciones
- La diferencia :: Correcto. Quien confía en una desconfía de la otra.
- La suma :: Ahora la suma casi no varía: su varianza por unidad de largo es 2.
- Ninguna :: Eso pasa con covarianza cero, cuando la nube es redonda.
:::
:::pista
Los valores son $5\pm3$, pero cambian de dirección.
:::
:::solución
La diferencia, con 8.
:::
### Cambio de unidad
El Congreso se mide de 0 a 100, y el Poder Judicial sigue de 0 a 10. ¿Qué le pasa a la primera dirección?
:::pista
La varianza del Congreso se multiplica por 100, y la covarianza, por 10.
:::
:::solución
$S=\bigl(\begin{smallmatrix}500&30\\30&5\end{smallmatrix}\bigr)$. La primera dirección es casi solo Congreso y junta 99.4 % de la varianza. El cambio viene de la unidad y no de las personas. Por eso se estandariza cuando las unidades no se comparan.
:::

## Cuándo no vale
- **Una matriz no simétrica puede no tener ninguno.** Un giro de 45 grados desvía todas las flechas.
- **Valores iguales no eligen dirección.** Con covarianza cero y varianzas iguales, todas sirven.
- **El nombre lo pones tú.** "Confianza general" es una interpretación, y hay que defenderla.

## En R
```r
S <- matrix(c(5, 3, 3, 5), 2)
e <- eigen(S)
e$values                     # 8 y 2
e$values / sum(e$values)     # 0.8 y 0.2
e$vectors                    # el signo puede salir al revés
```

## Dónde leerlo
<a href="https://textbooks.math.gatech.edu/ila/" target="_blank" rel="noreferrer">Interactive Linear Algebra, de Georgia Tech</a>, en inglés, el capítulo de valores propios.

## Explícalo sin mirar
1. Qué tiene de especial un vector propio.
1. Por qué se iguala un determinante a cero.
1. Qué tienen que ver los valores propios con la varianza.
