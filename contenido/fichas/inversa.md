---
en: matrix inverse, variance inflation factor
simbolos: [A⁻¹, VIF]
alias: [matriz inversa, inversa, inverse, solve, factor de inflación de varianza, vif, multicolinealidad, matriz invertible, deshacer una matriz]
preguntas: ["¿Qué es la inversa de una matriz?", "¿Qué es el VIF?"]
respuesta: "Es la matriz que deshace lo que hizo otra. Existe solo si el espacio no quedó aplastado. Si casi se aplasta, sus números son enormes."
formula: |
  $$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{\n{1}{-1}}=\frac1{\n{2}{ad-bc}}\begin{pmatrix}\n{3}{d}&-b\\[14pt]-c&\n{3}{a}\end{pmatrix}$$
  1 arriba | no es una potencia: quiere decir deshacer
  2 abajo | el área: si es cero, no hay inversa
  3 arriba | cambian de lugar
  lee | cambia de lugar $a$ y $d$, cambia el signo de $b$ y $c$, y divide todo entre $ad$ menos $bc$.
figura: inversa
calculadora: inversa
confunde:
  - [sistemas, "**\"La inversa se obtiene al invertir cada número de la matriz.\"** Es falso, salvo en una matriz diagonal. Es la matriz que deshace el movimiento completo. Para resolver un sistema no hace falta: eliminar es más rápido y más exacto."]
---
## La idea
Si $A$ mueve la hoja, $A^{-1}$ la devuelve a su lugar:
:::anota
$$\n{1}{A^{-1}}\n{2}{A}=AA^{-1}=\n{3}{I}$$
1 arriba | después, deshace
2 abajo | primero, mueve
3 arriba | todo quedó como estaba
:::
Con ella, $A\mathbf x=\mathbf b$ se resuelve como $\mathbf x=A^{-1}\mathbf b$. Existe cuando la hoja no quedó aplastada, es decir, con determinante distinto de cero.

**Para deshacer dos movimientos,** se empieza por el último, igual que uno se quita los zapatos antes que las medias:
:::anota
$$(AB)^{-1}=\n{1}{B^{-1}}\n{2}{A^{-1}}$$
1 arriba | después, las medias
2 abajo | primero, los zapatos
:::

**Determinante cercano a cero.** Volver de una hoja muy delgada obliga a estirar mucho. Un cambio pequeño en $\mathbf b$ se vuelve enorme en $\mathbf x$. Eso les pasa a los coeficientes cuando dos variables dicen casi lo mismo.

## Demostración
**El plan.** La fórmula de dos por dos se comprueba: se multiplica por la matriz original y tiene que salir la identidad. Con ella se lee la casilla que da la varianza de un coeficiente. Al compararla con el caso de una sola variable, se ve cuánto crece esa varianza cuando las dos comparten información.

### Fórmula de dos por dos
Multiplica, fila por columna:
:::anota
$$\begin{pmatrix}a&b\\c&d\end{pmatrix}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}=\begin{pmatrix}\n{1}{ad-bc}&0\\\n{2}{0}&ad-bc\end{pmatrix}$$
1 arriba | el mismo número en la diagonal
2 abajo | $cd-dc$: se cancela
:::
Dividido entre $ad-bc$, queda la identidad. En el otro orden sale lo mismo.
### Factor de inflación de la varianza
La varianza del primer coeficiente es $\sigma^2$ por la primera casilla de $(X'X)^{-1}$. Con dos variables sin su promedio, $X'X=\begin{pmatrix}s_1&c\\c&s_2\end{pmatrix}$, y por la fórmula esa casilla es
:::anota
$$\frac{s_2}{s_1s_2-c^2}=\frac1{\n{1}{s_1}}\cdot\n{2}{\frac1{1-r^2}}$$
1 abajo | cuánto varía tu variable
2 arriba | el VIF: 1 si no comparten nada
:::
Aquí $r^2=c^2/(s_1s_2)$, la correlación al cuadrado.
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
1. **Constante,** con la primera fila: $(336-324)/6=2$.
1. **Pendiente,** con la segunda:

:::anota
$$\frac{\n{1}{-6\cdot24}+\n{2}{3\cdot54}}{\n{3}{6}}=3$$
1 arriba | primera casilla por el 24
2 arriba | segunda por el 54
3 abajo | el determinante
:::

La casilla de la pendiente es $3/6=0.5$: su varianza es $0.5\,\sigma^2$, lo mismo que $\sigma^2/\sum u_i^2=\sigma^2/2$.

## Problemas
### Casilla de una inversa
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
:::anota
$$\frac{\n{1}{3}}{\n{2}{4\cdot3-1\cdot2}}=0.3$$
1 arriba | la $d$ sube a este lugar
2 abajo | el determinante, 10
:::
:::
### Error estándar con correlación de 0.8
Dos variables tienen correlación de 0.8. ¿Por cuánto se multiplica el error estándar de cada coeficiente?
:::respuesta 1.67
Correcto.
:::
:::si 2.78 sin-raiz
Ese es el VIF, que va con la varianza. Falta la raíz.
:::
:::pista
$1/(1-0.64)$, y luego la raíz.
:::
:::solución
:::anota
$$\sqrt{\frac1{1-\n{1}{0.8^2}}}=\sqrt{\n{2}{2.78}}=1.67$$
1 abajo | lo que comparten: 0.64
2 arriba | el VIF
:::
:::
### Matriz sin inversa
:::opciones
- Las columnas (2, 1) y (4, 2) :: Correcto. La segunda es el doble de la primera.
- Las columnas (0, 1) y (1, 0) :: Intercambia los ejes. Se deshace repitiéndola.
- Las columnas (−1, 0) y (0, 1) :: Es un espejo. Su inversa es ella misma.
:::
:::pista
Busca un determinante cero.
:::
:::solución
:::anota
$$\n{1}{2\cdot2}-\n{2}{4\cdot1}=0$$
1 arriba | una diagonal
2 abajo | la otra: iguales, se aplastó
:::
:::

## Cuándo no vale
- **Solo para matrices cuadradas.** Tu base no tiene inversa. $X'X$ sí, si ninguna columna sobra.
- **El VIF supone lo demás igual.** Agregar una variable que explica mucho de $y$ baja $\sigma^2$, y puede compensar.
- **En un programa, no calcules la inversa para resolver.** Usa `solve(A, b)`.
- **Un uso con dinero:** cuánto debe producir cada sector para cumplir con una demanda, en [[insumo-producto]].

## En R
```r
A <- matrix(c(3, 6, 6, 14), 2)
solve(A)                          # la inversa
solve(A, c(24, 54))               # 2 y 3, sin calcularla

car::vif(lm(gasto ~ ingreso + educacion, base))
```

## Dónde leerlo
Margalit y Rabinoff, <a href="https://textbooks.math.gatech.edu/ila/" target="_blank" rel="noreferrer">Interactive Linear Algebra</a>, gratis y con figuras que se mueven, en inglés.
