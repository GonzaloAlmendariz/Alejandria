---
en: hat matrix, Gauss-Markov theorem, leverage
simbolos: [H, "h", BLUE]
alias: [regresión como proyección, matriz sombrero, hat matrix, palanca, leverage, gauss markov, blue, grados de libertad, varianza de los coeficientes, mejor estimador lineal insesgado]
preguntas: ["¿Qué es la matriz sombrero?", "¿Qué dice el teorema de Gauss-Markov?"]
respuesta: "La regresión proyecta tus datos sobre el plano de las variables, y la matriz sombrero hace esa proyección. Los residuos son lo que falta."
formula: |
  $$\n{1}{\hat{\mathbf y}}=\n{2}{X(X'X)^{-1}X'}\,\n{3}{\mathbf y}$$
  1 arriba | la sombra: lo que predice la recta
  2 abajo | $H$, la matriz que proyecta
  3 arriba | tus datos
  lee | la predicción es la proyección de tus datos sobre las rectas posibles.
figura: regresion-sombra
confunde:
  - [proyeccion, "**\"El punto con más palanca es el que tiene el residuo más grande.\"** Es falso. La palanca depende solo de las x, y un punto así atrae la recta, de modo que su residuo suele ser chico. En la otra ficha se demuestra que la sombra es lo más cercano. Aquí se usa para hallar varianzas."]
---
## La idea
De las ecuaciones normales, $\mathbf b=(X'X)^{-1}X'\mathbf y$. Entonces $\hat{\mathbf y}=X\mathbf b=H\mathbf y$. La matriz $H$ le pone el sombrero a $\mathbf y$: es la que proyecta.
:::anota
$$\hat y_i=\n{1}{h_{ii}}\,\n{2}{y_i}+\n{3}{\text{lo de los demás}}$$
1 arriba | la palanca: cuánto influye su propio dato
2 abajo | su propio dato
3 arriba | lo que ponen los otros
:::

- **Proyectar dos veces da lo mismo que una:** $HH=H$. La sombra de una sombra es ella misma.
- **La palanca** de la persona $i$ es $h_{ii}$, su casilla en la diagonal. Dice cuánto se mueve su predicción si su propio dato sube 1. Va de 0 a 1.
- **Suman el número de columnas:** $\sum h_{ii}=p$. A los residuos les quedan $n-p$ direcciones, y por eso $\sigma^2$ se estima dividiendo entre $n-p$.

**La varianza de los coeficientes.** Si los errores tienen la misma varianza $\sigma^2$ y no se relacionan,
:::anota
$$V(\mathbf b)=\n{1}{\sigma^2}\,\n{2}{(X'X)^{-1}}$$
1 arriba | la varianza de cada error
2 abajo | baja con más datos y más variados
:::
**Gauss-Markov.** Con esos supuestos, y si el modelo es correcto en promedio, ninguna otra combinación lineal de los datos que no tenga sesgo es más precisa que mínimos cuadrados. No pide que los errores sean normales.

## Demostración
**El plan.** $\mathbf b$ es una matriz fija por los datos, y de ahí sale su varianza. Para Gauss-Markov se toma otro estimador sin sesgo y se mira en qué se diferencia del de mínimos cuadrados. Esa diferencia es perpendicular a las columnas, así que solo agrega varianza. La suma de las palancas sale de cambiar el orden de un producto.

### Varianza de los coeficientes
$\mathbf b=A\mathbf y$, con $A=(X'X)^{-1}X'$. Entonces
:::anota
$$\begin{aligned}V(\mathbf b)&=A(\n{1}{\sigma^2I})A'\\&=\sigma^2(X'X)^{-1}\n{2}{X'X(X'X)^{-1}}\end{aligned}$$
1 arriba | misma varianza en todos, sin relación
2 abajo | una deshace a la otra: queda $\sigma^2(X'X)^{-1}$
:::
:::usa var-combinacion c
$V(A\mathbf y)=A\,V(\mathbf y)\,A'$.
:::
### Gauss-Markov
Quieres estimar una combinación $\mathbf q'\boldsymbol\beta$, por ejemplo una pendiente. Mínimos cuadrados usa $\mathbf c_0'\mathbf y$, con $\mathbf c_0=X(X'X)^{-1}\mathbf q$. Un competidor usa $\mathbf c'\mathbf y$.

1. **Sin sesgo.** $E(\mathbf c'\mathbf y)=\mathbf c'X\boldsymbol\beta$ debe ser $\mathbf q'\boldsymbol\beta$ siempre. Eso pide $X'\mathbf c=\mathbf q$. También se cumple con $\mathbf c_0$.
1. **La diferencia.** Sea $\mathbf d=\mathbf c-\mathbf c_0$. Entonces $X'\mathbf d=\mathbf 0$: es perpendicular a todas las columnas.
1. **Pitágoras.** $\mathbf c_0$ es una combinación de las columnas, así que $\mathbf c_0\perp\mathbf d$, y
:::anota
$$V(\mathbf c'\mathbf y)=\sigma^2\bigl(\n{1}{\lVert\mathbf c_0\rVert^2}+\n{2}{\lVert\mathbf d\rVert^2}\bigr)$$
1 arriba | mínimos cuadrados
2 abajo | lo que añade el competidor: nunca resta
:::
Lo menor se alcanza con $\mathbf d=\mathbf 0$. **Queda probado.**
:::usa perpendicular
Los cuadrados de los largos se suman.
:::
:::nota Interpretación geométrica
Apartarse de mínimos cuadrados agrega una flecha perpendicular, y solo alarga.
:::
### Suma de las palancas
La suma de la diagonal no cambia si se invierte el orden de un producto: $\sum_i(AB)_{ii}=\sum_{i,k}a_{ik}b_{ki}=\sum_k(BA)_{kk}$. Entonces la de $X\cdot(X'X)^{-1}X'$ es la de $(X'X)^{-1}X'X=I$, que tiene $p$ unos.

## Un ejemplo resuelto
Hogares de 1, 2 y 3 personas. Con una sola variable:
:::anota
$$h_{ii}=\n{1}{\frac1n}+\frac{\n{2}{(x_i-\bar x)^2}}{\n{3}{\sum(x_j-\bar x)^2}}$$
1 arriba | lo que pesa por ser uno de $n$
2 arriba | qué tan lejos está del centro
3 abajo | las distancias de todos, sumadas
:::

| Personas | Palanca |
|---|---|
| 1 | $\tfrac13+\tfrac12=0.83$ |
| 2 | $\tfrac13+0=0.33$ |
| 3 | $\tfrac13+\tfrac12=0.83$ |

Suman 2: la constante y la pendiente. Si el hogar de 3 personas sube su gasto en 6, su propia predicción sube 5. Si lo hace el de 2, sube 2.

**Un competidor sin sesgo.** Para la pendiente, usar solo los extremos, $(y_3-y_1)/2$, es aquí lo mismo que mínimos cuadrados. En cambio, $y_2-y_1$ tampoco tiene sesgo, y su varianza es $2\sigma^2$ contra $0.5\,\sigma^2$.

## Problemas
### Divisor de la varianza residual
Una regresión con 50 personas, la constante y 4 variables. ¿Entre cuánto se divide para estimar $\sigma^2$?
:::respuesta 45
Correcto.
:::
:::si 46
Falta contar la constante.
:::
:::si 49
Ese es el de un promedio.
:::
:::pista
$n-p$, con $p=5$.
:::
:::solución
:::anota
$$\n{1}{50}-\n{2}{5}=45$$
1 arriba | personas
2 abajo | la constante y 4 variables
:::
:::
### Palanca promedio
En esa misma regresión, ¿cuánto vale la palanca promedio?
:::respuesta 0.1
Correcto. Conviene revisar una de más de 0.2 o 0.3.
:::
:::pista
Suman 5 entre 50 personas.
:::
:::solución
:::anota
$$\frac{\n{1}{5}}{\n{2}{50}}=0.1$$
1 arriba | las palancas suman las columnas
2 abajo | repartidas entre las personas
:::
:::
### Garantía de Gauss-Markov
:::opciones
- La menor varianza, lineal y sin sesgo :: Correcto. Con errores de igual varianza y sin relación entre sí.
- Que el coeficiente es causal :: No dice nada de causas. Supone que el modelo es correcto.
- La menor varianza entre todos :: Un estimador con algo de sesgo, como el de un modelo multinivel, puede tener menos error.
:::
:::pista
Fíjate en las tres palabras: lineal, sin sesgo, mejor.
:::
:::solución
La primera.
:::

## Cuándo no vale
- **En una encuesta con conglomerados** los errores se relacionan. $\sigma^2(X'X)^{-1}$ ya no es la varianza, y hace falta la [[robusto|robusta]].
- **Una palanca alta no indica un error.** Indica que ese punto puede cambiar la recta.
- **Si el modelo es incorrecto,** mínimos cuadrados estima algo distinto de lo que buscabas.

## En R
```r
personas <- c(1, 2, 3); gasto <- c(6, 6, 12)
m <- lm(gasto ~ personas)
hatvalues(m)                          # 0.83, 0.33, 0.83

X <- model.matrix(m)
H <- X %*% solve(crossprod(X)) %*% t(X)
H %*% gasto                           # 5, 8, 11
sum(diag(H))                          # 2
```

## Dónde leerlo
@lohr(11.2) da la varianza que vale en encuestas, en lugar de la de Gauss-Markov.
