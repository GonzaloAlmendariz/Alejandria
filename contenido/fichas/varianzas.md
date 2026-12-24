---
en: population, sample and sampling variance
simbolos: ["S²", "s²", "σ²", "V(ȳ)", "V̂(ȳ)", S, s]
alias: [varianza, variancia, desviación estándar, desviación típica, desvío estándar, dispersión, standard deviation, variance, varianza de una proporción]
preguntas: ["¿Qué tan distintas son las personas entre sí?", "¿Cuál es la diferencia entre S y s?", "¿Cuál varianza uso?"]
respuesta: "La varianza es el promedio de los cuadrados de las distancias al centro. Hay cuatro: de la población, de tu muestra, del promedio y la estimada del promedio."
formula: |
  $$\n{1}{V(X)}=\n{2}{E}\bigl[(\n{3}{X-E(X)})^{\n{4}{2}}\bigr]$$
  1 arriba | qué tanto varía $X$
  2 abajo | el promedio de todo lo que sigue
  3 abajo | cuánto se aleja del centro
  4 arriba | al cuadrado, para que el signo no importe
  lee | la varianza es el promedio de las distancias al centro, cada una al cuadrado.
figura: cuatro-varianzas
apuesta:
  p: "Entrevistas a 100 hogares en vez de 25. ¿Cuál de estas varianzas se achica?"
  o: [La del promedio de la muestra, La de los hogares de la ciudad, Las dos]
  x: "Los hogares siguen siendo igual de distintos entre sí, entrevistes a cuantos entrevistes. Lo que se vuelve más estable es el promedio."
confunde:
  - [error-estandar, "**\"Con más entrevistas, los hogares varían menos.\"** Es falso. Siguen siendo igual de distintos entre sí. Lo que varía menos es el promedio, y eso lo mide el error estándar, que es la desviación estándar de un estimador."]
  - [n-1, "Dividir entre N − 1, entre n − 1 o entre N son decisiones distintas. Esa ficha explica por qué."]
---
## Notación
Una letra mayúscula habla de todas las casas. Una minúscula, de las que visitaste.
:::anota
$$\n{1}{\widehat V}(\n{2}{\bar y})$$
1 arriba | V de varianza; el sombrero avisa que la calculaste con tus datos
2 abajo | de qué es la varianza: la raya quiere decir promedio
:::

- $S^2$ | **1. La varianza de la población.** Fija y casi siempre desconocida. $$S^2=\frac1{N-1}\sum_{i=1}^{N}(y_i-\bar y_{\mathcal U})^2$$ | $\tfrac{20}3$
- $s^2$ | **2. La varianza de tu muestra.** La calculas con tus datos y cambia con cada sorteo. $$s^2=\frac1{n-1}\sum_{i\in\mathcal S}(y_i-\bar y)^2$$ | con $\{A,D\}$: $18$
- $V(\bar y)$ | **3. La varianza del promedio.** Fija y desconocida: cuánto se dispersan los promedios de todas las muestras. | $\tfrac53$
- $\widehat V(\bar y)$ | **4. La varianza estimada del promedio.** El sombrero dice que la calculaste con tus datos. | con $\{A,D\}$: $4.5$
- $\sigma^2$ | **La misma idea que $S^2$, dividiendo entre $N$.** Muchos libros la usan. $$\sigma^2=\frac1N\sum_{i=1}^{N}(y_i-\bar y_{\mathcal U})^2=\frac{N-1}N\,S^2$$ | $5$
- $S,\;s$ | **Las raíces, o desviaciones estándar.** Vuelven a las unidades de los datos. | $S=2.58$
- $\mu$ | **La esperanza de $X$,** escrita corta. Se lee "mu". | $5$
- $Z,\;p$ | **Una variable que solo vale 0 o 1** y la probabilidad de que valga 1. | $Z_A$ y $\tfrac12$

### Símbolos de fichas anteriores
- $X,\;E(X)$ | **Una variable aleatoria y su esperanza.** | $\bar y$ y $5$
- $a,\;b$ | **Constantes.** No dependen del azar. |
- $y_i,\;N$ | **El gasto de la casa $i$** y cuántas casas hay. | $2,4,6,8$ y $4$
- $\bar y_{\mathcal U}$ | **El promedio de todas las casas.** | $5$

## Figura recorrido-varianzas | De la distancia a la varianza
El mismo cálculo se aplica a tres listas: las cuatro casas, tu muestra y los promedios posibles.

## Definición y supuestos
:::boceto cuadrados 2 4 6 8

La fórmula dice eso mismo, en el orden en que lo harías a mano:
:::anota
$$S^2=\n{1}{\frac1{N-1}}\;\n{2}{\sum_{i=1}^{N}}\bigl(\n{3}{y_i}-\n{4}{\bar y_{\mathcal U}}\bigr)^{\n{5}{2}}$$
1 abajo | al final, repartes el total
2 arriba | suma, desde la casa 1 hasta la última, la $N$
3 abajo | lo que gasta la casa número $i$
4 arriba | el promedio de todas; la raya quiere decir promedio
5 abajo | eleva al cuadrado: 3 de más y 3 de menos cuentan igual
lee | suma las distancias al promedio, cada una al cuadrado, y repártelas entre las casas menos una.
:::

Para una variable aleatoria $X$, la varianza es la esperanza de su distancia al centro, al cuadrado:
$$V(X)=E\bigl[(X-E(X))^2\bigr]$$
La $E$ hace aquí el trabajo de $\sum$ y de la división juntas: promedia todo lo que puede salir. Se eleva al cuadrado por dos razones. Las distancias sin cuadrado se cancelan siempre. Además, el cuadrado hace que las varianzas se puedan sumar, algo que las distancias en valor absoluto no permiten.

Antes de usar una varianza, responde dos preguntas: **¿varianza de qué?** De hogares o de promedios. **¿Conocida o estimada?** Con mayúscula y sin sombrero, de la población; con minúscula o con sombrero, de tus datos.
:::nota Varianza de una lista y de una variable
$S^2$ y $s^2$ se calculan sobre una lista de números. $V(X)$, sobre una variable aleatoria. Coinciden en un caso: si sorteas una sola casa, $V(y)=\sigma^2$.
:::

## Teorema
Para una variable aleatoria $X$ y constantes $a$ y $b$:
### a. Forma corta
:::anota
$$V(X)=\n{1}{E(X^2)}-\n{2}{[E(X)]^2}$$
1 arriba | primero elevas, después promedias
2 abajo | primero promedias, después elevas
:::
### b. Cambio de escala y de posición
:::anota
$$V(\n{1}{a}X+\n{2}{b})=\n{3}{a^2}\,V(X)$$
1 arriba | estirar todos los datos
2 abajo | correrlos todos lo mismo: no cuenta
3 arriba | lo que estiras sale al cuadrado
:::
### c. Indicadora con $P(Z=1)=p$
:::anota
$$V(Z)=\n{1}{p}\,\n{2}{(1-p)}$$
1 arriba | parte de unos
2 abajo | parte de ceros
:::

## Demostración
**El plan.** La varianza es el promedio de un cuadrado, y con el cuadrado cerrado no se puede separar nada. Al abrirlo quedan términos que la esperanza sabe sumar, y de ahí sale (a). (b) repite la cuenta con los datos estirados y corridos. (c) usa (a) con una variable que solo vale 0 o 1.

Llama $\mu$ a $E(X)$ para escribir menos. Es una constante.
### 1. Desarrollo del cuadrado

:::anota
$$\begin{aligned}V(X)&=E\bigl[\n{1}{X^2-2\mu X+\mu^2}\bigr]\\[16pt]&=E(X^2)-2\mu\,\n{2}{E(X)}+\mu^2\\[16pt]&=E(X^2)\n{3}{-2\mu^2+\mu^2}\\[16pt]&=E(X^2)-\mu^2\end{aligned}$$
1 derecha | es $(X-\mu)^2$ ya multiplicado
2 derecha | esto es $\mu$: así lo llamamos
3 derecha | quitas dos y pones uno: queda $-\mu^2$
:::

**Queda probado (a).** De paso, como una varianza nunca es negativa, $E(X^2)$ nunca es menor que $[E(X)]^2$.
:::usa esperanza a
La esperanza de una suma es la suma de las esperanzas, y la de una constante es ella misma.
:::
:::casas
Con $X=\bar y$ y los valores 3, 4, 5, 5, 6, 7:
$$\tfrac{160}6-25=\tfrac53$$
:::
### 2. Cambio de escala y de posición
El centro de $aX+b$ es $a\mu+b$. Al restar, la $b$ desaparece:

:::anota
$$\begin{aligned}V(aX+b)&=E\bigl[(aX\n{1}{+b}-a\mu\n{1}{-b})^2\bigr]\\[16pt]&=E\bigl[\n{2}{a^2}(X-\mu)^2\bigr]\\[16pt]&=a^2\,\n{3}{V(X)}\end{aligned}$$
1 derecha | una $b$ entra y la otra sale
2 derecha | $a$ estaba en los dos términos; sale del cuadrado como $a^2$
3 derecha | lo que quedó adentro es la varianza de $X$
:::

**Queda probado (b).** Mover todos los datos no los separa. Estirarlos al doble cuadruplica la varianza y duplica la desviación estándar.
:::usa esperanza a
Una constante sale de la esperanza.
:::
:::casas
Si cada casa gasta el doble más 3 soles, la varianza pasa de $\tfrac{20}3$ a $\tfrac{80}3$.
:::
### 3. Variable de ceros y unos
Como $0^2=0$ y $1^2=1$, $Z^2=Z$. Entonces $E(Z^2)=E(Z)=p$, y por (a):

:::anota
$$V(Z)=\n{1}{p}-\n{2}{p^2}=p(1-p)$$
1 arriba | $E(Z^2)$, que aquí es lo mismo que $E(Z)$
2 abajo | $E(Z)$ al cuadrado
:::
**Queda probado (c).** Es máxima en $p=\tfrac12$, donde vale $\tfrac14$, y cero cuando el resultado es seguro.
:::usa sorteado
La indicadora solo vale 0 o 1.
:::
:::casas
$V(Z_A)=\tfrac12\cdot\tfrac12=\tfrac14$.
:::

## Comprobarlo a mano
La primera, casa por casa. El promedio de las cuatro es 5:
:::anota
$$S^2=\frac{\n{1}{(2-5)^2}+\n{2}{(4-5)^2}+(6-5)^2+(8-5)^2}{\n{3}{4-1}}=\frac{\n{4}{9+1+1+9}}3=\n{5}{\frac{20}3}$$
1 arriba | la casa que gasta 2
2 arriba | la que gasta 4, y así con todas
3 abajo | cuatro casas menos una
4 arriba | las áreas del dibujo
5 abajo | 6.67 soles al cuadrado
:::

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

:::anota
$$s^2=\frac{\n{1}{58}}{\n{2}{4}}=14.5\qquad s=\n{3}{\sqrt{14.5}}=3.81$$
1 arriba | las cinco distancias, al cuadrado y sumadas
2 abajo | cinco trabajadores menos uno
3 arriba | la raíz deshace el cuadrado y vuelves a cientos de soles
:::

**La estimada del promedio.** La empresa es enorme, así que no hay corrección:

:::anota
$$\widehat V(\bar y)=\frac{\n{1}{14.5}}{\n{2}{5}}=2.9\qquad \n{3}{\operatorname{SE}(\bar y)}=\sqrt{2.9}=1.70$$
1 arriba | la varianza de los trabajadores
2 abajo | cuántos entrevistaste: con más gente, el promedio se mueve menos
3 arriba | el error estándar
:::

Los trabajadores se diferencian en unos 3.81 cientos de soles. El promedio de cinco, en unos 1.70.
:::nota Varianzas desconocidas
$S^2$ y $V(\bar y)$ existen, pero hacen falta los sueldos de toda la empresa.
:::

:::repite
- Personas | 5 | 4 | 6 | 9
- Suma de las distancias al cuadrado | 58 | 36 | 70 | 144
- Divisor :: las personas menos una | 4 | 3 | 5 | [8]
- Varianza :: la suma entre el divisor | 14.5 | 12 | 14 | [18]
- Desviación estándar :: la raíz de la varianza | 3.81 | 3.46 | [3.74] | [4.24]
- Error estándar :: la desviación entre la raíz de las personas | 1.70 | [1.73] | [1.53] | [1.41]
si Varianza | 11.60 | 9 | 11.67 | 16 | Dividiste entre las personas. Va una menos.
si Error estándar | 0.76 | 0.87 | 0.62 | 0.47 | Dividiste entre las personas. Va su raíz.
:::

## Problemas
### Varianza en dólares
Los gastos de una muestra tienen varianza 36 en soles al cuadrado. Los pasas a dólares dividiendo entre 4. ¿Cuál es la nueva varianza?
:::respuesta 2.25
Correcto: 36/16.
:::
:::si 9
Dividiste la varianza entre 4. La constante sale al cuadrado.
:::
:::si 1.5 sin-raiz
Esa es la desviación estándar en dólares. Se pedía la varianza.
:::
:::pista
En (b), $a=\tfrac14$.
:::
:::solución
:::anota
$$\n{1}{\bigl(\tfrac14\bigr)^2}\cdot\n{2}{36}=2.25$$
1 arriba | dividir entre 4 es por un cuarto, y sale al cuadrado
2 abajo | la varianza en soles
:::

La desviación estándar pasa de 6 soles a 1.5 dólares.
:::
### Varianza a partir de dos sumas
Un cuadro publica que en 50 hogares la suma de gastos es 1000 y la suma de sus cuadrados es 24 900. Calcula $s^2$.
:::respuesta 100
Correcto.
:::
:::si 98 n-menos-1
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
### Desviación estándar en un informe
Un informe dice: "El ingreso promedio es 1850 soles (desviación estándar 920, n = 400)". Un lector concluye que el promedio puede estar mal por unos 920 soles. ¿Qué le dirías?
:::opciones
- 920 es la diferencia entre personas, no el error :: Correcto. El error del promedio es 20 veces menor: 920/√400 = 46 soles.
- Tiene razón, y por eso la encuesta no sirve :: Confunde a las personas con el promedio de 400 personas.
- El error es 920/400 = 2.3 soles :: Se divide entre la raíz de n, no entre n.
:::
:::pista
¿Es la varianza 2 o la 4?
:::
:::solución
920 es $s$. El error estándar es $920/\sqrt{400}=46$ soles.
:::
### Constante que minimiza el error
Demuestra que $E[(X-c)^2]$ es mínima cuando $c=E(X)$, sin derivar.
:::pista
Suma y resta $\mu$ dentro del paréntesis: $X-c=(X-\mu)+(\mu-c)$.
:::
:::solución
$$\begin{aligned}E\bigl[(X-c)^2\bigr]&=E\bigl[(X-\mu)^2\bigr]\\[4pt]&\quad+2(\mu-c)E(X-\mu)+(\mu-c)^2\\[6pt]&=V(X)+(\mu-c)^2\end{aligned}$$
El término del medio es cero porque $E(X-\mu)=0$. Lo que queda es más chico cuando $c=\mu$, y ahí vale $V(X)$. La misma cuenta, con $c$ como estimador fijo, es el error cuadrático medio: varianza más sesgo al cuadrado.
:::
### Varianza máxima de una proporción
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
- **La notación cambia de un libro a otro.** Algunos escriben $\sigma^2$ donde Lohr escribe $S^2$. Mira siempre si divide entre $N$ o entre $N-1$.
- **Las varianzas no siempre se suman.** Si las dos cosas suben juntas, hay que contar también eso, la [[covarianza|covarianza]].

:::anota
$$V(X+Y)=V(X)+V(Y)+\n{1}{2\operatorname{Cov}(X,Y)}$$
1 abajo | lo que se olvida: si suben juntas, suma más
:::

## En R
```r
y <- c(9, 11, 12, 14, 19)
var(y)                # 14.5, divide entre n - 1
sd(y)                 # 3.807887
var(y) / length(y)    # 2.9, la estimada del promedio
```

## Para el informe
:::anota
"Media 13.0, {1:desviación estándar 3.8} (n = 5); {2:error estándar de la media 1.7}."
1 arriba | cuánto se diferencian los trabajadores
2 abajo | cuánto puede moverse el promedio
:::

Escribe siempre cuál de las dos estás dando.

## De vuelta a Lohr
- @lohr(2.2) y @lohr(2.3): $S^2$, $s^2$ y la varianza de un estimador.
- @lohr(A.2): la varianza de una variable aleatoria y sus propiedades.

## Explícalo sin mirar
1. Cuáles de las cuatro varianzas cambian con el sorteo y cuáles no.
1. Por qué mover los datos no cambia la varianza y estirarlos sí.
1. Por qué la varianza de una indicadora es $p(1-p)$.
1. Por qué al entrevistar a más gente baja $V(\bar y)$ y no $S^2$.
:::modelo Por qué al entrevistar a más gente baja $V(\bar{y})$ y no $S^2$.
$S^2$ describe cuánto se distinguen los hogares de la población. Existe antes del sorteo y no cambia con la muestra. $V(\bar{y})$ describe cuánto cambia el promedio de una muestra a otra. Con más hogares por muestra, los valores altos y bajos se compensan mejor y ese promedio cambia menos.
- $S^2$ habla de hogares y $V(\bar{y})$, de promedios.
- $S^2$ no depende de $n$.
- En $V(\bar{y})$, $S^2$ se divide entre $n$.
falta | Confundir $S^2$ con $s^2$. La segunda sale de la muestra y sí cambia, aunque no tiende a bajar.
:::
