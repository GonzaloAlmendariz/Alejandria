---
en: serial number analysis, German tank problem
simbolos: ["N̂"]
alias: [números de serie, problema de los tanques, german tank problem, estimar el total con números, máximo de una muestra, correlativos]
preguntas: ["¿Cuántos hay en total si solo vi unos números?", "¿Cómo estimo cuántas licencias se han entregado?"]
respuesta: "Si algo se numera desde el 1, el número más alto que se ve dice hasta dónde llega la lista. Se le suma el espacio promedio entre los vistos."
formula: |
  $$\hat N=\n{1}{M}+\n{2}{\frac Mk}-1$$
  1 arriba | el número más alto que se vio
  2 abajo | el espacio promedio entre los vistos
  lee | el total es el número más alto, más ese número entre cuántos se vieron, menos uno.
figura: numeros-serie
apuesta:
  p: "Cinco vendedores tienen las licencias 23, 61, 88, 104 y 140. ¿Cuántas licencias se han entregado, más o menos?"
  o: ["Unas 167", "140", "Unas 280"]
  x: "Hay al menos 140. Sería raro haber visto justo la última, así que se suma un espacio más: 140 entre 5, menos 1."
confunde:
  - [captura, "**\"El total es el número más alto que vi.\"** Es falso: ese es el mínimo posible, y casi siempre se queda corto. En la otra ficha se cuenta dos veces y se miran los repetidos. Aquí basta una vez, si hay números en orden."]
---
## Notación
Una oficina entregó cinco licencias, numeradas del 1 al 5. En la calle se ven dos. Son datos inventados.

- $N$ | **Total de licencias.** Es lo que se busca. | $5$
- $k$ | **Cuántas se vieron.** | $2$
- $M$ | **El número más alto** entre las vistas. Cambia de una muestra a otra. | Si salen 2 y 4: $4$
- $\hat N$ | **Estimador del total.** Se lee "ene gorro". | Con $M=4$: $4+2-1=5$
- $x$ | **Un valor posible** de $M$. | De $2$ a $5$

### Símbolos de fichas anteriores
- $\binom Nk$ | **De cuántas maneras se eligen** $k$ de $N$. | $\binom52=10$
- $E$ | **Esperanza:** el promedio de todos los resultados posibles. |
- $V$ | **Varianza:** el promedio de las distancias al cuadrado. |

## Definición y supuestos
Los números vistos parten la lista en trozos. El último trozo, el que va del más alto al final, no se ve. Se supone que mide lo mismo que los demás, en promedio:
:::anota
$$\frac{M-k}{\n{1}{k}}=\frac Mk-1$$
1 abajo | los números que faltan, repartidos en $k$ espacios
:::

1. La numeración empieza en 1 y no salta números.
1. Todos tienen la misma probabilidad de ser vistos.
1. Ninguno se cuenta dos veces.

El segundo falla seguido. Si las licencias viejas ya no se usan, los números bajos aparecen menos.

## Teorema
### a. Probabilidad del número más alto
$$P(M=x)=\frac{\binom{x-1}{k-1}}{\binom Nk}$$
### b. El estimador acierta en promedio
$$E(M)=\frac{k(N+1)}{k+1},\qquad E(\hat N)=N$$
### c. Varianza
:::anota
$$V(\hat N)=\frac{(N+1)(N-k)}{\n{1}{k(k+2)}}$$
1 abajo | con el doble de vistos baja a cerca de un cuarto
:::
El error estándar es cerca de $N/k$ cuando $k$ es chico al lado de $N$.

## Demostración
**El plan.** Se cuentan las muestras que tienen cada número como el más alto. Con esas probabilidades se saca el promedio de $M$. Una sola suma, usada dos veces, da el promedio y la varianza.

### 1. Muestras con cada máximo
Para que el más alto sea $x$, los otros $k-1$ salen de los $x-1$ de abajo. Hay $\binom{x-1}{k-1}$ maneras, entre $\binom Nk$ muestras igual de probables. **Queda probado (a).**
:::usa contar-muestras ficha
De cuántas maneras se eligen unos cuantos de una lista.
:::
:::cuenta Las cinco licencias
Con $k=2$, el máximo es 2, 3, 4 o 5 en 1, 2, 3 y 4 de las 10 muestras.
:::
### 2. La suma por el más alto
Toda muestra tiene un número más alto. Al sumar por él se cuentan todas:
$$\sum_{x=k}^{N}\binom{x-1}{k-1}=\binom Nk$$
La igualdad vale para cualquier $N$ y cualquier $k$, y se usará con otros números en su lugar.
:::cuenta Las cinco licencias
$1+2+3+4=10$.
:::
### 3. El promedio del más alto
Se cumple $x\binom{x-1}{k-1}=k\binom xk$. Con eso, la suma de cada valor por su probabilidad queda así:
$$E(M)=\frac{k\sum_x\binom xk}{\binom Nk}=\frac{k\binom{N+1}{k+1}}{\binom Nk}=\frac{k(N+1)}{k+1}$$
La segunda igualdad es el paso 2 con $N+1$ y $k+1$.
:::usa esperanza ficha
El promedio es cada valor por su probabilidad, todo sumado.
:::
:::cuenta Las cinco licencias
$\frac{2\cdot1+3\cdot2+4\cdot3+5\cdot4}{10}=4$, y $\frac{2\cdot6}{3}=4$.
:::
### 4. El estimador
$\hat N=\frac{k+1}{k}M-1$. Se reemplaza el promedio de $M$:
$$E(\hat N)=\frac{k+1}{k}\cdot\frac{k(N+1)}{k+1}-1=N$$
**Queda probado (b).**
:::usa esperanza ficha
Multiplicar por un número y restar otro se puede hacer con el promedio.
:::
:::cuenta Las cinco licencias
$\frac32\cdot4-1=5$.
:::
### 5. La varianza
Con el mismo truco, dos veces seguidas:
$$E\bigl(M(M+1)\bigr)=\frac{k(k+1)\binom{N+2}{k+2}}{\binom Nk}=\frac{k(N+1)(N+2)}{k+2}$$
Se restan $E(M)$ y $E(M)^2$, y queda
$$V(M)=\frac{k(N+1)(N-k)}{(k+1)^2(k+2)}$$
Al multiplicar por $\left(\frac{k+1}{k}\right)^2$ sale la de $\hat N$. **Queda probado (c).**
:::usa varianzas ficha
Al multiplicar una variable por un número, su varianza se multiplica por ese número al cuadrado.
:::
:::cuenta Las cinco licencias
$\frac{6\cdot3}{2\cdot4}=2.25$. Las estimaciones posibles son 2, 3.5, 5 y 6.5, y su varianza también es 2.25.
:::

## Un ejemplo resuelto
Son datos inventados. Un municipio numera las licencias de vendedores y no sabe cuántas dio en total. En una caminata se anotan cinco: 23, 61, 88, 104 y 140.
:::anota
$$\n{1}{140}+\n{2}{\tfrac{140}{5}}-1=167$$
1 arriba | la más alta
2 abajo | un espacio más, de 28
:::
El error estándar es
$$\sqrt{\frac{168\cdot162}{5\cdot7}}\approx27.9$$
**Son unas 167 licencias, con mucho margen.** De los registros municipales puede salir la cifra exacta. Esta cuenta sirve cuando no los muestran, o para ver si la cifra que dan es creíble.

**Un tope.** Si hubiera 254, ver cinco licencias y que ninguna pase de 140 ocurriría menos de 5 veces en 100. Con más de 254, todavía menos.

## Problemas
### Estimación del total
Se vieron 4 recibos numerados. El más alto es el 72. ¿Cuántos recibos hay, según el estimador?
:::respuesta 89
Correcto.
:::
:::si 72
Es el mínimo posible. Falta el trozo que no se vio.
:::
:::si 90
Falta restar uno: entre 72 números hay 4 vistos y 68 que no.
:::
:::pista
Divide 72 entre 4.
:::
:::solución
$$72+\frac{72}{4}-1=89$$
:::
### Tres números muy separados
Se vieron los expedientes 10, 20 y 90. ¿Cuánto da el estimador?
:::respuesta 119
Correcto. Los otros dos no entran en la cuenta.
:::
:::si 79
Usaste el doble del promedio, menos uno. Esa cuenta puede dar menos que el número más alto, que ya se vio.
:::
:::si 90
Es solo el más alto.
:::
:::pista
Solo hacen falta el más alto y cuántos son.
:::
:::solución
$$90+\frac{90}{3}-1=119$$
:::
### Error estándar
Una lista tiene 1000 números y se ven 10. ¿Cuál es el error estándar del estimador? Redondea al entero.
:::respuesta 91 ±0.5
Correcto. La cuenta rápida, 1000 entre 10, da 100.
:::
:::si 8258
Es la varianza. Falta la raíz.
:::
:::si 316
Dividiste entre la raíz de 10. Aquí el error baja con $k$ y no con su raíz.
:::
:::pista
La parte (c), con $1001\cdot990$ arriba.
:::
:::solución
$$\sqrt{\frac{1001\cdot990}{10\cdot12}}\approx91$$
:::
### Códigos que no empiezan en 1
Los carnés vistos son 5012, 5047 y 5090. La oficina dice que cada año empieza en 5001. ¿Qué se hace?
:::opciones
- Restar 5000 a cada uno y usar la fórmula :: Correcto. Quedan 12, 47 y 90, y la estimación es 119 carnés.
- Usar la fórmula con 5090 :: Daría casi 6800 carnés. Los primeros 5000 números no existen.
- No se puede estimar nada :: Se puede, porque se sabe dónde empieza la numeración.
:::
:::pista
¿Qué carné es el primero?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Los números no siguen un orden.** Muchos sistemas los asignan al azar o por oficina. Se pregunta antes cómo se numera.
- **Hay saltos.** Un talonario perdido o una serie reservada inflan el total.
- **Unos se ven más que otros.** Si se camina solo por el mercado nuevo, salen los números recientes.
- **Se quiere saber cuántos siguen activos.** El número dice cuántos se entregaron. Los que cerraron también están contados.

## En R
```r
total <- function(x) max(x) + max(x) / length(x) - 1
total(c(23, 61, 88, 104, 140))                                  # 167
ee <- function(N, k) sqrt((N + 1) * (N - k) / (k * (k + 2)))
round(c(ee(167, 5), ee(1000, 10)), 1)                           # 27.9 90.9
c(72 + 72 / 4 - 1, total(c(10, 20, 90)), total(c(12, 47, 90)))  # 89 119 119
muestras <- combn(5, 2, max)
c(mean(muestras), mean(1.5 * muestras - 1), mean((1.5 * muestras - 6)^2))  # 4.00 5.00 2.25
round(choose(140, 5) / choose(254, 5), 3)                       # 0.049
```

## Para el informe
:::anota
"{1:Las licencias se numeran en orden desde el 1}. En cinco licencias vistas, la más alta fue la 140. {2:Se estima que se entregaron unas 167}, {3:con un error estándar de 28}."
1 arriba | el supuesto, primero
2 abajo | más que la más alta
3 arriba | con tan pocas, el margen es grande
:::

## Dónde leerlo
- <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11147940/" target="_blank" rel="noreferrer">Artículo de 2024 sobre el problema de los tanques</a>, abierto y en inglés. El estimador, sus supuestos y otra manera de resolverlo.
- <a href="https://arxiv.org/pdf/2101.08162" target="_blank" rel="noreferrer">Clark, Gonye y Miller (2021)</a>, abierto y en inglés. Qué hacer cuando no se sabe dónde empieza la numeración.
- La historia de los tanques está en Historias, en el año 1943.

## Explícalo sin mirar
1. Qué dice el número más alto por sí solo.
1. Qué se le suma, y por qué.
1. Cuánto baja el error al ver el doble de números.
1. Qué hay que preguntar antes de usar la cuenta.
:::modelo Qué se le suma, y por qué.
Se le suma el espacio promedio entre los números vistos.
- El más alto casi nunca es el último de la lista.
- Entre los vistos hay espacios, y el que falta al final mide parecido.
- Ese espacio es el más alto dividido entre cuántos se vieron, menos uno.
falta | Decir que la numeración tiene que empezar en 1 y no saltar.
:::
