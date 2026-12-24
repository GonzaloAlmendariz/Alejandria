---
en: least squares by partial derivatives
simbolos: ["SCE(a, b)"]
alias: [mínimos cuadrados con derivadas, dos mandos, tazón, superficie de error, suma de cuadrados del error, descenso por gradiente, gradient descent]
preguntas: ["¿Cómo salen los coeficientes de una regresión con derivadas?"]
respuesta: "Cada recta es un punto en un mapa, y su altura es la suma de errores al cuadrado. El fondo del valle es la recta de mínimos cuadrados."
formula: |
  $$\n{1}{\frac{\partial\,\text{SCE}}{\partial a}}=0\qquad\n{2}{\frac{\partial\,\text{SCE}}{\partial b}}=\n{3}{0}$$
  1 arriba | subir o bajar la recta ya no mejora
  2 abajo | inclinarla tampoco
  3 arriba | plano en las dos direcciones: estás en el fondo
  lee | en la mejor recta, las dos pendientes del error son cero a la vez.
figura: dos-mandos
confunde:
  - [proyeccion, "**\"Se busca el mejor intercepto, se deja fijo y después se busca la pendiente.\"** Es falso. Al cambiar b también cambia el mejor a, y las dos derivadas tienen que ser cero a la vez. La proyección llega a la misma recta con un ángulo recto."]
---
## La idea
La recta $a+bx$ tiene dos números que elegir, el intercepto $a$ y la pendiente $b$. Para cada par $(a,b)$ hay una suma de errores al cuadrado:
:::anota
$$\text{SCE}(\n{1}{a},\n{2}{b})=\sum(\n{3}{y_i}-\n{4}{a-bx_i})^2$$
1 arriba | la altura de la recta
2 abajo | su inclinación
3 arriba | lo que gastó ese hogar
4 abajo | menos lo que decía la recta
lee | suma, hogar por hogar, el cuadrado de lo que falló la recta.
:::
Vista como altura, es un tazón. En el fondo, la superficie es plana en las dos direcciones, así que las dos derivadas parciales son cero:
:::anota
$$\begin{aligned}\frac{\partial\,\text{SCE}}{\partial a}&=-2\n{1}{\sum(y_i-a-bx_i)}=0\\[20pt]\frac{\partial\,\text{SCE}}{\partial b}&=-2\n{2}{\sum x_i(y_i-a-bx_i)}=0\end{aligned}$$
1 derecha | lo que falla por arriba y por abajo se compensa
2 derecha | y lo que falla no depende de $x$
:::

Son los dos ángulos rectos de la [[proyeccion|proyección]].

**Despejar.** La primera da $a=\bar y-b\bar x$. Al ponerla en la segunda:
:::anota
$$b=\frac{\n{1}{\sum(x_i-\bar x)(y_i-\bar y)}}{\n{2}{\sum(x_i-\bar x)^2}}$$
1 arriba | cuánto suben juntas
2 abajo | cuánto se mueve $x$ sola
:::

**Es un mínimo,** y se comprueba sin derivar: cualquier otra recta suma lo mismo más un cuadrado.

## Un ejemplo resuelto
Hogares de 1, 2 y 3 personas, y gastos de 6, 6 y 12.

La primera ecuación, con los números puestos:
:::anota
$$\n{1}{24}-\n{2}{3}a-\n{3}{6}b=0$$
1 arriba | gastos sumados: $6+6+12$
2 abajo | tres hogares
3 arriba | personas sumadas: $1+2+3$
:::

1. **Respecto de $a$:** $24-3a-6b=0$.
1. **Respecto de $b$:** $54-6a-14b=0$.
1. **Resolver:** la segunda menos dos veces la primera da $6-2b=0$. Entonces $b=3$ y $a=2$.

En $(6,1)$, las derivadas valen $-2(24-18-6)=0$ y $-2(54-36-14)=-8$. En la dirección de $a$ no hay mejora, pero en la de $b$ sí. Hacen falta los **dos** ceros.

## Problemas
### Derivada respecto de la pendiente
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
Calcula el error de cada hogar. Al derivar respecto de $b$, cada error se multiplica por su $x$.
:::
:::pista
$-2\,(2\cdot1-2\cdot2+0\cdot3)$.
:::
:::solución
:::anota
$$-2\,(\n{1}{2\cdot1}\n{2}{-2\cdot2}+\n{3}{0\cdot3})=-2\cdot(-2)=4$$
1 arriba | el hogar de 1 persona quedó 2 arriba
2 abajo | el de 2 personas, 2 abajo
3 arriba | el de 3 personas cayó justo en la recta
:::
:::
### Cálculo del intercepto
En tus datos, $\bar x=10$, $\bar y=50$ y $b=3$. ¿Cuánto vale $a$?
:::respuesta 20
Correcto. La recta siempre pasa por los dos promedios.
:::
:::si 80
Se resta: $a=\bar y-b\bar x$.
:::
:::pista
La recta de mínimos cuadrados pasa por el punto de los dos promedios.
:::
:::pista
$50-30$.
:::
:::solución
La recta pasa por los dos promedios: $a=50-3\cdot10=20$.
:::
### Dirección que reduce el error
En una recta de prueba, la derivada de la suma de errores al cuadrado respecto de la pendiente es −40, y respecto del intercepto es 0. ¿Qué cambio pequeño reduce la suma?
:::opciones
- Subir la pendiente :: Correcto. Una derivada negativa indica que la suma baja cuando la pendiente sube.
- Bajar la pendiente :: Al bajarla, la suma aumenta: la derivada es negativa.
- Ninguno, porque una derivada ya es 0 :: En el mínimo las dos derivadas valen 0. Aquí solo una lo cumple.
:::
:::pista
La derivada dice cuánto cambia la suma cuando la pendiente sube un poco.
:::
:::solución
Si la pendiente sube 0.01, la suma cambia en cerca de $-40\cdot0.01=-0.4$.
:::

## Cuándo no vale
- **Si $x$ no varía,** el valle no tiene un fondo: es un canal. Infinitas rectas dan la misma suma.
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
