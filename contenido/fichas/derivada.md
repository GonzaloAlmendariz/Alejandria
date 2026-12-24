---
en: derivative
simbolos: ["f'(x)", "dy/dx"]
alias: [derivada, derivative, límite, tangente, recta tangente, pendiente en un punto, cambio instantáneo, diferenciar, dx, diferencial]
preguntas: ["¿Qué es una derivada?", "¿Qué significa dy/dx?"]
respuesta: "La pendiente de una curva en un solo punto. Si acercas una lupa, la curva parece una recta: la derivada es la pendiente de esa recta."
formula: |
  $$\n{1}{f'(x)}=\n{2}{\lim_{h\to0}}\frac{\n{3}{f(x+h)-f(x)}}{\n{4}{h}}$$
  1 arriba | la pendiente justo en $x$; la rayita dice "derivada"
  2 abajo | a qué número se acerca cuando $h$ se achica
  3 arriba | cuánto cambió la curva en un paso corto
  4 abajo | el tamaño del paso
  lee | el cambio de la curva dividido entre el tamaño del paso, cuando el paso se acerca a cero.
figura: derivada
calculadora: derivada
apuesta:
  p: "Acercas una lupa a un punto de una curva suave. ¿Qué ves?"
  o: ["Casi una recta", "La misma curva, más grande", "Escalones"]
  x: "Mientras más te acercas, menos se nota que dobla. Por eso basta una pendiente para describirla ahí."
confunde:
  - [siguiente, "**\"La derivada es lo que cambia la curva al avanzar una unidad.\"** Es falso, aunque suele parecerse. Es la pendiente en un solo punto, y al avanzar la curva dobla."]
---
## Notación
- $f$ | **La curva.** | margen de error según $n$
- $x$ | **El punto** donde miras. | 400 entrevistas
- $h$ | **Un paso chico** desde $x$. |
- $f'(x)$ | **La derivada** en $x$. También se escribe $\tfrac{dy}{dx}$. | $-0.0061$ puntos por entrevista
- $\lim_{h\to0}$ | **A qué número se acerca** algo cuando el paso se achica. |
- $r(h)$ | **Lo que falla la recta tangente** a distancia $h$. |

### Símbolos de fichas anteriores
- $n$ | **Cuántas entrevistas hay.** Es la $x$ del ejemplo del margen. | 400

La otra forma de escribirla recuerda de dónde sale:
:::anota
$$\frac{\n{1}{dy}}{\n{2}{dx}}$$
1 arriba | un cambio chiquito en la altura
2 abajo | un avance chiquito
:::

## Definición y supuestos
Toma la pendiente entre $x$ y $x+h$. Achica $h$. Si esas pendientes se acercan a un solo número, ese número es la **derivada**:
:::anota
$$f'(x)=\n{4}{\lim_{h\to0}}\frac{\n{1}{f(x+h)}-\n{2}{f(x)}}{\n{3}{h}}$$
1 arriba | la altura un paso más allá
2 arriba | la altura donde estás
3 abajo | lo que mide el paso
4 abajo | repite con pasos cada vez más cortos
lee | la pendiente de un tramo que se hace tan corto que casi es un punto.
:::

No se pone $h=0$, porque quedaría 0 entre 0. Primero se simplifica, y después se mira a qué se acerca.

Hace falta que el resultado sea el mismo si te acercas por la izquierda o por la derecha. En una esquina no lo es, y ahí no hay derivada.

## Teorema
### a. Cuatro derivadas
$$(x^2)'=2x\qquad\Bigl(\frac1x\Bigr)'=-\frac1{x^2}$$
$$(\sqrt x)'=\frac1{2\sqrt x}\qquad\Bigl(\frac1{\sqrt x}\Bigr)'=-\frac1{2x\sqrt x}$$
### b. Recta tangente
:::anota
$$\begin{aligned}&\n{1}{f(x+h)}\\[4pt]&\quad=\n{2}{f(x)}+\n{3}{f'(x)\,h}+\n{4}{r(h)}\end{aligned}$$
1 arriba | la altura un poco más allá
2 abajo | la altura de aquí
3 arriba | lo que sube la recta: pendiente por paso
4 abajo | lo que falta entre la recta y la curva
:::
Lo que sobra es mucho menor que el paso: $r(h)/h$ se acerca a cero. Ninguna otra recta cumple eso.

## Demostración
**El plan.** En un solo punto no hay tramo, y no se puede dividir entre cero. Por eso se toma un tramo de ancho $h$, se simplifica hasta cancelar la $h$ de abajo y solo entonces se achica. Las cuatro derivadas siguen ese camino. El paso 5 mide cuánto falla la recta tangente.

### 1. Derivada del cuadrado
:::anota
$$\begin{aligned}\frac{(x+h)^2-x^2}h&=\frac{\n{1}{2xh+h^2}}h\\[16pt]&=\n{2}{2x+h}\\[16pt]&\to\n{3}{2x}\end{aligned}$$
1 derecha | abres el cuadrado y el $x^2$ se cancela
2 derecha | todo tenía una $h$: la divides
3 derecha | $h$ se achica hasta no contar
:::
:::cuenta En x = 3
Con $h=1$ la pendiente es 7. Con 0.1, 6.1. Con 0.01, 6.01. Se acerca a 6.
:::
### 2. Derivada de uno entre $x$
:::anota
$$\begin{aligned}\frac1h\Bigl(\frac1{x+h}-\frac1x\Bigr)&=\frac1h\cdot\n{1}{\frac{-h}{x(x+h)}}\\[16pt]&=\n{2}{\frac{-1}{x(x+h)}}\end{aligned}$$
1 derecha | restas las fracciones: arriba queda $x-(x+h)$
2 derecha | la $h$ de arriba y la de abajo se van
:::
Se acerca a $-1/x^2$.
:::cuenta En $x=2$
Con $h=0.1$ la pendiente es $-0.238$. Con 0.01, $-0.2488$. Se acerca a $-\tfrac14$.
:::
### 3. Derivada de la raíz
Multiplica arriba y abajo por $\sqrt{x+h}+\sqrt x$. Arriba queda $(x+h)-x=h$:
:::anota
$$\frac{\sqrt{x+h}-\sqrt x}h=\frac{\n{1}{1}}{\n{2}{\sqrt{x+h}+\sqrt x}}\ \to\ \frac1{\n{3}{2\sqrt x}}$$
1 arriba | la $h$ de arriba se fue con la de abajo
2 abajo | cuando $h$ se achica, las dos raíces son iguales
3 abajo | dos veces la misma raíz
:::
:::cuenta En $x=4$
Con $h=0.1$ la pendiente es 0.2485. Con 0.01, 0.2498. Se acerca a $\tfrac1{2\cdot2}=0.25$.
:::
### 4. Derivada de uno entre la raíz
Combina los dos pasos anteriores:
:::anota
$$\frac1h\Bigl(\frac1{\sqrt{x+h}}-\frac1{\sqrt x}\Bigr)=\frac{\n{1}{-1}}{\n{2}{\sqrt x\sqrt{x+h}}\,(\n{3}{\sqrt{x+h}+\sqrt x})}$$
1 arriba | baja: por eso el menos
2 abajo | de juntar las dos fracciones: se acerca a $x$
3 abajo | del paso de la raíz: se acerca a $2\sqrt x$
:::
Se acerca a $-\dfrac1{2x\sqrt x}$. **Queda probado (a).**
:::cuenta El margen con 400 entrevistas
El margen es $98/\sqrt n$ puntos. Su derivada es $-\dfrac{98}{2\cdot400\cdot20}=-0.0061$ puntos por entrevista.
:::
:::nota Uso en el error estándar
El margen baja como $1/\sqrt n$. Su derivada baja mucho más rápido.
:::
### 5. Error de la recta tangente
Define $r(h)=f(x+h)-f(x)-f'(x)h$. Dividido entre $h$ es la pendiente del tramo menos $f'(x)$, y por definición se acerca a cero. Si usas otra pendiente $m$, lo que sobra dividido entre $h$ se acerca a $f'(x)-m$, que no es cero. **Queda probado (b).**
:::cuenta El cuadrado, en $x=3$
Con $h=0.1$ la curva vale 9.61 y la recta 9.60: sobra 0.01, la décima parte del paso. Con $h=0.01$ sobra 0.0001, la centésima.
:::

## Un ejemplo resuelto
El margen de error de una muestra simple, en puntos y en el peor caso, es
:::anota
$$E(n)=\n{1}{1.96}\cdot\frac{\n{2}{50}}{\n{3}{\sqrt n}}=\frac{98}{\sqrt n}$$
1 arriba | el número del 95 % de confianza
2 arriba | lo más que puede variar un porcentaje
3 abajo | la raíz de cuántas entrevistas hiciste
:::
Su derivada sale de la última de las cuatro:
:::anota
$$E'(n)=\n{1}{-}\frac{\n{2}{49}}{\n{3}{n\sqrt n}}$$
1 arriba | el margen baja
2 arriba | la mitad de 98
3 abajo | crece mucho más rápido que $\sqrt n$
:::

| $n$ | Margen | Derivada, por entrevista | Por cada 100 |
|---|---|---|---|
| 100 | 9.8 | −0.049 | −4.9 |
| 400 | 4.9 | −0.0061 | −0.61 |
| 1600 | 2.45 | −0.00077 | −0.08 |

Al pasar de 100 a 400, el margen se divide entre 2 y la derivada entre 8. El aporte de cada entrevista cae mucho más rápido que el margen.

## Problemas
### Derivada del cuadrado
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
### Pendiente de un tramo corto
La pendiente de $x^2$ entre 5 y 5.1, ¿cuánto vale?
:::respuesta 10.1
Correcto. Se pasa de la derivada en exactamente $h$.
:::
:::si 10
Esa es la derivada, el valor al que se acerca.
:::
:::pista
Una pendiente es lo que cambia la altura entre lo que avanza la base.
:::
:::pista
$(26.01-25)/0.1$.
:::
:::solución
$2x+h=10.1$.
:::
### Derivada del margen con 900 entrevistas
Con $E(n)=98/\sqrt n$, ¿cuánto vale la derivada en $n=900$, por cada 100 entrevistas?
:::respuesta -0.18 0.005
Correcto.
:::
:::si -0.0018
Esa es por cada entrevista. Multiplica por 100.
:::
:::si 3.27
Ese es el margen, la altura.
:::
:::pista
Escribe $1/\sqrt n$ como una potencia y derívala. Al final, cambia la unidad a cien entrevistas.
:::
:::pista
$-49/(900\cdot30)$, por 100.
:::
:::solución
:::anota
$$\frac{-49}{\n{1}{900}\cdot\n{2}{30}}=\n{3}{-0.0018}$$
1 abajo | las entrevistas
2 abajo | su raíz
3 arriba | puntos por una sola entrevista
:::
Por cada 100, $-0.18$ puntos.
:::
### Un punto sin derivada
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
### Signo de la segunda derivada
La derivada de tu ingreso respecto de las horas que trabajas es positiva, y la derivada de esa derivada es negativa. Cuéntalo en palabras.
:::pista
¿Sube? ¿Sube cada vez más o cada vez menos?
:::
:::solución
Trabajar más horas sube el ingreso, pero cada hora adicional suma menos que la anterior.
:::

## Cuándo no vale
- **En saltos y esquinas** no hay derivada. En una [[rd|regresión discontinua]] se miran por separado la izquierda y la derecha.
- **Es local.** Lo que dice en 400 entrevistas no vale en 4000.
- **Con datos sueltos no hay curva.** La derivada corresponde al modelo que ajustaste.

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
1. Qué dice la derivada del margen de error sobre agregar entrevistas.
