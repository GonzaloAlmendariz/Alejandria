---
en: finite population correction
simbolos: [fpc, "1 − n/N", f]
alias: [corrección por población finita, factor de corrección, cpf, población finita, fracción de muestreo, sin reemplazo, sampling fraction, sorteo sin reposición, sampling without replacement, hipergeométrica, sin reposición]
preguntas: ["¿Importa si encuesté a casi todos?", "Mi población es chica, ¿la fórmula cambia?", "Mi población es de unos cientos de docentes, ¿qué hago?", "¿Necesito más entrevistas si la ciudad es más grande?"]
respuesta: "Achica la varianza cuando entrevistas a buena parte de la población: queda menos gente cuyo dato no conoces."
formula: |
  $$\n{1}{V(\bar y)}=\Bigl(\n{2}{1-\frac nN}\Bigr)\frac{{\n{3}{S^2}}}{\n{4}{n}}$$
  1 arriba | cuánto se mueve el promedio entre sorteos
  2 abajo | la parte que no entrevistaste
  3 arriba | cuánto se diferencian los hogares
  4 abajo | a cuántos entrevistaste
  lee | la varianza entre hogares, dividida entre los entrevistados y multiplicada por la parte que faltó entrevistar.
figura: correccion
calculadora: fpc
apuesta:
  p: "Vas a sortear 1000 personas en una ciudad de 100 000 y otras 1000 en un país de 30 millones, igual de variados. ¿Dónde sale más precisa?"
  o: [Casi igual en los dos, En la ciudad por mucho, En el país por mucho]
  x: "La corrección es 0.990 en la ciudad y 0.99997 en el país. En error estándar la diferencia es de medio por ciento."
confunde:
  - [cuanta-gente, "**\"Un país de 30 millones necesita una muestra mucho mayor que una ciudad de 100 000.\"** Es falso. Lo que cuenta es a cuánta gente entrevistas. El tamaño de la población se nota solo si entrevistas a buena parte de ella. La otra cuenta supone una población enorme, y con esta corrección se ajusta."]
  - [n-1, "Dividir entre n − 1 corrige la varianza de los datos. Esta corrección es de la varianza del promedio, y se debe a que no repites personas."]
---
## Notación
Aquí aparecen dos letras parecidas que no son lo mismo:
:::anota
$$\n{1}{Y_k}\qquad\qquad\n{2}{y_i}$$
1 arriba | el papel que saques en el turno $k$: puede ser cualquiera
2 abajo | el gasto de la casa $i$: está escrito desde antes
:::

- $f=n/N$ | **La fracción de muestreo.** Qué parte de la población entrevistas. | $\tfrac24$
- $1-n/N$ | **La corrección.** Multiplica a la varianza. | $\tfrac12$
- $\sigma^2$ | **La varianza de un solo sorteo.** Divide entre $N$. | $5$
- $S^2$ | **La misma, dividiendo entre $N-1$.** $$S^2=\frac N{N-1}\,\sigma^2$$ | $\tfrac{20}3$
- $Y_k$ | **El dato que sale en el sorteo número $k$.** Es aleatorio, a diferencia de $y_i$, que es de una casa fija. | $Y_1$ puede ser 2, 4, 6 u 8
- $n_0$ | **La muestra que haría falta** si la población fuera enorme. | se usa al final
- $\gamma$ | **La covarianza entre dos extracciones.** Se lee "gamma". | $-\tfrac53$
- $k$ | **El número de la extracción.** | $1$ o $2$

### Símbolos de fichas anteriores
- $\bar y,\;\bar y_{\mathcal U}$ | **El promedio de la muestra y el de la población.** |

## Definición y supuestos
Compara dos maneras de sacar $n$ papeles de una bolsa con $N$. **Con reemplazo,** devuelves cada papel antes de sacar el siguiente. **Sin reemplazo** (*without replacement*), también dicho sin reposición, no lo devuelves. Las encuestas casi siempre son de la segunda clase: nadie responde dos veces.

Se supone que:
1. En cada extracción, todos los papeles que quedan en la bolsa tienen la misma probabilidad.
1. Lo que quieres saber es de esas $N$ unidades, y no de otras que vendrán después.

## Teorema
### a. Varianza con reemplazo
:::anota
$$V(\bar y)=\frac{{\n{1}{\sigma^2}}}{\n{2}{n}}$$
1 arriba | lo que varía un solo papel
2 abajo | cuántos sacas
:::
### b. Varianza sin reemplazo
:::anota
$$\begin{aligned}V(\bar y)&=\n{1}{\frac{N-n}{N-1}}\cdot\frac{\sigma^2}n\\[4pt]&=\Bigl(\n{2}{1-\frac nN}\Bigr)\frac{S^2}n\end{aligned}$$
1 arriba | los papeles que quedan en la bolsa
2 abajo | lo mismo, si usas $S^2$ en vez de $\sigma^2$
:::
### c. Tamaño de muestra corregido
:::anota
$$n=\frac{{\n{1}{n_0}}}{\n{2}{1+n_0/N}}$$
1 arriba | las que harían falta en un país enorme
2 abajo | mientras más chica la población, más divide
:::

## Demostración
**El plan.** Sin reemplazo, cada extracción depende de las anteriores y hace falta su covarianza. Para hallarla se vacía la bolsa: si salen todos los papeles, la suma no puede variar, y de ahí se despeja. Con esa covarianza, la varianza del promedio es una suma.

Es un camino distinto al de la ficha de [[error-estandar|error estándar]]. Allí se sumaba sobre las personas, con $Z_i$. Aquí se suma sobre las extracciones, con $Y_k$: $\bar y=\tfrac1n(Y_1+\cdots+Y_n)$.
### 1. Varianza de una extracción
Antes de sacar nada, el papel número $k$ puede ser cualquiera de los $N$ con igual probabilidad. Así que toda extracción, sea la primera o la última, tiene
:::anota
$$\n{1}{E(Y_k)=\bar y_{\mathcal U}}\qquad \n{2}{V(Y_k)=\sigma^2}$$
1 arriba | en promedio, el de todas las casas
2 abajo | varía como varían las casas
:::
:::usa varianzas ficha
La varianza de un sorteo de una unidad es $\sigma^2$, la que divide entre $N$.
:::
:::casas
$$\sigma^2=\tfrac14(9+1+1+9)=5$$
:::
### 2. Extracciones con reemplazo
Las extracciones no se influyen y todas sus covarianzas son cero:
:::anota
$$V(\bar y)=\n{1}{\frac1{n^2}}{\n{2}{\sum_{k=1}^{n}V(Y_k)}}=\frac{n\sigma^2}{n^2}=\n{3}{\frac{\sigma^2}n}$$
1 abajo | dividir entre $n$ sale al cuadrado
2 arriba | $n$ papeles que varían igual
3 abajo | una $n$ se cancela
:::
**Queda probado (a).**
:::usa covarianza b
La varianza de una suma, cuando las covarianzas son cero.
:::
:::casas
$$\tfrac52=2.5$$
:::
### 3. Covarianza sin reemplazo
Llama $\gamma$ a la covarianza entre dos extracciones. Es la misma para cualquier par y no depende de cuántas hagas en total. Entonces puedes elegir el caso más cómodo: vaciar la bolsa. La suma de los $N$ papeles es siempre la misma, y una constante no varía:
:::anota
$$\begin{aligned}0&=V(\n{1}{Y_1+\cdots+Y_N})\\[16pt]&=N\sigma^2+\n{2}{N(N-1)\gamma}\end{aligned}$$
1 derecha | la bolsa entera: siempre suma 20
2 derecha | cada papel con todos los demás
:::
:::anota
$$\gamma=\n{1}{-}\frac{\sigma^2}{\n{2}{N-1}}$$
1 arriba | si sale uno alto, quedan más bajos
2 abajo | se reparte entre los que quedan
:::
:::usa covarianza b
Una varianza por cada extracción y una covarianza por cada par ordenado.
:::
:::casas
$$\gamma=-\tfrac53$$
Directo: $E(Y_1Y_2)=\tfrac{280}{12}=\tfrac{70}3$, y $\tfrac{70}3-25=-\tfrac53$.
:::
### 4. Suma con las covarianzas
:::anota
$$\begin{aligned}V(\bar y)&=\frac1{n^2}\bigl[n\sigma^2+\n{1}{n(n-1)\gamma}\bigr]\\[16pt]&=\frac{\sigma^2}n\Bigl[1-\n{2}{\frac{n-1}{N-1}}\Bigr]\\[16pt]&=\frac{\sigma^2}n\cdot\n{3}{\frac{N-n}{N-1}}\end{aligned}$$
1 derecha | ahora sí hay que contar las parejas
2 derecha | $\gamma$ es negativa: por eso resta
3 derecha | los que quedan en la bolsa
:::
Ahora cambia $\sigma^2$ por $\tfrac{N-1}N S^2$. El $N-1$ se cancela y queda $\tfrac{N-n}N=1-\tfrac nN$. **Queda probado (b).**
:::usa varianzas ficha
La relación entre $\sigma^2$ y $S^2$.
:::
:::casas
$$\tfrac52\cdot\tfrac23=\tfrac53$$
:::
### 5. Despeje de $n$
Con una población enorme, $n_0$ entrevistas dan varianza $S^2/n_0$. Busca la $n$ que da la misma en tu población:
:::anota
$$\n{1}{\Bigl(1-\frac nN\Bigr)\frac1n}=\n{2}{\frac1{n_0}}\;\Rightarrow\;\frac1n=\frac1{n_0}+\n{3}{\frac1N}$$
1 arriba | tu población, con $n$ entrevistas
2 abajo | la población enorme, con $n_0$
3 arriba | lo que ayuda que sea chica
:::
Al invertir sale $n=\dfrac{n_0}{1+n_0/N}$. **Queda probado (c).** Se ve que $n$ nunca pasa de $N$, por más precisión que pidas.
:::casas
Si $n_0=4$: $\tfrac1n=\tfrac14+\tfrac14$, y $n=2$. Dos casas sin repetir equivalen a cuatro de un pueblo enorme.
:::

## Un ejemplo resuelto
Una red de colegios tiene 300 docentes. Sorteas 120 y sus horas de preparación tienen una desviación estándar de 15. ¿Cuánto cambia la corrección?

:::anota
$$\n{1}{\sqrt{1-\tfrac{120}{300}}}\cdot\n{2}{\frac{15}{\sqrt{120}}}=\n{3}{1.06}$$
1 arriba | queda por entrevistar el 60 %; su raíz es 0.775
2 abajo | 1.37 horas, si la red fuera enorme
3 arriba | horas de error, con tus 300 docentes
:::

:::nota Muestra equivalente
Tus 120 docentes equivalen a $120/0.6=200$ de una red enorme.
:::

:::repite
- Población | 300 | 400 | 5000 | 1000
- Muestra | 120 | 100 | 500 | 200
- Desviación estándar | 15 | 20 | 12 | 24
- Parte sin entrevistar :: 1 menos la muestra entre la población | 0.6 | 0.75 | 0.9 | [0.8]
- Error sin corregir :: la desviación entre la raíz de la muestra | 1.37 | 2 | [0.54] | [1.70]
- Error corregido :: el error por la raíz de la parte sin entrevistar | 1.06 | [1.73] | [0.51] | [1.52]
si Parte sin entrevistar | 0.40 | 0.25 | 0.1000 | 0.20 | Esa es la parte entrevistada. Va la que falta.
si Error corregido | 0.82 | 1.50 | 0.48 | 1.36 | Multiplicaste por la parte sin entrevistar. Va su raíz.
:::

## Problemas
### Corrección con 180 de 500
Entrevistas a 180 de 500 socios. ¿Por cuánto se multiplica el error estándar gracias a la corrección?
:::respuesta 0.8
Correcto: √0.64.
:::
:::si 0.64 sin-raiz
Ese factor es para la varianza. El error estándar lleva la raíz.
:::
:::si 0.6
Tomaste la raíz de n/N. Es la raíz de 1 − n/N.
:::
:::si 0.36
Esa es la fracción de muestreo.
:::
:::pista
Calcula 1 − n/N y piensa si hablas de varianza o de su raíz.
:::
:::gemelo gemelo-fpc
:::
:::solución
$\sqrt{1-180/500}=\sqrt{0.64}=0.8$.
:::
### Ajuste del tamaño de muestra
Una calculadora te pide 385 entrevistas, suponiendo una población enorme. Tu universidad tiene 1000 estudiantes. ¿Cuántas bastan?
:::respuesta 278 0.5
Correcto. Se redondea hacia arriba.
:::
:::si 385 finita
Esa es para una población enorme. Usa (c).
:::
:::si 236.8
Multiplicaste por 1 − 385/1000. La fórmula divide entre 1 + n₀/N.
:::
:::pista
$n_0=385$ y $N=1000$.
:::
:::solución
:::anota
$$\frac{\n{1}{385}}{1+\n{2}{385/1000}}=277.98$$
1 arriba | las de una población enorme
2 abajo | qué parte de tu universidad serían
:::
Se redondea hacia arriba: 278.
:::
### Regla del 5 %
Muchos manuales dicen que la corrección se puede ignorar si entrevistas a menos del 5 % de la población. Si entrevistas justo al 5 % y la ignoras, ¿en qué porcentaje sale más grande el error estándar?
:::respuesta 2.6 0.06 %
Correcto, un 2.6 %. La regla es razonable, y el error va hacia el lado prudente.
:::
:::si 5.26 sin-raiz
Eso es para la varianza. Falta la raíz.
:::
:::si 5
No es la fracción. Compara 1 con √0.95.
:::
:::pista
Divide el error sin corregir entre el corregido.
:::
:::solución
$1/\sqrt{0.95}\approx1.026$.
:::
### Promedio de quienes quedaron fuera
Sea $\bar y_r$ el promedio de las $N-n$ unidades que quedaron fuera, y $f=n/N$. Demuestra que
$$\bar y_r-\bar y_{\mathcal U}=-\frac f{1-f}(\bar y-\bar y_{\mathcal U})$$
y usa eso para calcular $V(\bar y_r)$ sin el teorema. Después compara con (b), viendo a los que quedaron fuera como otra muestra aleatoria simple.
:::pista
El total es la suma de las dos partes: $\bar y_{\mathcal U}=f\bar y+(1-f)\bar y_r$.
:::
:::solución
Resta $\bar y_{\mathcal U}=f\bar y_{\mathcal U}+(1-f)\bar y_{\mathcal U}$ de los dos lados:
$$0=f(\bar y-\bar y_{\mathcal U})+(1-f)(\bar y_r-\bar y_{\mathcal U})$$
y despeja. Entonces:
$$\begin{aligned}V(\bar y_r)&=\frac{f^2}{(1-f)^2}\,(1-f)\frac{S^2}n\\[6pt]&=\frac f{1-f}\cdot\frac{S^2}N=\frac nN\cdot\frac{S^2}{N-n}\end{aligned}$$
Es (b) con $N-n$ en el lugar de $n$. Si el promedio de la muestra sale alto, el del resto sale bajo, en la proporción $n/(N-n)$.
:::
### Cálculo ajeno con descuento
Un colegio tiene 400 estudiantes y se seleccionan 100 al azar. La varianza de la muestra es 36. Una línea del cálculo tiene un error y las siguientes arrastran su resultado. ¿En cuál empieza?
:::calculo 3
- Parte no encuestada | $1-100/400=0.75$
- Error estándar sin descuento | $\sqrt{36/100}=0.60$
- Error estándar con descuento | $0.60\times0.75=0.45$
- Margen al 95 % | $1.96\times0.45=0.88$
corrige | $0.60\times\sqrt{0.75}=0.52$ | El 0.75 multiplica la varianza. En el error estándar entra su raíz. El margen es 1.02, no 0.88.
:::
:::pista
¿El factor $1-n/N$ multiplica la varianza o el error estándar?
:::
:::solución
El error está en el error estándar con descuento. Al sacar la raíz de la varianza, el factor también queda dentro: $\sqrt{0.75}=0.866$. Queda $0.60\times0.866=0.52$, con margen de $1.02$.
:::

## Cuándo no vale
- **Si hablas de algo más que esas $N$ unidades.** Encuestas a los 40 alumnos de este año para saber cómo funcionará el curso en los próximos. Los entrevistaste a todos, pero sobre los futuros sigue habiendo incertidumbre. No la uses.
- **Si sorteaste manzanas o colegios.** La corrección se aplica al sorteo de manzanas, no al de personas.
- **Si comparas dos grupos en un experimento.** El azar que importa es otro: ve [[dos-sorteos|muestra sorteada y programa sorteado]].

## En R
```r
N <- 300; n <- 120; s <- 15
s / sqrt(n)                        # 1.369306
sqrt((1 - n / N) * s^2 / n)        # 1.06066
ceiling(385 / (1 + 385 / 1000))    # 278
```

## Para el informe
:::anota
"Se entrevistó a {1:120 de los 300 docentes}. Los errores estándar incluyen la {2:corrección por población finita}."
1 arriba | con los dos números, cualquiera puede rehacer la cuenta
2 abajo | el error ya está achicado
:::

## De vuelta a Lohr
- @lohr(2.3): la corrección en la varianza de la media.
- @lohr(2.7): el tamaño de muestra, con el ajuste para poblaciones chicas.

## Explícalo sin mirar
1. Por qué dos extracciones sin reemplazo tienen covarianza negativa.
1. Por qué se puede calcular esa covarianza vaciando la bolsa.
1. Por qué casi no importa si el país tiene 3 o 30 millones de habitantes.
1. Un caso en que entrevistaste a todos y aun así no debes usarla.
:::modelo Por qué dos extracciones sin reemplazo tienen covarianza negativa.
El número de lugares es fijo. Si una casa sale, queda un lugar menos para las demás, y la probabilidad de otra baja de $n/N$ a $(n - 1)/(N - 1)$. Que una salga hace menos probable que salga la otra. Eso es una covarianza negativa.
- Los lugares son fijos.
- La casa que salió no vuelve a la bolsa.
- La probabilidad de la otra baja.
falta | Decir que son independientes porque las dos salieron al azar.
:::
