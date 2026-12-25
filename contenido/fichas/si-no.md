---
en: logistic regression, odds ratio, linear probability model
simbolos: [RM, logit, OR]
alias: [regresión logística, logística, logit, probit, momios, razón de momios, odds ratio, odds, chances, razón de probabilidades, modelo de probabilidad lineal, variable dicotómica, variable binaria, efecto marginal, average marginal effect, ame, variable dummy]
preguntas: ["¿Cómo hago una regresión si la respuesta es sí o no?", "¿Cómo interpreto una razón de momios?"]
respuesta: "La logística curva la recta para que la probabilidad quede entre 0 y 1. El resultado conviene reportarlo en puntos porcentuales."
formula: |
  $$\n{1}{\ln}\n{2}{\frac p{1-p}}=\n{3}{\alpha+\beta x}$$
  1 arriba | estira la escala: ya no hay mínimo ni máximo
  2 abajo | los momios: cuántos sí por cada no
  3 arriba | la recta de siempre
  lee | la recta predice el logaritmo de los momios.
figura: si-no
calculadora: si-no
apuesta:
  p: "En dos grupos, un programa multiplica por 9 los momios de votar. Al juntarlos, los multiplica por 5.4, sin que falte ninguna variable. ¿Qué pasó?"
  o: ["Nada raro: las razones de momios no se promedian", "Hay una variable omitida", "Un error de cálculo"]
  x: "En los dos grupos el programa sube 40 puntos, y en el total también. Los puntos se promedian. Los momios, no."
confunde:
  - [recta, "**\"Multiplicar los momios por 9 es multiplicar la probabilidad por 9.\"** Es falso. Si la probabilidad era de 50 %, pasa a 90 %. Con x de 0 y 1, la recta común da directamente la diferencia de proporciones."]
  - [log, "Allá e elevado al coeficiente multiplica a y. Aquí multiplica a los momios."]
---
## Notación
:::anota
$$\frac{\n{1}{0.75}}{\n{2}{0.25}}=\n{3}{3}$$
1 arriba | de cada cuatro, tres dicen que sí
2 abajo | y una dice que no
3 arriba | los momios: 3 sí por cada no
:::

- $p$ | **La probabilidad de un sí,** dado $x$. | $0.50$
- $\dfrac p{1-p}$ | **Los momios.** Cuántos sí hay por cada no. | $1$
- $\operatorname{logit}p=\ln\dfrac p{1-p}$ | **El logaritmo de los momios.** Va de menos infinito a infinito. | $0$
- $\eta=\alpha+\beta x$ | **La parte recta** del modelo. |
- $\text{RM}=e^\beta$ | **La razón de momios** al subir $x$ en 1. | $9$
- $p_0,\;p_1$ | **La probabilidad antes y después** de subir $x$. | $0.10$ y $0.50$
- $r$ | **La razón de momios,** escrita corta: $r=e^\beta$. | $9$
- $W_1,\;W_2$ | **Qué parte de la población es cada grupo.** Suman 1. |
- $\alpha,\;\beta$ | **Los dos coeficientes.** $\alpha$ es la altura en $x=0$ y $\beta$, lo que suma subir $x$ en 1. |

## Definición y supuestos
La **regresión logística** supone que
$$\ln\frac p{1-p}=\alpha+\beta x$$
que es lo mismo que
:::anota
$$p=\frac1{1+\n{1}{e^{-(\alpha+\beta x)}}}$$
1 abajo | siempre positivo: $p$ nunca se sale de 0 y 1
:::

y que cada respuesta es un sí o un no con esa probabilidad, independiente de las demás.

Los coeficientes se eligen por **máxima verosimilitud**: los que hacen más probable lo que se observó. No hay fórmula cerrada, y el programa los busca por aproximaciones. Cómo lo hace se ve en el [[maximo-curva|capítulo 20]].

## Teorema
### a. Efecto sobre los momios
:::anota
$$\frac{p_1}{1-p_1}=\n{1}{e^\beta}\cdot\n{2}{\frac{p_0}{1-p_0}}$$
1 arriba | el mismo número, partas de donde partas
2 abajo | los momios antes de subir $x$ en 1
:::
### b. Efecto en puntos
Con $r=e^\beta$,

:::anota
$$p_1-p_0=\frac{\n{1}{p_0(1-p_0)}(r-1)}{1+p_0(r-1)}$$
1 arriba | grande en el medio, casi nada en las puntas
:::

Depende de $p_0$.
### c. Promedio entre grupos
Si dos grupos pesan $W_1$ y $W_2$ y $x$ se reparte igual en los dos, la diferencia en puntos del total es el promedio, con esos pesos, de las diferencias de cada grupo. La razón de momios no cumple eso.

## Demostración
**El plan.** La logística es una recta en la escala del logaritmo de los momios, que es difícil de interpretar. La demostración regresa por partes: primero quita el logaritmo y quedan momios, y luego pasa de momios a probabilidad. Al final junta dos grupos y muestra que los puntos se promedian y los momios no.

### 1. Resta de logaritmos
:::anota
$$\begin{aligned}&\n{1}{\ln\frac{p_1}{1-p_1}-\ln\frac{p_0}{1-p_0}}\\[6pt]&\quad=\n{2}{\bigl[\alpha+\beta(x+1)\bigr]-[\alpha+\beta x]}=\beta\end{aligned}$$
1 arriba | restar logaritmos es dividir los momios
2 abajo | se cancela todo, menos un $\beta$
:::

Eleva $e$ a los dos lados. **Queda probado (a).**
:::usa log
$\ln a-\ln b=\ln(a/b)$, y $e^{\ln c}=c$.
:::
:::cuenta De 10 a 50 %
$\ln\tfrac{0.5}{0.5}-\ln\tfrac{0.1}{0.9}=0+2.197$. Entonces $\beta=2.197$ y $e^{2.197}=9$.
:::
### 2. De momios a probabilidad
Los nuevos momios son $r\,\dfrac{p_0}{1-p_0}$. La probabilidad es la parte de los sí entre todos:
:::anota
$$p_1=\frac{\n{1}{r\,p_0}}{\n{2}{1-p_0}+r\,p_0}=\frac{r\,p_0}{1+p_0(r-1)}$$
1 arriba | los sí, multiplicados por $r$
2 abajo | los no, que siguen igual
:::

Resta $p_0$ y junta sobre el mismo denominador. Arriba queda $rp_0-p_0-p_0^2(r-1)=p_0(1-p_0)(r-1)$. **Queda probado (b).**
:::cuenta Con $r=9$
Desde 0.10: $\dfrac{0.09\cdot8}{1.8}=0.40$. Desde 0.50: $\dfrac{0.25\cdot8}5=0.40$. Desde 0.98: $\dfrac{0.0196\cdot8}{8.84}=0.018$.
:::
### 3. Promedio de las diferencias
En el total, la proporción con $x=1$ es $W_1p_{11}+W_2p_{12}$, y con $x=0$, $W_1p_{01}+W_2p_{02}$. La resta es
:::anota
$$\n{1}{W_1(p_{11}-p_{01})}+\n{2}{W_2(p_{12}-p_{02})}$$
1 arriba | los puntos del grupo 1, con su peso
2 abajo | los del grupo 2, con el suyo
:::

Para los momios basta un contraejemplo.
:::cuenta Contraejemplo
Grupo 1: de 10 a 50 %. Grupo 2: de 50 a 90 %. En los dos, momios por 9. En el total, de 30 a 70 %: $\bigl(\tfrac73\bigr)^2=5.4$.
:::
**Queda probado (c).**
:::usa promedio-grupo a
La proporción total es el promedio de las proporciones, con el peso de cada grupo.
:::
:::nota Comparación entre modelos
Agregar una variable que no tiene relación con $x$ cambia la razón de momios, aunque no haya ningún sesgo. No compares razones de momios entre modelos distintos ni entre países.
:::

## Un ejemplo resuelto
Una logística para "votó en la última elección" da $\alpha=-1.2$ y un coeficiente de 0.7 para recibir una visita.

:::anota
$$p_0=\frac1{1+\n{1}{e^{1.2}}}=0.231\qquad p_1=\frac1{1+\n{2}{e^{0.5}}}=0.378$$
1 abajo | sin visita: solo $\alpha$
2 abajo | con visita: $-1.2+0.7=-0.5$
:::

- **Razón de momios:** $e^{0.7}=2.01$. "Los momios se duplican."
- **En puntos:** 14.6 más. "De cada 100 personas visitadas, votan 15 más."
- **En porcentaje:** $0.3775/0.2315=1.63$. La probabilidad sube 63 %, **no se duplica**.

Un error frecuente es leer el 2.01 como "el doble de probable". Solo se parece cuando la probabilidad es chica.

**Si hay más variables,** calcula las dos probabilidades para cada persona, réstalas y promedia. Es el **efecto marginal promedio**, y es lo que conviene reportar.

## Problemas
### Del coeficiente a los puntos
La probabilidad de base es 0.20 y la razón de momios, 3. ¿Cuánto vale la nueva probabilidad?
:::respuesta 0.4286
Correcto. Sube 23 puntos.
:::
:::si 0.6
Triplicaste la probabilidad. Lo que se triplica son los momios.
:::
:::si 0.75
Eso son los nuevos momios. Falta pasarlos a probabilidad.
:::
:::pista
Momios de 0.25. Por 3 son 0.75. Y $m/(1+m)$.
:::
:::solución
:::anota
$$\n{1}{0.25}\cdot\n{2}{3}=0.75\qquad\frac{0.75}{\n{3}{1.75}}=0.429$$
1 arriba | 20 sí por cada 80 no
2 abajo | la razón de momios
3 abajo | 0.75 sí, más un no
:::
:::
### La razón de momios de una tabla
De 200 mujeres, 120 dicen que sí. De 200 hombres, 80. ¿Cuánto vale la razón de momios de mujeres contra hombres?
:::respuesta 2.25
Correcto. La razón de proporciones es 1.5.
:::
:::si 1.5
Esa es la de proporciones, 60 entre 40.
:::
:::pista
Los momios comparan los que dicen que sí con los que dicen que no, en cada grupo.
:::
:::pista
$\dfrac{120/80}{80/120}$.
:::
:::solución
:::anota
$$\frac{\n{1}{120/80}}{\n{2}{80/120}}=\frac{1.5}{0.667}=2.25$$
1 arriba | mujeres: 120 sí, 80 no
2 abajo | hombres: 80 sí, 120 no
:::
:::
### Frase para el informe
En una encuesta el 85 % aprueba. Entre los que recibieron información, la razón de momios es 2. ¿Qué frase es correcta?
:::opciones
- "La aprobación sube de 85 a 92 %" :: Correcto. Momios de 5.67, por 2 son 11.3, y eso es 91.9 %.
- "Es el doble de probable que aprueben" :: Tendría que pasar de 85 a 170 %.
- "La aprobación sube 100 %" :: Los momios suben 100 %. La aprobación, 7 puntos.
:::
:::pista
Pasa a momios y vuelve.
:::
:::solución
La primera.
:::
### Regresión lineal con respuesta de sí o no
Tienes un experimento con respuesta de sí o no, y $x$ es haber recibido el programa. ¿Qué da una regresión común?
:::opciones
- La diferencia exacta de proporciones, y con error robusto sirve muy bien :: Correcto. Con dos grupos, la recta pasa por las dos proporciones.
- Un resultado sin sentido, porque puede salir de 0 y 1 :: Con $x$ de 0 y 1, los ajustados son dos proporciones.
- Lo mismo que la logística :: La logística da momios. Al pasarla a puntos sí coinciden.
:::
:::pista
¿Qué da la recta cuando $x$ solo vale 0 y 1?
:::
:::solución
La primera. Con variables continuas y probabilidades cerca de 0 o 1, la logística se comporta mejor.
:::
### Mayor cambio en puntos
Con $\beta$ chico, $r-1\approx\beta$ y el cambio es casi $\beta\,p_0(1-p_0)$. ¿En qué $p_0$ es mayor, y cuánto vale?
:::pista
Escribe $p(1-p)=\tfrac14-(p-\tfrac12)^2$.
:::
:::solución
En $p_0=\tfrac12$, con $\beta/4$. De ahí una regla rápida: divide el coeficiente entre 4 y tienes el mayor cambio posible en puntos, por unidad de $x$. Un coeficiente de 0.2 da como máximo 5 puntos.
:::

## Cuándo no vale
- **Si una variable separa perfectamente** los sí de los no, el coeficiente crece sin límite. El programa no siempre avisa.
- **Con muy pocos sí,** los coeficientes salen exagerados.
- **Con tres opciones o más,** va la [[multinomial|regresión con varias categorías]].
- **Independencia entre respuestas.** Con conglomerados hay que agrupar, igual que en una recta.
- **La razón de momios no es "veces más probable".** Cómo pasar de una a la otra está en [[momios-riesgo]], y cómo reportar puntos, en [[efecto-promedio]].
- **Una recta también sirve,** y se lee en puntos: [[recta-si-no]]. Si el resultado es una parte y no un sí o no, está [[regresion-proporcion]].
- **Si las variables son normales y los grupos parecidos,** el [[discriminante]] da casi lo mismo.

## En R
```r
m <- glm(voto ~ visita + edad, family = binomial, data = base)
exp(coef(m))                                       # razones de momios

p1 <- predict(m, transform(base, visita = 1), type = "response")
p0 <- predict(m, transform(base, visita = 0), type = "response")
mean(p1 - p0)                                      # efecto promedio en puntos

library(survey)                                    # con diseño
svyglm(voto ~ visita + edad, design = d, family = quasibinomial())
```

## Para el informe
:::anota
"La visita elevó la participación {1:en 14.6 puntos porcentuales}, de 23.1 a 37.8 % ({2:razón de momios de 2.0})."
1 arriba | lo que entiende cualquiera
2 abajo | para quien quiera rehacer la cuenta
:::

## De vuelta a Lohr
@lohr(11.5) hace la logística con encuestas complejas y muestra por qué el error común no sirve.

## Explícalo sin mirar
1. Qué son los momios, con un partido de fútbol.
1. Por qué una razón de momios de 2 no es "el doble de probable".
1. Por qué los puntos se promedian y los momios no.
1. Cómo pasarías una logística a una frase que entienda cualquiera.
