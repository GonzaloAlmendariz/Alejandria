---
en: orthogonal, orthogonality
simbolos: [x ⊥ y]
alias: [ortogonal, ortogonalidad, ángulo recto, perpendiculares, residuos ortogonales, pitágoras, sin correlación]
preguntas: ["¿Qué significa que dos variables sean ortogonales?", "¿Por qué los residuos suman cero?"]
respuesta: "Dos variables son ortogonales, o perpendiculares, cuando su producto punto es cero. Dibujadas como flechas, forman un ángulo recto."
formula: |
  $$\n{1}{\mathbf x\cdot\mathbf y}=\n{2}{0}$$
  1 arriba | multiplica persona por persona y suma
  2 abajo | lo que suma y lo que resta se cancela
  lee | forman un ángulo recto: avanzar por una no te mueve en la otra.
figura: perpendicular
confunde:
  - [independencia, "**\"Si la correlación es cero, las dos columnas son perpendiculares.\"** Es falso mientras no se les reste su promedio. Con edades e ingresos, que son positivos, el producto punto nunca da cero. Dos variables independientes tienen correlación cero. Al revés no siempre es cierto."]
---
## La idea
El coseno de 90 grados es cero. Por eso basta mirar el producto punto: si da cero, las flechas son perpendiculares. No importa cuántas personas haya, aunque no se pueda dibujar.

**Relación con Pitágoras:**
:::anota
$$\lVert\mathbf x+\mathbf y\rVert^2=\n{1}{\lVert\mathbf x\rVert^2+\lVert\mathbf y\rVert^2}+\n{2}{2\,\mathbf x\cdot\mathbf y}$$
1 arriba | los cuadrados de los dos lados
2 abajo | esto sobra, salvo en ángulo recto
:::

**Perpendiculares en una regresión.** Los residuos son perpendiculares:
- **A la columna de unos:** los residuos suman cero.
- **A una variable:** $\mathbf x\cdot\mathbf e=0$. En lo que sobra ya no queda nada que $\mathbf x$ pueda explicar en línea recta.

:::anota
$$\n{1}{\mathbf 1}\cdot\n{2}{\mathbf e}=\sum e_i=\n{3}{0}$$
1 arriba | un 1 por persona
2 abajo | los residuos
3 arriba | los de más compensan a los de menos
:::

**Columnas sin su promedio.** Cualquier columna sin su promedio es perpendicular a la de unos. Por eso el largo total se reparte entre promedio y variación.

## Un ejemplo resuelto
Los residuos de una recta son $(1,-2,1)$, para hogares de 1, 2 y 3 personas.

Contra los unos, $1-2+1=0$. Contra personas:
:::anota
$$\n{1}{1\cdot1}-\n{2}{2\cdot2}+\n{1}{1\cdot3}=0$$
1 arriba | suman 4
2 abajo | resta 4: se cancela
:::

Dos ceros. Si solo se cumpliera el primero, la recta todavía se podría girar para mejorar. Por ejemplo, $(2,-1,-1)$ suma cero, pero contra personas da $2-2-3=-3$: no son residuos de esa regresión.

## Problemas
### Valor que hace perpendiculares dos listas
¿Qué valor de $k$ hace perpendiculares a $(2,k,1)$ y $(3,-1,4)$?
:::respuesta 10
Correcto.
:::
:::si -10
Revisa el signo: el producto del medio es $-k$.
:::
:::pista
$6-k+4=0$.
:::
:::solución
$k=10$.
:::
### Largo de una suma perpendicular
Dos flechas perpendiculares miden 5 y 12. ¿Cuánto mide su suma?
:::respuesta 13
Correcto.
:::
:::si 17
Eso sería si apuntaran al mismo lado.
:::
:::pista
$25+144$.
:::
:::solución
:::anota
$$\sqrt{\n{1}{5^2}+\n{2}{12^2}}=\sqrt{169}=13$$
1 abajo | un lado
2 arriba | el otro, en ángulo recto
:::
:::
### Residuos y columna de mujer
Un residuo es perpendicular a la columna de "mujer", que vale 1 o 0.
:::opciones
- Los residuos de las mujeres suman cero :: Correcto. El producto con esa columna solo suma los de ellas.
- No hay mujeres con residuo grande :: Puede haberlas. Lo que se cancela es la suma.
- El sexo no explica nada de y :: Al revés: la recta ya usó todo lo que el sexo podía explicar en línea recta.
:::
:::pista
¿Qué queda al multiplicar por 1 y por 0?
:::
:::solución
$\sum_{\text{mujeres}}e_i=0$.
:::

## Cuándo no vale
- **Dos variables perpendiculares pueden ser dependientes.** $x=(-1,0,1)$ y su cuadrado $(1,0,1)$ son perpendiculares, y una determina a la otra.
- **Un producto chico no indica que sean casi perpendiculares.** Depende de las unidades. Lo que se mira es el coseno.

## En R
```r
e <- c(1, -2, 1)
sum(e)                      # 0
sum(e * c(1, 2, 3))         # 0
sum(c(2, -1, -1) * c(1, 2, 3))   # -3
```

## Dónde leerlo
Margalit y Rabinoff, <a href="https://textbooks.math.gatech.edu/ila/" target="_blank" rel="noreferrer">Interactive Linear Algebra</a>, gratis y con figuras que se mueven, en inglés.
