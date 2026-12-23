---
en: differentiation rules, chain rule
simbolos: ["(uv)'", "ln", "e"]
alias: [reglas de derivación, regla de la cadena, chain rule, regla del producto, derivada del logaritmo, derivada de la exponencial, tabla de derivadas, regla de la potencia]
preguntas: ["¿Cómo se deriva un producto?", "¿Qué es la regla de la cadena?"]
respuesta: "Seis reglas bastan para derivar casi todo lo que aparece en estadística: suma, producto, cadena, potencias, exponencial y logaritmo."
formula: "(uv)'=u'v+uv'"
figura: reglas
confunde:
  - [derivada, "Allá se calcula desde la definición. Aquí se usa lo ya calculado para no volver a empezar."]
---
## La idea
| Función | Derivada | Dónde la usas |
|---|---|---|
| $c$, una constante | $0$ | |
| $a\,u+b\,v$ | $a\,u'+b\,v'$ | Mínimos cuadrados |
| $u\cdot v$ | $u'v+uv'$ | $p(1-p)$ |
| $f(g(x))$ | $f'(g(x))\cdot g'(x)$ | Casi siempre |
| $x^k$ | $k\,x^{k-1}$ | $1/n$, $\sqrt n$ |
| $e^x$ | $e^x$ | Logística |
| $\ln x$ | $1/x$ | Ingresos, verosimilitud |

**La cadena en palabras.** Si por cada mes suben 2 hogares visitados, y por cada hogar suben 30 soles, por cada mes suben 60 soles. Los ritmos se multiplican.

**El número $e$,** 2.718, se elige justamente para que $e^x$ sea su propia derivada. Es una definición, no un milagro.

## Demostración
### El producto
Al avanzar $h$, $u$ cambia en $\Delta u$ y $v$ en $\Delta v$. El área del rectángulo cambia en
$$\Delta(uv)=u\,\Delta v+v\,\Delta u+\Delta u\,\Delta v$$
Divide entre $h$. Los dos primeros dan $uv'+vu'$. El último es $\tfrac{\Delta u}h\cdot\Delta v$, y $\Delta v\to0$. **Queda probado.**
:::cuenta En la figura
$u=6$ y $v=4$ crecen 0.5 y 0.3. Las dos franjas: $1.8+2=3.8$. La esquina: 0.15.
:::
### La cadena
Cerca de $x$, $g$ cambia en $g'(x)h$ más algo mucho menor. Ese cambio entra en $f$, que lo multiplica por $f'(g(x))$, más algo mucho menor. En total, $f'(g(x))\,g'(x)\,h$ más restos que desaparecen al dividir entre $h$. **Queda probado.**
:::usa derivada
La recta que mejor aproxima deja un resto mucho menor que el paso.
:::
### El logaritmo
Como $e^{\ln x}=x$, deriva los dos lados con la cadena: $e^{\ln x}\,(\ln x)'=1$. Entonces $(\ln x)'=1/x$.
### El logaritmo nunca pasa de su tangente en 1
Sea $g(x)=x-1-\ln x$. Su derivada es $1-1/x$: negativa antes de 1 y positiva después. Baja hasta $x=1$ y luego sube, así que lo menor es $g(1)=0$. Entonces $\ln x\le x-1$, con igualdad solo en 1. **Es lo que usó la ficha de [[verosimilitud]].**

## Un ejemplo resuelto
**El peor caso del margen.** $f(p)=p(1-p)$. Por el producto, $f'(p)=1\cdot(1-p)+p\cdot(-1)=1-2p$. Vale cero en $p=0.5$.

**El logit.** $\ln\dfrac p{1-p}=\ln p-\ln(1-p)$. Su derivada, con la cadena en el segundo término:
$$\frac1p+\frac1{1-p}=\frac1{p(1-p)}$$

**El desvío estándar.** $\sqrt{p(1-p)}$ es una raíz con algo adentro: $\dfrac{1-2p}{2\sqrt{p(1-p)}}$.

## Problemas
### Potencia
¿Cuánto vale la derivada de $1/x^2$ en $x=2$?
:::respuesta -0.25
Correcto.
:::
:::si 0.25
Falta el signo del exponente.
:::
:::si -1
El nuevo exponente es $-3$, no $-1$.
:::
:::pista
$x^{-2}$ da $-2x^{-3}$.
:::
:::solución
$-2/8=-0.25$.
:::
### Cadena
¿Cuánto vale la derivada de $(3x+1)^2$ en $x=1$?
:::respuesta 24
Correcto.
:::
:::si 8
Falta multiplicar por la derivada de adentro.
:::
:::pista
$2(3x+1)\cdot3$.
:::
:::solución
$2\cdot4\cdot3=24$.
:::
### Logit
¿Cuánto vale la derivada del logit en $p=0.2$?
:::respuesta 6.25
Correcto. En 0.5 vale 4: el logit sube más rápido en las puntas.
:::
:::si 5
Esa es solo la de $\ln p$.
:::
:::pista
$1/(0.2\cdot0.8)$.
:::
:::solución
$1/0.16=6.25$.
:::

## Cuándo no vale
- **La derivada de un producto no es el producto de las derivadas.**
- **$\ln x$ solo existe con $x>0$.** Un ingreso de cero no tiene logaritmo.
- **$1/x$ da la derivada del logaritmo natural.** Con logaritmo en base 10 hay que dividir entre $\ln10$.

## En R
```r
D(quote(p * (1 - p)), "p")
D(quote(log(p / (1 - p))), "p")
eval(D(quote(1 / x^2), "x"), list(x = 2))    # -0.25
```

## Dónde leerlo
<a href="https://math.libretexts.org/Bookshelves/Calculus/Active_Calculus_(Boelkins_et_al.)" target="_blank" rel="noreferrer">Active Calculus</a>, en inglés, y MIT 18.01SC, unidad 1.
