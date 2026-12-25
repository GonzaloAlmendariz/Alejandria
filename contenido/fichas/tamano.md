---
en: sample size determination
simbolos: ["n₀", e, d]
alias: [tamaño muestral, cálculo de muestra, muestra para comparar, cuántos por grupo, muestra por región, muestra efectiva, effective sample size, sample size determination, dominios]
preguntas: ["¿Cuántas entrevistas necesito para comparar hombres y mujeres?", "¿Cuántas entrevistas por región?", "¿Cuántos casos por grupo?", "¿Cuántas casas tengo que visitar?"]
respuesta: "Primero se fija el margen de error aceptable o la diferencia que importa. De ahí sale cuánta gente entrevistar."
formula: |
  $$n=\frac{{\n{1}{z^2}}\,\n{2}{p(1-p)}}{\n{3}{e^2}}\times\n{4}{\text{deff}}$$
  1 arriba | 1.96 al cuadrado, si quieres 95 %
  2 arriba | qué tan repartidas están las respuestas
  3 abajo | el margen que aceptas
  4 abajo | el recargo por ir por manzanas
  lee | la muestra para un sorteo simple, multiplicada por el efecto de diseño.
figura: tamano
calculadora: tamano
ejercicios: [c03-muestra-10]
apuesta:
  p: "Con 1200 entrevistas tienes ±2.8 puntos. Quieres que la diferencia entre hombres y mujeres tenga ese mismo margen. ¿Cuántas necesitas?"
  o: ["4800", "2400", "1200"]
  x: "Cada mitad tiene la mitad de la gente y, al restar, se suman las dos varianzas. El margen se duplica, y reducirlo a la mitad pide el cuádruple."
confunde:
  - [cuanta-gente, "**\"Para dar una diferencia entre dos mitades con el mismo margen, basta la misma muestra.\"** Es falso. Hace falta el cuádruple, porque cada mitad tiene menos gente y se suman dos varianzas. La otra ficha es la cuenta rápida para un solo porcentaje."]
  - [poder, "Allí fijas la gente y calculas qué tan seguido detectas. Aquí fijas eso y calculas la gente."]
---
## Notación
Un margen de 3 puntos se escribe así:
:::anota
$$\n{1}{0.40}\pm\n{2}{0.03}$$
1 arriba | el 40 % que estimas
2 abajo | $e$: 3 puntos a cada lado
:::

- $e$ | **El margen que aceptas,** a cada lado. En proporción: 3 puntos son 0.03. |
- $d$ | **La diferencia más chica que te importa.** Es la que cambiaría tu decisión. |
- $z$ | **El valor de la confianza.** 1.96 para 95 %. |
- $z_\beta$ | **El valor del poder.** 0.84 para 80 %. |
- $S^2$ | **La varianza** de lo que mides. En un sí o no, casi $p(1-p)$. | $\tfrac{20}3$
- $n_0$ | **La muestra que haría falta** si la población fuera infinita. |
- $\text{deff}$ | **El efecto de diseño:** por cuánto crece la varianza al no ser un sorteo simple. Se demuestra en [[deff|Efecto de diseño]]. | $1$
- $p_1,\;p_2$ | **Los porcentajes de los dos grupos.** |
- $V_1,\;V_2$ | **Sus varianzas,** $p_1(1-p_1)$ y $p_2(1-p_2)$. |
- $h$ | **Cuánto se aparta el reparto de la mitad.** Solo aparece en el paso 3. |

### Símbolos de fichas anteriores
- $p$ | **Un porcentaje,** escrito como proporción. | $0.40$
- $N$ | **Cuántas personas hay en la población.** |

## Definición y supuestos
El tamaño de la muestra es el menor $n$ que cumple lo que pides:
- **Estimar:** que el margen no pase del que aceptas.
- **Comparar:** que un efecto real de tamaño $d$ se detecte con el poder que pides.

Para estimar, la condición es esta:
:::anota
$$\n{1}{z\cdot\operatorname{SE}}\le\n{2}{e}$$
1 arriba | el margen que tendrías
2 abajo | el que aceptas
:::

Se supone que:
1. La muestra se sortea.
1. Los promedios siguen una campana.
1. Tienes una idea previa de $S^2$ o de $p$. Es lo único que no sale de la fórmula.

## Teorema
### a. Estimación en una población finita
:::anota
$$\begin{aligned}n_0&=\Bigl(\frac{{\n{1}{zS}}}{e}\Bigr)^2\\[6pt]n&=\frac{n_0}{1+\n{2}{n_0/N}}\end{aligned}$$
1 arriba | la confianza por lo que varía la gente
2 abajo | el descuento, si la población es chica
:::
### b. Comparación de dos porcentajes
$n$ por grupo, si cada uno es una muestra independiente:
:::anota
$$n=\frac{{\n{1}{(z+z_\beta)^2}}\,(\n{2}{V_1+V_2})}{\n{3}{d^2}}$$
1 arriba | 7.85 con 95 % y 80 %
2 arriba | lo que varían los dos grupos
3 abajo | la diferencia que te importa
:::
con $V_1=p_1(1-p_1)$ y $V_2=p_2(1-p_2)$.
### c. Reparto en mitades
Con un total fijo y la misma varianza en los dos grupos, la diferencia tiene su menor error cuando los grupos son iguales.
### d. Margen de una diferencia
El margen de la diferencia entre dos mitades es el doble del margen del total, si $p$ es parecido en las dos.

## Demostración
**El plan.** En (a) y (b) se escribe el error estándar con $n$ adentro, se iguala a lo que se acepta y se despeja $n$. Cambia lo que se acepta: un margen en un caso y un efecto detectable en el otro. (c) y (d) usan la varianza de una diferencia, que depende de cómo se reparte la gente.

### 1. Del margen al tamaño de muestra
El margen es $z$ veces el error estándar. Al cuadrado,
:::anota
$$e^2=z^2\Bigl(\n{1}{1-\frac nN}\Bigr)\n{2}{\frac{S^2}n}=z^2S^2\Bigl(\frac1n-\frac1N\Bigr)$$
1 arriba | la parte que no entrevistas
2 abajo | la varianza de un promedio
:::
Divide entre $z^2S^2$. A la izquierda queda $e^2/(z^2S^2)=1/n_0$, así que
:::anota
$$\frac1n=\n{1}{\frac1{n_0}}+\n{2}{\frac1N}$$
1 arriba | lo que pide el margen
2 abajo | crece cuando la población es chica
:::
Junta las fracciones y dale la vuelta: $n=\dfrac{n_0}{1+n_0/N}$. **Queda probado (a).**
:::usa error-estandar b
La varianza de un promedio en una población finita.
:::
:::cuenta En una ciudad de 900 hogares
Con $S=10$ y margen de 2 soles, $n_0=(1.96\cdot10/2)^2=96.04$ y $n=96.04/1.1067=86.8$: 87 hogares.
:::
### 2. Diferencia detectable
Del capítulo sobre poder, el efecto tiene que medir $(z+z_\beta)$ errores estándar: $d=(z+z_\beta)\operatorname{SE}$. En dos muestras independientes de $n$ personas,
:::anota
$$\operatorname{SE}^2=\n{1}{\frac{p_1(1-p_1)}n}+\n{2}{\frac{p_2(1-p_2)}n}$$
1 arriba | un grupo
2 abajo | el otro
:::
Eleva $d$ al cuadrado, reemplaza y despeja $n$. **Queda probado (b).**
:::usa poder c
El 2.8 de esa ficha es $z+z_\beta$.
:::
:::cuenta De 40 a 50 %
$V_1+V_2=0.24+0.25=0.49$ y $d=0.10$. Con $(1.96+0.84)^2=7.84$, $n=7.84\cdot0.49/0.01=384$ por grupo.
:::
:::nota Aproximación rápida
$2.802^2\approx7.85$ y la suma de varianzas no pasa de 0.5. Sale $n\approx4/d^2$ por grupo: 400 para ver 10 puntos y 1600 para ver 5.
:::
### 3. Reparto con menor varianza
Con $n_1+n_2=n$, la varianza de la diferencia es
:::anota
$$S^2\Bigl(\n{1}{\frac1{n_1}+\frac1{n_2}}\Bigr)=S^2\,\frac{n}{\n{2}{n_1n_2}}$$
1 arriba | un grupo chico pesa mucho aquí
2 abajo | si este producto crece, el error baja
:::
Escribe $n_1=\tfrac n2+h$ y $n_2=\tfrac n2-h$. El producto es $\tfrac{n^2}4-h^2$, que es máximo cuando $h=0$. Con el producto máximo, la varianza es mínima. **Queda probado (c).**
:::cuenta Aumento con otros repartos
Con 80 y 20 el producto es 0.16 en vez de 0.25: la varianza sube 56 %. Con 60 y 40 sube solo 4 %.
:::
### 4. Margen de dos mitades
La varianza del total es $S^2/n$. Con dos mitades de $n/2$, la de la diferencia es
:::anota
$$\n{1}{\frac{S^2}{n/2}}+\n{2}{\frac{S^2}{n/2}}=\frac{{\n{3}{4}}S^2}n$$
1 arriba | una mitad
2 abajo | la otra
3 arriba | cuatro veces la varianza del total
:::
Cuatro veces la varianza es el doble del error estándar, y del margen. **Queda probado (d).** Para volver al margen del total hay que multiplicar $n$ por 4.
:::usa covarianza b
Las varianzas se suman, también al restar.
:::
:::cuenta 600 entrevistas
El margen del total es $98/\sqrt{600}=4.0$ puntos. Con mitades de 300, el de la diferencia es 8.0.
:::

## Un ejemplo resuelto
Quieres saber si el apoyo a una obra es distinto entre hombres y mujeres. Una diferencia menor a 5 puntos no cambiaría nada. Esperas 40 y 45 %, con 95 % de confianza y 80 % de poder.

**Por grupo, con sorteo simple:**
:::anota
$$n=\frac{{\n{1}{2.8016^2}}\,(\n{2}{0.40\cdot0.60+0.45\cdot0.55})}{\n{3}{0.05^2}}=1530.5\;\Rightarrow\;1531$$
1 arriba | 95 % de confianza y 80 % de poder
2 arriba | lo que varían los dos grupos
3 abajo | 5 puntos, al cuadrado
:::
**Con efecto de diseño.** Vas por manzanas y una encuesta parecida tuvo deff de 1.5: $1530.5\cdot1.5=2295.8$. Son 2296 por grupo y 4592 en total.

**Visitas.** Si responde el 70 %, hay que sortear $4592/0.70=6560$ casas.

Para estimar un solo porcentaje con ±3 puntos, con el mismo diseño, bastaban 1601 entrevistas.
:::nota Muestra efectiva
Las 4592 entrevistas equivalen a $4592/1.5\approx3061$ de un sorteo simple.
:::

:::repite
- Porcentaje en un grupo | 40 | 30 | 50 | 20
- Porcentaje en el otro | 45 | 40 | 60 | 30
- Efecto de diseño | 1.5 | 1.2 | 1.6 | 1.4
- Responde, en % | 70 | 80 | 75 | 60
- Por grupo, con sorteo simple :: $2.8^2$ por la suma de los dos $p(1-p)$, entre la diferencia al cuadrado | 1530.5 | 353.2 | 384.6 | [290.4]
- Por grupo, con efecto de diseño :: lo anterior por el efecto de diseño, redondeado hacia arriba | 2296 | 424 | 616 | [407]
- Entre los dos grupos :: el doble | 4592 | 848 | [1232] | [814]
- Casas por sortear :: el total entre la parte que responde, redondeado hacia arriba | 6560 | [1060] | [1643] | [1357]
si Casas por sortear | 3214.40 | 678.40 | 924 | 488.40 | Multiplicaste. Como no todos responden, hay que sortear más casas y se divide.
tol Por grupo, con sorteo simple | 1
tol Por grupo, con efecto de diseño | 2
:::

## Problemas
### Muestra para un porcentaje de 20
Esperas un 20 % y aceptas ±4 puntos con 95 % de confianza. ¿Cuántas entrevistas en un sorteo simple?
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
Usa la fórmula de una proporción con el porcentaje que esperas, no con 50 %.
:::
:::pista
$1.96^2\cdot0.2\cdot0.8/0.04^2$.
:::
:::solución
:::anota
$$\frac{1.96^2\cdot\n{1}{0.2\cdot0.8}}{\n{2}{0.04^2}}=384.16$$
1 arriba | los que dicen sí por los que dicen no
2 abajo | 4 puntos, al cuadrado
:::
Se redondea a 385.
:::
### Margen con efecto de diseño
Haces 1200 entrevistas, 10 por manzana, y el efecto de diseño es 1.45. ¿Cuál es el margen, en puntos, para un porcentaje cercano al 50 %?
:::respuesta 3.41 0.03 puntos
Correcto.
:::
:::si 2.83 vecinos
Ese es el de un sorteo simple.
:::
:::si 4.1 sin-raiz
Multiplicaste el margen por 1.45. El efecto de diseño multiplica la varianza, y su raíz multiplica el margen.
:::
:::pista
¿A cuántas entrevistas de un sorteo simple equivalen?
:::
:::solución
:::anota
$$\frac{\n{1}{98}}{\sqrt{\n{2}{828}}}\approx3.41$$
1 arriba | 1.96 por 50, en puntos
2 abajo | muestra efectiva: 1200 entre 1.45
:::
:::
### Margen por región
Repartes 1200 entrevistas por igual en cuatro regiones, con sorteo simple. ¿Qué margen, en puntos, tiene cada región?
:::respuesta 5.66 0.05 puntos
Correcto: el doble que el total.
:::
:::si 2.83
Ese es el del total.
:::
:::si 11.32 raiz-del-tamano
El margen no se multiplica por 4, sino por la raíz de 4.
:::
:::pista
¿Cuántas entrevistas tiene cada región?
:::
:::solución
:::anota
$$\frac{\n{1}{98}}{\sqrt{\n{2}{300}}}\approx5.66$$
1 arriba | 1.96 por 50, en puntos
2 abajo | las de una región: 1200 entre 4
:::
:::
### Comparación de grupos desiguales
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
:::anota
$$\frac{\n{1}{500\cdot500}}{\n{2}{100\cdot900}}\approx2.78$$
1 arriba | mitad y mitad
2 abajo | como quedó tu muestra
:::
El grupo de 900 casi no ayuda: la varianza depende sobre todo del más chico.
:::
### Límite del tamaño de muestra
Muestra que, por grande que sea la población, la muestra del teorema (a) nunca pasa de $n_0$, y que si $N$ es igual a $n_0$ basta con entrevistar a la mitad.
:::pista
Mira el denominador $1+n_0/N$.
:::
:::solución
El denominador es siempre mayor que 1, así que $n<n_0$. Cuando $N$ crece, $n_0/N$ se acerca a cero y $n$ se acerca a $n_0$ sin pasarlo. Si $N=n_0$, el denominador vale 2 y $n=n_0/2$.
:::

## Cuándo no vale
- **Sin sorteo, el número no significa lo mismo,** aunque la cuenta salga. En una muestra por cuotas no hay un margen de error en este sentido.
- **Dividir entre la tasa de respuesta solo repone la cantidad.** Si quienes no contestan son distintos, sigue habiendo sesgo: [[no-responde|sesgo por falta de respuesta]].
- **$d$ no es lo que esperas encontrar.** Es lo más chico por lo que cambiarías una decisión.
- **Si el tamaño depende del presupuesto,** decláralo. Calcula qué margen obtienes y si alcanza para decidir.
- **Si la desviación sale de un piloto chico** se planea con un valor algo mayor: [[desviacion-piloto]].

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
1. Por qué se empieza por el margen que aceptas.
1. Por qué comparar dos mitades pide cuatro veces más entrevistas.
1. Qué quiere decir que 1200 entrevistas equivalgan a 600.
1. Por qué dividir entre la tasa de respuesta no corrige el sesgo.
