---
en: Taylor approximation
simbolos: ["½ f''(x) h²"]
alias: [taylor, serie de taylor, polinomio de taylor, aproximación lineal, aproximación de segundo orden, linealizar, linealización, recta y parábola, resto de taylor]
preguntas: ["¿Qué es una aproximación de Taylor?", "¿Cuánto me equivoco si cambio una curva por una recta?"]
respuesta: "Cambiar una curva por una recta, o por una parábola, que la imita cerca de un punto. La recta usa la pendiente y la parábola agrega cuánto dobla."
formula: "f(x+h)\\approx f(x)+f'(x)h+\\tfrac12f''(x)h^2"
figura: taylor
calculadora: taylor
apuesta:
  p: "Sabes que 1/√100 = 0.1 y que ahí la pendiente es −0.0005. ¿Cuánto da la recta en 121?"
  o: ["0.0895", "0.0909", "0.0995"]
  x: "0.1 − 21 × 0.0005. El valor verdadero es 0.0909: la recta queda un poco abajo, porque la curva dobla hacia arriba."
confunde:
  - [log, "Leer un coeficiente de 0.08 como 8 % es usar la recta de Taylor de la exponencial."]
---
## Notación
- $x$ | **El punto conocido,** donde la imitación es exacta. | 100
- $h$ | **Cuánto te alejas.** | 21
- $f'(x)$ | **La pendiente** ahí. | $-0.0005$
- $f''(x)$ | **Cuánto dobla.** Positiva si se abre hacia arriba. | $0.0000075$
- $R$ | **El resto:** lo que falla la imitación. |

## Definición y supuestos
La **recta de Taylor** y la **parábola de Taylor** de $f$ en $x$ son
$$T_1(h)=f(x)+f'(x)\,h$$
$$T_2(h)=f(x)+f'(x)\,h+\tfrac12f''(x)\,h^2$$
Hace falta que $f$ tenga esas derivadas cerca de $x$.

## Teorema
### a. La parábola que más se parece
$T_2$ es la única parábola con la misma altura, la misma pendiente y la misma segunda derivada que $f$ en $x$.
### b. Cuánto falla la recta
Si $|f''|\le M$ entre $x$ y $x+h$,
$$|f(x+h)-T_1(h)|\le\tfrac12M\,h^2$$
### c. De qué lado falla
Si $f''\ge0$, la curva queda arriba de la recta. Si $f''\le0$, abajo.

## Demostración
### 1. Buscar los tres números
Una parábola es $A+Bh+Ch^2$. En $h=0$ vale $A$, su pendiente es $B$ y su segunda derivada es $2C$. Para que coincidan con las de $f$ hace falta $A=f(x)$, $B=f'(x)$ y $C=\tfrac12f''(x)$. De ahí sale el un medio. **Queda probado (a).**
### 2. Encerrar la diferencia
Toma $h>0$ y define $d(t)=f(x+t)-T_1(t)-\tfrac12Mt^2$. En $t=0$ valen cero $d$ y también su pendiente, $d'(t)=f'(x+t)-f'(x)-Mt$.
Su segunda derivada es $f''(x+t)-M\le0$. Entonces $d'$ no sube: empieza en 0 y queda en 0 o menos. Entonces $d$ tampoco sube: $d(h)\le0$. Es decir,
$$f(x+h)-T_1(h)\le\tfrac12Mh^2$$
:::usa minimo
Si la derivada es negativa o cero en un tramo, la función no sube en ese tramo.
:::
### 3. Del otro lado
Con $d(t)=f(x+t)-T_1(t)+\tfrac12Mt^2$ sale igual, con los signos al revés, y da $\ge-\tfrac12Mh^2$. Si $h<0$, se camina hacia la izquierda con la misma idea. **Queda probado (b).**
:::cuenta De 100 a 121
Lo mayor de $f''$ en el tramo es 0.0000075, en 100. La cota: $\tfrac12\cdot0.0000075\cdot441=0.00165$. La falla real es $0.0909-0.0895=0.0014$. Cabe.
:::
### 4. El lado
Si $f''\ge0$, usa el paso 3 con $M=0$: $f(x+h)-T_1(h)\ge0$. Si $f''\le0$, el paso 2 con $M=0$. **Queda probado (c).**
:::nota Al doble de lejos, cuatro veces más falla
El error de la recta crece con $h^2$. El de la parábola, con $h^3$, que cerca es mucho menor.
:::

## Un ejemplo resuelto
$f(n)=1/\sqrt n$, alrededor de $n=100$. Las derivadas son $-\tfrac12n^{-3/2}$ y $\tfrac34n^{-5/2}$.

1. **En 100:** altura 0.1, pendiente $-0.0005$, segunda derivada $0.0000075$.
1. **Recta en 121:** $0.1-0.0005\cdot21=0.0895$.
1. **Parábola:** $0.0895+\tfrac12\cdot0.0000075\cdot441=0.0912$.
1. **Exacto:** $1/11=0.0909$.

**Tres rectas que ya usaste:**

| Aproximación | Cerca de | Ejemplo |
|---|---|---|
| $e^h\approx1+h$ | 0 | $e^{0.08}=1.083$, no $1.08$ |
| $\ln(1+h)\approx h$ | 0 | $\ln1.05=0.049$ |
| $1/(1+h)\approx1-h$ | 0 | $1/1.02=0.980$ |

## Problemas
### Con la recta
$\sqrt{100}=10$. ¿Cuánto da la recta para $\sqrt{104}$?
:::respuesta 10.2
Correcto. El valor exacto es 10.198.
:::
:::si 10.4
La pendiente es $1/(2\cdot10)$.
:::
:::pista
$10+4/20$.
:::
:::solución
10.2. Queda arriba, porque la raíz dobla hacia abajo.
:::
### Agregar la parábola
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
$1+0.4+0.08$.
:::
:::solución
1.48.
:::
### Cuánto puede fallar
Entre 0 y 0.2, la segunda derivada de una función no pasa de 3. ¿Cuánto puede fallar la recta, a lo más, en 0.2?
:::respuesta 0.06
Correcto.
:::
:::si 0.12
Falta el un medio.
:::
:::pista
$\tfrac12\cdot3\cdot0.04$.
:::
:::solución
0.06.
:::
### ¿De qué lado?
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
### ¿Hasta dónde vale?
Una regresión con el logaritmo del ingreso da un coeficiente de 0.40, y el informe dice "40 % más". ¿Qué le corregirías?
:::pista
Compara $1+h$ con $e^h$ cuando $h$ es 0.40.
:::
:::solución
$e^{0.40}=1.492$: es 49 % más. La recta sirve cerca de cero. Hasta 0.10, la diferencia es de medio punto. Con 0.40 ya es de 9.
:::

## Cuándo no vale
- **Lejos del punto** puede ser absurda. La recta de $1/\sqrt n$ en 100 da cero en 300 y negativa después.
- **Donde no hay derivada,** no hay recta que sirva.
- **Si la pendiente es cero,** la recta no dice nada y manda la parábola. Pasa en el fondo de un valle.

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
