---
en: differentiation rules, chain rule
simbolos: ["(uv)'", "ln", "e"]
alias: [reglas de derivación, regla de la cadena, chain rule, regla del producto, derivada del logaritmo, derivada de la exponencial, tabla de derivadas, regla de la potencia]
preguntas: ["¿Cómo se deriva un producto?", "¿Qué es la regla de la cadena?"]
respuesta: "Seis reglas bastan para derivar casi todo lo que aparece en estadística: suma, producto, cadena, potencias, exponencial y logaritmo."
formula: |
  $$\n{1}{(uv)'}=\n{2}{u'v}+\n{3}{uv'}$$
  1 arriba | cuánto cambia una multiplicación
  2 abajo | se mueve la primera, la otra espera
  3 arriba | se mueve la segunda, la otra espera
  lee | la derivada de la primera por la segunda, más la primera por la derivada de la segunda.
figura: reglas
confunde:
  - [derivada, "**\"La derivada de ln(3x) es 1/(3x).\"** Es falso. Falta multiplicar por la derivada de adentro, que es 3, y queda 1/x. La otra ficha calcula desde la definición. Aquí se usa lo ya calculado."]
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

**La cadena en palabras.** Cada mes visitas 2 hogares más, y cada hogar cuesta 30 soles. Cada mes gastas 60 soles más. Los ritmos se multiplican:
:::anota
$$\bigl(f(g(x))\bigr)'=\n{1}{f'(g(x))}\cdot\n{2}{g'(x)}$$
1 arriba | 30 soles por hogar
2 abajo | 2 hogares por mes
lee | la derivada de afuera, por la derivada de adentro.
:::

**Las potencias.** El exponente baja a multiplicar y pierde uno:
:::anota
$$(x^{\n{1}{k}})'=\n{2}{k}\,x^{\n{3}{k-1}}$$
1 arriba | el exponente
2 abajo | baja adelante
3 arriba | y arriba queda uno menos
:::

**El número $e$,** 2.718, se elige justamente para que $e^x$ sea su propia derivada. Es una definición.

## Demostración
**El plan.** Las reglas salen de preguntar cuánto cambia el resultado si $x$ avanza un poco. En el producto crece un terreno. En la cadena, un cambio entra en el siguiente. El logaritmo se obtiene con la cadena, sin volver a la definición, y con su derivada se prueba la cota.

### Regla del producto
Piensa en un terreno de lados $u$ y $v$. Al avanzar $h$, un lado crece $\Delta u$ y el otro $\Delta v$. El área crece en tres partes:
:::anota
$$\Delta(uv)=\n{1}{u\,\Delta v}+\n{2}{v\,\Delta u}+\n{3}{\Delta u\,\Delta v}$$
1 arriba | una franja a lo largo de $u$
2 abajo | otra franja a lo largo de $v$
3 arriba | la esquina: el producto de dos cambios chicos
:::
Divide entre $h$. Los dos primeros dan $uv'+vu'$. El último es $\tfrac{\Delta u}h\cdot\Delta v$, y $\Delta v\to0$. **Queda probado.**
:::cuenta En la figura
$u=6$ y $v=4$ crecen 0.5 y 0.3. Las dos franjas: $1.8+2=3.8$. La esquina: 0.15.
:::
### Regla de la cadena
Cerca de $x$, $g$ cambia en $g'(x)h$ más algo mucho menor. Ese cambio entra en $f$, que lo multiplica por $f'(g(x))$, más algo mucho menor. En total, $f'(g(x))\,g'(x)\,h$ más restos que desaparecen al dividir entre $h$. **Queda probado.**
:::usa derivada b
La recta que mejor aproxima deja un resto mucho menor que el paso.
:::
:::cuenta El cuadrado de $2x+1$, en $x=1$
Adentro la pendiente es 2, y afuera, $2\cdot3=6$: la cadena da 12. Con un paso de 0.01: $\dfrac{3.02^2-3^2}{0.01}=12.04$.
:::
### Derivada del logaritmo
Como $e^{\ln x}=x$, deriva los dos lados con la cadena:
:::anota
$$\n{1}{e^{\ln x}}\,\n{2}{(\ln x)'}=\n{3}{1}$$
1 abajo | esto es $x$
2 arriba | lo que buscas
3 abajo | la derivada de $x$: sube uno por cada uno
:::
Entonces $(\ln x)'=1/x$.
:::cuenta En $x=2$
Con un paso de 0.01, $\ln2$ pasa de 0.6931 a 0.6981. La pendiente es 0.499, casi $\tfrac12$.
:::
### Cota del logaritmo
Sea $g(x)=x-1-\ln x$. Su derivada es $1-1/x$: negativa antes de 1 y positiva después. Baja hasta $x=1$ y luego sube, así que lo menor es $g(1)=0$. Entonces $\ln x\le x-1$, con igualdad solo en 1. **Es lo que usó la ficha de [[verosimilitud]].**
:::cuenta A los dos lados de 1
$\ln2=0.693$ no pasa de $2-1=1$. $\ln0.5=-0.693$ no pasa de $0.5-1=-0.5$.
:::

## Un ejemplo resuelto
**Valor de $p$ con más margen.** $f(p)=p(1-p)$. Por la regla del producto:
:::anota
$$f'(p)=\n{1}{1\cdot(1-p)}+\n{2}{p\cdot(-1)}=\n{3}{1-2p}$$
1 arriba | se mueve $p$
2 abajo | se mueve $1-p$, que baja cuando $p$ sube
3 arriba | cero cuando $p$ es la mitad
:::

**El logit.** $\ln\dfrac p{1-p}=\ln p-\ln(1-p)$. Su derivada, con la cadena en el segundo término:
$$\frac1p+\frac1{1-p}=\frac1{p(1-p)}$$

**La desviación estándar.** $\sqrt{p(1-p)}$ es una raíz con algo adentro: $\dfrac{1-2p}{2\sqrt{p(1-p)}}$.

## Problemas
### Derivada de una potencia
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
### Derivada con la cadena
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
:::anota
$$\n{1}{2\,(3\cdot1+1)}\cdot\n{2}{3}=24$$
1 arriba | la derivada del cuadrado, con lo de adentro intacto
2 abajo | la de adentro: $3x+1$ sube 3 por paso
:::
:::
### Derivada del logit
¿Cuánto vale la derivada del logit en $p=0.2$?
:::respuesta 6.25
Correcto. En 0.5 vale 4: el logit sube más rápido en las puntas.
:::
:::si 5
Esa es solo la de $\ln p$.
:::
:::pista
Usa la derivada simplificada, la que tiene $p(1-p)$.
:::
:::pista
$1/(0.2\cdot0.8)$.
:::
:::solución
$1/0.16=6.25$.
:::
### Producto y cadena
¿Cuál es la derivada de $x\,e^{2x}$?
:::opciones
- $e^{2x}+2x\,e^{2x}$ :: Correcto. Es la regla del producto, y la exponencial aporta un 2 por la regla de la cadena.
- $2\,e^{2x}$ :: Eso es multiplicar las dos derivadas. La derivada de un producto tiene dos sumandos.
- $e^{2x}+x\,e^{2x}$ :: Falta el 2 que resulta de derivar $2x$ dentro de la exponencial.
:::
:::pista
Aplica $(uv)'=u'v+uv'$ con $u=x$ y $v=e^{2x}$.
:::
:::solución
$u'=1$ y $v'=2e^{2x}$. Entonces $u'v+uv'=e^{2x}+2x\,e^{2x}$. En $x=0$ vale 1.
:::

## Cuándo no vale
- **La derivada de un producto no es el producto de las derivadas.** Con $x\cdot x$, eso daría 1, y es $2x$.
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
