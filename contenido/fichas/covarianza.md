---
en: covariance
simbolos: ["Cov(X,Y)", Cov, "S_xy", "ρ", r]
alias: [correlación, coeficiente de correlación, coeficiente de Pearson, correlation, varianza de una suma, variables que se mueven juntas]
preguntas: ["¿Dos cosas suben y bajan juntas?", "¿Qué pasa con la varianza cuando sumo dos variables?"]
respuesta: Mide si dos variables se mueven juntas. Es positiva si suben a la vez, negativa si una sube cuando la otra baja.
formula: '\operatorname{Cov}(X,Y)=E\bigl[(X-E(X))(Y-E(Y))\bigr]'
figura: nube
calculadora: covarianza
apuesta:
  p: "El ingreso y el gasto de los hogares suben juntos. ¿Qué varía más de un hogar a otro?"
  o: [La suma de ingreso y gasto, La diferencia entre ingreso y gasto, Varían lo mismo]
  x: "Al sumar, las distancias al promedio se refuerzan. Al restar, se cancelan en parte. La diferencia entre las dos varianzas es cuatro veces la covarianza."
confunde:
  - [independencia, "Si son independientes, la covarianza es cero. Al revés no vale: puede ser cero y que una dependa por completo de la otra."]
  - [varianzas, "La varianza es la covarianza de una variable consigo misma."]
---
## Notación
- $X,\;Y$ | **Dos variables aleatorias** medidas en el mismo sorteo. | $Z_A$ y $Z_B$
- $\operatorname{Cov}(X,Y)$ | **La covarianza.** Sus unidades son las de $X$ por las de $Y$. | $-\tfrac1{12}$
- $S_{xy}$ | **La covarianza en una población,** con dos datos por unidad. $$S_{xy}=\frac1{N-1}\sum_{i=1}^{N}(x_i-\bar x_{\mathcal U})(y_i-\bar y_{\mathcal U})$$ | para una lista
- $\operatorname{Corr}(X,Y)$ | **La correlación,** también $\rho$ o $r$. No tiene unidades y va de −1 a 1. $$\frac{\operatorname{Cov}(X,Y)}{\sqrt{V(X)\,V(Y)}}$$ | $-\tfrac13$

## Definición y supuestos
Para cada resultado, multiplica la distancia de $X$ a su centro por la de $Y$ al suyo. El producto es positivo si las dos están del mismo lado, y negativo si están en lados opuestos. La covarianza es la esperanza de ese producto.

En la figura, cada producto es el área de un rectángulo. Azul suma y blanco resta.

Se supone que:
1. $X$ e $Y$ se miden en el mismo resultado: el mismo hogar o el mismo sorteo.
1. Sus varianzas existen. Para la correlación, además, ninguna es cero.

## Teorema
### a. La forma corta
$$\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)$$
### b. La varianza de una suma
$$\begin{aligned}V(aX+bY)&=a^2V(X)+b^2V(Y)\\&\quad+2ab\operatorname{Cov}(X,Y)\end{aligned}$$
### c. La correlación no pasa de 1
$$-1\le\operatorname{Corr}(X,Y)\le1$$

## Demostración
Llama $\mu_X$ y $\mu_Y$ a las dos esperanzas, y $\sigma_X$ y $\sigma_Y$ a las dos desviaciones estándar.
### 1. Abrir el producto
$$\begin{aligned}&E\bigl[(X-\mu_X)(Y-\mu_Y)\bigr]\\[6pt]&\quad=E(XY)-\mu_YE(X)-\mu_XE(Y)+\mu_X\mu_Y\\[6pt]&\quad=E(XY)-\mu_X\mu_Y\end{aligned}$$
Los dos términos del medio valen $-\mu_X\mu_Y$ cada uno, y el último devuelve uno. **Queda probado (a).** Con $Y=X$ aparece la forma corta de la varianza.
:::usa esperanza
La esperanza es lineal y las constantes salen.
:::
:::casas
$Z_AZ_B$ vale 1 solo en una de las seis parejas:
$$\tfrac16-\tfrac12\cdot\tfrac12=-\tfrac1{12}$$
:::
### 2. El cuadrado de una suma
El centro de $aX+bY$ es $a\mu_X+b\mu_Y$. Llama $U=X-\mu_X$ y $W=Y-\mu_Y$:
$$\begin{aligned}V(aX+bY)&=E\bigl[(aU+bW)^2\bigr]\\[6pt]&=a^2E(U^2)+b^2E(W^2)+2ab\,E(UW)\end{aligned}$$
Son las dos varianzas y la covarianza. **Queda probado (b).** Con más variables pasa lo mismo: una varianza por cada una y dos covarianzas por cada pareja.
$$V\Bigl(\sum_{i}X_i\Bigr)=\sum_iV(X_i)+\sum_i\sum_{j\ne i}\operatorname{Cov}(X_i,X_j)$$
:::usa sumatorias
El cuadrado de una suma lleva los cuadrados y todos los productos cruzados.
:::
:::casas
$Z_A+Z_B$ vale 2, 1, 1, 1, 1 o 0. Su varianza es $\tfrac86-1=\tfrac13$. Con la fórmula:
$$\tfrac14+\tfrac14-\tfrac2{12}=\tfrac13$$
:::
### 3. Una varianza no puede ser negativa
Aplica (b) con $a=1/\sigma_X$ y $b=\pm1/\sigma_Y$, y llama $\rho$ a la correlación:
$$0\le V\Bigl(\frac X{\sigma_X}\pm\frac Y{\sigma_Y}\Bigr)=1+1\pm2\rho$$
Con el signo más, $\rho\ge-1$. Con el menos, $\rho\le1$. **Queda probado (c).** Solo se llega a 1 o a −1 cuando esa combinación no varía, es decir, cuando los puntos caen en una recta.
:::usa varianzas
Una varianza es el promedio de unos cuadrados, así que nunca es negativa.
:::
:::casas
$$\operatorname{Corr}(Z_A,Z_B)=\frac{-1/12}{1/4}=-\tfrac13$$
:::

## Un ejemplo resuelto
Cuatro hogares ganan 2, 4, 6 y 8 y gastan 3, 3, 7 y 7, en miles de soles. ¿Cuánto varía lo que les sobra?

**Las distancias.** Las dos medias son 5. Para el ingreso: $-3,-1,1,3$. Para el gasto: $-2,-2,2,2$.
$$S_{xy}=\frac{6+2+2+6}3=\frac{16}3\approx5.33$$
**La correlación.** $S_x^2=\tfrac{20}3$ y $S_y^2=\tfrac{16}3$:
$$r=\frac{16/3}{\sqrt{\tfrac{20}3\cdot\tfrac{16}3}}\approx0.894$$
**Lo que sobra,** con $a=1$ y $b=-1$:
$$\tfrac{20}3+\tfrac{16}3-2\cdot\tfrac{16}3=\tfrac43$$
Se comprueba directo: sobran $-1,1,-1$ y $1$, con varianza $\tfrac43$.
:::nota Por qué importa
Ingreso y gasto varían mucho, y lo que sobra varía poco. Por eso comparar a cada persona consigo misma, antes y después, suele ser más preciso que comparar dos grupos.
:::

## Problemas
### La varianza de una resta
$V(X)=9$, $V(Y)=4$ y $\operatorname{Cov}(X,Y)=3$. ¿Cuánto vale $V(X-Y)$?
:::respuesta 7
Correcto: 9 + 4 − 6.
:::
:::si 13
Eso valdría si la covarianza fuera cero.
:::
:::si 5
Las varianzas nunca se restan: b = −1 entra al cuadrado.
:::
:::si 19
Esa es la de la suma. Con la resta, el término del medio cambia de signo.
:::
:::si 10
La covarianza entra dos veces.
:::
:::pista
En (b), $a=1$ y $b=-1$.
:::
:::solución
$1\cdot9+1\cdot4+2(1)(-1)(3)=7$.
:::
### La correlación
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
### Cero no es independencia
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
### Personas que se parecen
Diez vecinos de una manzana tienen todos varianza $\sigma^2=4$, y cada pareja tiene correlación 0.1. ¿Cuál es la varianza de su promedio?
:::respuesta 0.76
Correcto. Parecerse un poco casi duplica la varianza.
:::
:::si 0.4
Eso sería si no se parecieran en nada: σ²/n.
:::
:::si 0.58
Contaste cada pareja una vez. Son 10 × 9 = 90 covarianzas.
:::
:::pista
Hay 10 varianzas y 90 covarianzas, cada una de $0.1\cdot4$. La constante $\tfrac1{10}$ sale al cuadrado.
:::
:::solución
$$\frac{10\cdot4+90\cdot0.4}{100}=\frac{76}{100}=0.76$$
En general queda $\frac{\sigma^2}n[1+(n-1)\rho]$. Ese corchete es el [[deff|efecto de diseño]].
:::
### Cambiar de unidades
Demuestra que $\operatorname{Cov}(aX+b,\,cY+d)=ac\operatorname{Cov}(X,Y)$ y di qué le pasa a la correlación si pasas de soles a dólares.
:::pista
Al restar el centro, $b$ y $d$ desaparecen.
:::
:::solución
La distancia de $aX+b$ a su centro es $a(X-\mu_X)$, y la otra es $c(Y-\mu_Y)$. La esperanza del producto es $ac\operatorname{Cov}(X,Y)$. Las desviaciones estándar se multiplican por $|a|$ y $|c|$, así que la correlación no cambia si $a$ y $c$ tienen el mismo signo, y solo cambia de signo si no.
:::

## Cuándo no vale
- **Solo mide relaciones rectas.** Una U perfecta puede dar cero.
- **Un punto lejano puede fabricarla.** En la figura, lleva un hogar a una esquina y mira cómo cambia. Dibuja siempre los datos.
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
