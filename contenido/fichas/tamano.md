---
en: sample size determination
simbolos: ["n₀", e, d]
alias: [tamaño muestral, cálculo de muestra, muestra para comparar, cuántos por grupo, muestra por región, muestra efectiva, effective sample size, sample size determination, dominios]
preguntas: ["¿Cuántas encuestas necesito para comparar hombres y mujeres?", "¿Cuántas encuestas por región?", "¿Cuántos casos por grupo?", "¿Cuántas casas tengo que visitar?"]
respuesta: "Se decide hacia atrás: dices qué error aguantas o qué diferencia te importa, y de ahí sale cuánta gente entrevistar."
formula: 'n=\frac{z^2\,p(1-p)}{e^2}\times\text{deff}'
figura: tamano
calculadora: tamano
ejercicios: [c03-muestra-10]
apuesta:
  p: "Con 1200 encuestas tienes ±2.8 puntos. Quieres que la diferencia entre hombres y mujeres tenga ese mismo margen. ¿Cuántas necesitas?"
  o: ["4800", "2400", "1200"]
  x: "Cada mitad tiene la mitad de la gente y, al restar, se suman las dos varianzas. El margen se duplica, y deshacerlo cuesta el cuádruple."
confunde:
  - [cuanta-gente, "Esa ficha es la cuenta rápida para un solo porcentaje. Aquí están las demostraciones y los casos de verdad: comparar, dar resultados por grupo y contar visitas."]
  - [poder, "Allí fijas la gente y calculas qué tan seguido detectas. Aquí fijas eso y calculas la gente."]
---
## Notación
- $e$ | **El margen que aguantas,** a cada lado. En proporción: 3 puntos son 0.03. |
- $d$ | **La diferencia más chica que te importa.** Es la que cambiaría tu decisión. |
- $z$ | **El valor de la confianza.** 1.96 para 95 %. |
- $z_\beta$ | **El valor del poder.** 0.84 para 80 %. |
- $S^2$ | **La varianza** de lo que mides. En un sí o no, casi $p(1-p)$. | $\tfrac{20}3$
- $n_0$ | **La muestra que haría falta** si la población fuera infinita. |
- $\text{deff}$ | **El efecto de diseño:** por cuánto crece la varianza al no ser un sorteo simple. Se demuestra en el capítulo 6. | $1$

## Definición y supuestos
El tamaño de la muestra es el menor $n$ que cumple lo que pides:
- **Estimar:** que $z\cdot\operatorname{SE}$ no pase de $e$.
- **Comparar:** que un efecto real de tamaño $d$ se detecte con el poder que pides.

Se supone que:
1. La muestra se sortea.
1. Los promedios siguen una campana.
1. Tienes una idea previa de $S^2$ o de $p$. Es lo único que no sale de la fórmula.

## Teorema
### a. Estimar en una población con final
$$n=\frac{n_0}{1+n_0/N},\qquad n_0=\Bigl(\frac{zS}e\Bigr)^2$$
### b. Comparar dos porcentajes
$n$ por grupo, si cada uno es una muestra independiente:
$$n=\frac{(z+z_\beta)^2\,(V_1+V_2)}{d^2}$$
con $V_1=p_1(1-p_1)$ y $V_2=p_2(1-p_2)$.
### c. Mitad y mitad
Con un total fijo y la misma varianza en los dos grupos, la diferencia tiene su menor error cuando los grupos son iguales.
### d. Comparar cuesta el cuádruple
El margen de la diferencia entre dos mitades es el doble del margen del total, si $p$ es parecido en las dos.

## Demostración
### 1. Del margen a la gente
El margen es $z$ veces el error estándar. Al cuadrado,
$$e^2=z^2\Bigl(1-\frac nN\Bigr)\frac{S^2}n=z^2S^2\Bigl(\frac1n-\frac1N\Bigr)$$
Divide entre $z^2S^2$. A la izquierda queda $e^2/(z^2S^2)=1/n_0$, así que
$$\frac1n=\frac1{n_0}+\frac1N$$
Junta las fracciones y dale la vuelta: $n=\dfrac{n_0}{1+n_0/N}$. **Queda probado (a).**
:::usa error-estandar
La varianza de un promedio en una población con final.
:::
:::cuenta En una ciudad de 900 hogares
Con $S=10$ y margen de 2 soles, $n_0=(1.96\cdot10/2)^2=96.04$ y $n=96.04/1.1067=86.8$: 87 hogares.
:::
### 2. La diferencia que se detecta
Del capítulo sobre poder, el efecto tiene que medir $(z+z_\beta)$ errores estándar: $d=(z+z_\beta)\operatorname{SE}$. En dos muestras independientes de $n$ personas,
$$\operatorname{SE}^2=\frac{p_1(1-p_1)}n+\frac{p_2(1-p_2)}n$$
Eleva $d$ al cuadrado, reemplaza y despeja $n$. **Queda probado (b).**
:::usa poder
El 2.8 de esa ficha es $z+z_\beta$.
:::
:::nota La regla rápida
$2.8^2\approx7.85$ y la suma de varianzas no pasa de 0.5. Sale $n\approx4/d^2$ por grupo: 400 para ver 10 puntos y 1600 para ver 5.
:::
### 3. Por qué mitad y mitad
Con $n_1+n_2=n$, la varianza de la diferencia es
$$S^2\Bigl(\frac1{n_1}+\frac1{n_2}\Bigr)=S^2\,\frac{n}{n_1n_2}$$
Escribe $n_1=\tfrac n2+h$ y $n_2=\tfrac n2-h$. El producto es $\tfrac{n^2}4-h^2$, que es máximo cuando $h=0$. Con el producto máximo, la varianza es mínima. **Queda probado (c).**
:::cuenta Cuánto cuesta desviarse
Con 80 y 20 el producto es 0.16 en vez de 0.25: la varianza sube 56 %. Con 60 y 40 sube solo 4 %.
:::
### 4. El doble de margen
La varianza del total es $S^2/n$. Con dos mitades de $n/2$, la de la diferencia es
$$\frac{S^2}{n/2}+\frac{S^2}{n/2}=\frac{4S^2}n$$
Cuatro veces la varianza es el doble del error estándar, y del margen. **Queda probado (d).** Para volver al margen del total hay que multiplicar $n$ por 4.
:::usa covarianza
Las varianzas se suman, también al restar.
:::

## Un ejemplo resuelto
Quieres saber si el apoyo a una obra es distinto entre hombres y mujeres. Una diferencia menor a 5 puntos no cambiaría nada. Esperas 40 y 45 %, con 95 % de confianza y 80 % de poder.

**Por grupo, con sorteo simple:**
$$n=\frac{2.8016^2\,(0.40\cdot0.60+0.45\cdot0.55)}{0.05^2}=1530.5\;\Rightarrow\;1531$$
**Con efecto de diseño.** Vas por manzanas y una encuesta parecida tuvo deff de 1.5: $1530.5\cdot1.5=2295.8$. Son 2296 por grupo y 4592 en total.

**Visitas.** Si responde el 70 %, hay que sortear $4592/0.70=6560$ casas.

Para estimar un solo porcentaje con ±3 puntos, con el mismo diseño, bastaban 1601 entrevistas.
:::nota Muestra efectiva
Las 4592 entrevistas valen lo que $4592/1.5\approx3061$ de un sorteo simple.
:::

## Problemas
### Un porcentaje chico
Esperas un 20 % y aguantas ±4 puntos con 95 % de confianza. ¿Cuántas encuestas en un sorteo simple?
:::respuesta 385 1
Correcto: 384.2, y se redondea hacia arriba.
:::
:::si 601
Usaste p = 0.5. Aquí ya sabes que ronda el 20 %.
:::
:::si 97
Usaste 8 puntos. El margen va a cada lado.
:::
:::pista
$1.96^2\cdot0.2\cdot0.8/0.04^2$.
:::
:::solución
$3.8416\cdot0.16/0.0016=384.16$, que se redondea a 385.
:::
### Entrevistas que valen menos
Haces 1200 entrevistas, 10 por manzana, y el efecto de diseño es 1.45. ¿Cuál es el margen, en puntos, para un porcentaje cercano al 50 %?
:::respuesta 3.41 0.03
Correcto.
:::
:::si 2.83
Ese es el de un sorteo simple.
:::
:::si 4.1
Multiplicaste el margen por 1.45. El efecto de diseño multiplica la varianza; el margen, por su raíz.
:::
:::pista
¿A cuántas entrevistas de un sorteo simple equivalen?
:::
:::solución
$1200/1.45\approx828$ y $98/\sqrt{828}\approx3.41$ puntos.
:::
### Resultados por región
Repartes 1200 encuestas por igual en cuatro regiones, con sorteo simple. ¿Qué margen, en puntos, tiene cada región?
:::respuesta 5.66 0.05
Correcto: el doble que el total.
:::
:::si 2.83
Ese es el del total.
:::
:::si 11.32
El margen no se multiplica por 4, sino por la raíz de 4.
:::
:::pista
¿Cuántas encuestas tiene cada región?
:::
:::solución
$98/\sqrt{300}\approx5.66$ puntos.
:::
### Grupos desiguales
Tu total es de 1000 y comparas a un grupo de 100 con otro de 900. ¿Por cuánto se multiplica la varianza de la diferencia, comparada con 500 y 500?
:::respuesta 2.778 0.02
Correcto: 0.25/0.09.
:::
:::si 1.667
Esa es la razón entre los errores estándar.
:::
:::pista
La varianza depende de $n/(n_1n_2)$.
:::
:::solución
$\dfrac{500\cdot500}{100\cdot900}\approx2.78$. El grupo de 900 casi no ayuda: manda el más chico.
:::
### Uno nunca alcanza
Muestra que, por grande que sea la población, la muestra del teorema (a) nunca pasa de $n_0$, y que si $N$ es igual a $n_0$ basta con entrevistar a la mitad.
:::pista
Mira el denominador $1+n_0/N$.
:::
:::solución
El denominador es siempre mayor que 1, así que $n<n_0$. Cuando $N$ crece, $n_0/N$ se acerca a cero y $n$ se acerca a $n_0$ sin pasarlo. Si $N=n_0$, el denominador vale 2 y $n=n_0/2$.
:::

## Cuándo no vale
- **Sin sorteo, el número no significa lo mismo,** aunque la cuenta salga. En una muestra por cuotas no hay un margen de error en este sentido.
- **Dividir entre la tasa de respuesta repone cantidad, no parecido.** Si quienes no contestan son distintos, sigue habiendo sesgo: [[no-responde|quién no responde]].
- **$d$ no es lo que esperas encontrar.** Es lo más chico por lo que cambiarías una decisión.
- **Si el presupuesto manda,** dilo. Calcula qué margen compras y si alcanza para decidir.

## En R
```r
z <- qnorm(0.975)
ceiling(z^2 * 0.25 / 0.03^2 * 1.5)   # 1601
power.prop.test(p1 = 0.40, p2 = 0.45, power = 0.80)$n       # 1533.3
power.prop.test(n = 600, p1 = 0.40, p2 = 0.45)$power        # 0.42
```
R da 1534 y la fórmula, 1531. R usa una proporción conjunta para poner el corte. Las dos son buenas aproximaciones.

## Para el informe
"La muestra de 4592 entrevistas permite detectar diferencias de 5 puntos entre hombres y mujeres, con 95 % de confianza y 80 % de poder, suponiendo un efecto de diseño de 1.5."

## Dónde leerlo
- @lohr(2.7) para estimar. @lohr(3.4) reparte la muestra entre estratos.
- Lakens, <i lang="en">Improving Your Statistical Inferences</i>, <a href="https://lakens.github.io/statistical_inferences/08-samplesizejustification.html" target="_blank" rel="noreferrer">capítulo 8</a>: maneras de justificar un tamaño de muestra.

## Explícalo sin mirar
1. Por qué se empieza por el error que aguantas.
1. Por qué comparar dos mitades pide cuatro veces más encuestas.
1. Qué quiere decir que 1200 entrevistas valgan por 600.
1. Por qué dividir entre la tasa de respuesta no arregla el sesgo.
