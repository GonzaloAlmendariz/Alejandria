---
en: gradient, level curves
simbolos: ["∇f"]
alias: [gradiente, curvas de nivel, mapa de curvas, contour plot, gradient, dirección de mayor subida, nabla]
preguntas: ["¿Qué es el gradiente?", "¿Cómo se lee un mapa de curvas?"]
respuesta: "La flecha que junta todas las derivadas parciales. Apunta hacia donde más se sube, y cruza las curvas de nivel en ángulo recto."
formula: |
  $$\n{1}{\nabla f}=\Bigl(\n{2}{\frac{\partial f}{\partial x}},\ \n{3}{\frac{\partial f}{\partial z}}\Bigr)$$
  1 arriba | la flecha; el triángulo se lee "nabla"
  2 abajo | cuánto subes si caminas al este
  3 arriba | cuánto subes si caminas al norte
  lee | la flecha se arma con la pendiente hacia el este y la pendiente hacia el norte.
figura: gradiente
confunde:
  - [parcial, "**\"El gradiente apunta a la cima.\"** Es falso. Apunta hacia donde más se sube desde ese punto, y el camino a la cima puede doblar. Una derivada parcial mira una sola dirección. El gradiente las junta."]
---
## La idea
En un mapa de cerros, cada **curva de nivel** une los puntos de igual altura. Donde están juntas, la subida es empinada. Donde están separadas, el terreno es casi plano.

El **gradiente** es una flecha dibujada sobre el mapa, con las dos derivadas parciales como coordenadas. Si avanzas un paso chico $\mathbf d$, la altura cambia en
:::anota
$$\nabla f\cdot\n{1}{\mathbf d}=\n{2}{\lVert\nabla f\rVert}\,\n{3}{\lVert\mathbf d\rVert}\,\n{4}{\cos\theta}$$
1 arriba | hacia dónde caminas
2 abajo | qué tan empinado es el cerro; las barras miden el largo
3 arriba | qué tan largo es tu paso
4 abajo | 1 si vas con la flecha, 0 si la cruzas
:::
De ahí salen tres cosas:
- **Se sube más** cuando $\cos\theta=1$: caminando en la dirección del gradiente.
- **No se sube ni se baja** cuando $\cos\theta=0$. Es la curva de nivel, y por eso el gradiente la cruza en ángulo recto.
- **En una cima o en un fondo** el gradiente es cero: ninguna dirección mejora.

**Para qué se usa.** Los programas que ajustan una logística o un modelo multinivel caminan siguiendo el gradiente, paso a paso, hasta que casi se hace cero. Cuando avisan que "no convergió", es que no llegaron.

## Un ejemplo resuelto
$f(x,z)=x^2+3z^2$ en el punto $(3,1)$.

:::anota
$$\nabla f=(\n{1}{2x},\ \n{2}{6z})=(6,\ 6)$$
1 arriba | con $x=3$; $3z^2$ no se mueve
2 abajo | con $z=1$; $x^2$ no se mueve
:::

1. **Más subida:** en diagonal, con pendiente $\lVert(6,6)\rVert=8.49$.
1. **Sin subir:** hacia $(1,-1)$, porque $6-6=0$.
1. **Un paso de $(0.1,\,0)$:** sube cerca de 0.6. El cambio exacto es $0.61$.

## Problemas
### Cálculo del gradiente
$f(x,z)=xz$ en $(4,3)$. ¿Cuál es la primera coordenada del gradiente?
:::respuesta 3
Correcto. El gradiente es $(3,4)$.
:::
:::si 4
Esa es la segunda: la derivada respecto de $z$ es $x$.
:::
:::pista
Con $z$ quieta, $xz$ es una recta en $x$.
:::
:::solución
$\partial f/\partial x=z=3$.
:::
### La mayor pendiente
En ese mismo punto, ¿cuánto se sube por unidad de avance en la mejor dirección?
:::respuesta 5
Correcto.
:::
:::si 7
Es el largo de la flecha, no la suma.
:::
:::pista
Es el largo de la flecha $(3,4)$.
:::
:::solución
:::anota
$$\sqrt{\n{1}{3^2}+\n{2}{4^2}}=5$$
1 arriba | lo que avanza hacia el este
2 abajo | lo que avanza hacia el norte
:::
:::
### Dirección sin cambio de altura
El gradiente es $(2,-1)$. ¿Qué dirección no cambia la altura?
:::opciones
- (1, 2) :: Correcto. 2 − 2 = 0.
- (2, −1) :: Esa es la de mayor subida.
- (−2, 1) :: Esa es la de mayor bajada.
:::
:::pista
Busca un producto punto igual a cero.
:::
:::solución
$(1,2)$.
:::

## Cuándo no vale
- **Es local.** Seguir el gradiente lleva a la cima más cercana, que puede no ser la más alta.
- **Depende de las unidades** de cada eje. Por eso los programas suelen estandarizar antes.
- **Gradiente cero puede ser un paso de montaña:** se sube hacia un lado y se baja hacia el otro.

## En R
```r
library(numDeriv)
f <- function(v) v[1]^2 + 3 * v[2]^2
grad(f, c(3, 1))                       # 6 y 6
optim(c(3, 1), f, method = "BFGS")$par # cerca de 0 y 0
```

## Dónde leerlo
<a href="https://math.libretexts.org/Bookshelves/Calculus/Active_Calculus_(Boelkins_et_al.)" target="_blank" rel="noreferrer">Active Calculus</a>, en inglés, el capítulo 10.
