---
en: matrix inverse, variance inflation factor
simbolos: [A⁻¹, VIF]
alias: [matriz inversa, inversa, inverse, solve, factor de inflación de varianza, vif, multicolinealidad, matriz invertible, deshacer una matriz]
preguntas: ["¿Qué es la inversa de una matriz?", "¿Qué es el VIF?"]
respuesta: "La matriz que deshace lo que hizo otra. Existe solo si nada quedó aplastado. Si casi se aplasta, sus números son enormes."
formula: '\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}'
figura: inversa
calculadora: inversa
confunde:
  - [sistemas, "Resolver un sistema no necesita la inversa. Eliminar es más rápido y más exacto."]
---
## La idea
Si $A$ mueve la hoja, $A^{-1}$ la devuelve a su lugar:
$$A^{-1}A=AA^{-1}=I$$
Con ella, $A\mathbf x=\mathbf b$ se resuelve como $\mathbf x=A^{-1}\mathbf b$. Existe cuando la hoja no quedó aplastada, es decir, con determinante distinto de cero.

**Para deshacer dos movimientos,** se empieza por el último: $(AB)^{-1}=B^{-1}A^{-1}$. Como con los zapatos y las medias.

**Cuando casi se aplasta.** Volver de una hoja muy delgada obliga a estirar muchísimo. Un cambio pequeño en $\mathbf b$ se vuelve enorme en $\mathbf x$. Eso les pasa a los coeficientes cuando dos variables dicen casi lo mismo.

## Demostración
### La fórmula de dos por dos
Multiplica, fila por columna:
$$\begin{pmatrix}a&b\\c&d\end{pmatrix}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}=\begin{pmatrix}ad-bc&0\\0&ad-bc\end{pmatrix}$$
Dividido entre $ad-bc$, queda la identidad. En el otro orden sale lo mismo.
### El factor de inflación
La varianza del primer coeficiente es $\sigma^2$ por la primera casilla de $(X'X)^{-1}$. Con dos variables sin su promedio, $X'X=\begin{pmatrix}s_1&c\\c&s_2\end{pmatrix}$, y por la fórmula esa casilla es
$$\frac{s_2}{s_1s_2-c^2}=\frac1{s_1}\cdot\underbrace{\frac1{1-r^2}}_{\text{VIF}},\qquad r^2=\frac{c^2}{s_1s_2}$$
Sin la otra variable sería $1/s_1$. El VIF es cuánto crece la varianza por compartir información.
:::usa regresion-sombra
Ahí se demuestra que la varianza de los coeficientes es $\sigma^2(X'X)^{-1}$.
:::
:::cuenta Con r = 0.9
$1/(1-0.81)=5.26$. El error estándar se multiplica por $\sqrt{5.26}=2.29$.
:::

## Un ejemplo resuelto
Las ecuaciones de los tres hogares: $X'X=\begin{pmatrix}3&6\\6&14\end{pmatrix}$ y $X'\mathbf y=(24,54)$.

1. **Determinante:** $42-36=6$.
1. **Inversa:** $\dfrac16\begin{pmatrix}14&-6\\-6&3\end{pmatrix}$.
1. **Constante:** $(14\cdot24-6\cdot54)/6=(336-324)/6=2$.
1. **Pendiente:** $(-6\cdot24+3\cdot54)/6=(-144+162)/6=3$.

La casilla de la pendiente es $3/6=0.5$: su varianza es $0.5\,\sigma^2$, lo mismo que $\sigma^2/\sum u_i^2=\sigma^2/2$.

## Problemas
### Una casilla
¿Qué número va arriba a la izquierda en la inversa de $\begin{pmatrix}4&1\\2&3\end{pmatrix}$?
:::respuesta 0.3
Correcto.
:::
:::si 0.25
No se invierte casilla por casilla.
:::
:::si 3
Falta dividir entre el determinante.
:::
:::pista
El determinante es 10. Arriba a la izquierda va $d$.
:::
:::solución
$3/10=0.3$.
:::
### Inflación
Dos variables tienen correlación de 0.8. ¿Por cuánto se multiplica el error estándar de cada coeficiente?
:::respuesta 1.67
Correcto.
:::
:::si 2.78
Ese es el VIF, que va con la varianza. Falta la raíz.
:::
:::pista
$1/(1-0.64)$, y luego la raíz.
:::
:::solución
$\sqrt{2.78}=1.67$.
:::
### ¿Cuál no tiene inversa?
:::opciones
- Las columnas (2, 1) y (4, 2) :: Correcto. La segunda es el doble de la primera.
- Las columnas (0, 1) y (1, 0) :: Intercambia los ejes. Se deshace repitiéndola.
- Las columnas (−1, 0) y (0, 1) :: Es un espejo. Su inversa es ella misma.
:::
:::pista
Busca un determinante cero.
:::
:::solución
$2\cdot2-4\cdot1=0$.
:::

## Cuándo no vale
- **Solo para matrices cuadradas.** Tu base no tiene inversa. $X'X$ sí, si ninguna columna sobra.
- **El VIF supone lo demás igual.** Agregar una variable que explica mucho de $y$ baja $\sigma^2$, y puede compensar.
- **En un programa, no calcules la inversa para resolver.** Usa `solve(A, b)`.

## En R
```r
A <- matrix(c(3, 6, 6, 14), 2)
solve(A)                          # la inversa
solve(A, c(24, 54))               # 2 y 3, sin calcularla

car::vif(lm(gasto ~ ingreso + educacion, base))
```

## Dónde leerlo
Margalit y Rabinoff, <a href="https://textbooks.math.gatech.edu/ila/" target="_blank" rel="noreferrer">Interactive Linear Algebra</a>, gratis y con figuras que se mueven, en inglés.
