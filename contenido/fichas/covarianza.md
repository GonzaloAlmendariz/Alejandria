---
en: covariance
simbolos: ["Cov(X,Y)", Cov, "S_xy", "ρ", r]
alias: [correlación, coeficiente de correlación, coeficiente de Pearson, correlation, varianza de una suma, variables que se mueven juntas]
preguntas: ["¿Dos cosas suben y bajan juntas?", "¿Qué pasa con la varianza cuando sumo dos variables?"]
respuesta: Mide si dos variables se mueven juntas. Es positiva si suben a la vez, negativa si una sube cuando la otra baja.
formula: |
  $$\begin{aligned}&\operatorname{Cov}(X,Y)\\[6pt]&\quad=\n{1}{E}\bigl[(\n{2}{X-E(X)})(\n{3}{Y-E(Y)})\bigr]\end{aligned}$$
  1 abajo | el promedio de los productos
  2 arriba | cuánto se aleja $X$ de su centro
  3 abajo | cuánto se aleja $Y$ del suyo
  lee | multiplica lo que se aleja $X$ de su centro por lo que se aleja $Y$ del suyo, y promedia.
figura: nube
calculadora: covarianza
apuesta:
  p: "El ingreso y el gasto de los hogares suben juntos. ¿Qué varía más de un hogar a otro?"
  o: [La suma de ingreso y gasto, La diferencia entre ingreso y gasto, Varían lo mismo]
  x: "Al sumar, las distancias al promedio se refuerzan. Al restar, se cancelan en parte. La diferencia entre las dos varianzas es cuatro veces la covarianza."
confunde:
  - [independencia, "**\"Si la covarianza es cero, las variables no tienen relación.\"** Es falso. No tienen relación en línea recta, y aun así una puede depender por completo de la otra. En el otro sentido sí vale: si son independientes, la covarianza es cero."]
  - [varianzas, "La varianza es la covarianza de una variable consigo misma."]
---
## Notación
:::anota
$$\operatorname{Cov}(\n{1}{X},\n{2}{Y})=\n{3}{-}\tfrac1{12}$$
1 arriba | una cosa: si sale la casa A
2 abajo | la otra: si sale la casa B
3 arriba | van al revés: si sale una, la otra tiene menos lugar
:::

- $X,\;Y$ | **Dos variables aleatorias** medidas en el mismo sorteo. | $Z_A$ y $Z_B$
- $\operatorname{Cov}(X,Y)$ | **La covarianza.** Sus unidades son las de $X$ por las de $Y$. | $-\tfrac1{12}$
- $S_{xy}$ | **La covarianza en una población,** con dos datos por unidad. $$S_{xy}=\frac1{N-1}\sum_{i=1}^{N}(x_i-\bar x_{\mathcal U})(y_i-\bar y_{\mathcal U})$$ | para una lista
- $\operatorname{Corr}(X,Y)$ | **La correlación,** también $\rho$ o $r$. No tiene unidades y va de −1 a 1. $$\frac{\operatorname{Cov}(X,Y)}{\sqrt{V(X)\,V(Y)}}$$ | $-\tfrac13$
- $\mu_X,\;\mu_Y$ | **Las dos esperanzas.** | $\tfrac12$ y $\tfrac12$
- $\sigma_X,\;\sigma_Y$ | **Las dos desviaciones estándar.** | $\tfrac12$ y $\tfrac12$
- $U,\;W$ | **Las distancias al centro,** $X-\mu_X$ e $Y-\mu_Y$. Solo aparecen en el paso 2. |

### Símbolos de fichas anteriores
- $a,\;b$ | **Constantes** que multiplican a $X$ y a $Y$. |
- $Z_A,\;Z_B$ | **Si salieron la casa A y la casa B:** 1 si sí, 0 si no. |

## Figura recorrido-covarianza | Covarianza con rectángulos
Cada hogar aporta un rectángulo. La fórmula suma sus áreas, resta las que van al revés y divide el resultado.

## Definición y supuestos
Para cada hogar, multiplica la distancia de $X$ a su centro por la de $Y$ al suyo. La covarianza es el promedio de esos productos.
:::anota
$$\n{1}{(+3)\cdot(+2)}=6\qquad\n{2}{(-3)\cdot(-2)}=6\qquad\n{3}{(+3)\cdot(-2)}=-6$$
1 arriba | gana más y gasta más que el promedio
2 abajo | gana menos y gasta menos: también suma
3 arriba | gana más pero gasta menos: resta
:::


En la figura, cada producto es el área de un rectángulo. Azul suma y blanco resta.

Se supone que:
1. $X$ e $Y$ se miden en el mismo resultado: el mismo hogar o el mismo sorteo.
1. Sus varianzas existen. Para la correlación, además, ninguna es cero.

## Teorema
### a. Forma corta
:::anota
$$\begin{aligned}\operatorname{Cov}(X,Y)=\,&\n{1}{E(XY)}\\&-\n{2}{E(X)E(Y)}\end{aligned}$$
1 arriba | primero multiplicas, después promedias
2 abajo | primero promedias, después multiplicas
:::
### b. Varianza de una suma
:::anota
$$\begin{aligned}&\n{1}{V(aX+bY)}=\\[4pt]&\quad a^2V(X)+b^2V(Y)\\[4pt]&\quad+\n{2}{2ab\operatorname{Cov}(X,Y)}\end{aligned}$$
1 arriba | cuánto varía la mezcla de las dos
2 abajo | lo que agrega que se muevan juntas
:::
### c. Límites de la correlación
:::anota
$$\n{1}{-1}\le\operatorname{Corr}(X,Y)\le\n{2}{1}$$
1 arriba | una sube justo cuando la otra baja
2 abajo | suben y bajan a la par, en línea recta
:::

## Demostración
**El plan.** Las tres partes salen de abrir un producto y reconocer lo que queda. En (a) es el de las dos distancias. En (b) es el cuadrado de una suma, y ahí aparece la covarianza. Para (c) se usa que una varianza nunca es negativa: aplicada a la suma y a la resta, deja a la correlación entre −1 y 1.

Llama $\mu_X$ y $\mu_Y$ a las dos esperanzas, y $\sigma_X$ y $\sigma_Y$ a las dos desviaciones estándar.
### 1. Desarrollo del producto
:::anota
$$\begin{aligned}&E\bigl[(X-\mu_X)(Y-\mu_Y)\bigr]\\[16pt]&\quad=E(XY)\\[4pt]&\qquad\n{1}{-\mu_YE(X)-\mu_XE(Y)}\\[4pt]&\qquad+\mu_X\mu_Y\\[16pt]&\quad=E(XY)\n{2}{-\mu_X\mu_Y}\end{aligned}$$
1 derecha | cada uno vale $-\mu_X\mu_Y$
2 derecha | quitas dos y vuelves a poner uno
:::
**Queda probado (a).** Con $Y=X$ aparece la forma corta de la varianza.
:::usa esperanza a
La esperanza es lineal y las constantes salen.
:::
:::casas
$Z_AZ_B$ vale 1 solo en una de las seis parejas:
$$\tfrac16-\tfrac12\cdot\tfrac12=-\tfrac1{12}$$
:::
### 2. Cuadrado de una suma
El centro de $aX+bY$ es $a\mu_X+b\mu_Y$. Llama $U=X-\mu_X$ y $W=Y-\mu_Y$:
:::anota
$$\begin{aligned}V(aX+bY)&=E\bigl[(\n{1}{aU+bW})^2\bigr]\\[16pt]&=a^2E(U^2)+b^2E(W^2)\\[4pt]&\quad+2ab\,\n{2}{E(UW)}\end{aligned}$$
1 derecha | las dos distancias al centro, juntas
2 derecha | la covarianza
:::
Son las dos varianzas y la covarianza. **Queda probado (b).** Con más variables pasa lo mismo: una varianza por cada una y dos covarianzas por cada pareja.
:::anota
$$V\Bigl(\sum_{i}X_i\Bigr)=\n{1}{\sum_iV(X_i)}+\n{2}{\sum_i\sum_{j\ne i}\operatorname{Cov}(X_i,X_j)}$$
1 arriba | una varianza por cada variable
2 abajo | cada pareja, en los dos órdenes
:::
:::usa sumatorias
El cuadrado de una suma lleva los cuadrados y todos los productos cruzados.
:::
:::casas
$Z_A+Z_B$ vale 2, 1, 1, 1, 1 o 0. Su varianza es $\tfrac86-1=\tfrac13$. Con la fórmula:
$$\tfrac14+\tfrac14-\tfrac2{12}=\tfrac13$$
:::
### 3. Varianza no negativa
Aplica (b) con $a=1/\sigma_X$ y $b=\pm1/\sigma_Y$, y llama $\rho$ a la correlación:
:::anota
$$\n{1}{0\le} V\Bigl(\frac X{\sigma_X}\pm\frac Y{\sigma_Y}\Bigr)=\n{2}{1+1}{\n{3}{\pm2\rho}}$$
1 arriba | una varianza no baja de cero
2 abajo | divididas entre su desviación, cada una varía 1
3 arriba | no puede restar más de 2
:::
Con el signo más, $\rho\ge-1$. Con el menos, $\rho\le1$. **Queda probado (c).** Solo se llega a 1 o a −1 cuando esa combinación no varía, es decir, cuando los puntos caen en una recta.
:::usa varianzas ficha
Una varianza es el promedio de unos cuadrados, así que nunca es negativa.
:::
:::casas
$$\operatorname{Corr}(Z_A,Z_B)=\frac{-1/12}{1/4}=-\tfrac13$$
:::

## Un ejemplo resuelto
Cuatro hogares ganan 2, 4, 6 y 8 y gastan 3, 3, 7 y 7, en miles de soles. ¿Cuánto varía lo que les sobra?

**Las distancias.** Las dos medias son 5. Para el ingreso: $-3,-1,1,3$. Para el gasto: $-2,-2,2,2$.
:::anota
$$S_{xy}=\frac{{\n{1}{6}}\n{3}{+2+2+6}}{\n{2}{3}}=\frac{16}3\approx5.33$$
1 arriba | gana 3 menos y gasta 2 menos: 6
2 abajo | cuatro hogares menos uno
3 arriba | los otros tres, igual
:::
**La correlación.** $S_x^2=\tfrac{20}3$ y $S_y^2=\tfrac{16}3$:
:::anota
$$r=\frac{{\n{1}{16/3}}}{\n{2}{\sqrt{\tfrac{20}3\cdot\tfrac{16}3}}}\approx0.894$$
1 arriba | la covarianza
2 abajo | las dos desviaciones, multiplicadas; así se van las unidades
:::
**Lo que sobra,** con $a=1$ y $b=-1$:
:::anota
$$\n{1}{\tfrac{20}3+\tfrac{16}3}-\n{2}{2\cdot\tfrac{16}3}=\tfrac43$$
1 arriba | lo que varían el ingreso y el gasto
2 abajo | lo que se cancela por ir juntos
:::
Se comprueba directo: sobran $-1,1,-1$ y $1$, con varianza $\tfrac43$.
:::nota Uso en comparaciones de antes y después
Ingreso y gasto varían mucho, y lo que sobra varía poco. Por eso comparar a cada persona consigo misma, antes y después, suele ser más preciso que comparar dos grupos.
:::

:::repite
- Casos | 4 | 5 | 6 | 9
- Suma de los productos | 16 | 12 | −18 | 36
- Varianza de $x$ | 6.67 | 10 | 9 | 9
- Varianza de $y$ | 5.33 | 2.5 | 4 | 4
- Covarianza :: la suma entre los casos menos uno | 5.33 | 3 | −3.6 | [4.5]
- Correlación :: la covarianza entre las dos desviaciones estándar | 0.894 | 0.6 | [−0.6] | [0.75]
- Varianza de $x-y$ :: las dos varianzas, menos dos veces la covarianza | 1.33 | [6.5] | [20.2] | [4]
si Covarianza | 4.00 | 2.40 | −3.0 | 4.0 | Dividiste entre los casos. Va uno menos.
si Correlación | 0.1500 | 0.1200 | −0.1000 | 0.1250 | Dividiste entre las varianzas. Van las desviaciones estándar, que son sus raíces.
si Varianza de $x-y$ | 12.00 | 12.50 | 13.0 | 13 | Sumaste las varianzas. Falta quitar dos veces la covarianza.
si Varianza de $x-y$ | 22.67 | 18.50 | 5.80 | 22 | Sumaste la covarianza. Al restar dos variables, se quita.
:::

## Problemas
### Varianza de una resta
$V(X)=9$, $V(Y)=4$ y $\operatorname{Cov}(X,Y)=3$. ¿Cuánto vale $V(X-Y)$?
:::respuesta 7
Correcto: 9 + 4 − 6.
:::
:::si 13 resta
Eso valdría si la covarianza fuera cero.
:::
:::si 5 resta
Las varianzas nunca se restan: b = −1 entra al cuadrado.
:::
:::si 19 resta
Esa es la de la suma. Con la resta, el término del medio cambia de signo.
:::
:::si 10 resta
La covarianza entra dos veces.
:::
:::pista
En (b), $a=1$ y $b=-1$.
:::
:::solución
:::anota
$$9+\n{1}{4}\n{2}{{}-2\cdot3}=7$$
1 arriba | se suma: menos uno al cuadrado es uno
2 abajo | la covarianza entra dos veces y restando
:::
:::
### Cálculo de la correlación
Con los mismos datos, ¿cuánto vale la correlación?
:::respuesta 0.5
Correcto.
:::
:::si 0.0833
Dividiste entre las varianzas. Van sus raíces: 3 y 2.
:::
:::pista
Se divide entre las dos desviaciones estándar.
:::
:::solución
$3/(3\cdot2)=0.5$.
:::
### Una variable y su cuadrado
$X$ vale −1, 0 o 1 con la misma probabilidad, y $Y=X^2$. ¿Qué es cierto?
:::opciones
- La covarianza es cero, aunque Y depende por completo de X :: Correcto. La covarianza solo ve la parte recta de una relación.
- La covarianza es cero, así que son independientes :: Si sabes que X = 0, sabes que Y = 0. No son independientes.
- La covarianza es positiva :: Calcula E(XY) = E(X³): es (−1 + 0 + 1)/3.
:::
:::pista
Usa (a). $XY=X^3$.
:::
:::solución
$E(X)=0$ y $E(X^3)=0$, así que $\operatorname{Cov}=0-0\cdot\tfrac23=0$. La relación existe y es una curva.
:::
### Promedio de diez vecinos
Diez vecinos de una manzana tienen todos varianza $\sigma^2=4$, y cada pareja tiene correlación 0.1. ¿Cuál es la varianza de su promedio?
:::respuesta 0.76
Correcto. Parecerse un poco casi duplica la varianza.
:::
:::si 0.4 vecinos
Eso sería si no se parecieran en nada: σ²/n.
:::
:::si 0.58 resta
Contaste cada pareja una vez. Son 10 × 9 = 90 covarianzas.
:::
:::pista
Hay 10 varianzas y 90 covarianzas, cada una de $0.1\cdot4$. La constante $\tfrac1{10}$ sale al cuadrado.
:::
:::solución
:::anota
$$\frac{{\n{1}{10\cdot4}}+\n{2}{90\cdot0.4}}{\n{3}{100}}=\frac{76}{100}=0.76$$
1 arriba | diez vecinos
2 arriba | 90 parejas, contadas en los dos órdenes
3 abajo | dividir entre 10 sale al cuadrado
:::
En general queda $\frac{\sigma^2}n[1+(n-1)\rho]$. Ese corchete es el [[deff|efecto de diseño]].
:::
### Cambio de unidades
Demuestra que $\operatorname{Cov}(aX+b,\,cY+d)=ac\operatorname{Cov}(X,Y)$ y di qué le pasa a la correlación si pasas de soles a dólares.
:::pista
Al restar el centro, $b$ y $d$ desaparecen.
:::
:::solución
La distancia de $aX+b$ a su centro es $a(X-\mu_X)$, y la otra es $c(Y-\mu_Y)$. La esperanza del producto es $ac\operatorname{Cov}(X,Y)$. Las desviaciones estándar se multiplican por $|a|$ y $|c|$, así que la correlación no cambia si $a$ y $c$ tienen el mismo signo, y solo cambia de signo si no.
:::

## Cuándo no vale
- **Solo mide relaciones rectas.** Una U perfecta puede dar cero.
- **Un punto lejano puede producirla.** En la figura, lleva un hogar a una esquina y mira cómo cambia. Dibuja siempre los datos.
- **No dice qué causa qué.** Eso es tema del capítulo 3: [[contrafactual|contrafactual]].

## En R
```r
x <- c(2, 4, 6, 8)
y <- c(3, 3, 7, 7)
cov(x, y)    # 5.333333, divide entre n - 1
cor(x, y)    # 0.8944272
var(x - y)   # 1.333333
```

## De vuelta a Lohr
- @lohr(A.2): covarianza, correlación y la varianza de una combinación.
- @lohr(4.1): la usa para estudiar una razón, como el gasto por persona.

## Explícalo sin mirar
1. Qué significan los rectángulos azules y los blancos.
1. Por qué restar dos cosas que van juntas da algo que varía poco.
1. Por qué la correlación no puede pasar de 1.
1. Un ejemplo con covarianza cero y dependencia total.
:::modelo Por qué restar dos cosas que van juntas da algo que varía poco.
Si las dos suben y bajan a la vez, la resta elimina lo que tienen en común. En la fórmula, la covarianza entra dos veces y restando: con varianzas 9 y 4 y covarianza 3, la resta tiene varianza $9 + 4 - 6 = 7$. Sin covarianza tendría 13.
- Lo común se cancela.
- Las dos varianzas se suman.
- La covarianza entra dos veces y con signo menos.
falta | Restar las varianzas.
:::
