---
en: derivative
simbolos: ["f'(x)", "dy/dx"]
alias: [derivada, derivative, límite, tangente, recta tangente, pendiente en un punto, cambio instantáneo, diferenciar, dx, diferencial]
preguntas: ["¿Qué es una derivada?", "¿Qué significa dy/dx?"]
respuesta: "La pendiente de una curva en un solo punto. Si acercas una lupa, la curva parece una recta: la derivada es la pendiente de esa recta."
formula: "f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}h"
figura: derivada
calculadora: derivada
apuesta:
  p: "Acercas una lupa a un punto de una curva suave. ¿Qué ves?"
  o: ["Casi una recta", "La misma curva, más grande", "Escalones"]
  x: "Mientras más te acercas, menos se nota que dobla. Por eso basta una pendiente para describirla ahí."
confunde:
  - [siguiente, "La derivada no es el cambio al avanzar una unidad. Es una aproximación, casi siempre buena."]
---
## Notación
- $f$ | **La curva.** | margen de error según $n$
- $x$ | **El punto** donde miras. | 400 encuestas
- $h$ | **Un paso chico** desde $x$. |
- $f'(x)$ | **La derivada** en $x$. También se escribe $\tfrac{dy}{dx}$. | $-0.0061$ puntos por encuesta
- $\lim_{h\to0}$ | **A qué número se acerca** algo cuando el paso se achica. |

## Definición y supuestos
Toma la pendiente entre $x$ y $x+h$. Achica $h$. Si esas pendientes se acercan a un solo número, ese número es la **derivada**:
$$f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}h$$
No se pone $h=0$, porque quedaría 0 entre 0. Primero se simplifica, y después se mira a qué se acerca.

Hace falta que el resultado sea el mismo si te acercas por la izquierda o por la derecha. En una esquina no lo es, y ahí no hay derivada.

## Teorema
### a. Cuatro derivadas
$$(x^2)'=2x\qquad\Bigl(\frac1x\Bigr)'=-\frac1{x^2}$$
$$(\sqrt x)'=\frac1{2\sqrt x}\qquad\Bigl(\frac1{\sqrt x}\Bigr)'=-\frac1{2x\sqrt x}$$
### b. La mejor recta
$$f(x+h)=f(x)+f'(x)\,h+r(h)$$
y lo que sobra es mucho menor que el paso: $r(h)/h\to0$. Ninguna otra recta cumple eso.

## Demostración
### 1. El cuadrado
$$\frac{(x+h)^2-x^2}h=\frac{2xh+h^2}h=2x+h$$
Cuando $h$ se achica, queda $2x$.
:::cuenta En x = 3
Con $h=1$ la pendiente es 7. Con 0.1, 6.1. Con 0.01, 6.01. Se acerca a 6.
:::
### 2. Uno entre x
$$\frac1h\Bigl(\frac1{x+h}-\frac1x\Bigr)=\frac1h\cdot\frac{-h}{x(x+h)}=\frac{-1}{x(x+h)}$$
Se acerca a $-1/x^2$.
### 3. La raíz
Multiplica arriba y abajo por $\sqrt{x+h}+\sqrt x$. Arriba queda $(x+h)-x=h$:
$$\frac{\sqrt{x+h}-\sqrt x}h=\frac1{\sqrt{x+h}+\sqrt x}\ \to\ \frac1{2\sqrt x}$$
### 4. Uno entre la raíz
Junta los dos trucos anteriores:
$$\frac1h\Bigl(\frac1{\sqrt{x+h}}-\frac1{\sqrt x}\Bigr)=\frac{-1}{\sqrt x\sqrt{x+h}\,(\sqrt{x+h}+\sqrt x)}$$
Se acerca a $-\dfrac1{2x\sqrt x}$. **Queda probado (a).**
:::nota Es la del error estándar
El margen baja como $1/\sqrt n$. Su derivada baja mucho más rápido.
:::
### 5. La recta que sobra menos
Define $r(h)=f(x+h)-f(x)-f'(x)h$. Dividido entre $h$ es la pendiente del tramo menos $f'(x)$, y por definición se acerca a cero. Si usas otra pendiente $m$, lo que sobra dividido entre $h$ se acerca a $f'(x)-m$, que no es cero. **Queda probado (b).**

## Un ejemplo resuelto
El margen de error de una muestra simple, en puntos y en el peor caso, es
$$E(n)=1.96\cdot\frac{50}{\sqrt n}=\frac{98}{\sqrt n}$$
Su derivada es $E'(n)=-\dfrac{49}{n\sqrt n}$.

| $n$ | Margen | Derivada, por encuesta | Por cada 100 |
|---|---|---|---|
| 100 | 9.8 | −0.049 | −4.9 |
| 400 | 4.9 | −0.0061 | −0.61 |
| 1600 | 2.45 | −0.00077 | −0.08 |

Al pasar de 100 a 400, el margen se divide entre 2 y la derivada entre 8. Cada encuesta sirve cada vez menos, y muy rápido.

## Problemas
### Con la fórmula
¿Cuánto vale la derivada de $x^2$ en $x=5$?
:::respuesta 10
Correcto.
:::
:::si 25
Esa es la altura.
:::
:::pista
$2x$.
:::
:::solución
$2\cdot5=10$.
:::
### Desde la definición
La pendiente de $x^2$ entre 5 y 5.1, ¿cuánto vale?
:::respuesta 10.1
Correcto. Se pasa de la derivada en exactamente $h$.
:::
:::si 10
Esa es la derivada, el valor al que se acerca.
:::
:::pista
$(26.01-25)/0.1$.
:::
:::solución
$2x+h=10.1$.
:::
### El margen con 900
Con $E(n)=98/\sqrt n$, ¿cuánto vale la derivada en $n=900$, por cada 100 encuestas?
:::respuesta -0.18 0.005
Correcto.
:::
:::si -0.0018
Esa es por cada encuesta. Multiplica por 100.
:::
:::si 3.27
Ese es el margen, la altura.
:::
:::pista
$-49/(900\cdot30)$, por 100.
:::
:::solución
$-49/27000=-0.0018$ por encuesta, y $-0.18$ por cada 100.
:::
### ¿Dónde no hay derivada?
:::opciones
- En la punta de una V :: Correcto. Por la izquierda la pendiente es −1 y por la derecha, 1.
- En la cima de un cerro redondeado :: Ahí la derivada existe y vale cero.
- En una recta horizontal :: Vale cero en todas partes.
:::
:::pista
¿Dónde las dos lupas muestran rectas distintas?
:::
:::solución
En la punta.
:::
### Leer el signo
La derivada de tu ingreso respecto de las horas que trabajas es positiva, y la derivada de esa derivada es negativa. Cuéntalo en palabras.
:::pista
¿Sube? ¿Sube cada vez más o cada vez menos?
:::
:::solución
Trabajar más horas sube el ingreso, pero cada hora adicional suma menos que la anterior.
:::

## Cuándo no vale
- **En saltos y esquinas** no hay derivada. En una [[rd|regresión discontinua]] se miran por separado la izquierda y la derecha.
- **Es local.** Lo que dice en 400 encuestas no vale en 4000.
- **Con datos sueltos no hay curva.** La derivada es del modelo que ajustaste, no de los puntos.

## En R
```r
E  <- function(n) 98 / sqrt(n)
dE <- function(n) -49 / n^1.5
dE(400) * 100                     # -0.61

h <- 0.001
(E(400 + h) - E(400)) / h * 100   # casi lo mismo
D(quote(98 / sqrt(n)), "n")       # la fórmula
```

## Dónde leerlo
- <a href="https://math.libretexts.org/Bookshelves/Calculus/Active_Calculus_(Boelkins_et_al.)" target="_blank" rel="noreferrer">Active Calculus</a>, en inglés.
- MIT, curso 18.01SC, unidad 1.

## Explícalo sin mirar
1. Qué se achica en la definición, y por qué no se pone cero.
1. Qué se ve con la lupa.
1. Qué dice la derivada del margen de error sobre agregar encuestas.
