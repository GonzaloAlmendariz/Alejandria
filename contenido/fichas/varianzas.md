---
en: population, sample and sampling variance
simbolos: ["S²", "s²", "σ²", "V(ȳ)", "V̂(ȳ)", S, s]
alias: [varianza, variancia, desviación estándar, desviación típica, desvío estándar, dispersión, standard deviation, variance]
preguntas: ["¿Qué tan distintas son las personas entre sí?", "¿Cuál es la diferencia entre S y s?", "¿Cuál varianza uso?"]
respuesta: "La varianza es el promedio de las distancias al centro, al cuadrado. Hay cuatro: de la población, de tu muestra, del promedio y la estimada del promedio."
formula: 'V(X)=E\bigl[(X-E(X))^2\bigr]=E(X^2)-[E(X)]^2'
figura: cuatro-varianzas
apuesta:
  p: "Entrevistas a 100 hogares en vez de 25. ¿Cuál de estas varianzas se achica?"
  o: [La del promedio de la muestra, La de los hogares de la ciudad, Las dos]
  x: "Los hogares siguen siendo igual de distintos entre sí, entrevistes a cuantos entrevistes. Lo que se vuelve más estable es el promedio."
confunde:
  - [error-estandar, "La desviación estándar habla de hogares. El error estándar es la desviación estándar de un estimador: habla de promedios."]
  - [n-1, "Dividir entre N − 1, entre n − 1 o entre N son decisiones distintas. Esa ficha explica por qué."]
---
## Notación
- $S^2$ | **1. La varianza de la población.** Fija y casi siempre desconocida. $$S^2=\frac1{N-1}\sum_{i=1}^{N}(y_i-\bar y_{\mathcal U})^2$$ | $\tfrac{20}3$
- $s^2$ | **2. La varianza de tu muestra.** La calculas con tus datos y cambia con cada sorteo. $$s^2=\frac1{n-1}\sum_{i\in\mathcal S}(y_i-\bar y)^2$$ | con $\{A,D\}$: $18$
- $V(\bar y)$ | **3. La varianza del promedio.** Fija y desconocida: cuánto se dispersan los promedios de todas las muestras. | $\tfrac53$
- $\widehat V(\bar y)$ | **4. La varianza estimada del promedio.** El sombrero dice que la calculaste con tus datos. | con $\{A,D\}$: $4.5$
- $\sigma^2$ | **La misma idea que $S^2$, dividiendo entre $N$.** Muchos libros la usan. $$\sigma^2=\frac1N\sum_{i=1}^{N}(y_i-\bar y_{\mathcal U})^2=\frac{N-1}N\,S^2$$ | $5$
- $S,\;s,\;\operatorname{SE}$ | **Las raíces.** Vuelven a las unidades de los datos. | $S=2.58$

## Definición y supuestos
Para una variable aleatoria $X$, la varianza es la esperanza de su distancia al centro, al cuadrado:
$$V(X)=E\bigl[(X-E(X))^2\bigr]$$
Se eleva al cuadrado por dos razones. Las distancias sin cuadrado se cancelan siempre. Y el cuadrado hace que las varianzas se puedan sumar, algo que las distancias en valor absoluto no permiten.

Antes de usar una varianza, responde dos preguntas: **¿varianza de qué?** De hogares o de promedios. **¿Conocida o estimada?** Con mayúscula y sin sombrero, de la población; con minúscula o con sombrero, de tus datos.
:::nota Una variable y una lista
$S^2$ y $s^2$ se calculan sobre una lista de números. $V(X)$, sobre un azar. Se tocan en un punto: si sorteas una sola casa, $V(y)=\sigma^2$.
:::

## Teorema
Para una variable aleatoria $X$ y constantes $a$ y $b$:
### a. La forma corta
$$V(X)=E(X^2)-[E(X)]^2$$
### b. Escalar y mover
$$V(aX+b)=a^2\,V(X)$$
### c. Una indicadora con $P(Z=1)=p$
$$V(Z)=p\,(1-p)$$

## Demostración
Llama $\mu$ a $E(X)$ para escribir menos. Es una constante.
### 1. Abrir el cuadrado
$$\begin{aligned}V(X)&=E\bigl[X^2-2\mu X+\mu^2\bigr]\\[6pt]&=E(X^2)-2\mu E(X)+\mu^2\\[6pt]&=E(X^2)-2\mu^2+\mu^2\\[6pt]&=E(X^2)-\mu^2\end{aligned}$$
**Queda probado (a).** De paso, como una varianza nunca es negativa, $E(X^2)$ nunca es menor que $[E(X)]^2$.
:::usa esperanza
La esperanza de una suma es la suma de las esperanzas, y la de una constante es ella misma.
:::
:::casas
Con $X=\bar y$ y los valores 3, 4, 5, 5, 6, 7:
$$\tfrac{160}6-25=\tfrac53$$
:::
### 2. Escalar y mover
El centro de $aX+b$ es $a\mu+b$. Al restar, la $b$ desaparece:
$$\begin{aligned}V(aX+b)&=E\bigl[(aX+b-a\mu-b)^2\bigr]\\[6pt]&=E\bigl[a^2(X-\mu)^2\bigr]\\[6pt]&=a^2\,V(X)\end{aligned}$$
**Queda probado (b).** Mover todos los datos no los separa. Estirarlos al doble cuadruplica la varianza y duplica la desviación estándar.
:::usa esperanza
Una constante sale de la esperanza.
:::
:::casas
Si cada casa gasta el doble más 3 soles, la varianza pasa de $\tfrac{20}3$ a $\tfrac{80}3$.
:::
### 3. Una variable de ceros y unos
Como $0^2=0$ y $1^2=1$, $Z^2=Z$. Entonces $E(Z^2)=E(Z)=p$, y por (a):
$$V(Z)=p-p^2=p(1-p)$$
**Queda probado (c).** Es máxima en $p=\tfrac12$, donde vale $\tfrac14$, y cero cuando el resultado es seguro.
:::usa sorteado
La indicadora solo vale 0 o 1.
:::
:::casas
$V(Z_A)=\tfrac12\cdot\tfrac12=\tfrac14$.
:::

## Comprobarlo a mano
Las cuatro varianzas, en el pueblo de cuatro casas:

| | Se calcula con | Valor |
|:--|:--|--:|
| $S^2$ | las 4 casas | $\tfrac{20}3$ |
| $s^2$ | tu pareja | 2, 8 o 18 |
| $V(\bar y)$ | los 6 promedios | $\tfrac53$ |
| $\widehat V(\bar y)$ | tu pareja | 0.5, 2 o 4.5 |

La primera y la tercera no cambian nunca. La segunda y la cuarta dependen de qué pareja te tocó, y en promedio aciertan: $\tfrac{20}3$ y $\tfrac53$.

## Un ejemplo resuelto
Cinco trabajadores ganan 9, 11, 12, 14 y 19 cientos de soles. Son una muestra de una empresa enorme. ¿Qué varianzas puedes calcular?

**La media** es $65/5=13$. **Las distancias** son $-4,-2,-1,1$ y $6$, y sus cuadrados suman $16+4+1+1+36=58$.
$$s^2=\frac{58}4=14.5\qquad s=3.81$$
**La estimada del promedio.** La empresa es enorme, así que no hay corrección:
$$\widehat V(\bar y)=\frac{14.5}5=2.9\qquad \operatorname{SE}(\bar y)=1.70$$
Los trabajadores se diferencian en unos 3.81 cientos de soles. El promedio de cinco, en unos 1.70.
:::nota Las que no puedes calcular
$S^2$ y $V(\bar y)$ existen, pero hacen falta los sueldos de toda la empresa.
:::

## Problemas
### De soles a dólares
Los gastos de una muestra tienen varianza 36 en soles al cuadrado. Los pasas a dólares dividiendo entre 4. ¿Cuál es la nueva varianza?
:::respuesta 2.25
Correcto: 36/16.
:::
:::si 9
Dividiste la varianza entre 4. La constante sale al cuadrado.
:::
:::si 1.5
Esa es la desviación estándar en dólares. Se pedía la varianza.
:::
:::pista
En (b), $a=\tfrac14$.
:::
:::solución
$\bigl(\tfrac14\bigr)^2\cdot36=2.25$. La desviación estándar pasa de 6 soles a 1.5 dólares.
:::
### Sin las distancias
Un cuadro publica que en 50 hogares la suma de gastos es 1000 y la suma de sus cuadrados es 24 900. Calcula $s^2$.
:::respuesta 100
Correcto.
:::
:::si 98
Dividiste entre n. Para una muestra se divide entre n − 1 = 49.
:::
:::si 24500
Olvidaste multiplicar el cuadrado de la media por n.
:::
:::pista
$\sum(y_i-\bar y)^2=\sum y_i^2-n\bar y^2$.
:::
:::solución
$\bar y=20$. La suma de cuadrados de las distancias es $24\,900-50\cdot400=4900$, y $s^2=4900/49=100$.
:::
### ¿De qué habla?
Un informe dice: "El ingreso promedio es 1850 soles (desviación estándar 920, n = 400)". Un lector concluye que el promedio puede estar mal por unos 920 soles. ¿Qué le dirías?
:::opciones
- 920 es la diferencia entre personas; el error del promedio es unas 20 veces menor :: Correcto. 920/√400 = 46 soles.
- Tiene razón, y por eso la encuesta no sirve :: Confunde a las personas con el promedio de 400 personas.
- El error es 920/400 = 2.3 soles :: Se divide entre la raíz de n, no entre n.
:::
:::pista
¿Es la varianza 2 o la 4?
:::
:::solución
920 es $s$. El error estándar es $920/\sqrt{400}=46$ soles.
:::
### La mejor constante
Demuestra que $E[(X-c)^2]$ es mínima cuando $c=E(X)$, sin derivar.
:::pista
Suma y resta $\mu$ dentro del paréntesis: $X-c=(X-\mu)+(\mu-c)$.
:::
:::solución
$$\begin{aligned}E\bigl[(X-c)^2\bigr]&=E\bigl[(X-\mu)^2\bigr]\\[4pt]&\quad+2(\mu-c)E(X-\mu)+(\mu-c)^2\\[6pt]&=V(X)+(\mu-c)^2\end{aligned}$$
El término del medio es cero porque $E(X-\mu)=0$. Lo que queda es más chico cuando $c=\mu$, y ahí vale $V(X)$. La misma cuenta, con $c$ como estimador fijo, es el error cuadrático medio: varianza más sesgo al cuadrado.
:::
### La mitad es lo peor
Con $V(Z)=p(1-p)$, demuestra que ninguna proporción tiene varianza mayor que $\tfrac14$.
:::pista
Completa el cuadrado de $p-p^2$.
:::
:::solución
$$p-p^2=\tfrac14-\bigl(p-\tfrac12\bigr)^2\le\tfrac14$$
La igualdad se da en $p=\tfrac12$. Por eso las encuestas calculan su tamaño con 50 %: es el caso más exigente.
:::

## Cuándo no vale
- **La varianza resume mal una lista con pocos valores enormes.** Un solo ingreso altísimo puede multiplicarla. Mira también los cuartiles.
- **$V(X+Y)=V(X)+V(Y)$ solo si la covarianza es cero.** Si no, falta un término: ve [[covarianza|covarianza]].
- **Los libros no se ponen de acuerdo con las letras.** Algunos escriben $\sigma^2$ donde Lohr escribe $S^2$. Mira siempre si divide entre $N$ o entre $N-1$.

## En R
```r
y <- c(9, 11, 12, 14, 19)
var(y)                # 14.5, divide entre n - 1
sd(y)                 # 3.807887
var(y) / length(y)    # 2.9, la estimada del promedio
```

## Para el informe
"Media 13.0, desviación estándar 3.8 (n = 5); error estándar de la media 1.7." Escribe siempre cuál de las dos estás poniendo entre paréntesis.

## De vuelta a Lohr
- @lohr(2.2) y @lohr(2.3): $S^2$, $s^2$ y la varianza de un estimador.
- @lohr(A.2): la varianza de una variable aleatoria y sus propiedades.

## Explícalo sin mirar
1. Cuáles de las cuatro varianzas cambian con el sorteo y cuáles no.
1. Por qué mover los datos no cambia la varianza y estirarlos sí.
1. Por qué la varianza de una indicadora es $p(1-p)$.
1. Por qué al entrevistar a más gente baja $V(\bar y)$ y no $S^2$.
