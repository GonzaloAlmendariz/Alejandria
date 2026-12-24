---
en: Taylor approximation
simbolos: ["½ f''(x) h²"]
alias: [taylor, serie de taylor, polinomio de taylor, aproximación lineal, aproximación de segundo orden, linealizar, linealización, recta y parábola, resto de taylor]
preguntas: ["¿Qué es una aproximación de Taylor?", "¿Cuánto me equivoco si cambio una curva por una recta?"]
respuesta: "Cambiar una curva por una recta, o por una parábola, que se le parece cerca de un punto. La recta usa la pendiente y la parábola agrega cuánto dobla."
formula: |
  $$\n{1}{f(x+h)}\approx\n{2}{f(x)}+\n{3}{f'(x)\,h}+\n{4}{\tfrac12f''(x)\,h^2}$$
  1 abajo | la altura un poco más allá
  2 arriba | la altura que ya conoces
  3 abajo | sigues derecho, con la pendiente de aquí
  4 arriba | corriges por lo que dobla la curva
  lee | la altura de aquí, más la pendiente por el paso, más la mitad de la segunda derivada por el paso al cuadrado.
figura: taylor
calculadora: taylor
apuesta:
  p: "Sabes que 1/√100 = 0.1 y que ahí la pendiente es −0.0005. ¿Cuánto da la recta en 121?"
  o: ["0.0895", "0.0909", "0.0995"]
  x: "0.1 − 21 × 0.0005. El valor verdadero es 0.0909: la recta queda un poco abajo, porque la curva dobla hacia arriba."
confunde:
  - [log, "**\"Si el paso es el doble de largo, el error de la recta es el doble.\"** Es falso. Cerca del punto es unas cuatro veces mayor, porque crece con el cuadrado de la distancia. Por eso un coeficiente de 0.08 se lee como 8 %, y uno de 0.50 ya no se lee como 50 %."]
---
## Notación
- $x$ | **El punto conocido,** donde la aproximación es exacta. | 100
- $h$ | **Cuánto te alejas.** | 21
- $f'(x)$ | **La pendiente** ahí. | $-0.0005$
- $f''(x)$ | **Cuánto dobla.** Positiva si se abre hacia arriba. | $0.0000075$
- $R$ | **El resto:** el error de la aproximación. |
- $T_1,\;T_2$ | **La recta y la parábola de Taylor.** |
- $M$ | **Lo más que dobla la curva en el tramo:** $\lvert f''\rvert$ no pasa de $M$. | $0.0000075$
- $t$ | **Un punto cualquiera del camino,** entre 0 y $h$. |
- $A,\;B,\;C$ | **Los tres coeficientes** de una parábola. Solo aparecen en el paso 1. |

### Símbolos de fichas anteriores
- $n$ | **El tamaño de la muestra,** en el ejemplo. | 100

## Definición y supuestos
Conoces la curva en un punto y quieres aproximarla cerca. La **recta de Taylor** sigue derecho:
:::anota
$$T_1(h)=\n{1}{f(x)}+\n{2}{f'(x)}\,\n{3}{h}$$
1 arriba | donde estás: 0.1
2 abajo | lo que cambia por paso: $-0.0005$
3 arriba | cuántos pasos das: 21
:::
La **parábola de Taylor** agrega la curva:
:::anota
$$T_2(h)=T_1(h)+\n{1}{\tfrac12f''(x)}\,\n{2}{h^2}$$
1 arriba | cuánto dobla la curva
2 abajo | cerca casi no cuenta; lejos, mucho
:::
Hace falta que $f$ tenga esas derivadas cerca de $x$.

## Teorema
### a. Parábola de Taylor
$T_2$ es la única parábola con la misma altura, la misma pendiente y la misma segunda derivada que $f$ en $x$.
### b. Cota del error de la recta
Si $|f''|\le M$ entre $x$ y $x+h$,
:::anota
$$\n{1}{|f(x+h)-T_1(h)|}\le\tfrac12\n{2}{M}\,\n{3}{h^2}$$
1 abajo | lo que falla la recta, sin importar hacia qué lado
2 arriba | lo más que llega a doblar en ese tramo
3 abajo | al doble de lejos, cuatro veces más falla
lee | el error de la recta no pasa de la mitad de lo que dobla, por la distancia al cuadrado.
:::
### c. Signo del error
Si $f''\ge0$, la curva queda arriba de la recta. Si $f''\le0$, abajo.

## Demostración
**El plan.** La curva puede doblar de muchas maneras, y hay que acotar cuánto se aparta de su recta. Se compara con una parábola que dobla lo máximo permitido, $M$. Como la curva nunca dobla más, lo que falla la recta no pasa de esa parábola. (c) usa la misma comparación con $M=0$.

### 1. Coeficientes de la parábola
:::anota
$$\n{1}{A}+\n{2}{B}h+\n{3}{C}h^2$$
1 arriba | la altura en $h=0$
2 abajo | la pendiente en $h=0$
3 arriba | al derivar dos veces queda $2C$
:::
Para que coincidan con las de $f$ hace falta $A=f(x)$, $B=f'(x)$ y $C=\tfrac12f''(x)$. De ahí sale el un medio. **Queda probado (a).**
:::cuenta Uno entre la raíz, en 100
$A=0.1$, $B=-0.0005$ y $C=\tfrac12\cdot0.0000075=0.00000375$.
:::
### 2. Cota superior
Toma $h>0$ y define
:::anota
$$d(t)=\n{1}{f(x+t)-T_1(t)}-\n{2}{\tfrac12Mt^2}$$
1 arriba | lo que falla la recta
2 abajo | lo que le permites fallar
:::
Hay que ver que nunca pasa de cero. En $t=0$ valen cero $d$ y también su pendiente, $d'(t)=f'(x+t)-f'(x)-Mt$.
Su segunda derivada es $f''(x+t)-M\le0$. Entonces $d'$ no sube: empieza en 0 y queda en 0 o menos. Entonces $d$ tampoco sube: $d(h)\le0$. Es decir,
$$f(x+h)-T_1(h)\le\tfrac12Mh^2$$
:::usa minimo ficha
Si la derivada es negativa o cero en un tramo, la función no sube en ese tramo.
:::
:::cuenta A mitad de camino
En $t=10$ la curva vale 0.09535 y la recta, 0.09500. La diferencia, 0.00035, no pasa de $\tfrac12\cdot0.0000075\cdot100=0.00038$.
:::
### 3. Cota inferior
Con $d(t)=f(x+t)-T_1(t)+\tfrac12Mt^2$ sale igual, con los signos al revés, y da $\ge-\tfrac12Mh^2$. Si $h<0$, se camina hacia la izquierda con la misma idea. **Queda probado (b).**
:::cuenta De 100 a 121
Lo mayor de $f''$ en el tramo es 0.0000075, en 100. La cota:
:::anota
$$\tfrac12\cdot\n{1}{0.0000075}\cdot\n{2}{441}$$
1 arriba | lo que dobla en 100
2 abajo | 21 al cuadrado
:::
Son 0.00165, lo más que puede fallar. El error real es $0.0909-0.0895=0.0014$, menor que la cota.
:::
### 4. Signo de la diferencia
Si $f''\ge0$, usa el paso 3 con $M=0$: $f(x+h)-T_1(h)\ge0$. Si $f''\le0$, el paso 2 con $M=0$. **Queda probado (c).**
:::cuenta De 100 a 121
Ahí $f''$ es positiva. La curva vale 0.0909 y la recta, 0.0895: queda arriba.
:::
:::nota Crecimiento del error con la distancia
El error de la recta crece con $h^2$. El de la parábola, con $h^3$, que cerca es mucho menor.
:::

## Un ejemplo resuelto
$f(n)=1/\sqrt n$, alrededor de $n=100$. Las derivadas son $-\tfrac12n^{-3/2}$ y $\tfrac34n^{-5/2}$.

1. **En 100:** altura 0.1, pendiente $-0.0005$, segunda derivada $0.0000075$.
1. **En 121,** 21 pasos más allá:

:::anota
$$\n{1}{0.1-0.0005\cdot21}+\n{2}{\tfrac12\cdot0.0000075\cdot441}=\n{3}{0.0912}$$
1 arriba | la recta sola da 0.0895
2 abajo | la parábola agrega 0.0017
3 arriba | lo exacto es $1/11=0.0909$
:::

**Tres rectas que ya usaste:**

| Aproximación | Cerca de | Ejemplo |
|---|---|---|
| $e^h\approx1+h$ | 0 | $e^{0.08}=1.083$, no $1.08$ |
| $\ln(1+h)\approx h$ | 0 | $\ln1.05=0.049$ |
| $1/(1+h)\approx1-h$ | 0 | $1/1.02=0.980$ |

## Problemas
### Raíz de 104 con la recta
$\sqrt{100}=10$. ¿Cuánto da la recta para $\sqrt{104}$?
:::respuesta 10.2
Correcto. El valor exacto es 10.198.
:::
:::si 10.4
La pendiente es $1/(2\cdot10)$.
:::
:::pista
¿Cuál es la pendiente de la raíz en 100?
:::
:::pista
$10+4/20$.
:::
:::solución
10.2. Queda arriba, porque la raíz dobla hacia abajo.
:::
### Exponencial con la parábola
Con $e^h\approx1+h+\tfrac12h^2$, ¿cuánto da $e^{0.4}$?
:::respuesta 1.48
Correcto. El exacto es 1.492. La recta diría 1.40.
:::
:::si 1.4
Falta el término de la parábola.
:::
:::si 1.56
Falta el un medio.
:::
:::pista
Reemplaza $h$ por 0.4. El último término lleva el cuadrado y también el un medio.
:::
:::pista
$1+0.4+0.08$.
:::
:::solución
Con $h=0.4$: $1+0.4+0.4^2/2=1+0.4+0.08=1.48$.
:::
### Cota del error
Entre 0 y 0.2, la segunda derivada de una función no pasa de 3. ¿Cuánto puede fallar la recta, como máximo, en 0.2?
:::respuesta 0.06
Correcto.
:::
:::si 0.12
Falta el un medio.
:::
:::pista
$\tfrac12M h^2$.
:::
:::solución
:::anota
$$\tfrac12\cdot\n{1}{3}\cdot\n{2}{0.04}=0.06$$
1 arriba | lo más que dobla
2 abajo | 0.2 al cuadrado
:::
:::
### Signo del error en el logaritmo
Usas la recta de $\ln x$ en 1 para aproximar $\ln1.3$. ¿Te pasas o te quedas corto?
:::opciones
- Me paso :: Correcto. El logaritmo dobla hacia abajo: la recta queda encima. Da 0.3, y es 0.262.
- Me quedo corto :: Eso pasa con curvas que doblan hacia arriba.
- Da exacto :: Solo en el punto donde se toca.
:::
:::pista
La segunda derivada de $\ln x$ es $-1/x^2$.
:::
:::solución
Te pasas.
:::
### Lectura de un coeficiente de 0.40
Una regresión con el logaritmo del ingreso da un coeficiente de 0.40, y el informe dice "40 % más". ¿Qué le corregirías?
:::pista
Compara $1+h$ con $e^h$ cuando $h$ es 0.40.
:::
:::solución
$e^{0.40}=1.492$: es 49 % más. La recta sirve cerca de cero. Hasta 0.10, la diferencia es de medio punto. Con 0.40 ya es de 9.
:::

## Cuándo no vale
- **Lejos del punto** puede dar valores imposibles. La recta de $1/\sqrt n$ en 100 da cero en 300 y negativa después.
- **Donde no hay derivada,** no hay recta que sirva.
- **Si la pendiente es cero,** la recta no aporta información y hace falta la parábola. Pasa en el fondo de un valle.

## En R
```r
f <- function(n) 1 / sqrt(n)
h <- 21
0.1 - 0.0005 * h                            # 0.0895
0.1 - 0.0005 * h + 0.0000075 / 2 * h^2      # 0.0912
f(121)                                      # 0.0909
```

## Dónde leerlo
- <a href="https://math.libretexts.org/Bookshelves/Calculus/Active_Calculus_(Boelkins_et_al.)" target="_blank" rel="noreferrer">Active Calculus</a>, en inglés, el capítulo 8.
- @lohr(9.1) usa la recta para sacar varianzas.

## Explícalo sin mirar
1. Qué copia la recta y qué agrega la parábola.
1. De dónde sale el un medio.
1. Cómo crece el error al alejarse.
