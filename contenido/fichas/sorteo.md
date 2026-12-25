---
en: random assignment
simbolos: ["τ̂", RCT]
alias: [asignación aleatoria, aleatorización, experimento, ensayo aleatorizado, grupo de control, estimador de Neyman, randomized controlled trial, diferencia de medias]
preguntas: ["¿Por qué sortear quién recibe el programa?", "Los grupos salieron distintos, ¿falló el sorteo?", "¿Cómo calculo el error de una diferencia?"]
respuesta: "Con un sorteo, la diferencia entre los grupos acierta en promedio. Un sorteo suelto puede fallar, y el error estándar dice cuánto."
formula: |
  $$\n{1}{\hat\tau}=\n{2}{\bar y_1-\bar y_0}\qquad\widehat V(\hat\tau)=\n{3}{\frac{s_1^2}{n_1}}+\n{4}{\frac{s_0^2}{n_0}}$$
  1 arriba | el efecto estimado: por eso el sombrero
  2 abajo | promedio con programa menos promedio sin él
  3 arriba | la varianza de un promedio
  4 abajo | más la del otro
  lee | el efecto es la resta de los dos promedios, y su varianza es la suma de las varianzas de esos promedios.
figura: seis-sorteos
apuesta:
  p: "Hiciste bien el sorteo y el grupo con programa salió con bastantes más mujeres. ¿Qué pasó?"
  o: [Nada raro. Puede pasar en un sorteo correcto, El sorteo falló y hay que repetirlo, El resultado ya no sirve]
  x: "El sorteo no garantiza grupos iguales. Garantiza que ninguna diferencia previa favorezca siempre a un lado. Repetirlo hasta obtener el resultado que prefieres anula esa garantía, salvo que lo planifiques y lo tomes en cuenta."
confunde:
  - [error-estandar, "**\"Un buen sorteo deja los dos grupos iguales.\"** Es falso. Los deja iguales en promedio, contando todos los sorteos posibles. Uno solo puede salir desparejo, y el error estándar mide cuánto afecta eso. Es la misma teoría, con la resta de dos promedios."]
  - [dos-sorteos, "Este sorteo decide quién recibe el programa. El otro decide a quién encuestas. Sirven para cosas distintas."]
---
## Notación
El numerito de abajo dice de qué grupo hablas:
:::anota
$$\n{1}{\hat\tau}=\bar y_{\n{2}{1}}-\bar y_{\n{3}{0}}$$
1 arriba | la letra tau, para el efecto; el sombrero dice "estimado"
2 abajo | los que recibieron
3 arriba | los que no
:::

- $N,\;n_1,\;n_0$ | **Unidades en total, con programa y sin él.** | $4,\;2$ y $2$
- $T_i$ | **La indicadora del sorteo.** Vale 1 si a $i$ le tocó el programa. | si salen A y D: 1, 0, 0, 1
- $\bar y_1,\;\bar y_0$ | **Los promedios que ves** en cada grupo. | con A y D: $6.5$ y $5$
- $\hat\tau$ | **La diferencia de promedios.** | $1.5$
- $S_1^2,\;S_0^2$ | **Las varianzas de $Y(1)$ y de $Y(0)$** entre todas las unidades, con $N-1$ abajo. | $\tfrac53$ y $\tfrac{20}3$
- $S_\tau^2$ | **La varianza de los efectos.** No se puede estimar. | $\tfrac53$
- $s_1^2,\;s_0^2$ | **Las varianzas que ves** dentro de cada grupo. | con A y D: $4.5$ y $2$
- $u_i=Y_i(1)+\tfrac{n_1}{n_0}Y_i(0)$ | **Los dos resultados de una unidad en un solo número.** Sirve para el paso 2. | $7,10,13,16$
- $S_u^2$ | **La varianza de los $u_i$.** | $15$
- $S_{10}$ | **La covarianza entre $Y(1)$ y $Y(0)$.** No se puede estimar. | $\tfrac{10}3$

### Símbolos de fichas anteriores
- $Y_i(1),\;Y_i(0)$ | **Lo que tendría $i$ con el programa y sin él.** | $5,6,7,8$ y $2,4,6,8$
- $\bar Y(1),\;\bar Y(0)$ | **Sus promedios en todas las unidades.** | $6.5$ y $5$

## Definición y supuestos
**Asignación aleatoria completa.** De las $N$ unidades del estudio se eligen $n_1$ por sorteo, de modo que cada conjunto de $n_1$ tenga la misma probabilidad. Es una muestra aleatoria simple. Lo que se sortea es quién muestra su $Y(1)$, y los demás muestran su $Y(0)$.

Se supone que:
1. Los dos resultados posibles de cada unidad están fijos. Solo es aleatorio $T_i$.
1. Todos reciben lo que les tocó. Si no, ve [[ofrecido|efecto de ofrecer y de recibir]].
1. No hay derrames ni casos perdidos.

No hace falta que los efectos sean iguales, ni que los datos tengan forma de campana, ni que las $N$ unidades vengan de una población mayor.

## Teorema
### a. Diferencia insesgada
:::anota
$$\n{1}{E(\hat\tau)}=\n{2}{\tau}$$
1 arriba | el promedio de todos los sorteos posibles
2 abajo | el efecto verdadero
:::
### b. Varianza de la diferencia
:::anota
$$V(\hat\tau)=\n{1}{\frac{S_1^2}{n_1}+\frac{S_0^2}{n_0}}-\n{2}{\frac{S_\tau^2}N}$$
1 arriba | la varianza de cada promedio, sumadas
2 abajo | cuánto cambia el efecto entre personas: no se ve
:::
### c. Estimador usual de la varianza
:::anota
$$E\Bigl[\n{1}{\frac{s_1^2}{n_1}+\frac{s_0^2}{n_0}}\Bigr]=V(\hat\tau)+\n{2}{\frac{S_\tau^2}N}$$
1 arriba | la cuenta que haces con tus datos
2 abajo | lo que sale de más
:::

## Demostración
**El plan.** Los dos promedios salen del mismo sorteo: quien cae en un grupo falta en el otro. No son independientes, y sus varianzas no se pueden sumar sin más. Por eso la resta se escribe como un solo promedio, el de una muestra simple, y se usa la varianza del capítulo 1. Queda un término que no se puede ver, y el paso 5 dice qué pasa al dejarlo fuera.

### 1. Dos muestras de una población
El grupo con programa es una muestra aleatoria simple de los $Y_i(1)$. El de control lo es de los $Y_i(0)$. Por el capítulo 1, cada promedio es insesgado:
:::anota
$$E(\hat\tau)=\n{1}{\bar Y(1)}-\n{2}{\bar Y(0)}=\tau$$
1 arriba | la esperanza del grupo con programa
2 abajo | la del control
:::
**Queda probado (a).** La demostración solo usa el sorteo, y no supone nada sobre las personas.
:::usa error-estandar a
La media de una muestra aleatoria simple es insesgada.
:::
:::cuenta En las cuatro casas
Las seis diferencias son −1.5, 0, 1.5, 1.5, 3 y 4.5. Promedian 1.5.
:::
### 2. Resta escrita como promedio
Los dos promedios vienen del mismo sorteo, así que no son independientes. Conviene juntarlos. Usa que $1-T_i$ marca al control:
:::anota
$$\begin{aligned}\hat\tau&=\frac1{n_1}\sum_{i=1}^{N}T_iY_i(1)-\frac1{n_0}\sum_{i=1}^{N}{\n{1}{(1-T_i)}}Y_i(0)\\[16pt]&=\frac1{n_1}\sum_{i=1}^{N}{\n{2}{T_i\,u_i}}-\frac1{n_0}\sum_{i=1}^{N}Y_i(0)\end{aligned}$$
1 derecha | vale 1 en el control
2 derecha | todo el azar queda en una sola suma
:::
con $u_i=Y_i(1)+\frac{n_1}{n_0}Y_i(0)$. El último término es fijo. Lo único que varía es el promedio de una muestra aleatoria simple de los $u_i$.
:::usa contrafactual a
Qué resultado se observa en cada unidad.
:::
:::cuenta En las cuatro casas
Con $n_1=n_0$, $u_i$ es 7, 10, 13 y 16.
:::
### 3. Varianza de un promedio
:::anota
$$V(\hat\tau)=\Bigl(\n{1}{1-\frac{n_1}N}\Bigr)\n{2}{\frac{S_u^2}{n_1}}=\n{3}{\frac{n_0}{N\,n_1}}\,S_u^2$$
1 arriba | la corrección por no repetir
2 abajo | la varianza de un promedio
3 arriba | lo mismo, porque $N-n_1$ es $n_0$
:::
Falta $S_u^2$. Es la varianza de una suma:
:::anota
$$S_u^2=\n{1}{S_1^2}+\Bigl(\frac{n_1}{n_0}\Bigr)^2\n{2}{S_0^2}+2\,\frac{n_1}{n_0}\,\n{3}{S_{10}}$$
1 arriba | con programa
2 abajo | sin programa
3 arriba | cómo van juntos: no se puede estimar
:::
donde $S_{10}$ es la covarianza entre $Y(1)$ y $Y(0)$.
:::usa fpc b
La varianza de la media de una muestra sin reemplazo.
:::
:::cuenta En las cuatro casas
$S_u^2=15$ y $V(\hat\tau)=\tfrac12\cdot\tfrac{15}2=3.75$.
:::
### 4. Covarianza en función de los efectos
Como $\tau_i=Y_i(1)-Y_i(0)$, la varianza de una resta da $2S_{10}=S_1^2+S_0^2-S_\tau^2$. Al ponerlo y juntar lo que acompaña a cada una:
:::anota
$$\begin{aligned}V(\hat\tau)&=S_1^2\Bigl[\n{1}{\frac{n_0}{Nn_1}+\frac1N}\Bigr]\\[16pt]&\quad+S_0^2\Bigl[\n{2}{\frac{n_1}{Nn_0}+\frac1N}\Bigr]-\frac{S_\tau^2}N\end{aligned}$$
1 derecha | se junta en $\frac1{n_1}$
2 derecha | y este en $\frac1{n_0}$
:::
Los dos se juntan porque $n_0+n_1=N$. **Queda probado (b).**
:::usa covarianza b
La varianza de una suma y la de una resta.
:::
:::cuenta En las cuatro casas
$$\tfrac56+\tfrac{10}3-\tfrac5{12}=3.75$$
:::
### 5. Sesgo del estimador usual
Cada grupo es una muestra aleatoria simple, así que $E(s_1^2)=S_1^2$ y $E(s_0^2)=S_0^2$. La cuenta usual estima, en promedio, los dos primeros términos de (b). Le sobra $S_\tau^2/N$, que nunca es negativo. **Queda probado (c).**

El error es conservador: el intervalo sale igual o más ancho de lo necesario. Solo es exacto si el efecto es el mismo para todos.
:::usa n-1 c
La varianza de una muestra es insesgada.
:::
:::cuenta En las cuatro casas
La cuenta usual promedia $\tfrac56+\tfrac{10}3=4.17$, y la real es 3.75.
:::

## Un ejemplo resuelto
Se sortean 400 hogares: 200 reciben una visita y 200 no. Tres meses después, los primeros gastan en agua 46 soles, con varianza 180. Los otros gastan 50, con varianza 220.

**La diferencia:** $46-50=-4$ soles.

**Su error estándar:**
:::anota
$$\sqrt{\n{1}{\frac{180}{200}}+\n{2}{\frac{220}{200}}}=\sqrt2\approx1.41$$
1 arriba | los visitados
2 abajo | los demás: las varianzas se suman
:::
**El intervalo del 95 %:**
:::anota
$$\n{1}{-4}\pm\n{2}{1.96\cdot1.41}\;\Rightarrow\;\n{3}{(-6.8,\;-1.2)}$$
1 arriba | gastan 4 soles menos
2 abajo | unos 2.8 a cada lado
3 arriba | no llega a cero
:::

La visita bajó el gasto. Cuánto, con esta muestra, solo se sabe a grandes rasgos: entre 1 y 7 soles.
:::nota Ausencia de la corrección finita
Aquí no va $1-n/N$. Cada unidad solo muestra uno de sus dos resultados, así que nunca "entrevistaste a todos".
:::

## Problemas
### Error estándar de la diferencia
Con programa: 100 personas y varianza 25. Sin él: 400 personas y varianza 36. ¿Cuál es el error estándar de la diferencia?
:::respuesta 0.583
Correcto: √(0.25 + 0.09).
:::
:::si 0.34 sin-raiz
Falta la raíz.
:::
:::si 0.8 resta
Sumaste los dos errores estándar. Lo que se suma son las varianzas.
:::
:::si 0.4 resta
Restaste las varianzas. Al restar dos promedios la incertidumbre se acumula.
:::
:::pista
Suma $s^2/n$ de cada grupo.
:::
:::solución
:::anota
$$\sqrt{\n{1}{\frac{25}{100}}+\n{2}{\frac{36}{400}}}=0.583$$
1 arriba | 0.25: menos gente, más varianza
2 abajo | 0.09: cuatro veces más gente
:::
:::
### Reparto de 400 personas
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
### Demostración del reparto óptimo
Demuestra que, con $n_1+n_0=N$ fijo y varianzas iguales, $\tfrac1{n_1}+\tfrac1{n_0}$ es mínimo cuando $n_1=n_0$.
:::pista
Súmalas y mira qué queda en el denominador.
:::
:::solución
:::anota
$$\frac1{n_1}+\frac1{n_0}=\frac {\n{1}{N}}{\n{2}{n_1n_0}}$$
1 arriba | fijo: es toda la gente que tienes
2 abajo | el producto es máximo mitad y mitad
:::
Es mínima cuando el producto es máximo. Con $n_1=\tfrac N2+d$ y $n_0=\tfrac N2-d$, el producto es $\tfrac{N^2}4-d^2$, que es máximo con $d=0$.
:::
### Varianza con efecto constante
Demuestra que si $\tau_i$ es igual para todas las unidades, entonces $S_1^2=S_0^2$ y la varianza de $\hat\tau$ es $S_0^2\bigl(\tfrac1{n_1}+\tfrac1{n_0}\bigr)$.
:::pista
Sumar una constante no cambia la varianza.
:::
:::solución
$Y_i(1)=Y_i(0)+\tau$, así que tienen la misma varianza. Además $S_\tau^2=0$. Se pone en (b) y sale lo pedido. Es la fórmula clásica con varianza común.
:::
### Sorteo dentro de parejas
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
Las diferencias son 0, 1.5, 1.5 y 3, y promedian 1.5.
:::anota
$$\frac{\n{1}{2.25}+\n{2}{0+0}+2.25}4=1.125$$
1 arriba | el que da 0 falla por 1.5; al cuadrado
2 arriba | dos sorteos aciertan justo
:::
:::

## Cuándo no vale
- **Si se sortearon escuelas o distritos,** $n$ es el número de escuelas, no el de alumnos: [[sortear-manzanas|asignación por manzanas]].
- **Si se analizan solo los que cumplieron,** se rompe el sorteo.
- **Si un grupo se enteró y el otro se desanimó,** mides también ese desánimo.
- **Un buen sorteo también puede dejar grupos distintos,** sobre todo si son pocos: ve [[balance|balance inicial]] y [[sorteo-estratos|sorteo por estratos]].
- **No dice nada de otro lugar.** Ve [[otro-lugar|validez externa]].
- **El sorteo no evita que se mida distinto a cada grupo.** Quien mide no debería saber a cuál pertenece: [[medir-a-ciegas]].

## En R
```r
m1 <- 46; v1 <- 180; n1 <- 200
m0 <- 50; v0 <- 220; n0 <- 200
ee <- sqrt(v1 / n1 + v0 / n0)               # 1.414214
(m1 - m0) + c(-1, 1) * qnorm(0.975) * ee    # -6.771808 -1.228192
# Con los datos: t.test(y ~ grupo), que usa la misma cuenta
```

## Para el informe
:::anota
"Se asignó {1:por sorteo} a 200 hogares a la visita y a 200 al control. La visita redujo el gasto en 4 soles (error estándar 1.4; {2:IC 95 %: 1.2 a 6.8})."
1 arriba | lo que te deja hablar de causa
2 abajo | cuánto pudo ser
:::

## Dónde leerlo
- La evaluación de impacto en la práctica, capítulo 4.
- Imbens y Rubin, <i lang="en">Causal Inference for Statistics, Social, and Biomedical Sciences</i>, capítulo 6, sobre el enfoque de Neyman.
- @lohr(2.3): la teoría que usan los pasos 1 y 3.

## Explícalo sin mirar
1. Qué promete un sorteo y qué no promete.
1. Por qué el grupo con programa es una muestra aleatoria simple.
1. Por qué la cuenta usual del error estándar puede salir grande y nunca corta en promedio.
1. Por qué emparejar antes de sortear ayuda.
