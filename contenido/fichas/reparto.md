---
en: sample allocation
simbolos: ["nₕ"]
alias: [asignación, afijación, asignación proporcional, afijación proporcional, neyman, asignación óptima, afijación óptima, allocation, optimal allocation, distribución de la muestra]
preguntas: ["¿Cuántas entrevistas pongo en cada región?", "¿Reparto por igual o según el tamaño?"]
respuesta: "Pon más gente en los estratos grandes y en los que más varían. Si te importa cada región por separado, reparte más parejo."
formula: |
  $$\n{1}{n_h}=\n{2}{n}\,\frac{\n{3}{N_h}\,\n{4}{S_h}}{\n{5}{\sum_kN_kS_k}}$$
  1 arriba | entrevistas para el estrato $h$
  2 abajo | todas las que puedes hacer
  3 arriba | cuántas casas tiene
  4 arriba | qué tan distintas son entre sí
  5 abajo | lo mismo, sumado en todos los estratos
  lee | reparte las entrevistas según el tamaño del estrato por lo distinta que es su gente.
figura: reparto
confunde:
  - [estratos, "**\"Lo más preciso es repartir según el tamaño de cada estrato.\"** Es falso si unos varían más que otros, porque a esos les toca más gente. La otra ficha calcula el error de un reparto dado. Esta busca el mejor."]
---
## La idea
Tienes $n$ entrevistas y varios estratos. Hay tres repartos usuales.

**Proporcional:** cada estrato recibe según su tamaño. Todos pesan igual, y da buenos resultados en casi todos los casos.

**De Neyman:** según tamaño por dispersión, $N_hS_h$. Da el menor error para el promedio total. En un estrato donde todos se parecen basta preguntar a pocos.

**Parejo:** el mismo número en cada uno. Conviene cuando vas a publicar cada región por separado.

**Demostración del reparto de Neyman.** En la varianza del promedio estratificado, lo que depende del reparto es $\sum_hW_h^2S_h^2/n_h$. Usa la desigualdad de Cauchy-Schwarz, $(\sum a_hb_h)^2\le\sum a_h^2\sum b_h^2$, con $a_h=W_hS_h/\sqrt{n_h}$ y $b_h=\sqrt{n_h}$:
:::anota
$$\n{1}{\Bigl(\sum_hW_hS_h\Bigr)^2}\le\n{2}{\Bigl(\sum_h\frac{W_h^2S_h^2}{n_h}\Bigr)}\cdot\n{3}{n}$$
1 abajo | un mínimo: no depende de cómo repartas
2 arriba | la varianza, que sí depende
3 abajo | las entrevistas que tienes, fijas
:::
La varianza nunca baja de $(\sum W_hS_h)^2/n$. Y se llega a ese mínimo solo cuando $a_h$ y $b_h$ son proporcionales, es decir, cuando $n_h$ es proporcional a $W_hS_h$.

Si entrevistar en un estrato cuesta más, el reparto cambia:
:::anota
$$n_h\;\text{en proporción a}\;\frac{N_hS_h}{\n{1}{\sqrt{c_h}}}$$
1 abajo | lo que cuesta una entrevista ahí; al cuádruple, la mitad de gente
:::
Se demuestra con [[lagrange|Lagrange]].

## Un ejemplo resuelto
Cuatro estratos de 225 hogares, con desviaciones de 2, 4, 6 y 12, y 100 entrevistas.
- **Proporcional:** 25 en cada uno. Error estándar de 0.67.
- **Neyman:** tocan 8, 17, 25 y 50. Error de 0.55.

:::anota
$$n_1=\n{1}{100}\cdot\frac{\n{2}{2}}{\n{3}{2+4+6+12}}\approx8$$
1 abajo | las entrevistas que hay
2 arriba | la desviación del primer estrato: sus casas se parecen
3 abajo | las cuatro desviaciones; el tamaño es igual y se cancela
:::

A cambio, el primer estrato queda con 8 entrevistas, muy pocas para decir algo sobre él.

## Problemas
### Reparto de Neyman con dos estratos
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
:::gemelo gemelo-reparto
:::
:::solución
:::anota
$$\n{1}{6000\cdot10}=60\,000=\n{2}{2000\cdot30}$$
1 arriba | grande y pareja
2 abajo | chica y dispareja
:::

Empatan, así que tocan 200 y 200.
:::
### Reparto para 25 regiones
Tienes que publicar resultados de cada una de las 25 regiones con precisión parecida. ¿Qué haces?
:::opciones
- Un reparto parejo, con pesos :: Correcto. Los pesos recuperan el total nacional. El error de una región depende de cuántas entrevistas tiene, no de cuánta gente vive ahí.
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
- **Los $S_h$ hay que conocerlos o suponerlos.** Usa una encuesta anterior. Un error moderado en ellos cambia poco el resultado.
- **Si $n_h$ sale mayor que $N_h$,** entrevista a todo ese estrato y reparte el resto.

:::anota
$$\n{1}{n_h=120}>\n{2}{N_h=80}$$
1 arriba | lo que pide la fórmula
2 abajo | las casas que hay: visitas las 80 y te sobran 40 entrevistas
:::

## En R
```r
N <- rep(225, 4); S <- c(2, 4, 6, 12); W <- N / sum(N)
ee <- function(n) sqrt(sum(W^2 * (1 - n / N) * S^2 / n))
neyman <- 100 * N * S / sum(N * S)        # 8.3 16.7 25 50
c(ee(rep(25, 4)), ee(neyman))             # 0.67 0.55
```

## Para el informe
:::anota
"La muestra se distribuyó {1:por igual entre las regiones} para obtener resultados en cada una. El total nacional {2:usa pesos}."
1 arriba | una región chica tiene más entrevistas de las que le tocan
2 abajo | para que en el total cuente según su tamaño
:::

## Dónde leerlo
@lohr(3.4) compara los repartos y agrega costos.
