---
en: least squares by partial derivatives
simbolos: ["SCE(a, b)"]
alias: [mínimos cuadrados con derivadas, dos mandos, tazón, superficie de error, suma de cuadrados del error, descenso por gradiente, gradient descent]
preguntas: ["¿Cómo salen los coeficientes de una regresión con derivadas?"]
respuesta: "Cada recta es un punto en un mapa, y su altura es la suma de errores al cuadrado. El fondo del valle es la recta de mínimos cuadrados."
formula: '\frac{\partial\,\text{SCE}}{\partial a}=0,\quad\frac{\partial\,\text{SCE}}{\partial b}=0'
figura: dos-mandos
confunde:
  - [proyeccion, "Es la misma respuesta por otro camino. Allá sale de un ángulo recto, y aquí de dos pendientes iguales a cero."]
---
## La idea
La recta $a+bx$ tiene dos mandos. Para cada par $(a,b)$ hay una suma de errores al cuadrado:
$$\text{SCE}(a,b)=\sum(y_i-a-bx_i)^2$$
Vista como altura, es un tazón. En el fondo, la superficie es plana en las dos direcciones, así que las dos derivadas parciales son cero:
$$\frac{\partial\,\text{SCE}}{\partial a}=-2\sum(y_i-a-bx_i)=0$$
$$\frac{\partial\,\text{SCE}}{\partial b}=-2\sum x_i(y_i-a-bx_i)=0$$

La primera dice que los residuos suman cero. La segunda, que no quedan relacionados con $x$. Son los dos ángulos rectos de la [[proyeccion|proyección]].

**Despejar.** La primera da $a=\bar y-b\bar x$. Al ponerla en la segunda, queda $b=\dfrac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2}$.

**Que sea el fondo** y no una cima se ve sin derivar: cualquier otra recta suma lo mismo más un cuadrado.

## Un ejemplo resuelto
Hogares de 1, 2 y 3 personas, y gastos de 6, 6 y 12.

1. **Respecto de $a$:** $24-3a-6b=0$.
1. **Respecto de $b$:** $54-6a-14b=0$.
1. **Resolver:** la segunda menos dos veces la primera da $6-2b=0$. Entonces $b=3$ y $a=2$.

En $(6,1)$, las derivadas valen $-2(24-18-6)=0$ y $-2(54-36-14)=-8$. En la dirección de $a$ no hay mejora, pero en la de $b$ sí. Hacen falta los **dos** ceros.

## Problemas
### Una pendiente
En la recta $a=0$, $b=4$ del mismo ejemplo, ¿cuánto vale la derivada respecto de $b$?
:::respuesta 4
Correcto. Es positiva: conviene bajar $b$.
:::
:::si 0
Esa es la derivada respecto de $a$: los residuos $2,-2,0$ suman cero.
:::
:::si -4
Los residuos por $x$ dan $2-4+0=-2$, y se multiplica por $-2$.
:::
:::pista
$-2\,(2\cdot1-2\cdot2+0\cdot3)$.
:::
:::solución
$-2\cdot(-2)=4$.
:::
### Dado el mejor a
En tus datos, $\bar x=10$, $\bar y=50$ y $b=3$. ¿Cuánto vale $a$?
:::respuesta 20
Correcto. La recta siempre pasa por los dos promedios.
:::
:::si 80
Se resta: $a=\bar y-b\bar x$.
:::
:::pista
$50-30$.
:::
:::solución
20.
:::

## Cuándo no vale
- **Si $x$ no varía,** el valle no tiene un fondo: es un canal. Infinitas recetas dan lo mismo.
- **Un canal muy largo** quiere decir que $a$ y $b$ se compensan. Se arregla restándole a $x$ su promedio.

## En R
```r
x <- c(1, 2, 3); y <- c(6, 6, 12)
sce <- function(p) sum((y - p[1] - p[2] * x)^2)
optim(c(6, 1), sce)$par        # cerca de 2 y 3
coef(lm(y ~ x))                # 2 y 3
```

## Dónde leerlo
@lohr(11.1), y <a href="https://math.libretexts.org/Bookshelves/Calculus/Active_Calculus_(Boelkins_et_al.)" target="_blank" rel="noreferrer">Active Calculus</a>, en inglés, el capítulo 10.
