---
en: combinations
simbolos: ["C(N,n)", "n!"]
alias: [combinaciones, coeficiente binomial, factorial, número combinatorio, N sobre n]
preguntas: ["¿Cuántas muestras distintas hay?", "¿Por qué la probabilidad de salir es n/N?"]
respuesta: Es cuántos grupos distintos de n personas se pueden formar con N, sin importar el orden.
formula: '\binom Nn=\frac{N!}{n!\,(N-n)!}'
figura: contar
---
## La idea
Sorteas dos casas de cuatro. Para la primera hay 4 opciones y para la segunda quedan 3: son $4\cdot3=12$ maneras. Pero "A y luego D" es la misma muestra que "D y luego A". Cada pareja se contó dos veces, así que hay $12/2=6$ muestras.

En general, elegir $n$ en orden se puede hacer de $N(N-1)\cdots(N-n+1)$ maneras, y cada grupo aparece $n!$ veces, una por cada orden. Al dividir queda la fórmula. El **factorial**, $n!$, es $n(n-1)\cdots2\cdot1$, y por convención $0!=1$.

**Por qué cada unidad sale con probabilidad $n/N$.** Cuenta las muestras que contienen a la casa A: ya está A, falta elegir a las otras $n-1$ entre las $N-1$ restantes. Entonces:
$$\frac{\binom{N-1}{n-1}}{\binom Nn}=\frac{(N-1)!}{(n-1)!\,(N-n)!}\cdot\frac{n!\,(N-n)!}{N!}=\frac nN$$
Los $(N-n)!$ se cancelan. De $n!/(n-1)!$ queda $n$ y de $(N-1)!/N!$ queda $1/N$.

**Y para una pareja.** Con A y B adentro, faltan $n-2$ entre $N-2$. El mismo cálculo da
$$\frac{\binom{N-2}{n-2}}{\binom Nn}=\frac nN\cdot\frac{n-1}{N-1}$$

## Problemas
### Tres de seis
¿Cuántas muestras de 3 casas hay en un pueblo de 6?
:::respuesta 20
Correcto.
:::
:::si 120
Contaste los órdenes. Cada grupo de 3 aparece 3! = 6 veces.
:::
:::si 18
No es 6 por 3. Hay 6 opciones, luego 5, luego 4, y después se divide entre los órdenes.
:::
:::pista
$6\cdot5\cdot4$ cuenta cada grupo varias veces. ¿Cuántas?
:::
:::solución
$$\binom63=\frac{6\cdot5\cdot4}{3\cdot2\cdot1}=\frac{120}{6}=20$$
:::
### Las dos juntas
En ese pueblo de 6, sorteas 3. ¿Con qué probabilidad salen A y B a la vez?
:::respuesta 0.2
Correcto: 1/5.
:::
:::si 0.25
Multiplicaste 1/2 por 1/2, como si fueran independientes. Si A ya salió, a B le quedan 2 lugares entre 5 casas.
:::
:::si 0.5
Esa es la probabilidad de que salga A.
:::
:::pista
Con A y B adentro, ¿cuántas casas faltan elegir y entre cuántas?
:::
:::solución
Falta 1 entre las 4 restantes: 4 muestras de 20. Es $\tfrac{4}{20}=\tfrac15$, igual que $\tfrac36\cdot\tfrac25$.
:::
### Elegir a los que se quedan
Demuestra que $\binom Nn=\binom N{N-n}$ sin hacer cuentas.
:::pista
Cada vez que eliges a quién visitar, ¿qué otra cosa estás eligiendo?
:::
:::solución
Elegir a los $n$ que visitas es lo mismo que elegir a los $N-n$ que no visitas. A cada grupo le corresponde uno solo del otro tipo, así que hay la misma cantidad. En la fórmula se ve porque $n!$ y $(N-n)!$ se intercambian.
:::

## Cuándo no vale
- Si se puede sortear dos veces a la misma persona, hay $N^n$ sorteos posibles en orden y la cuenta es otra.
- Si no todas las muestras tienen la misma probabilidad, contarlas no basta: hay que sumar la probabilidad de cada una.

## En R
```r
choose(4, 2)        # 6
combn(LETTERS[1:4], 2)
choose(900, 100)    # tan grande que nunca verás todas las muestras
```

## Dónde leerlo
@lohr(A.1) repasa probabilidad y cuenta muestras con y sin reemplazo. @lohr(2.3) usa el resultado.
