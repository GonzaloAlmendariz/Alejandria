---
en: orthogonal, orthogonality
simbolos: [x ⊥ y]
alias: [ortogonal, ortogonalidad, ángulo recto, perpendiculares, residuos ortogonales, pitágoras, sin correlación]
preguntas: ["¿Qué significa que dos variables sean ortogonales?", "¿Por qué los residuos suman cero?"]
respuesta: "Dos flechas forman un ángulo recto cuando su producto punto es cero. Avanzar por una no te mueve nada en la dirección de la otra."
formula: '\mathbf x\cdot\mathbf y=0'
figura: perpendicular
confunde:
  - [independencia, "Dos variables independientes tienen correlación cero. Al revés no siempre es cierto."]
---
## La idea
El coseno de 90 grados es cero. Por eso basta mirar el producto punto: si da cero, las flechas son perpendiculares. No importa cuántas personas haya, aunque no se pueda dibujar.

**Pitágoras vale justo ahí:**
$$\lVert\mathbf x+\mathbf y\rVert^2=\lVert\mathbf x\rVert^2+\lVert\mathbf y\rVert^2\iff\mathbf x\cdot\mathbf y=0$$
porque lo que sobra al abrir el cuadrado es $2\,\mathbf x\cdot\mathbf y$.

**Dos perpendiculares que vas a ver siempre:**
- **A la columna de unos:** $\mathbf 1\cdot\mathbf e=\sum e_i=0$. Dice que los residuos suman cero.
- **A una variable:** $\mathbf x\cdot\mathbf e=0$. Dice que en lo que sobra ya no queda nada que $\mathbf x$ pueda explicar en línea recta.

**Y una que ya usaste:** cualquier columna sin su promedio es perpendicular a la de unos. Por eso el largo total se reparte entre promedio y variación.

## Un ejemplo resuelto
Los residuos de una recta son $(1,-2,1)$, para hogares de 1, 2 y 3 personas.

- Contra los unos: $1-2+1=0$.
- Contra personas: $1\cdot1-2\cdot2+1\cdot3=0$.

Dos ceros. Si solo se cumpliera el primero, la recta todavía se podría girar para mejorar. Por ejemplo, $(2,-1,-1)$ suma cero, pero contra personas da $2-2-3=-3$: no son residuos de esa regresión.

## Problemas
### El número que falta
¿Qué valor de $k$ hace perpendiculares a $(2,k,1)$ y $(3,-1,4)$?
:::respuesta 10
Correcto.
:::
:::si -10
Cuida el signo: el producto del medio es $-k$.
:::
:::pista
$6-k+4=0$.
:::
:::solución
$k=10$.
:::
### El largo de la suma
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
$\sqrt{169}=13$.
:::
### ¿Qué te dice?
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
- **Perpendicular no es independiente.** $x=(-1,0,1)$ y su cuadrado $(1,0,1)$ son perpendiculares, y uno decide al otro.
- **Un producto chico no es casi perpendicular.** Depende de las unidades. Lo que se mira es el coseno.

## En R
```r
e <- c(1, -2, 1)
sum(e)                      # 0
sum(e * c(1, 2, 3))         # 0
sum(c(2, -1, -1) * c(1, 2, 3))   # -3
```

## Dónde leerlo
Margalit y Rabinoff, <a href="https://textbooks.math.gatech.edu/ila/" target="_blank" rel="noreferrer">Interactive Linear Algebra</a>, gratis y con figuras que se mueven, en inglés.
