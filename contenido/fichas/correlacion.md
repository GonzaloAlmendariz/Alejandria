---
en: Pearson correlation coefficient
simbolos: [r, "ρ", "r²", "R²"]
alias: [coeficiente de correlación, correlación de Pearson, Pearson, correlación lineal, correlation, coeficiente de determinación, z de Fisher, transformación de Fisher]
preguntas: ["¿Una correlación de 0.6 es alta?", "¿Qué quiere decir r al cuadrado?", "¿Cómo se saca el intervalo de una correlación?"]
respuesta: "La correlación dice qué tan cerca de una recta están dos variables y hacia dónde va. No tiene unidades, va de −1 a 1 y no dice qué causa qué."
formula: |
  $$\n{1}{r}=\frac{\n{2}{S_{xy}}}{\n{3}{s_x\,s_y}}$$
  1 arriba | va de −1 a 1
  2 arriba | la covarianza: si suben juntas, es positiva
  3 abajo | las dos desviaciones, para quitar las unidades
  lee | la correlación es la covarianza dividida entre las dos desviaciones estándar.
figura: correlacion
calculadora: correlacion
apuesta:
  p: "Las horas de estudio y la nota tienen correlación 0.6. ¿Qué parte de la variación de las notas va con las horas?"
  o: ["36 %", "60 %", "40 %"]
  x: "Es el cuadrado: 0.6² = 0.36. El otro 64 % varía entre alumnos que estudian lo mismo."
confunde:
  - [covarianza, "**\"Si la correlación es cero, no hay relación.\"** Es falso. No hay relación en línea recta. Con los valores −2, −1, 0, 1 y 2 y sus cuadrados, uno determina al otro y la correlación es cero. La covarianza mide lo mismo con unidades."]
  - [recta, "La recta dice cuánto cambia una variable cuando la otra sube uno. La correlación dice qué tan cerca de la recta están los puntos. Una pendiente grande puede ir con una correlación chica."]
  - [causas, "Una correlación aparece también cuando las dos variables tienen una causa común."]
---
## Notación
La letra griega es de la población y la latina, de la muestra:
:::anota
$$\n{1}{\rho}\qquad\n{2}{r}$$
1 abajo | la correlación real; se lee "ro"
2 abajo | la que calculas con tus datos
:::

En las cuatro casas viven 1, 3, 2 y 6 personas, y gastan 2, 4, 6 y 8 soles.
- $r$ | **La correlación.** En la población se escribe $\rho$. | $0.84$
- $\beta$ | **La pendiente** de la recta que predice $Y$ con $X$. | $1$ sol por persona
- $e$ | **El residuo:** lo que le falta a la recta para llegar al dato. | $-1,-1,2,0$
- $r^2$ | **El coeficiente de determinación.** La parte de la variación de $Y$ que acompaña a $X$. | $0.70$
- $\operatorname{artanh}$ | **La transformación de Fisher.** Estira los valores cercanos a 1 y a −1. Solo aparece en el ejemplo. |

### Símbolos de fichas anteriores
- $X,\;Y$ | **Las dos variables,** medidas en la misma unidad. | personas y gasto
- $S_{xy}$ | **La covarianza de los datos.** | $\tfrac{14}3$
- $s_x,\;s_y$ | **Las dos desviaciones estándar.** | $2.16$ y $2.58$
- $\sigma_X,\;\sigma_Y$ | **Las mismas, en la población.** |
- $a,\;b$ | **Constantes.** Aquí, un cambio de unidades. |

## Definición y supuestos
Primero se pone cada variable en desviaciones estándar. Después se promedia el producto:
:::anota
$$\rho=E\Bigl[\n{1}{\frac{X-\mu_X}{\sigma_X}}\cdot\n{2}{\frac{Y-\mu_Y}{\sigma_Y}}\Bigr]$$
1 arriba | a cuántas desviaciones de su media está $X$
2 abajo | lo mismo con $Y$
:::

Vale 1 o −1 solo si los puntos están exactamente sobre una recta. Que no pueda pasar de ahí está demostrado en [[covarianza|Covarianza]].

Se supone que:
1. Cada par de datos viene de la misma persona, hogar o distrito.
1. Las dos variables varían. Si todos tienen el mismo valor en una, no hay correlación que calcular.
1. La relación se parece a una recta. La fórmula da un número aunque no sea así, y ese número engaña.

Para el intervalo del ejemplo se supone además una muestra simple y una nube con forma de elipse.

## Teorema
### a. No depende de las unidades
:::anota
$$\operatorname{Corr}(\n{1}{a}X+\n{2}{b},\,Y)=\n{3}{\pm}\operatorname{Corr}(X,Y)$$
1 arriba | pasar de soles a dólares
2 abajo | sumar una cantidad fija
3 arriba | solo cambia el signo, si $a$ es negativa
:::
### b. Pendiente en desviaciones estándar
:::anota
$$\n{1}{\beta}=\n{2}{\rho}\cdot\n{3}{\frac{\sigma_Y}{\sigma_X}}$$
1 arriba | cuánto cambia $Y$ cuando $X$ sube uno
2 abajo | sin unidades
3 arriba | devuelve las unidades: soles por persona
:::
### c. Parte de la variación
:::anota
$$V(\n{1}{e})=(1-\n{2}{\rho^2})\,V(Y)$$
1 arriba | lo que varía alrededor de la recta
2 abajo | la parte de la variación que va con la recta
:::

## Demostración
**El plan.** Los tres resultados salen de escribir la correlación con su covarianza y ver qué se cancela. En (a), la constante aparece arriba y abajo. En (b) se compara con la fórmula de la pendiente. En (c) se abre la varianza del residuo, y al reemplazar la pendiente se juntan dos términos.

### 1. Cambio de unidades
La constante $b$ no cambia ni la covarianza ni la desviación. La $a$ sale de las dos:
:::anota
$$\frac{\operatorname{Cov}(aX+b,Y)}{\sigma_{aX+b}\,\sigma_Y}=\frac{\n{1}{a}\operatorname{Cov}(X,Y)}{\n{2}{\lvert a\rvert}\,\sigma_X\sigma_Y}$$
1 arriba | sale con su signo
2 abajo | una desviación nunca es negativa: sale sin signo
:::

Queda $a/\lvert a\rvert$, que es 1 o −1. **Queda probado (a).**
:::usa varianzas b
La varianza de $aX+b$ es $a^2V(X)$, y su raíz es $\lvert a\rvert\sigma_X$.
:::
:::casas
Si el gasto se mide en céntimos, la covarianza se multiplica por 100 y la desviación también. $r$ sigue en 0.84.
:::
### 2. La pendiente
:::anota
$$\beta=\frac{\n{1}{\operatorname{Cov}(X,Y)}}{\sigma_X^2}=\frac{\n{2}{\rho\,\sigma_X\sigma_Y}}{\sigma_X^2}=\rho\,\frac{\sigma_Y}{\sigma_X}$$
1 arriba | la pendiente de la recta
2 arriba | la definición de $\rho$, despejada
:::

**Queda probado (b).** Dicho de otra forma: si $X$ sube una desviación estándar, la recta sube $\rho$ desviaciones estándar.
:::usa recta
La pendiente es la covarianza entre la varianza de $X$.
:::
:::casas
$0.837\cdot2.582/2.160=1$: la recta sube 1 sol por persona.
:::
### 3. Lo que queda alrededor de la recta
El residuo es $Y-\beta X$ menos una constante, que no cambia la varianza:
:::anota
$$\begin{aligned}V(e)&=V(Y)+\n{1}{\beta^2V(X)}-\n{2}{2\beta\operatorname{Cov}(X,Y)}\\[16pt]&=V(Y)-\n{3}{\frac{\operatorname{Cov}(X,Y)^2}{V(X)}}\\[16pt]&=V(Y)\,(1-\rho^2)\end{aligned}$$
1 derecha | es $\operatorname{Cov}^2/V(X)$, al reemplazar $\beta$
2 derecha | es dos veces lo mismo
3 derecha | es $\rho^2\,V(Y)$, por la definición de $\rho$
:::

**Queda probado (c).**
:::usa covarianza b
La varianza de una resta lleva la covarianza dos veces.
:::
:::casas
Los residuos son $-1,-1,2$ y $0$. Sus cuadrados suman 6 y los de las distancias a la media, 20. $6/20=0.30=1-0.70$.
:::

## Un ejemplo resuelto
En 50 alumnos, las horas de estudio y la nota tienen $r=0.6$.

**Cuánto va con las horas:** $0.6^2=0.36$, el 36 % de la variación de las notas.

**Qué tan segura es:** una correlación no puede pasar de 1, así que su intervalo no es parejo. Se calcula en otra escala y se vuelve:
:::anota
$$\n{1}{\operatorname{artanh}(0.6)}=0.693\qquad\text{margen}=\n{2}{\frac{1.96}{\sqrt{50-3}}}=0.286$$
1 arriba | la escala de Fisher, donde el error es parejo
2 abajo | depende solo de cuántos casos hay
:::

Los extremos son 0.407 y 0.979. De vuelta con la tangente hiperbólica: de 0.39 a 0.75. El intervalo se alarga más hacia abajo que hacia arriba.

Con 50 casos, una correlación de 0.6 puede ser una de 0.4. Con 400 casos y $r=0.5$, el intervalo va de 0.42 a 0.57.

## Problemas
### Parte de la variación
Dos preguntas tienen correlación −0.3. ¿Qué porcentaje de la variación de una va con la otra?
:::respuesta 9 %
Correcto.
:::
:::si -9
Un cuadrado no es negativo.
:::
:::si 30
Falta elevar al cuadrado.
:::
:::pista
$r^2$.
:::
:::solución
$(-0.3)^2=0.09$, el 9 %. El signo dice la dirección y se pierde al elevar al cuadrado.
:::
### De la correlación a la pendiente
La correlación entre años de estudio e ingreso es 0.4. La desviación estándar es de 4 años y de 1000 soles. ¿Cuántos soles sube la recta por cada año?
:::respuesta 100
Correcto.
:::
:::si 400
Eso es lo que sube por una desviación estándar de estudio, que son 4 años.
:::
:::si 0.0016
Dividiste las desviaciones al revés. Arriba va la del ingreso.
:::
:::pista
Resultado (b), con el ingreso arriba.
:::
:::solución
$0.4\cdot1000/4=100$ soles por año.
:::
### Correlación entre distritos
Entre 43 distritos, la correlación entre pobreza y desnutrición es 0.85. ¿Qué se puede decir de los hogares?
:::opciones
- Poco: entre hogares la correlación puede ser mucho menor :: Correcto. Al promediar por distrito desaparece lo que varía entre los hogares de cada uno.
- Que el 72 % de la desnutrición de un hogar se debe a su pobreza :: Mezcla dos errores: pasa de distritos a hogares y de asociación a causa.
- Que un hogar pobre tiene 85 % de probabilidad de desnutrición :: Una correlación no es una probabilidad.
:::
:::pista
¿Qué son los 43 puntos de la nube?
:::
:::solución
Cada punto es un promedio de miles de hogares. Un promedio varía mucho menos que un hogar, y la nube se ve más angosta. Aplicar a personas una relación medida entre grupos se llama falacia ecológica.
:::
### Selección por puntaje
En los postulantes a una beca, el puntaje de la prueba y las notas del primer año tendrían correlación 0.6. Solo se observan las notas de quienes entraron, que son los de puntaje más alto. ¿Cómo será la correlación entre ellos?
:::opciones
- Menor que 0.6 :: Correcto. Con menos variación en el puntaje, lo que no depende de él pesa más.
- Mayor, porque son los mejores :: Que sean altos no los acerca a la recta.
- Igual, porque la relación no cambió :: La recta puede ser la misma. La correlación también depende de cuánto varía $X$.
:::
:::pista
En $r=\beta\,\sigma_X/\sigma_Y$, ¿qué pasa si $\sigma_X$ baja?
:::
:::solución
Al quedarse con los puntajes altos, $\sigma_X$ baja y la dispersión alrededor de la recta no. La correlación baja aunque la prueba prediga igual de bien. Con ese dato no se puede concluir que la prueba no sirve.
:::
### Correlación de la suma
$X$ e $Y$ tienen la misma varianza y correlación $\rho$. Demuestra que $X+Y$ y $X-Y$ no están correlacionadas.
:::pista
Abre $\operatorname{Cov}(X+Y,\,X-Y)$.
:::
:::solución
$$\begin{aligned}\operatorname{Cov}(X+Y,X-Y)&=V(X)-\operatorname{Cov}(X,Y)\\[4pt]&\quad+\operatorname{Cov}(X,Y)-V(Y)\\[4pt]&=V(X)-V(Y)=0\end{aligned}$$
Se usa al comparar dos mediciones: el promedio y la diferencia dan información distinta.
:::

## Cuándo no vale
- **Mira siempre la nube de puntos.** Una curva, dos grupos separados o un solo punto lejano pueden dar cualquier correlación.
- **No hay una escala de "alta" y "baja" que valga para todo.** Entre dos preguntas de actitud, 0.3 es común. Entre dos mediciones de lo mismo, 0.7 es poco.
- **Un grupo elegido por su valor extremo** suele salir menos extremo la segunda vez: [[regresion-media|regresión a la media]].
- **La medición imprecisa la reduce.** Si las dos variables se miden con error, la correlación observada es menor que la real: [[fiabilidad|fiabilidad]].
- **En una muestra por conglomerados,** el intervalo de Fisher sale demasiado angosto.
- **Con promedios de distritos o países,** la correlación habla de lugares y no de personas: [[falacia-ecologica|falacia ecológica]].
- **Una correlación alta no dice que dos medidas den lo mismo.** Para eso se miran las diferencias: [[limites-acuerdo]].
- **Entre dos series de años** sale alta casi siempre: [[dos-tendencias]].
- **Para quitar lo que explica una tercera variable** está la [[correlacion-parcial]].
- **Con preguntas de pocas opciones** sale más baja que la relación entre las opiniones: [[policorica]].
- **Con pocos casos el intervalo es muy ancho.** Cuántos hacen falta está en [[muestra-correlacion]].
- **Las dos variables son partes de un mismo total.** La correlación sale negativa por la suma: [[suma-fija]].

## En R
```r
personas <- c(1, 3, 2, 6)
gasto <- c(2, 4, 6, 8)
cor(personas, gasto)                               # 0.8367
coef(lm(gasto ~ personas))                         # 2 y 1
r <- 0.6; n <- 50
tanh(atanh(r) + c(-1, 1) * 1.96 / sqrt(n - 3))     # 0.386 0.753
```

## Para el informe
:::anota
"Las horas de estudio y la nota tienen {1:correlación de 0.60} ({2:IC 95 %: 0.39 a 0.75}; n = 50)."
1 arriba | qué tan cerca de una recta
2 abajo | no es parejo hacia los dos lados
:::

Acompáñala con la nube de puntos o di que se revisó.

## Dónde leerlo
<a href="https://openintro-ims.netlify.app/model-slr" target="_blank" rel="noreferrer">Introduction to Modern Statistics</a>, capítulo 7, en inglés: correlación, recta y $r^2$. @lohr(4.1) la usa para decidir cuándo conviene un estimador de razón.

## Explícalo sin mirar
1. Por qué la correlación no cambia si pasas de soles a dólares.
1. Qué relación hay entre la correlación y la pendiente.
1. Qué quiere decir que $r^2$ sea 0.36.
1. Por qué baja la correlación al observar solo un tramo de $X$.
:::modelo Qué quiere decir que $r^2$ sea 0.36.
Las notas varían de un alumno a otro. Si se predicen con una recta según las horas de estudio, lo que queda sin predecir varía menos: tiene el 64 % de la varianza original. El 36 % restante es la parte que acompaña a las horas. No dice que estudiar cause ese 36 %.
- Compara la varianza alrededor de la recta con la varianza total.
- Es una parte de la varianza, no de las personas.
- Describe una asociación, no una causa.
falta | Decir que la recta acierta en el 36 % de los alumnos.
:::
