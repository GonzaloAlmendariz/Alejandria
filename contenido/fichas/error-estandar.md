---
en: standard error
simbolos: [SE, EE, "SE(ȳ)", "σ/√n"]
alias: [error típico, error estándar de la media, desviación estándar del estimador, error muestral, error de muestreo, distribución muestral, sampling distribution, varianza de la media, error estándar de un porcentaje, error estándar de una proporción, sampling error]
preguntas: ["¿Cuánto se puede equivocar mi promedio?", "¿Qué tan preciso es mi resultado?", "¿Qué tan confiable es el promedio de mi encuesta?"]
respuesta: Es cuánto suele alejarse el promedio de tu muestra del promedio de todos.
formula: |
  $$\n{1}{\operatorname{SE}(\bar y)}=\sqrt{\Bigl(\n{2}{1-\frac nN}\Bigr)\frac{{\n{3}{s^2}}}{\n{4}{n}}}$$
  1 arriba | cuánto suele fallar tu promedio
  2 abajo | la parte que no entrevistaste
  3 arriba | qué tan distintos son los hogares
  4 abajo | a cuántos entrevistaste
  lee | divide la varianza de la muestra entre los entrevistados, multiplica por la parte que faltó entrevistar y saca la raíz.
figura: ciudad-error
calculadora: error-estandar
ejercicios: [c01-esperanza-01, c01-ee-03]
apuesta:
  p: "En esta ciudad de 900 hogares pasas de entrevistar a 100 a entrevistar a 400. ¿Qué le pasa al error estándar?"
  o: [Baja a menos de la mitad, Baja justo a la mitad, Baja a un cuarto]
  x: "Va de 0.85 a 0.34. El cuádruple de entrevistas ya lo reduce a la mitad y, además, entrevistaste a casi la mitad de la ciudad, así que queda menos al azar. En una ciudad enorme bajaría justo a la mitad."
confunde:
  - [varianzas, "**\"Con un error estándar de 0.85, los hogares se diferencian en unos 0.85 soles.\"** Es falso. Eso lo mide la desviación estándar, que en La Ciudad es de 9.02. El error estándar mide cuánto se diferencian los promedios de distintas muestras."]
  - [cuanta-gente, "El margen de error es unas dos veces el error estándar, con 95 % de confianza."]
---
## Notación
Dos marcas se repiten en toda la ficha:
:::anota
$$\n{1}{\operatorname{SE}}(\n{2}{\bar y})=\sqrt{\n{3}{\widehat V}(\bar y)}$$
1 arriba | error estándar, por sus siglas en inglés
2 abajo | la raya quiere decir promedio
3 arriba | el sombrero: calculado con tus datos
:::

En general, $N$ y $S^2$ son de la población; $n$ y $s^2$, de tu muestra. La última columna usa el pueblo de cuatro casas del capítulo, con gastos de 2, 4, 6 y 8 soles.
- $\mathcal U$ | **La población.** El conjunto de todas las unidades, numeradas de 1 a $N$. | $\{A,B,C,D\}$
- $N$ | **Tamaño de la población.** | $4$
- $y_i$ | **El valor de la unidad $i$.** Es un número fijo: esa casa gasta eso, la sorteen o no. | $y_A=2,\; y_D=8$
- $\mathcal S$ | **La muestra.** El conjunto de unidades que salieron. Es lo único que decide el azar. | por ejemplo $\{A,D\}$
- $n$ | **Tamaño de la muestra.** | $2$
- $\bar y_{\mathcal U}$ | **La media de la población,** lo que quieres saber. $$\bar y_{\mathcal U}=\frac1N\sum_{i=1}^{N}y_i$$ | $5$
- $S^2$ | **La varianza de la población.** Su raíz, $S$, es la desviación estándar. $$S^2=\frac{1}{N-1}\sum_{i=1}^{N}(y_i-\bar y_{\mathcal U})^2$$ | $\dfrac{9+1+1+9}{3}=\dfrac{20}{3}$
- $\bar y$ | **La media de la muestra,** lo que calculas. Suma solo las unidades que están en $\mathcal S$. $$\bar y=\frac1n\sum_{i\in\mathcal S}y_i$$ | con $\{A,D\}$: $5$
- $s^2$ | **La varianza de la muestra.** Reemplaza a $S^2$ cuando solo tienes tus datos. $$s^2=\frac{1}{n-1}\sum_{i\in\mathcal S}(y_i-\bar y)^2$$ | con $\{A,D\}$: $18$
- $Z_i$ | **La indicadora de inclusión.** Vale 1 si la unidad $i$ salió en la muestra y 0 si no salió. $$Z_i=\begin{cases}1&\text{si } i\in\mathcal S\\[2pt]0&\text{si no}\end{cases}$$ | con $\{A,D\}$: $Z_A=1,$ $Z_B=0,$ $Z_C=0,$ $Z_D=1$
- $E,\;V$ $\operatorname{Cov}$ | **Esperanza, varianza y covarianza.** Aquí siempre se toman sobre todas las muestras posibles, no sobre los hogares. | sobre las 6 parejas
- $\widehat V(\bar y)$ | **La varianza estimada de la media.** Usa $s^2$ en lugar de $S^2$. | con $\{A,D\}$: $4.5$

### Símbolos de fichas anteriores
- $A,\;B,\;C,\;D$ | **Las cuatro casas.** Gastan 2, 4, 6 y 8. |

Los símbolos son los de la lista de Lohr (3.ª edición). Hay dos eses distintas: $\mathcal S$ es un conjunto de unidades y $S$ es una desviación estándar.

## Figura indicadoras | Indicadoras de cada muestra
Elige una muestra. Las casas que salen se ponen negras y su $Z$ pasa a 1. Los gastos no cambian nunca: solo cambian los ceros y los unos.

## Figura recorrido-promedio | Del hogar al promedio
Un promedio varía menos que un hogar. Aquí se ve por qué la fórmula divide entre la raíz de $n$.

## Definición y supuestos
**Muestra aleatoria simple.** Se eligen $n$ unidades distintas de las $N$, de modo que cada conjunto posible de $n$ unidades tenga la misma probabilidad de salir:

:::anota
$$\n{1}{P(\mathcal S)}=\frac{1}{\n{2}{\binom Nn}}$$
1 arriba | la probabilidad de que salga justo ese grupo
2 abajo | cuántos grupos distintos hay
:::

No basta con que cada unidad tenga la misma probabilidad. Si sorteas manzanas enteras del mismo tamaño, cada hogar entra con igual probabilidad, pero la mayoría de los conjuntos de $n$ hogares no puede salir nunca.

La demostración usa tres supuestos:

1. Los $y_i$ son números fijos. Lo aleatorio es quién sale.
1. El sorteo es sin reemplazo y $n$ está decidido desde antes.
1. Todos los sorteados responden y su dato es correcto.

No hace falta que los datos tengan forma de campana. Tampoco que las extracciones sean independientes, y de hecho no lo son: si sale una casa, las demás tienen menos lugar.

:::nota Lectura de $\binom Nn$
Se lee "N sobre n" y no es una división. Es cuántos conjuntos de $n$ se pueden formar con $N$: [[contar-muestras|número de muestras posibles]].
:::

:::casas 
$$\binom42=6,\quad P(\mathcal S)=\tfrac16$$
:::

## Teorema
En una muestra aleatoria simple de $n$ unidades tomada de una población de $N$:

### a. Media insesgada
:::anota
$$\n{1}{E(\bar y)}=\n{2}{\bar y_{\mathcal U}}$$
1 arriba | el promedio de todas las muestras posibles
2 abajo | el de todas las casas
:::

### b. Varianza de la media
:::anota
$$V(\bar y)=\Bigl(\n{1}{1-\frac nN}\Bigr)\n{2}{\frac{S^2}{n}}$$
1 arriba | la parte que no visitaste
2 abajo | la variedad de las casas, repartida entre las visitadas
:::

### c. Varianza muestral insesgada, si $n\ge2$
:::anota
$$E(\n{1}{s^2})=\n{2}{S^2}$$
1 arriba | la de tu muestra: a veces de más, a veces de menos
2 abajo | la de todas, que es donde cae en promedio
:::

### Estimador para una encuesta
Es una consecuencia de (b) y (c). Como no conoces $S^2$, pones $s^2$ en su lugar, y el estimador de la varianza también es insesgado:

:::anota
$$\n{1}{\widehat V(\bar y)}=\Bigl(1-\frac nN\Bigr)\frac{{\n{2}{s^2}}}{n}$$
1 arriba | el sombrero: es una estimación
2 abajo | minúscula: la de tus datos, porque la otra no la conoces
:::

Su raíz es el **error estándar** que se informa. La raíz lo devuelve a soles, que es en lo que está el promedio.

El factor $1-n/N$ se llama corrección por población finita, <i lang="en">finite population correction</i> o fpc.
:::nota Cálculo en La Ciudad
Son 900 hogares con varianza 81.4. Con $n=100$: $(1-100/900)\times81.4\div100=0.72$, y su raíz es 0.85. Ahí se usa $S^2$ y no $s^2$ porque en esta ciudad inventada conocemos a todos.
:::

:::nota Sesgo de la raíz
Que $\widehat V$ sea insesgado no hace insesgada a su raíz. El SE queda un poco corto en promedio, y con muestras grandes no se nota.
:::

## Demostración
**El plan.** El promedio cambia de una muestra a otra porque cambia quién entra. Por eso $\bar y$ se escribe con las indicadoras: la dificultad pasa a unas variables que solo valen 0 o 1, y los gastos quedan fijos. Se calculan la esperanza, la varianza y la covarianza de esas variables, y con ellas las de $\bar y$.

Al lado de cada paso está la regla que usa, la ficha que la explica y la misma cuenta con las cuatro casas.

:::completa
Queda (c), sobre $s^2$. Falta el último cálculo: en promedio, ¿cuánto vale $\sum_{i\in\mathcal S}(y_i-\bar y)^2$?
- $(n-1)S^2$ :: Las distancias se miden desde el promedio de la propia muestra, y eso acorta la suma en un $S^2$. El paso 9 lo demuestra.
- $nS^2$ :: Es casi lo que sale al medir desde el promedio de la población. Desde el de la muestra, la suma es menor. El paso 9 dice cuánto.
- $(N-1)S^2$ :: Esa es la suma de toda la población, por la definición de $S^2$. Aquí solo entran las casas sorteadas. El paso 9 lo calcula.
:::

### 1. Media con indicadoras
:::anota
$$\bar y=\frac1n\n{1}{\sum_{i\in\mathcal S}}y_i=\frac1n\n{2}{\sum_{i=1}^{N}}{\n{3}{Z_i}}\,y_i$$
1 arriba | solo las que salieron
2 abajo | todas, hayan salido o no
3 arriba | 1 si salió, 0 si no: borra a las demás
:::

Ahora lo aleatorio está en $Z_i$, y cada $y_i$ es una constante.

:::usa sorteado
Qué es fijo y qué es aleatorio.
:::

:::casas 
Con $\{A,D\}$:

$$\tfrac12(2+8)=5$$
:::

### 2. Esperanza de una indicadora
$Z_i$ vale 1 cuando la unidad $i$ sale. Los conjuntos que contienen a $i$ se arman eligiendo las otras $n-1$ unidades entre las $N-1$ restantes:

:::anota
$$\n{1}{E(Z_i)}=P(Z_i=1)=\frac{{\n{2}{\binom{N-1}{n-1}}}}{\n{3}{\binom Nn}}=\frac nN$$
1 arriba | el promedio de una etiqueta de 0 y 1
2 arriba | las muestras donde está esta casa
3 abajo | todas las muestras
:::

:::usa esperanza b
La esperanza de una variable que vale 0 o 1 es la probabilidad de que valga 1.
:::

:::casas 
La casa A está en 3 de las 6 parejas.

$$E(Z_A)=\tfrac36=\tfrac24$$
:::

### 3. Media insesgada
:::anota
$$\begin{aligned}E(\bar y)&=\frac1n\sum_{i=1}^{N}{\n{1}{E(Z_i)\,y_i}}\\[16pt]&=\frac1n\sum_{i=1}^{N}{\n{2}{\frac nN}}\,y_i\\[16pt]&=\n{3}{\frac1N}\sum_{i=1}^{N}y_i=\bar y_{\mathcal U}\end{aligned}$$
1 derecha | la $y_i$ no es azar: sale de la $E$
2 derecha | lo del paso 2
3 derecha | las $n$ se fueron: es el promedio de todas
:::

**Queda probado (a).**

:::usa esperanza a
La esperanza de una suma es la suma de las esperanzas, sean o no independientes.

$$E(aX+bY)=aE(X)+bE(Y)$$
:::

:::casas 
$$\tfrac12\cdot\tfrac12(2+4+6+8)=5$$
:::

### 4. Varianza de una indicadora
Como $0^2=0$ y $1^2=1$, elevar al cuadrado no cambia nada: $Z_i^2=Z_i$. Entonces:

:::anota
$$\begin{aligned}V(Z_i)&=\n{1}{E(Z_i^2)}-[E(Z_i)]^2\\[16pt]&=\frac nN-\n{2}{\Bigl(\frac nN\Bigr)^2}\\[16pt]&=\n{3}{\frac nN\Bigl(1-\frac nN\Bigr)}\end{aligned}$$
1 derecha | igual a $E(Z_i)$: elevar no cambia un 0 ni un 1
2 derecha | la misma probabilidad, al cuadrado
3 derecha | salir, por no salir
:::

:::usa varianzas a
$$V(X)=E(X^2)-[E(X)]^2$$
:::

:::casas 
$$V(Z_A)=\tfrac12\cdot\tfrac12=\tfrac14$$
:::

### 5. Covarianza entre dos indicadoras
Toma dos unidades distintas, $i\ne j$. El producto $Z_iZ_j$ vale 1 solo si salen las dos:

:::anota
$$E(Z_iZ_j)=\n{1}{\frac nN}\cdot\n{2}{\frac{n-1}{N-1}}$$
1 arriba | sale la primera
2 abajo | sale la otra: queda un lugar menos y una casa menos
:::

Se resta el producto de las esperanzas y se ordena:

:::anota
$$\begin{aligned}\operatorname{Cov}(Z_i,Z_j)&=\frac nN\cdot\frac{n-1}{N-1}-\n{1}{\Bigl(\frac nN\Bigr)^2}\\[16pt]&=\frac nN\cdot\frac{{\n{2}{N(n-1)-n(N-1)}}}{N(N-1)}\\[16pt]&=\frac nN\cdot\frac{{\n{3}{-(N-n)}}}{N(N-1)}\\[16pt]&=\n{4}{-\frac1{N-1}}\cdot\frac nN\Bigl(1-\frac nN\Bigr)\end{aligned}$$
1 derecha | lo que saldría si no se influyeran
2 derecha | las dos fracciones, con el mismo denominador
3 derecha | $Nn$ se cancela con $nN$
4 derecha | negativa: si una sale, la otra tiene menos lugar
:::

Por eso, en el paso que sigue, las parejas entran restando.

:::usa covarianza a
$$\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)$$
:::

:::casas 
A y B salen juntas en 1 de las 6 parejas.

$$\tfrac16-\tfrac12\cdot\tfrac12=-\tfrac1{12}$$

Con la fórmula:

$$-\tfrac13\cdot\tfrac12\cdot\tfrac12=-\tfrac1{12}$$
:::

### 6. Varianza de la suma
Como los $Z_i$ no son independientes, hay que contar también las parejas:

:::anota
$$\begin{aligned}V(\bar y)&=\n{1}{\frac1{n^2}}\,V\Bigl(\sum_{i=1}^{N}Z_iy_i\Bigr)\\[16pt]&=\frac1{n^2}\Bigl[\,\sum_{i=1}^{N}{\n{2}{y_i^2\,V(Z_i)}}\\[16pt]&\qquad+\sum_{i=1}^{N}\sum_{j\ne i}{\n{3}{y_iy_j\operatorname{Cov}(Z_i,Z_j)}}\Bigr]\end{aligned}$$
1 derecha | dividir entre $n$ sale al cuadrado
2 derecha | cada casa por su cuenta
3 derecha | cada pareja, en los dos órdenes
:::

Se ponen los resultados de los pasos 4 y 5 y se saca el factor común:

:::anota
$$\begin{aligned}V(\bar y)&=\frac1{n^2}\cdot\n{1}{\frac nN\Bigl(1-\frac nN\Bigr)}\\[16pt]&\quad\times\Bigl[\,\sum_{i=1}^{N}y_i^2\n{2}{-\frac1{N-1}}\sum_{i=1}^{N}\sum_{j\ne i}y_iy_j\Bigr]\end{aligned}$$
1 derecha | estaba en la varianza y en la covarianza
2 derecha | lo que sobró de la covarianza
:::

:::usa covarianza b
La varianza de una suma lleva las varianzas y todas las covarianzas.

$$\begin{aligned}V(aX+bY)&=a^2V(X)+b^2V(Y)\\[6pt]&\quad+2ab\operatorname{Cov}(X,Y)\end{aligned}$$

La doble suma cuenta cada pareja dos veces, una por cada orden. Es el 2 de esta regla.
:::

:::casas 
Suma de cuadrados: $120$.

Suma de productos de parejas: $280$.

$$120-\tfrac13\cdot280=\tfrac{80}3$$
:::

### 7. Aparición de $S^2$ en el corchete
La suma de todos los productos de parejas es el cuadrado de la suma, menos los cuadrados:

:::anota
$$\begin{aligned}\sum_{i=1}^{N}\sum_{j\ne i}y_iy_j&=\n{1}{\Bigl(\sum_{i=1}^{N}y_i\Bigr)^2}-\sum_{i=1}^{N}y_i^2\\[16pt]&=\n{2}{N^2\bar y_{\mathcal U}^2}-\sum_{i=1}^{N}y_i^2\end{aligned}$$
1 derecha | todas con todas
2 derecha | el total es $N$ veces el promedio
:::

Al ponerla en el corchete y juntar las sumas de cuadrados:

:::anota
$$\begin{aligned}[\;\cdots]&=\frac{1}{N-1}\Bigl[\n{1}{N\sum_{i=1}^{N}y_i^2}-N^2\bar y_{\mathcal U}^2\Bigr]\\[16pt]&=\n{2}{\frac{N}{N-1}}\Bigl[\,\sum_{i=1}^{N}y_i^2-N\bar y_{\mathcal U}^2\Bigr]\\[16pt]&=N\,\n{3}{S^2}\end{aligned}$$
1 derecha | había una entera y otra dividida entre $N-1$
2 derecha | sale una $N$ de los dos términos
3 derecha | el corchete, entre $N-1$, es la varianza
:::

:::usa varianzas ficha
La otra forma de escribir $S^2$, que sale al abrir el cuadrado de su definición:

$$(N-1)S^2=\sum_{i=1}^{N}y_i^2-N\bar y_{\mathcal U}^2$$
:::

:::casas 
$$N S^2=4\cdot\tfrac{20}3=\tfrac{80}3$$

Es el mismo número del paso 6.
:::

### 8. Simplificación
:::anota
$$\begin{aligned}V(\bar y)&=\frac1{n^2}\cdot\frac nN\Bigl(1-\frac nN\Bigr)\cdot \n{1}{N\,S^2}\\[16pt]&=\Bigl(1-\frac nN\Bigr)\n{2}{\frac{S^2}{n}}\end{aligned}$$
1 derecha | el corchete del paso 7
2 derecha | queda una sola $n$ y ninguna $N$ suelta
:::

**Queda probado (b).**

El factor $1-n/N$ viene de las indicadoras: está en su varianza y en su covarianza. El $N-1$ de la covarianza se fue con el de $S^2$. Por eso conviene definir $S^2$ dividiendo entre $N-1$: la fórmula queda limpia.

:::usa fpc ficha
Solo álgebra.
:::

:::casas 
$$\Bigl(1-\tfrac24\Bigr)\cdot\frac{20/3}{2}=\tfrac53$$
:::

### 9. Varianza muestral insesgada
Las distancias se miden desde $\bar y$. Conviene pasarlas a $\bar y_{\mathcal U}$, que es fija. Al abrir el cuadrado queda:

:::anota
$$\begin{aligned}&\sum_{i\in\mathcal S}(y_i-\bar y)^2\\[16pt]&\quad=\sum_{i\in\mathcal S}{\n{1}{(y_i-\bar y_{\mathcal U})^2}}-\n{2}{n(\bar y-\bar y_{\mathcal U})^2}\end{aligned}$$
1 derecha | ahora se mide desde un punto fijo
2 derecha | lo que se movió tu promedio
:::

Esperanza del primer término, otra vez con indicadoras:

:::anota
$$\begin{aligned}&E\Bigl[\,\sum_{i=1}^{N}{\n{1}{Z_i}}(y_i-\bar y_{\mathcal U})^2\Bigr]\\[16pt]&\quad=\n{2}{\frac nN}\sum_{i=1}^{N}(y_i-\bar y_{\mathcal U})^2\\[16pt]&\quad=\frac nN\n{3}{(N-1)S^2}\end{aligned}$$
1 derecha | lo único al azar
2 derecha | su esperanza, la del paso 2
3 derecha | es $S^2$ antes de dividir
:::

La del segundo es $n$ veces la varianza de $\bar y$, que ya conoces por (a) y (b):

:::anota
$$\begin{aligned}n\,\n{1}{E\bigl[(\bar y-\bar y_{\mathcal U})^2\bigr]}&=n\,V(\bar y)\\[16pt]&=\n{2}{\Bigl(1-\frac nN\Bigr)S^2}\end{aligned}$$
1 derecha | esto es la varianza del promedio
2 derecha | la fórmula (b), sin la $n$ de abajo
:::

Se restan:

$$\begin{aligned}&\frac{n(N-1)}{N}S^2-\frac{N-n}{N}S^2\\[6pt]&\quad=\frac{nN-n-N+n}{N}S^2\\[6pt]&\quad=(n-1)S^2\end{aligned}$$

Al dividir entre $n-1$ queda $E(s^2)=S^2$. **Queda probado (c).** Si dividieras entre $n$, en promedio saldría corta, por un factor $(n-1)/n$.

:::usa n-1 c
Los resultados (a) y (b).
:::

:::casas 
Primer término:

$$\tfrac24\cdot3\cdot\tfrac{20}3=10$$

Segundo:

$$2\cdot\tfrac53=\tfrac{10}3$$

La resta, entre $n-1=1$:

$$10-\tfrac{10}3=\tfrac{20}3=S^2$$
:::

## Comprobarlo a mano
Un teorema sobre todas las muestras se puede revisar haciendo todas las muestras. En el pueblo de cuatro casas son seis. Tapa la última fila, calcúlala tú y compara.


| Muestra | $\bar y$ | $(\bar y-\bar y_{\mathcal U})^2$ | $s^2$ | $\widehat V(\bar y)$ |
|:--|--:|--:|--:|--:|
| A y B | 3 | 4 | 2 | 0.5 |
| A y C | 4 | 1 | 8 | 2 |
| A y D | 5 | 0 | 18 | 4.5 |
| B y C | 5 | 0 | 2 | 0.5 |
| B y D | 6 | 1 | 8 | 2 |
| C y D | 7 | 4 | 2 | 0.5 |
| **Promedio** | 5 | $\tfrac53$ | $\tfrac{20}3$ | $\tfrac53$ |


- El promedio de las $\bar y$ es 5, igual a $\bar y_{\mathcal U}$. Es (a).
- El promedio de $(\bar y-\bar y_{\mathcal U})^2$ es la varianza $V(\bar y)$, y da $5/3$, lo que decía la fórmula. Es (b).
- El promedio de las $s^2$ es $20/3$, igual a $S^2$. Es (c).
- La última columna promedia $5/3$, aunque va de 0.5 a 4.5. Con dos casas, cada estimación de la varianza cambia mucho de una muestra a otra, aunque sea insesgada.

## Un ejemplo resuelto
Una universidad ficticia tiene 1200 estudiantes. Sorteas 150 y les preguntas cuántas horas estudian a la semana. El promedio sale 14.2 y la varianza de la muestra, 36. ¿Cuál es el error estándar y el intervalo al 95 %?

**Primero, los símbolos.** $N=1200$, $n=150$, $\bar y=14.2$, $s^2=36$. No tienes $S^2$, así que usas $\widehat V$.

**La corrección.**

:::anota
$$1-\frac nN=1-\n{1}{\frac{150}{1200}}=\n{2}{0.875}$$
1 arriba | la parte que entrevistaste
2 abajo | la parte de donde viene la duda
:::

**La varianza estimada y su raíz.**

:::anota
$$\begin{aligned}\widehat V(\bar y)&=0.875\cdot\n{1}{\frac{36}{150}}=0.21\\[4pt]\operatorname{SE}(\bar y)&=\sqrt{0.21}\approx\n{2}{0.458}\end{aligned}$$
1 derecha | la varianza, entre los que entrevistaste
2 derecha | en horas, como el promedio
:::

**El intervalo.**

:::anota
$$\n{1}{14.2}\pm\n{2}{1.96\cdot0.458}\;\approx\;\n{3}{(13.3,\;15.1)}$$
1 arriba | lo que encontraste
2 abajo | casi una hora a cada lado
3 arriba | el intervalo
:::

:::nota Justificación de cada línea
La varianza estimada viene de (b) y (c). El 1.96 no: supone que la montaña de promedios ya parece una campana, y eso es el [[limite-central|teorema central del límite]].
:::

:::nota Cálculo sin la corrección
El SE saldría 0.49 en vez de 0.46. Con 150 de 1200 se nota poco. Con 600 de 1200 saldría 1.4 veces más grande de lo debido.
:::

:::repite
- Población | 1200 | 1000 | 2000 | 1500
- Muestra | 150 | 100 | 400 | 300
- Varianza de la muestra | 36 | 25 | 64 | 81
- Parte sin entrevistar :: 1 menos la muestra entre la población | 0.875 | 0.9 | 0.8 | [0.8]
- Varianza del promedio :: la varianza entre la muestra, por la parte sin entrevistar | 0.21 | 0.225 | 0.128 | [0.216]
- Error estándar :: la raíz de la varianza del promedio | 0.458 | 0.474 | [0.358] | [0.465]
- Margen al 95 % :: 1.96 por el error estándar | 0.90 | [0.93] | [0.70] | [0.91]
si Parte sin entrevistar | 0.1250 | 0.1000 | 0.20 | 0.20 | Esa es la parte entrevistada. Va la que falta.
si Varianza del promedio | 0.24 | 0.250 | 0.1600 | 0.270 | Falta multiplicar por la parte sin entrevistar.
si Margen al 95 % | 1.80 | 1.86 | 1.40 | 1.82 | Ese es el ancho de todo el intervalo. El margen es la mitad.
:::

## Problemas
Van de menos a más, sin figura. Hazlos en papel antes de abrir la solución.

### Covarianza con cinco unidades
Una población de $N=5$ y una muestra de $n=2$. Para dos unidades distintas:

$$\begin{aligned}\operatorname{Cov}(Z_i,Z_j)&=E(Z_iZ_j)-E(Z_i)E(Z_j)\\[6pt]&=\;\underline{\phantom{MMMM}}\;-\frac25\cdot\frac25\end{aligned}$$

Completa el espacio y da la covarianza.

:::respuesta -0.06
Sí, −0.06. El espacio era 2/5 por 1/4, que es 1/10.
:::

:::si 0.06
El número es ese, pero revisa el signo: ¿1/10 es más o menos que 4/25?
:::

:::si 0
Saldría cero si fueran independientes. Aquí, cuando una sale, a la otra le queda un solo lugar.
:::

:::si 0.1
Eso es lo que va en el espacio. Falta restar 4/25.
:::

:::si 0.24
Esa es la varianza de una indicadora, no la covarianza.
:::

:::pista
Si la primera ya salió, ¿cuántos lugares quedan y entre cuántas unidades?
:::

:::solución
:::anota
$$E(Z_iZ_j)=\n{1}{\frac25}\cdot\n{2}{\frac14}=\frac1{10}$$
1 arriba | sale la primera: 2 lugares para 5
2 abajo | sale la otra: 1 lugar para 4
:::

$$\operatorname{Cov}(Z_i,Z_j)=\frac1{10}-\frac4{25}=-\frac3{50}=-0.06$$

Con la fórmula del paso 5: $-\tfrac14\cdot\tfrac25\cdot\tfrac35=-\tfrac{6}{100}$.
:::

### Varianza con cinco hogares
Cinco hogares tienen 1, 3, 3, 5 y 8 personas. Vas a sortear dos. Calcula $S^2$ y luego $V(\bar y)$ con la fórmula. Después haz la lista de las diez muestras y comprueba que da lo mismo.

:::respuesta 2.1
Sí, 2.1. Ahora haz las diez muestras.
:::

:::si 3.5 finita
Te falta la corrección 1 − 2/5.
:::

:::si 1.68 n-menos-1
Dividiste entre N al calcular S². Aquí va N − 1.
:::

:::si 2.8
Falta la corrección, y S² se divide entre N − 1.
:::

:::si 7
Eso es S². Falta pasar a la varianza de la media.
:::

:::si 1.45 sin-raiz
Esa es la raíz. Se pedía la varianza.
:::

:::pista
La media es 4. Suma los cinco cuadrados de las distancias y divide entre $N-1$.
:::

:::solución
:::anota
$$S^2=\frac{{\n{1}{9+1+1+1+16}}}{\n{2}{4}}=7$$
1 arriba | de cada hogar a 4, al cuadrado
2 abajo | cinco hogares menos uno
:::

:::anota
$$V(\bar y)=\Bigl(\n{1}{1-\frac25}\Bigr)\n{2}{\frac72}=2.1$$
1 arriba | tres de cada cinco no se visitan
2 abajo | la varianza, entre los dos que sorteas
:::

Las diez medias son 2, 2, 3, 3, 4, 4, 4.5, 5.5, 5.5 y 6.5. Su promedio es 4. Los cuadrados de sus distancias a 4 suman 21, y $21/10=2.1$.
:::

### Error estándar de un alquiler
En un distrito de 800 viviendas sorteas 50. El alquiler promedio, en cientos de soles, es 32 y $s^2=180$. Calcula el error estándar y di qué parte de la respuesta cambiaría si el distrito tuviera 80 000 viviendas.

:::respuesta 1.84
Sí, 1.84, en cientos de soles.
:::

:::si 1.9 finita
Olvidaste la corrección. En este distrito cambia poco, pero cambia.
:::

:::si 3.375 sin-raiz
Esa es la varianza estimada. Falta la raíz.
:::

:::si 3.6
Eso es s² entre n. Falta la corrección y la raíz.
:::

:::si 13.42
Esa es la desviación de los alquileres, no la de su promedio.
:::

:::pista
Lo único que depende de $N$ es la corrección.
:::

:::gemelo gemelo-error-estandar
:::
:::solución
:::anota
$$\widehat V(\bar y)=\Bigl(1-\n{1}{\frac{50}{800}}\Bigr)\n{2}{\frac{180}{50}}=3.375$$
1 arriba | con 80 000 viviendas, esto es casi cero
2 abajo | esto no cambia
:::

$$\operatorname{SE}(\bar y)=\sqrt{3.375}\approx1.84$$

Con 80 000 viviendas la corrección es casi 1 y el SE sube apenas a 1.90. El error depende sobre todo de $n$, y casi nada de qué parte de la población entrevistaste.
:::

### Covarianza a partir de una suma constante
La suma $Z_1+Z_2+\cdots+Z_N$ vale siempre $n$. Usa solo eso, y la varianza del paso 4, para llegar a la covarianza del paso 5 sin calcular $E(Z_iZ_j)$.

:::pista
¿Cuánto vale la varianza de una constante? Ahora escríbela como varianza de una suma.
:::

:::solución
Una constante no varía. Hay $N$ varianzas y $N(N-1)$ covarianzas, y por simetría todas las covarianzas son iguales:

$$\begin{aligned}0&=V\Bigl(\sum_{i=1}^{N}Z_i\Bigr)\\[6pt]&=N\,V(Z_i)+N(N-1)\operatorname{Cov}(Z_i,Z_j)\end{aligned}$$

Se despeja:

$$\begin{aligned}\operatorname{Cov}(Z_i,Z_j)&=-\frac{V(Z_i)}{N-1}\\[6pt]&=-\frac1{N-1}\cdot\frac nN\Bigl(1-\frac nN\Bigr)\end{aligned}$$
:::

### Varianza de una proporción
Cada $y_i$ vale 1 si la persona responde que sí y 0 si responde que no. La media de la población es entonces una proporción, $p$. Demuestra que:

$$S^2=\frac{N}{N-1}\,p(1-p)$$

y deduce la varianza de la proporción muestral $\hat p$.

:::pista
Usa la otra forma de $S^2$ del paso 7. Con ceros y unos, ¿cuánto es $y_i^2$?
:::

:::solución
Como $y_i^2=y_i$, la suma de los cuadrados es $Np$. Entonces:

:::anota
$$(N-1)S^2=\n{1}{Np}-\n{2}{Np^2}=Np(1-p)$$
1 arriba | sumar unos es contarlos
2 abajo | el promedio es $p$
:::

Al dividir entre $N-1$ sale lo pedido. En el teorema:

$$\begin{aligned}V(\hat p)&=\Bigl(1-\frac nN\Bigr)\frac1n\cdot\frac{N}{N-1}\,p(1-p)\\[6pt]&=\frac{N-n}{N-1}\cdot\frac{p(1-p)}{n}\end{aligned}$$

Si $N$ es enorme queda $p(1-p)/n$, la fórmula de las fichas técnicas.
:::

### Reto: covarianza entre dos medias
En la misma muestra mides dos cosas por hogar, $x_i$ e $y_i$. Demuestra que:

$$\operatorname{Cov}(\bar x,\bar y)=\Bigl(1-\frac nN\Bigr)\frac{S_{xy}}{n}$$

$$S_{xy}=\frac1{N-1}\sum_{i=1}^{N}(x_i-\bar x_{\mathcal U})(y_i-\bar y_{\mathcal U})$$

:::pista
Puedes repetir los pasos 6 a 8 con $x_iy_j$. O define $u_i=x_i+y_i$ y aplica a $u$ el teorema que ya probaste.
:::

:::solución
El camino corto: sea $u_i=x_i+y_i$, así que $\bar u=\bar x+\bar y$. Al abrir el cuadrado en la definición de varianza:

$$S_u^2=S_x^2+S_y^2+2S_{xy}$$

Por el teorema:

$$V(\bar u)=\Bigl(1-\frac nN\Bigr)\frac{S_x^2+S_y^2+2S_{xy}}{n}$$

Por la regla de la suma:

$$V(\bar u)=V(\bar x)+V(\bar y)+2\operatorname{Cov}(\bar x,\bar y)$$

Se igualan. $V(\bar x)$ y $V(\bar y)$ se cancelan con sus partes, y lo que queda es lo pedido. Este resultado es la base para estudiar una razón, como el gasto por persona.
:::

## Cuándo no vale
- **Si sorteaste manzanas, aulas o escuelas enteras.** Los vecinos se parecen y el error real es mayor. Ahí entra el [[deff|efecto de diseño]].
- **Si los pesos son distintos.** La fórmula cambia: ve [[desiguales|efecto de los pesos desiguales]].
- **Si nadie sorteó.** En un panel de voluntarios la cuenta se puede hacer, pero no indica qué tan lejos estás del valor real.
- **Si muchos no contestaron.** El error estándar no ve ese sesgo: solo mide el azar del sorteo.
- **Con muestras muy chicas,** el error estándar se calcula igual, pero el 1.96 del intervalo se queda corto. Ve [[t-no-z|distribución t]].

## En R
```r
y <- c(12, 9, 15, 20, 14)   # tus datos
N <- 1200                   # tamaño de la población
n <- length(y)

ee <- sqrt((1 - n / N) * var(y) / n)
ee   # 1.8128
```

El mismo resultado con `survey`, que ya sabe de diseños más complicados:

```r
library(survey)
d <- svydesign(ids = ~1, fpc = ~N, data = data.frame(y, N))
svymean(~y, d)
```

:::salida R 4.3.3 y survey 4.2.1
  {2:mean}     {3:SE}
{1:y}   {2:14} {3:1.8128}
1 abajo | la variable que pediste
2 arriba | el promedio de los cinco
3 abajo | el error estándar: cuánto cambiaría con otra muestra
:::

La salida no trae el intervalo. Se pide con `confint(svymean(~y, d), df = degf(d))`, que da de 8.97 a 19.03.

## Para el informe
:::anota
"Los estudiantes dedican al estudio 14.2 horas a la semana en promedio, con un {1:error estándar de 0.46} ({2:muestra aleatoria simple de 150 estudiantes entre 1200})."
1 arriba | cuánto puede moverse el promedio
2 abajo | de dónde sale ese error
:::

Di siempre cómo se eligió la muestra. Un error estándar sin su diseño no se puede interpretar.

## De vuelta a Lohr
Con esto puedes abrir el libro. Esta ficha prepara la lectura y no la reemplaza: ahí están los ejemplos con datos reales, los casos que aquí no aparecen y los ejercicios.

- @lohr(2.2) y @lohr(2.3): el marco del muestreo probabilístico y la muestra aleatoria simple.
- @lohr(2.9): la teoría de la aleatorización para este diseño. Lleva asterisco porque pide más probabilidad que el resto del capítulo. Compara su demostración con la tuya.
- @lohr(2.5): los intervalos de confianza.
- @lohr(2.13): los ejercicios del capítulo.

Si algo del paso 2 o del 5 no te salió, pasa antes por @lohr(A.1) y @lohr(A.2).

## Explícalo sin mirar
1. Qué es aleatorio y qué es fijo cuando se escribe $\bar y=\frac1n\sum Z_iy_i$.
1. Por qué (a) no necesita independencia y (b) sí tiene que contar las covarianzas.
1. Por qué dos indicadoras tienen covarianza negativa.
1. De dónde sale el factor $1-n/N$ y cuándo se puede olvidar.
1. Por qué $s^2$ divide entre $n-1$.
1. La diferencia entre $V(\bar y)$, $\widehat V(\bar y)$ y $\operatorname{SE}(\bar y)$.
:::modelo De dónde sale el factor $1 - n/N$ y cuándo se puede olvidar.
Sale de sumar las covarianzas negativas entre las casas sorteadas. Si se entrevista a todas, $n = N$, el factor vale cero y no queda error de muestreo. Si la muestra es una parte pequeña de la población, casi no cambia nada: con el 5 %, el error estándar baja 2.5 %.
- Viene de sortear sin reemplazo.
- Con $n = N$ vale cero.
- Importa la parte entrevistada, no el tamaño de la población.
falta | Aplicarlo a un registro completo que se usa para hablar de otros años o de otros lugares.
:::
