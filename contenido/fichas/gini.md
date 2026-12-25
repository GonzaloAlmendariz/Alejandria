---
en: Lorenz curve, Gini coefficient
simbolos: ["G", "L(p)"]
alias: [gini, índice de gini, coeficiente de gini, curva de lorenz, lorenz, desigualdad, desigualdad de ingresos, inequality, participación del 10 % más rico, pareto, top share]
preguntas: ["¿Qué mide el Gini?", "¿Cómo se lee una curva de Lorenz?"]
respuesta: "La curva de Lorenz dice qué parte del ingreso tiene la mitad más pobre, o cualquier otra parte. El Gini mide cuánto se aleja de la igualdad."
formula: |
  $$\n{1}{G}=1-\n{2}{2}\n{3}{\int_0^1L(p)\,dp}$$
  1 arriba | 0 si todos ganan igual, cerca de 1 si uno gana todo
  2 abajo | para que la escala llegue a 1
  3 arriba | el área debajo de la curva de Lorenz
  lee | uno menos dos veces el área debajo de la curva de Lorenz.
figura: gini
calculadora: gini
apuesta:
  p: "A todos les duplican el ingreso. ¿Qué pasa con el Gini?"
  o: ["Queda igual", "Se duplica", "Baja a la mitad"]
  x: "Mira qué parte del total tiene cada uno, y eso no cambia. Aunque la distancia en soles se duplicó."
confunde:
  - [varianzas, "**\"Si el Gini no cambia, la distancia en soles tampoco.\"** Es falso. Si todos duplican su ingreso, el Gini queda igual y las distancias en soles se duplican. La varianza sí cambia, porque depende de la moneda."]
---
## Notación
- $p$ | **Parte de la población,** empezando por los más pobres. | $0.5$
- $L(p)$ | **Parte del ingreso total** que tienen ellos. | $0.3$
- $G$ | **El Gini.** 0 es igualdad y se acerca a 1 si uno lo tiene todo. | $0.25$
- $\mu$ | **El ingreso promedio.** | 5
- $q(p)$ | **El percentil $p$** del ingreso. |
- $\alpha$ | En la ley de Pareto, **qué tan rápido escasean los ricos.** Más bajo, más desigual. | 1.5
- $x_i,\;x_j$ | **Los ingresos de dos personas.** | $2,4,6,8$
- $T$ | **El ingreso total.** | $20$
- $c$ | **Lo que se le da a cada persona,** en soles. |

### Símbolos de fichas anteriores
- $n$ | **Cuántas personas hay.** | $4$
- $\bar x$ | **El ingreso promedio,** calculado con los $n$ ingresos. | $5$

:::anota
$$L(\n{1}{0.5})=\n{2}{0.3}$$
1 abajo | la mitad más pobre
2 arriba | tiene el 30 % del ingreso
:::

## Definición y supuestos
Ordena a las personas de menor a mayor ingreso. $L(p)$ es la parte del total que reúne el $p$ más pobre:
:::anota
$$L(p)=\n{1}{\frac1\mu}\n{2}{\int_0^p}\n{3}{q(t)\,dt}$$
1 abajo | entre el promedio, para que quede como parte del total
2 arriba | desde el más pobre hasta el $p$
3 abajo | lo que gana cada uno, sumado
:::
Si todos ganaran igual, $L(p)=p$: la diagonal.

El **Gini** compara dos áreas:
:::anota
$$G=\frac{\n{1}{\tfrac12-\int_0^1L}}{\n{2}{\tfrac12}}=1-2\int_0^1L(p)\,dp$$
1 arriba | el área entre la diagonal y la curva
2 abajo | todo el triángulo debajo de la diagonal
lee | qué parte del triángulo ocupa la desigualdad.
:::

Supuestos: nadie tiene ingreso negativo y el total es mayor que cero.

## Teorema
### a. Forma de la curva de Lorenz
$L$ empieza en 0, termina en 1, nunca pasa de la diagonal y cada vez es más empinada. Su pendiente es $L'(p)=q(p)/\mu$.
### b. Gini como diferencia promedio
Con $n$ ingresos,
:::anota
$$G=\frac{\n{1}{\sum_i\sum_j}\,\n{2}{|x_i-x_j|}}{\n{3}{2n^2}\,\n{4}{\bar x}}$$
1 arriba | todas las parejas, en los dos órdenes
2 arriba | cuántos soles las separan, sin signo
3 abajo | cuántas parejas son, por dos
4 abajo | el promedio, para que la moneda no importe
:::
La diferencia promedio entre dos personas al azar, dividida entre dos promedios.
### c. Cambios en todos los ingresos
Multiplicar todos los ingresos no cambia $G$. Darle $c$ soles a cada uno lo baja a $G\cdot\dfrac{\bar x}{\bar x+c}$.

## Demostración
**El plan.** El paso 1 da la forma de la curva. Después hay que unir dos cosas que no se parecen: el Gini se define con un área, y la fórmula habla de diferencias entre personas. En las dos se cuenta cuántas veces aparece cada ingreso, y sale lo mismo. Con esa fórmula, (c) es una cuenta corta.

### 1. Pendiente de la curva
La derivada de una integral respecto de su final es lo que está adentro: $L'(p)=q(p)/\mu$. Los percentiles suben, así que la pendiente también. Una curva que va de 0 a 1 y se hace cada vez más empinada queda por debajo de la recta que une sus extremos. **Queda probado (a).**
:::usa pedacitos a
Es el teorema fundamental, leído al revés.
:::
:::cuenta Los cuatro ingresos
Divididos entre el promedio, 5, las pendientes son 0.4, 0.8, 1.2 y 1.6. La curva pasa por 0.1, 0.3, 0.6 y 1.
:::
:::nota Punto donde está el promedio
La curva tiene pendiente 1 justo en quien gana el promedio. En ese punto está más lejos de la diagonal.
:::
### 2. Área con trapecios
Ordena $x_1\le\dots\le x_n$, y llama $T$ al total. Entre un punto y el siguiente, la curva es una recta. El área es una suma de trapecios de ancho $1/n$. En esa suma, $x_i$ aparece en la altura de su punto y de todos los que siguen:
:::anota
$$2\!\int_0^1\!L=\frac1{nT}\sum_ix_i\,\n{1}{(2n-2i+1)}$$
1 arriba | el más pobre cuenta más veces: está en todos los puntos
:::
Al restarlo de 1, con $T=\sum x_i$:
:::anota
$$G=\frac1{nT}\sum_ix_i\,\n{1}{(2i-n-1)}$$
1 arriba | negativo para los pobres, positivo para los ricos
:::
:::cuenta Los cuatro ingresos
$2i-n-1$ vale $-3,-1,1$ y $3$. Entonces $\dfrac{-6-4+6+24}{4\cdot20}=\dfrac{20}{80}=0.25$.
:::
### 3. Suma de las diferencias
En la suma de $x_j-x_i$ sobre las parejas con $i<j$, el ingreso $x_i$ suma $i-1$ veces y resta $n-i$ veces: queda $x_i(2i-n-1)$. Cada pareja se cuenta dos veces en $\sum\sum|x_i-x_j|$. Entonces
:::anota
$$G=\frac{\n{1}{\tfrac12}\sum\sum|x_i-x_j|}{\n{2}{nT}}=\frac{\sum\sum|x_i-x_j|}{2n^2\bar x}$$
1 arriba | cada pareja entró dos veces
2 abajo | el total $T$ es $n$ veces el promedio
:::
**Queda probado (b).**
:::cuenta Las cuatro casas
Las seis diferencias entre 2, 4, 6 y 8 suman 20.
:::anota
$$G=\frac{\n{1}{2\cdot20}}{\n{2}{2\cdot16}\cdot\n{3}{5}}=0.25$$
1 arriba | cada pareja, dos veces
2 abajo | dos veces 4 casas por 4 casas
3 abajo | el gasto promedio
:::
:::
### 4. Multiplicación y suma
Si todo se multiplica por $k$, arriba y abajo salen multiplicados por $k$. Si a todos les sumas $c$, las diferencias no cambian y el promedio pasa a $\bar x+c$. **Queda probado (c).**
:::cuenta Cinco soles para cada uno
Los ingresos quedan en 7, 9, 11 y 13. Las diferencias son las mismas y el promedio sube a 10: $0.25\cdot\tfrac5{10}=0.125$.
:::

## Un ejemplo resuelto
**Cuatro casas** con 2, 4, 6 y 8.

| Parte de las casas | 25 % | 50 % | 75 % | 100 % |
|---|---|---|---|---|
| Parte del gasto | 10 % | 30 % | 60 % | 100 % |

El área debajo es $\tfrac14\bigl(\tfrac{0+0.1}2+\tfrac{0.1+0.3}2+\tfrac{0.3+0.6}2+\tfrac{0.6+1}2\bigr)=0.375$. Entonces $G=1-0.75=0.25$.

**Dos curvas con fórmula:**

| Curva | Gini | El 10 % más rico tiene |
|---|---|---|
| $L(p)=p^2$ | 0.33 | 19 % |
| Pareto, $\alpha=1.5$ | 0.50 | 46 % |

La segunda es $L(p)=1-(1-p)^{1-1/\alpha}$, y su Gini vale $\dfrac1{2\alpha-1}$.

**Un bono igual para todos.** Le das 5 a cada una de las cuatro casas:
:::anota
$$\n{1}{0.25}\cdot\frac{\n{2}{5}}{\n{3}{5+5}}=0.125$$
1 arriba | el Gini de antes
2 arriba | el promedio de antes
3 abajo | el promedio con el bono
:::

## Problemas
### Gini de tres hogares
Ingresos de 1, 2 y 3. ¿Cuánto vale el Gini?
:::respuesta 0.222 0.002
Correcto.
:::
:::si 0.111
Cada pareja se cuenta dos veces.
:::
:::si 0.444
El denominador lleva un 2.
:::
:::pista
Las diferencias son 1, 1 y 2. Dos veces, 8. El denominador es $2\cdot9\cdot2$.
:::
:::solución
:::anota
$$\frac{\n{1}{2\,(1+1+2)}}{\n{2}{2\cdot9}\cdot\n{3}{2}}=\frac8{36}=0.222$$
1 arriba | las tres diferencias, dos veces
2 abajo | dos veces 3 por 3 hogares
3 abajo | el promedio
:::
:::
### Ingreso de la mitad más rica
Con $L(p)=p^2$, ¿qué porcentaje del ingreso tiene la mitad más rica?
:::respuesta 75 %
Correcto.
:::
:::si 25
Eso tiene la mitad más pobre.
:::
:::pista
$1-L(0.5)$.
:::
:::solución
La mitad más pobre tiene $L(0.5)=0.5^2=0.25$. A la otra mitad le queda $1-0.25=0.75$, el 75 %.
:::
### Gini de una curva cúbica
Si $L(p)=p^3$, ¿cuánto vale el Gini?
:::respuesta 0.5
Correcto.
:::
:::si 0.25
Esa es el área. Falta $1-2A$.
:::
:::pista
$\int_0^1p^3dp=\tfrac14$.
:::
:::solución
$1-\tfrac12=0.5$.
:::
### Dos regiones con el mismo Gini
Dos regiones tienen Gini de 0.45. ¿Son igual de desiguales?
:::opciones
- No necesariamente :: Correcto. Las curvas pueden cruzarse: en una pesan mucho los muy ricos y en la otra, los muy pobres.
- Sí, para eso es un índice :: Un número resume, y al resumir se pierde la forma.
- Sí, si tienen el mismo promedio :: Con el mismo promedio, las curvas también pueden cruzarse.
:::
:::pista
Dos curvas distintas pueden dejar la misma área.
:::
:::solución
No necesariamente. Mira también qué parte tiene el 10 % de arriba y el 40 % de abajo.
:::
### Hogares ricos en la encuesta
El Gini de tu encuesta de hogares sale más bajo que el de los datos de impuestos. ¿Por qué puede pasar?
:::pista
¿Quiénes contestan menos?
:::
:::solución
Los hogares muy ricos son pocos, contestan menos y declaran de menos. Como tienen una parte grande del total, perderlos baja mucho el Gini. Es un sesgo de no respuesta y de medición: no se corrige con más entrevistas. Algunos estudios combinan la encuesta con registros de impuestos.
:::

## Cuándo no vale
- **Con ingresos negativos,** como las pérdidas de un negocio, la curva baja al principio y $G$ puede pasar de 1.
- **Compara lo comparable.** El Gini del consumo suele ser menor que el del ingreso, y el de personas no es el de hogares.
- **Con pesos,** cada persona entra con el suyo. Y su error estándar necesita linealización o réplicas.
- **Con muestras chicas** la fórmula subestima un poco. Se corrige con $\tfrac n{n-1}$.
- **No se parte en "entre regiones" y "dentro de ellas".** Para eso está el [[theil]]. Y si falta el 1 % más rico, se puede calcular cuánto cambia: [[ricos-encuesta]].

## En R
```r
x <- c(2, 4, 6, 8)
sum(abs(outer(x, x, "-"))) / (2 * length(x)^2 * mean(x))   # 0.25

plot(c(0, .25, .5, .75, 1), c(0, cumsum(x) / sum(x)), type = "l")
abline(0, 1)

library(convey)   # con el diseño de la encuesta
# svygini(~ingreso, convey_prep(disenio))
```

## Para el informe
:::anota
"El Gini del {1:ingreso por persona} es de 0.41 ({2:EE = 0.01, por linealización}).
1 arriba | indica siempre de qué: ingreso o gasto, persona u hogar
2 abajo | cuánto puede variar por el sorteo
:::
Como la encuesta capta mal a los hogares de mayores ingresos, es probable que la desigualdad real sea mayor."

## Dónde leerlo
- <a href="https://ourworldindata.org/what-is-the-gini-coefficient" target="_blank" rel="noreferrer">Qué es el Gini, de Our World in Data</a>, en inglés.
- @lohr(9.1) y @lohr(9.3) dan las dos formas de sacar su error estándar.

## Explícalo sin mirar
1. Qué hay en cada eje de la curva de Lorenz.
1. Por qué la curva se hace cada vez más empinada.
1. Qué le pasa al Gini si todos ganan el doble, y si todos reciben 100 soles.
