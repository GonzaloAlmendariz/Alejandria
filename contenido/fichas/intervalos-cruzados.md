---
en: overlapping confidence intervals, error bars
simbolos: ["e_1", "e_2"]
alias: [barras de error, intervalos superpuestos, intervalos que se superponen, márgenes que se cruzan, overlap, error bars, comparar márgenes, 83 por ciento]
preguntas: ["Si los intervalos se cruzan, ¿no hay diferencia?", "¿Puedo comparar dos porcentajes mirando sus márgenes?"]
respuesta: "Si dos intervalos no se cruzan, hay diferencia. Si se cruzan un poco, puede haberla igual. Lo decide el margen de la diferencia, que se calcula aparte."
formula: |
  $$\n{1}{\sqrt{M_1^2+M_2^2}}\;<\;\n{2}{M_1+M_2}$$
  1 abajo | el margen de la diferencia
  2 arriba | lo que se compara a ojo
  lee | el margen de la diferencia, que es la raíz de la suma de los cuadrados, es menor que la suma de los dos márgenes.
figura: intervalos-cruzados
apuesta:
  p: "Dos encuestas dan 47 % y 52 %, cada una con ±3 puntos. Los intervalos se cruzan entre 49 y 50. ¿La diferencia es estadísticamente significativa?"
  o: ["Sí", "No, porque se cruzan", "Falta saber cuál es mayor"]
  x: "El margen de la diferencia es 4.2, no 6. La diferencia es 5."
confunde:
  - [diferencia-opciones, "Ahí se comparan dos respuestas de la misma pregunta y la misma muestra. Aquí son dos grupos distintos, uno no depende del otro."]
---
## Notación
Dos grupos de casas. En el primero viven 1 y 3 personas. En el segundo, 4 y 8.
- $\bar y_1,\ \bar y_2$ | **El promedio** de cada grupo. | $2$ y $6$
- $d$ | **La diferencia** entre los dos promedios. | $4$
- $e_1,\ e_2$ | **El error estándar** de cada promedio. | $1$ y $2$
- $z$ | **Cuántos errores estándar** se dibujan a cada lado. Con 95 % de confianza es 1.96. |
- $c$ | **Otro ancho,** el que se busca en (c) para comparar a ojo. | $1.386$
- $M_1,\ M_2$ | **Los márgenes:** $M_1=z\,e_1$ y $M_2=z\,e_2$. | $1.96$ y $3.92$

### Símbolos de fichas anteriores
- $V$ | **La varianza** sobre todas las muestras posibles. |

## Definición y supuestos
Dos intervalos **se cruzan** si algún valor está dentro de los dos.

Una diferencia es **estadísticamente significativa** si su propio intervalo no contiene al cero, es decir, si $|d|$ es mayor que su margen.

Se supone que:
1. **Los dos grupos son independientes:** personas distintas, elegidas por separado.
1. Cada promedio varía con forma de campana, lo que ocurre con muestras medianas o grandes.
1. Se compara una sola pareja, elegida antes de ver los datos.

## Teorema
### a. Cuándo no se cruzan
:::anota
$$|d|>\n{1}{z\,(e_1+e_2)}$$
1 abajo | la suma de los dos márgenes
:::
### b. Cuándo hay diferencia
:::anota
$$|d|>\n{1}{z\sqrt{e_1^2+e_2^2}}$$
1 abajo | siempre menor que lo de (a)
:::
Por eso, si no se cruzan hay diferencia. Al revés no vale: hay una zona donde se cruzan y hay diferencia.
### c. El intervalo que sí se puede comparar a ojo
Si $e_1=e_2$, dos intervalos dibujados con $z/\sqrt2=1.386$ errores estándar se cruzan justo cuando no hay diferencia significativa al 95 %. Son intervalos de 83 % de confianza.

## Demostración
**El plan.** En (a) se comparan los bordes que se miran. En (b) se usa que las varianzas se suman, no los errores, y se comparan las dos reglas elevando al cuadrado. En (c) se busca el ancho que hace iguales las dos reglas.

### 1. Los bordes que se miran
Sea $\bar y_2$ el mayor. El intervalo de abajo termina en $\bar y_1+ze_1$ y el de arriba empieza en $\bar y_2-ze_2$. No se cruzan si
:::anota
$$\n{1}{\bar y_2-ze_2}>\n{2}{\bar y_1+ze_1}$$
1 arriba | donde empieza el de arriba
2 abajo | donde termina el de abajo
:::

Se pasan los errores a un lado: $\bar y_2-\bar y_1>z(e_1+e_2)$. **Queda probado (a).**
:::casas
$1.96\cdot(1+2)=5.88$. La diferencia es 4, así que se cruzan.
:::
### 2. El error de la diferencia
Con grupos independientes, la varianza de la resta es la suma de las varianzas, $e_1^2+e_2^2$. Su error estándar es la raíz, y el margen, $z$ veces eso.
:::usa var-combinacion
Al restar dos números independientes, las varianzas se suman.
:::
:::casas
$1.96\sqrt{1+4}=4.38$. La diferencia de 4 tampoco lo pasa.
:::
### 3. Cuál de las dos reglas pide más
Se elevan al cuadrado, porque ninguna es negativa:
:::anota
$$(e_1+e_2)^2=e_1^2+e_2^2+\n{1}{2e_1e_2}>e_1^2+e_2^2$$
1 arriba | lo que sobra al sumar márgenes
:::

La regla de (a) pide siempre más. Quien la cumple cumple la otra, y entre las dos queda una zona. **Queda probado (b).**
:::casas
$9>5$: la zona va de 4.38 a 5.88 personas de diferencia.
:::
### 4. Un ancho que las iguala
Con $e_1=e_2=e$ y un ancho $c$, no se cruzan si $|d|>2ce$. Hay diferencia si $|d|>z\sqrt2\,e$. Son la misma regla si
:::anota
$$2c=z\sqrt2\quad\Rightarrow\quad c=\n{1}{\frac{z}{\sqrt2}}=1.386$$
1 abajo | más corto que 1.96
:::

En una campana, el 83.4 % queda a menos de 1.386 errores estándar. **Queda probado (c).**
:::usa normal
La parte de la campana entre $-1.386$ y $1.386$ es 0.834.
:::

## Un ejemplo resuelto
Una encuesta da 47 % en Lima y 52 % en el resto del país, cada una con ±3 puntos. Los intervalos van de 44 a 50 y de 49 a 55: se cruzan.
:::anota
$$\sqrt{3^2+3^2}=\n{1}{4.24}\qquad5\pm4.24=\n{2}{0.76\text{ a }9.24}$$
1 arriba | margen de la diferencia
2 abajo | no contiene al cero
:::

La diferencia es significativa. Quien solo miró si se cruzaban diría que no.

**Con márgenes iguales de $M$,** el corte a ojo está en $2M$ y el correcto, en $1.41M$. Si se cruzan menos de la cuarta parte de su largo, vale la pena hacer la cuenta.

## Problemas
### Margen de la diferencia
Dos grupos distintos tienen márgenes de ±3 y ±4 puntos. ¿Cuál es el margen de la diferencia?
:::respuesta 5 puntos 0.01
Correcto.
:::
:::si 7
Sumaste los márgenes. Es raro que los dos se equivoquen al máximo y en sentidos contrarios a la vez.
:::
:::si 1
Los restaste. La diferencia tiene más error que cada grupo, no menos.
:::
:::pista
$\sqrt{3^2+4^2}$.
:::
:::solución
$\sqrt{9+16}=5$. Una diferencia de 6 puntos sería significativa, aunque los intervalos se crucen.
:::
### Menor diferencia que se detecta
Dos grupos tienen un error estándar de 2 puntos cada uno. ¿Desde qué diferencia es significativa al 95 %?
:::respuesta 5.54 puntos 0.02
Correcto.
:::
:::si 7.84
Esa es la distancia para que los intervalos no se toquen: pide más de lo necesario.
:::
:::si 3.92
Ese es el margen de un solo grupo.
:::
:::pista
$1.96\sqrt{2^2+2^2}$.
:::
:::solución
$1.96\cdot2.83=5.54$.
:::
### Barras de un error estándar
Un gráfico dibuja barras de un error estándar a cada lado. Las de dos grupos iguales de grandes no se tocan, por muy poco. ¿Es una diferencia significativa?
:::opciones
- No necesariamente: están a algo más de 2 errores estándar, y hacen falta 2.77 :: Correcto. Con estas barras pasa al revés: no tocarse no basta.
- Sí, porque no se tocan :: Eso vale para intervalos de 95 %. Estos son la mitad de largos.
- No se puede saber nunca con un gráfico :: Se puede, si dice qué dibuja y cuántos casos hay.
:::
:::pista
¿A cuántos errores estándar están los promedios si las barras casi se tocan?
:::
:::solución
$1.96\sqrt2=2.77$. Por eso todo gráfico con barras de error tiene que decir qué son.
:::
### Mismas personas, dos momentos
Se mide a las mismas 200 personas antes y después de un curso. Los dos intervalos se cruzan bastante. ¿Qué se puede decir?
:::opciones
- Nada todavía: hay que calcular el cambio de cada persona :: Correcto. Quien empezó alto suele terminar alto, y el error del cambio puede ser mucho menor.
- Que no hubo cambio :: Los intervalos muestran cuánto difieren las personas entre sí, no cuánto cambió cada una.
- Que el cambio es significativo, porque son las mismas personas :: Puede serlo o no. Falta calcularlo.
:::
:::pista
¿Son independientes las dos mediciones?
:::
:::solución
Se usa [[pareadas|la comparación de mediciones pareadas]]: se resta persona por persona y se mira ese promedio.
:::
### Por qué la raíz es menor
Demuestra que $\sqrt{a^2+b^2}\le a+b$ si $a$ y $b$ no son negativos, y di cuándo son iguales.
:::pista
Eleva los dos lados al cuadrado.
:::
:::solución
A la derecha queda $a^2+b^2+2ab$, que es mayor o igual porque $2ab\ge0$. Son iguales solo si uno de los dos es cero: cuando un grupo no tiene error, por ejemplo si es un censo o una meta fija.
:::

## Cuándo no vale
- **Si los grupos comparten personas** o son dos respuestas de la misma pregunta, hace falta la covarianza: [[diferencia-opciones|diferencia entre dos opciones]].
- **Si uno está dentro del otro,** como Lima y el total del país, tampoco son independientes. Se compara Lima con el resto.
- **Con muchos grupos,** alguna pareja sale distinta por azar: [[muchas]].
- **Significativa no quiere decir importante.** Con miles de casos, medio punto sale significativo.

## En R
```r
M <- c(3, 3); c(sqrt(sum(M^2)), sum(M))                                  # 4.24 y 6
z <- qnorm(.975); c(z / sqrt(2), 2 * pnorm(z / sqrt(2)) - 1)             # 1.386 y 0.834
2 * pnorm(-z * sqrt(2))                                                  # 0.0056: no se cruzan por azar
```

## Para el informe
"La diferencia entre Lima (47 %) y el resto del país (52 %) es de 5 puntos, con un margen de ±4.2." En la nota del gráfico: "Las líneas son intervalos de 95 % de confianza".

## Dónde leerlo
<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC524673" target="_blank" rel="noreferrer">El artículo de Payton, Greenstone y Schenker</a>, en inglés: qué significa que dos intervalos se crucen, con el cálculo de los intervalos de 83 y 84 %.

## Explícalo sin mirar
1. Qué se puede decir si dos intervalos no se cruzan, y qué si se cruzan.
1. Por qué el margen de la diferencia no es la suma de los márgenes.
1. Qué debe decir un gráfico con barras de error.
1. Cuándo esta regla no sirve.
:::modelo Qué se puede decir si dos intervalos no se cruzan, y qué si se cruzan.
Si dos intervalos de 95 % de grupos distintos no se cruzan, la diferencia es significativa. Si se cruzan, todavía no sé: puede serlo o no. Lo que decide es el intervalo de la diferencia, cuyo margen es la raíz de la suma de los cuadrados. Ese margen es más chico que la suma de los dos, y por eso hay casos en que se cruzan y la diferencia es real.
- Sin cruce, hay diferencia.
- Con cruce, no se sabe hasta hacer la cuenta.
- El margen de la diferencia es menor que la suma.
falta | Decir que si se cruzan no hay diferencia.
:::
