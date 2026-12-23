---
en: sample allocation
simbolos: ["nₕ"]
alias: [asignación, afijación, asignación proporcional, afijación proporcional, neyman, asignación óptima, afijación óptima, allocation, optimal allocation, distribución de la muestra]
preguntas: ["¿Cuántas encuestas pongo en cada región?", "¿Reparto por igual o según el tamaño?"]
respuesta: "Pon más gente en los estratos grandes y en los que más varían. Si te importa cada región por separado, reparte más parejo."
formula: 'n_h=n\,\frac{N_hS_h}{\sum_kN_kS_k}'
figura: reparto
confunde:
  - [estratos, "Esa ficha calcula el error de un reparto dado. Esta busca el mejor."]
---
## La idea
Tienes $n$ entrevistas y varios estratos. Hay tres repartos usuales.

**Proporcional:** cada estrato recibe según su tamaño. Todos pesan igual y casi nunca es una mala decisión.

**De Neyman:** según tamaño por dispersión, $N_hS_h$. Da el menor error para el promedio total. En un estrato donde todos se parecen basta preguntar a pocos.

**Parejo:** el mismo número en cada uno. Conviene cuando vas a publicar cada región por separado.

**Por qué el de Neyman es el mejor.** En la varianza del promedio estratificado, lo que depende del reparto es $\sum_hW_h^2S_h^2/n_h$. Usa la desigualdad de Cauchy-Schwarz, $(\sum a_hb_h)^2\le\sum a_h^2\sum b_h^2$, con $a_h=W_hS_h/\sqrt{n_h}$ y $b_h=\sqrt{n_h}$:
$$\Bigl(\sum_hW_hS_h\Bigr)^2\le\Bigl(\sum_h\frac{W_h^2S_h^2}{n_h}\Bigr)\cdot n$$
El lado izquierdo no depende del reparto, así que la varianza nunca baja de $(\sum W_hS_h)^2/n$. Y se llega a ese mínimo solo cuando $a_h$ y $b_h$ son proporcionales, es decir, cuando $n_h$ es proporcional a $W_hS_h$.

Si entrevistar en un estrato cuesta más, el reparto cambia a $N_hS_h/\sqrt{c_h}$. Se demuestra con [[lagrange|Lagrange]].

## Un ejemplo resuelto
Cuatro estratos de 225 hogares, con desviaciones de 2, 4, 6 y 12, y 100 entrevistas.
- **Proporcional:** 25 en cada uno. Error estándar de 0.67.
- **Neyman:** los $S_h$ suman 24, así que tocan $100\cdot2/24\approx8$, 17, 25 y 50. Error de 0.55.

A cambio, el primer estrato queda con 8 entrevistas, muy pocas para decir algo sobre él.

## Problemas
### Reparte
Dos estratos con 6000 y 2000 hogares. Las desviaciones son 10 y 30. Con 400 entrevistas, ¿cuántas van al primero según Neyman?
:::respuesta 200
Correcto. El segundo es más chico y varía más: se compensan.
:::
:::si 300
Ese es el reparto proporcional.
:::
:::si 100
Usaste solo las desviaciones. Falta el tamaño.
:::
:::pista
Compara $6000\cdot10$ con $2000\cdot30$.
:::
:::solución
Los dos productos son 60 000, así que tocan 200 y 200.
:::
### ¿Cuál reparto?
Tienes que publicar resultados de cada una de las 25 regiones con precisión parecida. ¿Qué haces?
:::opciones
- Un reparto parejo, o casi, y pesos para el total nacional :: Correcto. El error de una región depende de cuántas entrevistas tiene, no de cuánta gente vive ahí.
- Proporcional, porque es el más justo :: Lima se llevaría un tercio de la muestra y Madre de Dios, unas pocas entrevistas.
- Neyman, porque es el óptimo :: Es óptimo para el promedio nacional. No es lo que te pidieron.
:::
:::pista
¿De qué quieres un buen estimado: del total o de cada parte?
:::
:::solución
La primera. Muchas encuestas usan algo intermedio, como repartir según la raíz del tamaño.
:::

## Cuándo no vale
- **El óptimo es para una sola variable.** Lo que es óptimo para el ingreso puede ser malo para la vacunación.
- **Los $S_h$ hay que conocerlos o adivinarlos.** Usa una encuesta anterior. Un error moderado en ellos cuesta poco.
- **Si $n_h$ sale mayor que $N_h$,** entrevista a todo ese estrato y reparte el resto.

## En R
```r
N <- rep(225, 4); S <- c(2, 4, 6, 12); W <- N / sum(N)
ee <- function(n) sqrt(sum(W^2 * (1 - n / N) * S^2 / n))
neyman <- 100 * N * S / sum(N * S)        # 8.3 16.7 25 50
c(ee(rep(25, 4)), ee(neyman))             # 0.67 0.55
```

## Para el informe
"La muestra se distribuyó por igual entre las regiones para obtener resultados en cada una. El total nacional usa pesos."

## Dónde leerlo
@lohr(3.4) compara los repartos y agrega costos.
