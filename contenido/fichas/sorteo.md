---
en: random assignment
simbolos: ["τ̂", RCT]
alias: [asignación aleatoria, aleatorización, experimento, ensayo aleatorizado, grupo de control, estimador de Neyman, randomized controlled trial, diferencia de medias]
preguntas: ["¿Por qué sortear quién recibe el programa?", "Los grupos salieron distintos, ¿falló el sorteo?", "¿Cómo calculo el error de una diferencia?"]
respuesta: "Con un sorteo, la diferencia entre los grupos acierta en promedio. Un sorteo suelto puede fallar, y el error estándar dice cuánto."
formula: '\hat\tau=\bar y_1-\bar y_0\qquad\widehat V(\hat\tau)=\frac{s_1^2}{n_1}+\frac{s_0^2}{n_0}'
figura: seis-sorteos
apuesta:
  p: "Hiciste bien el sorteo y el grupo con programa salió con bastantes más mujeres. ¿Qué pasó?"
  o: [Nada raro. Puede pasar en un sorteo correcto, El sorteo falló y hay que repetirlo, El resultado ya no sirve]
  x: "El sorteo no promete grupos iguales. Promete que ninguna diferencia previa tiene preferencia por un lado. Repetirlo hasta que te guste rompe esa promesa, salvo que lo planifiques y lo tomes en cuenta."
confunde:
  - [dos-sorteos, "Este sorteo decide quién recibe el programa. El otro decide a quién encuestas. Sirven para cosas distintas."]
  - [error-estandar, "Es la misma teoría: una parte de la población, sacada al azar. Ahora se restan dos promedios."]
---
## Notación
- $N,\;n_1,\;n_0$ | **Unidades en total, con programa y sin él.** | $4,\;2$ y $2$
- $T_i$ | **La indicadora del sorteo.** Vale 1 si a $i$ le tocó el programa. | si salen A y D: 1, 0, 0, 1
- $\bar y_1,\;\bar y_0$ | **Los promedios que ves** en cada grupo. | con A y D: $6.5$ y $5$
- $\hat\tau$ | **La diferencia de promedios.** | $1.5$
- $S_1^2,\;S_0^2$ | **Las varianzas de $Y(1)$ y de $Y(0)$** entre todas las unidades, con $N-1$ abajo. | $\tfrac53$ y $\tfrac{20}3$
- $S_\tau^2$ | **La varianza de los efectos.** No se puede estimar. | $\tfrac53$
- $s_1^2,\;s_0^2$ | **Las varianzas que ves** dentro de cada grupo. | con A y D: $4.5$ y $2$

## Definición y supuestos
**Asignación aleatoria completa.** De las $N$ unidades del estudio se eligen $n_1$ por sorteo, de modo que cada conjunto de $n_1$ tenga la misma probabilidad. Es una muestra aleatoria simple. Lo que se sortea es quién muestra su $Y(1)$, y los demás muestran su $Y(0)$.

Se supone que:
1. Los dos resultados posibles de cada unidad están fijos. Solo es aleatorio $T_i$.
1. Todos reciben lo que les tocó. Si no, ve [[ofrecido|lo ofrecido y lo recibido]].
1. No hay derrames ni casos perdidos.

No hace falta que los efectos sean iguales, ni que los datos tengan forma de campana, ni que las $N$ unidades vengan de una población mayor.

## Teorema
### a. Es insesgada
$$E(\hat\tau)=\tau$$
### b. Su varianza
$$V(\hat\tau)=\frac{S_1^2}{n_1}+\frac{S_0^2}{n_0}-\frac{S_\tau^2}N$$
### c. La cuenta usual no se queda corta
$$E\Bigl[\frac{s_1^2}{n_1}+\frac{s_0^2}{n_0}\Bigr]=V(\hat\tau)+\frac{S_\tau^2}N$$

## Demostración
### 1. Dos muestras de una misma población
El grupo con programa es una muestra aleatoria simple de los $Y_i(1)$. El de control lo es de los $Y_i(0)$. Por el capítulo 1, cada promedio es insesgado:
$$E(\hat\tau)=\bar Y(1)-\bar Y(0)=\tau$$
**Queda probado (a).** No se usó nada sobre cómo son las personas. El sorteo hizo todo el trabajo.
:::usa error-estandar
La media de una muestra aleatoria simple es insesgada.
:::
:::cuenta En las cuatro casas
Las seis diferencias son −1.5, 0, 1.5, 1.5, 3 y 4.5. Promedian 1.5.
:::
### 2. Convertir una resta en un promedio
Los dos promedios vienen del mismo sorteo, así que no son independientes. Conviene juntarlos. Usa que $1-T_i$ marca al control:
$$\begin{aligned}\hat\tau&=\frac1{n_1}\sum_{i=1}^{N}T_iY_i(1)-\frac1{n_0}\sum_{i=1}^{N}(1-T_i)Y_i(0)\\[6pt]&=\frac1{n_1}\sum_{i=1}^{N}T_i\,u_i-\frac1{n_0}\sum_{i=1}^{N}Y_i(0)\end{aligned}$$
con $u_i=Y_i(1)+\frac{n_1}{n_0}Y_i(0)$. El último término es fijo. Lo único que varía es el promedio de una muestra aleatoria simple de los $u_i$.
:::usa contrafactual
Qué resultado se observa en cada unidad.
:::
:::cuenta En las cuatro casas
Con $n_1=n_0$, $u_i$ es 7, 10, 13 y 16.
:::
### 3. Usar la varianza de siempre
$$V(\hat\tau)=\Bigl(1-\frac{n_1}N\Bigr)\frac{S_u^2}{n_1}=\frac{n_0}{N\,n_1}\,S_u^2$$
Falta $S_u^2$. Es la varianza de una suma:
$$S_u^2=S_1^2+\Bigl(\frac{n_1}{n_0}\Bigr)^2S_0^2+2\,\frac{n_1}{n_0}\,S_{10}$$
donde $S_{10}$ es la covarianza entre $Y(1)$ y $Y(0)$.
:::usa fpc
La varianza de la media de una muestra sin reemplazo.
:::
:::cuenta En las cuatro casas
$S_u^2=15$ y $V(\hat\tau)=\tfrac12\cdot\tfrac{15}2=3.75$.
:::
### 4. Cambiar la covarianza por los efectos
Como $\tau_i=Y_i(1)-Y_i(0)$, la varianza de una resta da $2S_{10}=S_1^2+S_0^2-S_\tau^2$. Al ponerlo y juntar lo que acompaña a cada una:
$$\begin{aligned}V(\hat\tau)&=S_1^2\Bigl[\frac{n_0}{Nn_1}+\frac1N\Bigr]\\[4pt]&\quad+S_0^2\Bigl[\frac{n_1}{Nn_0}+\frac1N\Bigr]-\frac{S_\tau^2}N\end{aligned}$$
El primer corchete es $\frac{n_0+n_1}{Nn_1}=\frac1{n_1}$, y el segundo, $\frac1{n_0}$. **Queda probado (b).**
:::usa covarianza
La varianza de una suma y la de una resta.
:::
:::cuenta En las cuatro casas
$$\tfrac56+\tfrac{10}3-\tfrac5{12}=3.75$$
:::
### 5. Lo que sí puedes calcular
Cada grupo es una muestra aleatoria simple, así que $E(s_1^2)=S_1^2$ y $E(s_0^2)=S_0^2$. La cuenta usual estima, en promedio, los dos primeros términos de (b). Le sobra $S_\tau^2/N$, que nunca es negativo. **Queda probado (c).**

Es un error hacia el lado prudente: el intervalo sale igual o más ancho de lo necesario. Solo es exacto si el efecto es el mismo para todos.
:::usa n-1
La varianza de una muestra es insesgada.
:::
:::cuenta En las cuatro casas
La cuenta usual promedia $\tfrac56+\tfrac{10}3=4.17$, y la real es 3.75.
:::

## Un ejemplo resuelto
Se sortean 400 hogares: 200 reciben una visita y 200 no. Tres meses después, los primeros gastan en agua 46 soles, con varianza 180. Los otros gastan 50, con varianza 220.

**La diferencia:** $46-50=-4$ soles.

**Su error estándar:**
$$\sqrt{\frac{180}{200}+\frac{220}{200}}=\sqrt2\approx1.41$$
**El intervalo del 95 %:** $-4\pm1.96\cdot1.41$, de $-6.8$ a $-1.2$ soles.

La visita bajó el gasto. Cuánto, con esta muestra, solo se sabe a grandes rasgos: entre 1 y 7 soles.
:::nota Sin corrección
Aquí no va $1-n/N$. Cada unidad solo muestra uno de sus dos resultados, así que nunca "entrevistaste a todos".
:::

## Problemas
### Error estándar de una diferencia
Con programa: 100 personas y varianza 25. Sin él: 400 personas y varianza 36. ¿Cuál es el error estándar de la diferencia?
:::respuesta 0.583
Correcto: √(0.25 + 0.09).
:::
:::si 0.34
Falta la raíz.
:::
:::si 0.8
Sumaste los dos errores estándar. Lo que se suma son las varianzas.
:::
:::si 0.4
Restaste las varianzas. Al restar dos promedios la incertidumbre se acumula.
:::
:::pista
Suma $s^2/n$ de cada grupo.
:::
:::solución
$\sqrt{25/100+36/400}=\sqrt{0.34}\approx0.583$.
:::
### Cómo repartir 400
Las dos varianzas son iguales. ¿Qué reparto de 400 personas da el error más chico?
:::opciones
- 200 y 200 :: Correcto. Cada persona de más en un grupo ayuda menos que la primera que falta en el otro.
- 100 y 300 :: La varianza sale 1/100 + 1/300, un tercio más que con 200 y 200.
- Da lo mismo, son 400 en total :: No depende solo del total. Prueba con 1 y 399.
:::
:::pista
Compara $\tfrac1{n_1}+\tfrac1{n_0}$ en cada caso.
:::
:::solución
$\tfrac1{200}+\tfrac1{200}=0.010$ y $\tfrac1{100}+\tfrac1{300}=0.0133$. Si un grupo variara más o costara menos, el mejor reparto ya no sería mitad y mitad.
:::
### El reparto óptimo
Demuestra que, con $n_1+n_0=N$ fijo y varianzas iguales, $\tfrac1{n_1}+\tfrac1{n_0}$ es mínimo cuando $n_1=n_0$.
:::pista
Súmalas y mira qué queda en el denominador.
:::
:::solución
$$\frac1{n_1}+\frac1{n_0}=\frac N{n_1n_0}$$
Es mínima cuando el producto es máximo. Con $n_1=\tfrac N2+d$ y $n_0=\tfrac N2-d$, el producto es $\tfrac{N^2}4-d^2$, que es máximo con $d=0$.
:::
### El mismo efecto para todos
Demuestra que si $\tau_i$ es igual para todas las unidades, entonces $S_1^2=S_0^2$ y la varianza de $\hat\tau$ es $S_0^2\bigl(\tfrac1{n_1}+\tfrac1{n_0}\bigr)$.
:::pista
Sumar una constante no cambia la varianza.
:::
:::solución
$Y_i(1)=Y_i(0)+\tau$, así que tienen la misma varianza. Además $S_\tau^2=0$. Se pone en (b) y sale lo pedido. Es la fórmula clásica con varianza común.
:::
### Emparejar antes de sortear
Se forman dos parejas parecidas: A con B, y C con D. Dentro de cada una se sortea quién recibe. Haz los cuatro sorteos posibles y calcula la varianza de $\hat\tau$.
:::respuesta 1.125
Correcto. Baja de 3.75 a 1.125 con las mismas cuatro casas.
:::
:::si 3.75
Esa es la del sorteo sin parejas. Aquí A y B no pueden salir juntas.
:::
:::pista
Solo pueden salir AC, AD, BC y BD.
:::
:::solución
Las diferencias son 0, 1.5, 1.5 y 3. Su promedio es 1.5 y su varianza, $(2.25+0+0+2.25)/4=1.125$.
:::

## Cuándo no vale
- **Si se sortearon escuelas o distritos,** $n$ es el número de escuelas, no el de alumnos: [[sortear-manzanas|sortear un programa por manzanas]].
- **Si se analizan solo los que cumplieron,** se rompe el sorteo.
- **Si un grupo se enteró y el otro se desanimó,** mides también ese desánimo.
- **No dice nada de otro lugar.** Ve [[otro-lugar|¿serviría en otro lugar?]].

## En R
```r
m1 <- 46; v1 <- 180; n1 <- 200
m0 <- 50; v0 <- 220; n0 <- 200
ee <- sqrt(v1 / n1 + v0 / n0)               # 1.414214
(m1 - m0) + c(-1, 1) * qnorm(0.975) * ee    # -6.771808 -1.228192
# Con los datos: t.test(y ~ grupo), que usa la misma cuenta
```

## Para el informe
"Se asignó por sorteo a 200 hogares a la visita y a 200 al control. La visita redujo el gasto en 4 soles (error estándar 1.4; IC 95 %: 1.2 a 6.8)."

## Dónde leerlo
- La evaluación de impacto en la práctica, capítulo 4.
- Imbens y Rubin, <i lang="en">Causal Inference for Statistics, Social, and Biomedical Sciences</i>, capítulo 6, sobre el enfoque de Neyman.
- @lohr(2.3): la teoría que usan los pasos 1 y 3.

## Explícalo sin mirar
1. Qué promete un sorteo y qué no promete.
1. Por qué el grupo con programa es una muestra aleatoria simple.
1. Por qué la cuenta usual del error estándar puede salir grande y nunca corta en promedio.
1. Por qué emparejar antes de sortear ayuda.
