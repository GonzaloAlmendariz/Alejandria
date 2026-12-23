---
en: eigenvalues and eigenvectors
simbolos: ["Av = λv", "λ"]
alias: [valores propios, vectores propios, autovalores, autovectores, eigenvalor, eigenvector, eigenvalue, eigenvalues, direcciones propias, ecuación característica]
preguntas: ["¿Qué es un valor propio?", "¿Qué es un vector propio?"]
respuesta: "Una matriz desvía casi todas las flechas. Unas pocas salen por la misma recta por la que entraron: el valor propio dice cuánto se estiraron."
formula: 'A\mathbf v=\lambda\mathbf v'
figura: propios
calculadora: propios
apuesta:
  p: "Confianza en el Congreso y en el Poder Judicial, las dos con varianza 5 y covarianza 3. Con un solo número por persona, ¿cuál diferencia más a la gente?"
  o: ["La suma de las dos", "La confianza en el Congreso", "La diferencia entre las dos"]
  x: "Quien confía en una suele confiar en la otra. Al sumarlas, esas diferencias se juntan. Al restarlas, se cancelan."
confunde:
  - [determinante, "El determinante dice cuánto cambia el área. Es el producto de los valores propios."]
---
## Notación
- $A$ | **Una matriz cuadrada.** | $S$, la de varianzas y covarianzas
- $\mathbf v$ | **Un vector propio:** una flecha que no cambia de recta. Nunca es la flecha cero. | $(1,1)$
- $\lambda$ | **Su valor propio.** Se lee "lambda". | 8
- $I$ | **La identidad:** unos en la diagonal, ceros afuera. |
- $\operatorname{tr}A$ | **La traza:** la suma de la diagonal. | $5+5=10$

## Definición y supuestos
$\mathbf v\ne\mathbf 0$ es un **vector propio** de $A$, con **valor propio** $\lambda$, si
$$A\mathbf v=\lambda\mathbf v$$
Se cumple solo para algunas flechas, no para todas. Si $\mathbf v$ sirve, también sirve cualquier múltiplo: lo que importa es la recta. Aquí se usan de largo 1.

Para los puntos (b) y (c), $S$ es **simétrica**, como toda matriz de covarianzas: la casilla $(1,2)$ es igual a la $(2,1)$.

## Teorema
### a. Dónde buscarlos
$\lambda$ es un valor propio si y solo si $\det(A-\lambda I)=0$. En una de 2 por 2,
$$\lambda^2-(\operatorname{tr}A)\,\lambda+\det A=0$$
Por eso suman la traza, y multiplicados dan el determinante.
### b. En una simétrica de 2 por 2
Los dos valores existen, y si son distintos, sus direcciones son perpendiculares.
### c. La dirección donde la gente más se diferencia
Si $S$ es la matriz de covarianzas, la varianza de los datos en la dirección $\mathbf u$ de largo 1 es $\mathbf u'S\mathbf u$. Lo mayor que puede valer es el valor propio más grande, y eso pasa en su vector.

## Demostración
### 1. Llevar todo a un lado
$A\mathbf v=\lambda\mathbf v$ es lo mismo que $(A-\lambda I)\mathbf v=\mathbf 0$. La $I$ hace falta porque a una matriz no se le puede restar un número.
### 2. Aplastar
Eso pide una flecha que no sea cero y que $A-\lambda I$ mande al cero. Existe justo cuando la matriz aplasta, o sea, cuando su determinante es cero. En $\bigl(\begin{smallmatrix}a&b\\c&d\end{smallmatrix}\bigr)$:
$$(a-\lambda)(d-\lambda)-bc=\lambda^2-(a+d)\lambda+(ad-bc)$$
Las dos soluciones de esa ecuación suman $a+d$ y su producto es $ad-bc$. **Queda probado (a).**
:::usa inversa
Si el determinante no es cero, hay inversa, y lo único que va al cero es el cero.
:::
### 3. Que existan
Con $c=b$, lo que va dentro de la raíz es $(a+d)^2-4(ad-b^2)=(a-d)^2+4b^2$, que nunca es negativo.
### 4. Que sean perpendiculares
Como $S$ es simétrica, $(S\mathbf v_1)\cdot\mathbf v_2=\mathbf v_1\cdot(S\mathbf v_2)$. A la izquierda da $\lambda_1\mathbf v_1\cdot\mathbf v_2$ y a la derecha, $\lambda_2\mathbf v_1\cdot\mathbf v_2$. Si $\lambda_1\ne\lambda_2$, el producto punto tiene que ser cero. **Queda probado (b).**
:::usa perpendicular
Producto punto cero quiere decir ángulo recto.
:::
### 5. La mayor varianza
Escribe $\mathbf u=c_1\mathbf v_1+c_2\mathbf v_2$, con $c_1^2+c_2^2=1$. Entonces
$$\mathbf u'S\mathbf u=\lambda_1c_1^2+\lambda_2c_2^2\le\lambda_1(c_1^2+c_2^2)=\lambda_1$$
Se alcanza con $c_1=1$. **Queda probado (c).**
:::usa var-combinacion
La varianza de una combinación es $\mathbf a'S\mathbf a$.
:::
:::cuenta A 22.5 grados
$c_1^2=\cos^2(22.5^\circ)=0.854$. La varianza es $8\cdot0.854+2\cdot0.146=7.12$. Menos que 8.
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

**Cómo se lee.** La primera dirección es una confianza general, y junta 8 de 10: el 80 % de la varianza. La segunda, con 20 %, es a cuál de las dos le cree más.

## Problemas
### Los de esta forma
$S$ tiene 6 en la diagonal y 2 afuera. ¿Cuál es el valor propio más grande?
:::respuesta 8
Correcto. El otro es 4.
:::
:::si 6
Esa es la varianza de una sola variable.
:::
:::pista
Suma: $6+2$. Diferencia: $6-2$.
:::
:::solución
$6+2=8$.
:::
### Sin resolver la ecuación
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
### Comprobar una flecha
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
3.
:::
### Cambiar el signo
Las varianzas siguen en 5 y la covarianza pasa a $-3$. ¿Qué dirección diferencia más a la gente?
:::opciones
- La diferencia :: Correcto. Quien confía en una desconfía de la otra.
- La suma :: Ahora la suma casi no varía: su varianza por unidad de largo es 2.
- Ninguna :: Eso pasa con covarianza cero, cuando la nube es redonda.
:::
:::pista
Los valores son $5\pm3$, pero cambian de dueño.
:::
:::solución
La diferencia, con 8.
:::
### Otra unidad
El Congreso se mide de 0 a 100, y el Poder Judicial sigue de 0 a 10. ¿Qué le pasa a la primera dirección?
:::pista
La varianza del Congreso se multiplica por 100, y la covarianza, por 10.
:::
:::solución
$S=\bigl(\begin{smallmatrix}500&30\\30&5\end{smallmatrix}\bigr)$. La primera dirección es casi solo Congreso y junta 99.4 % de la varianza. No aprendiste nada de la gente: cambiaste la regla. Por eso se estandariza cuando las unidades no se comparan.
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
