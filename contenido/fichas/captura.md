---
en: capture-recapture
simbolos: [N, m]
alias: [captura y recaptura, captura-recaptura, Lincoln-Petersen, Chapman, población oculta, tamaño de una población, cuántos son, ambulantes, personas en situación de calle, método del multiplicador, capture-recapture]
preguntas: ["¿Cómo cuento a una población que no está en ninguna lista?", "¿Cuántas personas viven en la calle?", "¿Cuántos ambulantes hay?"]
respuesta: "Es una forma de estimar cuántos son con dos conteos incompletos. Si pocos aparecen en los dos, es que hay muchos más de los que viste."
formula: |
  $$\hat N=\frac{\n{1}{n_1}\,\n{2}{n_2}}{\n{3}{m}}$$
  1 arriba | los del primer conteo
  2 arriba | los del segundo
  3 abajo | los que salieron en los dos
  lee | un conteo por el otro, entre los que se repiten. Cuantos menos se repiten, más grande es la población.
figura: captura
apuesta:
  p: "El lunes anotas a 240 ambulantes. El viernes, a 200, y 80 ya estaban en tu lista del lunes. ¿Cuántos hay más o menos?"
  o: ["600", "360", "440"]
  x: "El viernes reconociste a 80 de 200: el 40 %. Entonces el lunes viste al 40 % de todos, y 240 es el 40 % de 600."
confunde:
  - [referidos, "**\"Sumo los dos conteos, quito los repetidos y ya sé cuántos son.\"** Es falso: eso da los que viste al menos una vez, 360. Falta la gente que no salió en ninguno. Los repetidos sirven para estimar cuántos son esos. El muestreo por referidos llega a la gente, pero no dice cuántos son."]
---
## Notación
Cuatro casas. El primer conteo encuentra a dos y el segundo, a otras dos sin saber cuáles salieron antes.

- $N$ | **Cuántos son en total.** Lo que buscas. | $4$
- $n_1,\;n_2$ | **Cuántos aparecen en cada conteo.** | $2,\;2$
- $m$ | **Cuántos aparecen en los dos.** | $0$, $1$ o $2$
- $\hat N$ | **Estimador de Lincoln-Petersen.** | $n_1n_2/m$
- $\hat N_C$ | **Estimador de Chapman:** el mismo, corregido para muestras chicas. |
- $p_1,\;p_2$ | **La probabilidad de aparecer** en cada conteo. | $0.5,\;0.5$
- $\varphi$ | **Dependencia:** cuántas veces más aparece en los dos una persona de lo que se esperaría por azar. Se lee "fi". | $1$ si no hay

### Símbolos de fichas anteriores
- $\binom Nn$ | **De cuántas maneras se eligen** $n$ de $N$. | $\binom42=6$
- $E$ | **Esperanza:** el promedio de todos los resultados posibles. |

:::anota
$$\frac{\n{1}{m}}{n_2}\approx\frac{\n{2}{n_1}}{N}$$
1 arriba | parte del segundo conteo que ya conocías
2 abajo | parte de la población que viste la primera vez
:::

## Definición y supuestos
La idea es una regla de tres: si reconoces al 40 % de los que ves la segunda vez, la primera viste al 40 % de todos.

Se supone que:
1. **La población es cerrada:** nadie llega ni se va entre los dos conteos.
1. **Se reconoce bien** a quien ya fue anotado.
1. **Los conteos son independientes:** haber salido en el primero no cambia la probabilidad de salir en el segundo.
1. **Todos tienen la misma probabilidad de aparecer,** al menos en uno de los dos conteos.

Los dos últimos fallan muy seguido con personas, y el teorema dice hacia dónde se va el error.

## Teorema
### a. Estimador
Si los conteos son independientes, el valor que se espera de $m$ es
:::anota
$$E(m)=\frac{n_1n_2}{\n{1}{N}}$$
1 abajo | al despejar sale el estimador
:::
### b. Corrección de Chapman
:::anota
$$\hat N_C=\frac{(n_1\n{1}{+1})(n_2+1)}{\n{2}{m+1}}-1$$
1 arriba | el más uno viene de la cuenta exacta
2 abajo | así funciona aunque nadie se repita
:::
No tiene sesgo si $n_1+n_2\ge N$.
### c. Error por dependencia
:::anota
$$\hat N\approx\frac N{\n{1}{\varphi}}$$
1 abajo | mayor que 1 si los mismos salen en los dos
:::

## Demostración
**El plan.** Se cuenta cuántos repetidos salen en promedio si el segundo conteo es un sorteo. De ahí sale el estimador. Para Chapman se calcula el promedio exacto de $1/(m+1)$, que se simplifica gracias a una propiedad de los números combinatorios. Al final se pone la dependencia dentro de $E(m)$.

### 1. Repetidos esperados
Cada una de las $n_1$ personas anotadas sale en el segundo conteo con probabilidad $n_2/N$. Al sumar las $n_1$:
:::anota
$$E(m)=n_1\cdot\n{1}{\frac{n_2}{N}}$$
1 arriba | la misma para todos, por el supuesto 4
:::
Se reemplaza $E(m)$ por el $m$ que viste y se despeja $N$. **Queda probado (a).**
:::usa sorteado
El promedio de una suma de indicadoras es la suma de sus probabilidades.
:::
:::cuenta En las cuatro casas
$E(m)=2\cdot2/4=1$. De los 6 segundos conteos posibles, uno repite a las dos, cuatro a una y uno a ninguna: el promedio es $(2+4+0)/6=1$.
:::
### 2. El promedio exacto de uno entre m más uno
La probabilidad de $m$ repetidos es $\binom{n_1}m\binom{N-n_1}{n_2-m}/\binom N{n_2}$. Se usa que
:::anota
$$\frac{\binom{n_1}{m}}{\n{1}{m+1}}=\frac{\binom{n_1+1}{m+1}}{\n{2}{n_1+1}}$$
1 abajo | depende de lo que salga
2 abajo | no depende: puede salir de la suma
:::
La suma que queda cuenta todas las maneras de elegir $n_2+1$ entre $N+1$, menos las que no incluyen a ningún anotado. Con $n_1+n_2\ge N$ no hay ninguna así:
$$E\Bigl(\frac1{m+1}\Bigr)=\frac{\binom{N+1}{n_2+1}}{(n_1+1)\binom N{n_2}}=\frac{N+1}{(n_1+1)(n_2+1)}$$
:::usa contar-muestras
$\binom Nn$ cuenta los grupos de $n$ que se pueden formar con $N$.
:::
:::cuenta En las cuatro casas
$\tfrac16\cdot\tfrac13+\tfrac46\cdot\tfrac12+\tfrac16\cdot1=\tfrac59$. Y la fórmula da $5/(3\cdot3)=\tfrac59$.
:::
### 3. Se despeja
Multiplica por $(n_1+1)(n_2+1)$ y resta 1: queda $E(\hat N_C)=N$. **Queda probado (b).**
:::cuenta En las cuatro casas
Con $m=0$, 1 y 2, Chapman da 8, 3.5 y 2. El promedio es $(1\cdot8+4\cdot3.5+1\cdot2)/6=4$. Lincoln-Petersen, con $m=0$, no se puede calcular.
:::
### 4. Conteos que se parecen
Si salir en uno hace $\varphi$ veces más probable salir en los dos, los repetidos se multiplican por $\varphi$:
:::anota
$$\frac{n_1n_2}{E(m)}=\frac{n_1n_2}{\n{1}{\varphi}\,n_1n_2/N}=\frac N\varphi$$
1 abajo | más repetidos de la cuenta agranda el denominador
:::
**Queda probado (c).**
:::cuenta En las cuatro casas
Si las dos personas del primer conteo salen siempre en el segundo, $m=2$ y $\varphi=2$. El estimador da $4/2=2$: ves a los mismos dos y concluyes que no hay nadie más.
:::

## Un ejemplo resuelto
Una municipalidad quiere saber cuántos ambulantes trabajan en el centro. El lunes, dos equipos anotan a 240. El viernes, otros dos anotan a 200, y 80 ya estaban en la primera lista.
:::anota
$$\hat N_C=\frac{\n{1}{241}\cdot\n{2}{201}}{\n{3}{81}}-1=597$$
1 arriba | 240 más uno
2 arriba | 200 más uno
3 abajo | 80 más uno
:::

**El margen.** La varianza se estima con $\dfrac{(n_1+1)(n_2+1)(n_1-m)(n_2-m)}{(m+1)^2(m+2)}$. Aquí da 1729, un error estándar de 42. El intervalo aproximado va de 516 a 679.

**Lo que ese intervalo no incluye:** los errores de los supuestos. Quienes venden todos los días salen con más facilidad en los dos conteos. Eso sube los repetidos y baja el resultado, así que **lo prudente es decir "al menos unos 600"**.

**Con otra fuente que ya existe.** Si un programa entregó 300 carnés y en una encuesta el 25 % de los ambulantes dice tener uno, el total es $300/0.25=1200$. Es el **método del multiplicador**: la misma cuenta, con un registro en lugar del primer conteo. Dos métodos que dan 600 y 1200 avisan de que algún supuesto falla.

## Problemas
### Estimación con dos conteos
En una primera noche se cuenta a 150 personas durmiendo en la calle. En la segunda, a 120, y 30 ya estaban en la primera lista. ¿Cuántas estimas con la fórmula simple?
:::respuesta 600
Correcto.
:::
:::si 240
Esas son las que viste al menos una noche. Falta la gente que no salió en ninguna.
:::
:::si 270
Sumaste los dos conteos, y además 30 están repetidas.
:::
:::pista
En la segunda noche reconociste a 30 de 120. ¿Qué parte es?
:::
:::solución
$$\frac{150\cdot120}{30}=600$$
:::
### Corrección para pocos casos
Con $n_1=19$, $n_2=14$ y $m=4$, ¿cuánto da Chapman?
:::respuesta 59
Correcto.
:::
:::si 66.5
Esa es la fórmula simple. Con pocos repetidos da de más en promedio.
:::
:::si 60
Falta restar el 1 del final.
:::
:::pista
$20\cdot15/5$, y luego resta 1.
:::
:::solución
$$\frac{20\cdot15}{5}-1=59$$
:::
### Dos registros que se alimentan
Cruzas la lista de un comedor popular con la de una posta. El comedor manda a su gente a esa posta. ¿Qué pasa con el resultado?
:::opciones
- Sale por debajo del total real :: Correcto. Hay más repetidos de lo que daría el azar, y eso achica la estimación.
- Sale por encima del total real :: Pasaría lo contrario: que estar en una lista haga menos probable estar en la otra.
- No cambia, porque son registros y no encuestas :: La fórmula necesita que las listas sean independientes, vengan de donde vengan.
:::
:::pista
¿Habrá más o menos repetidos que con dos listas sin relación?
:::
:::solución
La primera. Es el caso $\varphi>1$.
:::
### Gente que se va
Entre los dos conteos pasan tres meses, y muchos ambulantes cambiaron de zona. Llegaron otros nuevos. ¿Qué pasa?
:::opciones
- Hay menos repetidos y la estimación sale alta :: Correcto. Los que se fueron no se pueden repetir, y la fórmula lo lee como una población más grande.
- La estimación sigue bien si el total no cambió :: Aunque haya la misma cantidad, no son las mismas personas. Lo que importa es quién puede repetirse.
- La estimación sale baja, porque se fue gente :: Los que se van bajan los repetidos, y eso sube el resultado.
:::
:::pista
¿Qué le pasa a $m$?
:::
:::solución
La primera. Por eso los conteos se hacen con pocos días de diferencia.
:::

## Cuándo no vale
- **Hay gente que nunca aparece,** por ejemplo quien se esconde de los fiscalizadores. Ningún cruce de esas dos listas la encuentra.
- **La gente no es igual de visible.** Conviene hacer la cuenta por grupos, como zona o tipo de puesto, y sumar.
- **Con tres listas o más** se puede medir parte de la dependencia con modelos. Con dos no hay manera de comprobarla.
- **Cruzar mal los nombres** cambia $m$. Si dejas de reconocer a uno de cada diez repetidos, el resultado sube 11 %.
- **Con poblaciones vulnerables** una lista con nombres puede hacer daño. Se usa un código que la persona arma y que no la identifica.
- **Si no hay un código común en las dos listas,** los errores al cruzar cambian la estimación. Mira [[enlazar-registros]].

## En R
```r
n1 <- 240; n2 <- 200; m <- 80
N <- (n1 + 1) * (n2 + 1) / (m + 1) - 1
v <- (n1 + 1) * (n2 + 1) * (n1 - m) * (n2 - m) / ((m + 1)^2 * (m + 2))
round(c(N = N, ee = sqrt(v), li = N - 1.96 * sqrt(v), ls = N + 1.96 * sqrt(v)))  # 597 42 516 679
```

## Para el informe
:::anota
"Con dos conteos separados por cuatro días se estiman {1:unos 600 ambulantes (IC 95 %: 516 a 679)}. El intervalo no incluye {2:a quienes evitan ser registrados, por lo que la cifra se lee como un mínimo}."
1 arriba | error del muestreo
2 abajo | error de los supuestos
:::

## Dónde leerlo
- @lohr(14.1) trata las poblaciones raras y difíciles de encontrar.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6787402" target="_blank" rel="noreferrer">Una revisión de métodos para estimar poblaciones ocultas</a>, abierta y en inglés, resume los supuestos y otras opciones.

## Explícalo sin mirar
1. Por qué pocos repetidos quieren decir una población grande.
1. Qué hace la corrección de Chapman.
1. Hacia dónde se equivoca si los mismos salen en los dos conteos.
1. Por qué los conteos se hacen con pocos días de diferencia.
:::modelo Por qué pocos repetidos quieren decir una población grande.
La primera vez marco a algunos. La segunda miro qué parte de los que encuentro está marcada. Si casi nadie lo está, los que marqué eran una parte chica del total.
- La parte marcada en el segundo conteo estima qué parte vi en el primero.
- Con esa parte y el número marcado sale el total.
- Vale si los dos conteos no dependen uno del otro.
falta | Decir solo que no se encontraron. Hay que comparar los repetidos con el tamaño del segundo conteo.
:::
