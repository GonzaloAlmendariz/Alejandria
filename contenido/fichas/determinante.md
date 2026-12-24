---
en: determinant
simbolos: [det, "ad−bc"]
alias: [determinante, área de un paralelogramo, volumen, matriz singular, aplastar, ad menos bc, varianza generalizada]
preguntas: ["¿Qué mide el determinante?", "¿Qué significa que el determinante sea cero?"]
respuesta: "Es cuántas veces crece el área o el volumen al aplicar una matriz. Si es cero, el espacio quedó aplastado y no se puede deshacer."
formula: |
  $$\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=\n{1}{ad}-\n{2}{bc}$$
  1 arriba | una diagonal
  2 abajo | menos la otra
  lee | cuántas veces crece cualquier dibujo.
figura: determinante
calculadora: determinante
ejercicios: [c05-area-16]
confunde:
  - [inversa, "**\"Un determinante negativo indica que la figura se achicó.\"** Es falso. El tamaño lo da el número sin su signo. El signo indica que la figura quedó volteada, como en un espejo. La inversa es la matriz que deshace el movimiento."]
---
## La idea
Al mover la hoja, todos los cuadraditos cambian de tamaño en la misma proporción. Esa proporción es el determinante. Si vale 3, cualquier dibujo ocupa el triple.

- **Entre 0 y 1:** se encoge.
- **Negativo:** además, la hoja quedó reflejada, como en un espejo. El área es el número sin signo.
- **Cero:** la hoja cayó entera en una línea o en un punto. Muchos puntos distintos terminaron en el mismo lugar, y ya no se sabe de dónde vino cada uno.

**Hacer dos movimientos multiplica los factores:** $\det(AB)=\det A\cdot\det B$.

**En estadística.** La matriz de varianzas de dos variables tiene determinante
:::anota
$$\n{1}{S_1^2\,S_2^2}\,(\n{2}{1-r^2})$$
1 arriba | cuánto varía cada una
2 abajo | cero, si las dos dicen lo mismo
:::
Mide cuánto espacio ocupa la nube. Si $r=1$, la nube es una línea.

## Demostración
**El plan.** El cuadradito se convierte en un paralelogramo, y su área no se ve a simple vista. Se encierra en un rectángulo, que es fácil de medir, y se restan las piezas que sobran. Casi todo se cancela y queda $ad-bc$.

### Origen de ad menos bc
El cuadradito se convierte en un paralelogramo con lados $(a,c)$ y $(b,d)$. Toma todos los números positivos y $ad>bc$.

:::boceto rectangulo 2 0.5 0.5 1.5

Enciérralo en un rectángulo de ancho $a+b$ y alto $c+d$. Sobran seis piezas:
- dos triángulos de base $a$ y alto $c$: juntos suman $ac$;
- dos triángulos de base $b$ y alto $d$: juntos suman $bd$;
- dos rectángulos de $b$ por $c$: juntos suman $2bc$.
:::anota
$$\n{1}{(a+b)(c+d)}-\n{2}{ac}-\n{3}{bd}-\n{4}{2bc}=ad-bc$$
1 arriba | el rectángulo entero
2 abajo | dos triángulos
3 arriba | los otros dos
4 abajo | dos rectángulos
:::
:::cuenta En la figura
Lados $(2,\,0.5)$ y $(0.5,\,1.5)$. Rectángulo: $2.5\cdot2=5$. Sobran $1+0.75+0.5=2.25$. Queda $2.75$, que es $3-0.25$.
:::
:::nota Caso con otros signos
El dibujo cambia, y la fórmula es la misma. Si las flechas intercambian lugares, el resultado cambia de signo.
:::

## Un ejemplo resuelto
Los números de la confianza en dos instituciones: varianzas de 5 y covarianza de 3.
:::anota
$$\det\begin{pmatrix}5&3\\3&5\end{pmatrix}=\n{1}{25}-\n{2}{9}=16$$
1 arriba | 5 por 5: las varianzas
2 abajo | 3 por 3: lo que comparten
:::
La correlación es $3/5=0.6$. Por la otra fórmula: $5\cdot5\cdot(1-0.36)=16$.

Con correlación de 0.99, el determinante sería $25\cdot0.0199=0.5$. La nube casi es una línea.

## Problemas
### Determinante de dos por dos
Las columnas son $(3,1)$ y $(1,2)$. ¿Cuánto vale el determinante?
:::respuesta 5
Correcto.
:::
:::si 7
Van restados: $ad-bc$.
:::
:::pista
Multiplica en cruz y fíjate en qué producto lleva el signo menos.
:::
:::pista
$3\cdot2-1\cdot1$.
:::
:::solución
:::anota
$$\n{1}{3\cdot2}-\n{2}{1\cdot1}=5$$
1 arriba | una diagonal
2 abajo | menos la otra
:::
:::
### Valor que anula el determinante
Las columnas son $(2,1)$ y $(6,k)$. ¿Qué valor de $k$ aplasta la hoja?
:::respuesta 3
Correcto. La segunda columna es tres veces la primera.
:::
:::si 12
Revisa: $2k-6\cdot1=0$.
:::
:::pista
Iguala el determinante a cero.
:::
:::solución
$2k-6=0$, así que $k=3$.
:::
### Volumen en tres dimensiones
Una matriz estira el largo por 2, el ancho por 3 y el alto por 0.5, sin inclinar nada. ¿Cuántas veces crece el volumen?
:::respuesta 3
Correcto.
:::
:::si 5.5
Los factores se multiplican, no se suman.
:::
:::pista
El volumen se obtiene multiplicando los tres lados.
:::
:::pista
$2\cdot3\cdot0.5$.
:::
:::solución
El volumen se multiplica por los tres estiramientos: $2\cdot3\cdot0.5=3$.
:::
### Puntos sobre una recta
Una matriz de 2 por 2 lleva todos los puntos del plano a la recta $y=x/2$. ¿Cuánto vale su determinante?
:::opciones
- 0 :: Correcto. Cualquier cuadrado termina sobre una recta, y una recta no tiene área.
- 0.5 :: Ese número es la pendiente de la recta. El determinante mide cuánto cambia el área.
- No se puede saber sin las cuatro casillas :: No hacen falta. Basta con saber que el área final es cero.
:::
:::pista
¿Qué área tiene un cuadrado después de aplicar la matriz?
:::
:::solución
El determinante es el área final dividida entre la inicial. Un ejemplo es $\begin{pmatrix}2&4\\1&2\end{pmatrix}$, con $2\cdot2-4\cdot1=0$.
:::

## Cuándo no vale
- **Solo existe en matrices cuadradas.** Tu base, con más filas que columnas, no tiene determinante. $X'X$ sí.
- **Un determinante cercano a cero no indica por sí solo que falte información.** Depende de las unidades: dividir una columna entre 1000 divide el determinante entre 1000. Para eso se mira la correlación o el VIF.
- **Casi nadie lo calcula a mano con más de tres columnas.** La computadora usa eliminación.

## En R
```r
A <- matrix(c(2, 0.5, 0.5, 1.5), 2)
det(A)                          # 2.75

S <- matrix(c(5, 3, 3, 5), 2)
det(S)                          # 16
```

## Dónde leerlo
Margalit y Rabinoff, <a href="https://textbooks.math.gatech.edu/ila/" target="_blank" rel="noreferrer">Interactive Linear Algebra</a>, gratis y con figuras que se mueven, en inglés.
