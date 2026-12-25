---
en: nonresponse bias
simbolos: ["φ", NR]
alias: [no respuesta, falta de respuesta, tasa de respuesta, sesgo por no respuesta, rechazo, ausentes, no contesta, missing at random, MAR, propensión a responder, ajuste por no respuesta, nonresponse, datos faltantes, valores perdidos, imputación, missing data]
preguntas: ["¿Cuándo sesga que la gente no conteste?", "¿Qué tasa de respuesta es aceptable?", "¿Puedo reemplazar a quien no quiso contestar?"]
respuesta: "La falta de respuesta sesga cuando contestar está relacionado con lo que preguntas. Si no hay relación, solo pierdes casos."
formula: |
  $$\text{sesgo}\approx\frac{\n{1}{\operatorname{Cov}(\varphi,y)}}{\n{2}{\bar\varphi}}$$
  1 arriba | si contestar está relacionado con lo que preguntas
  2 abajo | qué parte de la gente contesta, en promedio
  lee | cuánto te equivocas, en promedio, por quedarte con quienes contestaron.
figura: no-responde
apuesta:
  p: "La encuesta A logra que conteste el 80 %. La B, el 30 %. ¿Cuál tiene más sesgo?"
  o: [No se puede saber solo con eso, La B, La A]
  x: "Depende de cuánto se diferencian quienes contestan y quienes no. Una tasa alta pone un límite al sesgo, pero no lo mide."
confunde:
  - [peso, "**\"Si contesta poca gente, basta con entrevistar a más.\"** Es falso si contestar se relaciona con lo que preguntas, porque los nuevos casos traen el mismo sesgo. El peso del diseño corrige las probabilidades que tú pusiste. Aquí quien decide es la persona."]
  - [sesgo-seleccion, "Es el mismo mecanismo: quién queda en tu tabla no es casualidad."]
---
## Notación
Las cuatro casas gastan 2, 4, 6 y 8. Mientras más gastan, menos abren la puerta.
- $\varphi_i$ | **La probabilidad de que la persona $i$ conteste** si le toca. Se lee "fi". | $0.9,\,0.7,\,0.5,\,0.3$
- $\bar\varphi$ | **La tasa de respuesta esperada.** | $0.6$
- $\bar y_{\mathcal U}$ | **El promedio real,** de todos. | $5$
- $\bar y_\varphi$ | **El valor al que se acerca el promedio de quienes contestan.** | $4.17$
- $\operatorname{Cov}(\varphi,y)$ | **La covarianza en la población,** dividida entre $N$. | $-0.5$
- $h,\;W_h$ | **Celda de ajuste,** un grupo que conoces, y su parte de la población. |
:::boceto puertas 2 0.9 4 0.7 6 0.5 8 0.3
- $\bar\varphi_h,\;\operatorname{Cov}_h$ | **Lo mismo, dentro de la celda.** |
- $\bar y_{\text{sí}},\;\bar y_{\text{no}}$ | **El promedio de quienes contestan** y el de quienes no. |
- $N$ | **Cuántas personas hay.** | $4$

:::anota
$$\operatorname{Cov}=\frac{\n{1}{(0.9-0.6)}\n{2}{(2-5)}+\dots+(0.3-0.6)(8-5)}{4}=\n{3}{-0.5}$$
1 arriba | la primera casa abre más que el promedio
2 abajo | y gasta menos que el promedio
3 arriba | negativa: cuando una sube, la otra baja
:::

## Definición y supuestos
Todos salen sorteados con la misma probabilidad y cada quien contesta con su $\varphi_i$, sin que influyan los demás. Con una muestra grande, el promedio de quienes contestan se acerca a
:::anota
$$\bar y_\varphi=\frac{\sum_i\n{1}{\varphi_i}\n{2}{y_i}}{\n{3}{\sum_i\varphi_i}}$$
1 arriba | quien abre más la puerta cuenta más
2 arriba | lo que contesta
3 abajo | cuántos contestan, si fueras a todas las casas
lee | un promedio en que cada persona pesa según lo fácil que es encontrarla.
:::

Se supone que:
1. $\bar\varphi>0$ y, para el ajuste, que en cada celda contesta alguien.
1. Quien contesta dice la verdad. Lo contrario es otro problema: [[sensible|preguntar lo que no quieren contestar]].

**Ajustar por celdas** es hacer que cada celda pese su parte real $W_h$, y no la que quedó entre quienes contestaron.

## Teorema
### a. Sesgo como covarianza
:::anota
$$\n{1}{\bar y_\varphi-\bar y_{\mathcal U}}=\frac{\n{2}{\operatorname{Cov}(\varphi,y)}}{\n{3}{\bar\varphi}}$$
1 abajo | lo que te sale menos lo real
2 arriba | cero si contestar no tiene que ver
3 abajo | si contestan pocos, el sesgo crece
:::
### b. Sesgo con dos grupos fijos
:::anota
$$\text{sesgo}=\n{1}{(1-\bar\varphi)}\,(\n{2}{\bar y_{\text{sí}}}-\n{3}{\bar y_{\text{no}}})$$
1 abajo | la parte que no contesta
2 arriba | el promedio que ves
3 abajo | el que nunca ves
:::
Los promedios son los de quienes contestan y quienes no.
### c. Sesgo después de ajustar
:::anota
$$\text{sesgo}=\n{1}{\sum_hW_h}\,\frac{\n{2}{\operatorname{Cov}_h(\varphi,y)}}{\bar\varphi_h}$$
1 abajo | cada celda, según su tamaño real
2 arriba | lo que aún va junto dentro de la celda
:::

## Demostración
**El plan.** Cada persona contesta con su propia probabilidad, y eso está mezclado con su respuesta. El promedio de ese producto se separa en dos: el producto de los promedios y una covarianza. La covarianza es el sesgo. (b) es el caso de quienes contestan siempre o nunca, y (c) repite la cuenta dentro de cada celda.

### 1. División entre $N$
:::anota
$$\bar y_\varphi=\frac{\n{1}{\frac1N}\sum\varphi_iy_i}{\frac1N\sum\varphi_i}=\frac{\frac1N\sum\varphi_iy_i}{\n{2}{\bar\varphi}}$$
1 arriba | lo mismo arriba y abajo: no cambia nada
2 abajo | y lo de abajo ya es un promedio
:::
:::cuenta En las cuatro casas
$\tfrac{10}4=2.5$ y $\tfrac{2.4}4=0.6$. El cociente es $4.17$.
:::
### 2. Aparición de la covarianza
:::anota
$$\frac1N\sum\varphi_iy_i=\n{1}{\bar\varphi\,\bar y_{\mathcal U}}+\n{2}{\operatorname{Cov}(\varphi,y)}$$
1 abajo | lo que saldría si no tuvieran nada que ver
2 arriba | lo que se agrega porque van juntas
:::
Divide entre $\bar\varphi$ y resta $\bar y_{\mathcal U}$. **Queda probado (a).**
:::usa covarianza a
$\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)$.
:::
:::cuenta En las cuatro casas
$$\tfrac14(1.8+2.8+3.0+2.4)=2.5$$
:::anota
$$\frac{\n{1}{2.5}-\n{2}{0.6\cdot5}}{0.6}=\frac{-0.5}{0.6}=\n{3}{-0.83}$$
1 arriba | el promedio de los productos
2 arriba | el producto de los promedios
3 abajo | dirías 4.17 y el gasto real es 5
:::
:::
### 3. Quienes contestan y quienes no
Si $\varphi_i$ es 1 o 0, solo ves $\bar y_{\text{sí}}$. Réstale el promedio de todos:
:::anota
$$\bar y_{\text{sí}}-\bigl[\n{1}{\bar\varphi\,\bar y_{\text{sí}}}+\n{2}{(1-\bar\varphi)\,\bar y_{\text{no}}}\bigr]=(1-\bar\varphi)(\bar y_{\text{sí}}-\bar y_{\text{no}})$$
1 arriba | los que contestan, con su parte
2 abajo | los que no, con la suya
:::
**Queda probado (b).**
:::usa promedio-grupo a
El total es el promedio de los grupos con sus pesos.
:::
:::cuenta Si solo contestan 2 y 4
$\bar\varphi=0.5$, $\bar y_{\text{sí}}=3$ y $\bar y_{\text{no}}=7$. El sesgo es $0.5\,(3-7)=-2$: ves 3 y el promedio real es 5.
:::
### 4. Sesgo por celda
:::anota
$$\sum_hW_h\,\n{1}{\bar y_{\varphi h}}-\sum_hW_h\,\n{2}{\bar y_{\mathcal Uh}}=\sum_hW_h(\n{3}{\bar y_{\varphi h}-\bar y_{\mathcal Uh}})$$
1 arriba | adonde va tu promedio en la celda
2 abajo | el real de esa celda
3 arriba | el sesgo de la celda: aplica (a)
:::
**Queda probado (c).**
:::cuenta Una celda por manzana
En la de 2 y 4 ves $2.875$ en vez de $3$. En la de 6 y 8, $6.75$ en vez de $7$. El sesgo es $\tfrac12(-0.125)+\tfrac12(-0.25)=-0.19$. Sin ajustar era $-0.83$.
:::
:::nota Condición para que desaparezca
Basta con que en cada celda todos tengan la misma $\varphi$, o la misma $y$. Por eso sirven las celdas que explican quién contesta **y** lo que preguntas.
:::

## Un ejemplo resuelto
El 60 % de una ciudad vive en casas y contesta el 80 % de las veces. El 40 % vive en edificios y contesta el 40 %. Están de acuerdo con una obra 50 y 30 %. El valor real es $0.6\cdot50+0.4\cdot30=42\,\%$.

**Sin ajustar.** De cada 100 sorteados contestan 48 de casas y 16 de edificios: 64.
:::anota
$$\n{1}{\frac{48}{64}}\cdot50+\n{2}{\frac{16}{64}}\cdot30=\n{3}{45\,\%}$$
1 arriba | las casas son 75 % de las respuestas, no 60 %
2 abajo | los edificios, 25 % y no 40 %
3 arriba | tres puntos de más
:::

**Con el teorema** salen los mismos tres puntos.
:::anota
$$\operatorname{Cov}=\n{1}{0.6\cdot0.8\cdot0.5}+\n{2}{0.4\cdot0.4\cdot0.3}-0.64\cdot0.42=0.0192$$
1 arriba | casas: su parte, cuánto contestan, cuánto aprueban
2 abajo | lo mismo con los edificios
:::
$$\frac{0.0192}{0.64}=0.03$$

**Ajustando por tipo de vivienda** vuelve a 42, si dentro de cada tipo contestar no depende de la opinión. Eso no se puede comprobar con tu propia encuesta.

:::nota Sesgo y tamaño de muestra
El sesgo no tiene $n$. Con más entrevistas, el intervalo se angosta alrededor de 45.
:::

## Problemas
### Sesgo de quedarse con quienes contestaron
Contesta el 70 % de una muestra, y de ellos usa el servicio el 40 %. Una visita especial muestra que, entre quienes no contestaron, lo usa el 20 %. ¿De cuántos puntos es el sesgo de quedarse con los primeros?
:::respuesta 6 puntos
Correcto: 40 contra 34.
:::
:::si 20
Esa es la diferencia entre los dos grupos. Falta multiplicarla por la parte que no contestó.
:::
:::si 14
Usaste el 70 %. Va la parte que falta.
:::
:::pista
El sesgo depende de cuánta gente falta y de qué tan distinta es.
:::
:::pista
$(1-0.7)\cdot(40-20)$.
:::
:::solución
:::anota
$$\n{1}{0.3}\cdot(\n{2}{40-20})=6$$
1 abajo | los que no contestaron
2 arriba | lo que separa a los dos grupos
:::
El valor real es $0.7\cdot40+0.3\cdot20=34$.
:::
### Porcentaje mínimo posible
Contesta el 80 % y el 50 % de ellos dice que sí. Sin suponer nada de los demás, ¿cuál es el porcentaje más bajo que podría tener toda la población?
:::respuesta 40 %
Correcto. El más alto es 60. Con los que faltan se puede mover 10 puntos hacia cada lado.
:::
:::si 30
Restaste todo el 20 %. Quienes faltan aportan entre 0 y 20 puntos a un total de 40.
:::
:::pista
¿Y si todos los que faltan dijeran que no?
:::
:::solución
:::anota
$$\n{1}{0.8\cdot50}+0.2\cdot\n{2}{0}=40$$
1 arriba | lo que sí sabes
2 abajo | nadie de los que faltan dice que sí
:::
Con un 100 en vez de ese 0 sale 60. Entre 40 y 60 no tuviste que suponer nada, y con más entrevistas el rango no se achica.
:::
### Variables para las celdas de ajuste
Encuesta sobre horas de trabajo. Contestan menos quienes pasan el día fuera. ¿Qué celdas de ajuste ayudan más?
:::opciones
- Situación laboral registrada en el censo :: Correcto. Se relaciona con contestar y con lo que preguntas.
- La inicial del apellido :: No tiene que ver con ninguna de las dos cosas.
- El día en que se hizo la visita :: Puede explicar quién contesta, y no lo que trabaja la gente.
:::
:::pista
En (c), la covarianza dentro de la celda tiene que ser casi cero.
:::
:::solución
La primera.
:::
### Reemplazo por la casa de al lado
Cuando nadie abre, el encuestador pasa a la casa de al lado hasta completar la cuota. ¿Qué se logra?
:::opciones
- Recuperar el tamaño de la muestra, con el mismo sesgo :: Correcto. Entran más personas de las que sí abren.
- Quitar el sesgo, porque se llega a la muestra planeada :: La persona que falta sigue faltando.
- Aumentar la tasa de respuesta :: La tasa se calcula con todos los sorteados al inicio, y no cambia.
:::
:::pista
¿Quién reemplaza a quien trabaja hasta tarde?
:::
:::solución
La primera. Si el reemplazo también estaba en casa, se parece más a quienes contestan que al ausente.
:::
### Ajuste que aumenta el sesgo
Da un ejemplo en que ajustar por celdas aumente el sesgo.
:::pista
Busca dos sesgos dentro de las celdas que antes se cancelaban con la diferencia entre celdas.
:::
:::solución
Dos celdas iguales. En A contesta el 50 % y su promedio es 10. En B contesta el 100 % y su promedio es 0. El real es 5. En A, quienes contestan promedian 15.
:::anota
$$\frac{0.5\cdot\n{1}{15}+1\cdot\n{2}{0}}{1.5}=5\qquad\frac{15+0}2=\n{3}{7.5}$$
1 arriba | A sale 5 de más
2 abajo | B pesa de más y baja el promedio
3 arriba | con el ajuste solo queda el error de A
:::
Los dos errores se compensaban y corregiste uno. Es raro, y por eso conviene comparar tu resultado con algún dato externo.
:::

## Cuándo no vale
- **La fórmula es para muestras grandes.** Con pocas respuestas el promedio también cambia por azar.
- **Ninguna tasa de respuesta garantiza que no haya sesgo.** Una de 80 % solo limita cuánto puede ser.
- **Si la persona respondió y dejó preguntas en blanco,** el problema es otro: [[faltantes|datos faltantes]].
- **Un supuesto que no se puede comprobar.** "Dentro de la celda da igual quién contesta" se defiende con argumentos, no con una prueba.
- **Primero se cuenta bien quién faltó:** [[tasas|tasa de respuesta]]. Si la persona contestó y dejó en blanco una pregunta, el ajuste es otro: [[imputar-donante|imputación por donante]].

## En R
```r
si   <- c(casa = .50, edificio = .30)
phi  <- c(casa = .80, edificio = .40)
W    <- c(casa = .60, edificio = .40)
weighted.mean(si, W)          # 0.42, real
weighted.mean(si, W * phi)    # 0.45, sin ajustar

# con una base: peso por el inverso de la tasa de su celda
base <- base |> dplyr::mutate(tasa = weighted.mean(contesto, peso),
                              peso_nr = peso / tasa, .by = celda)
stopifnot("Hay celdas sin respuestas: júntalas con otra" = all(base$tasa > 0))
base <- dplyr::filter(base, contesto == 1)
```

## Para el informe
:::anota
"Respondió {1:el 64 %} de los hogares seleccionados. Los pesos se ajustaron {2:por tipo de vivienda}, {3:bajo el supuesto} de que dentro de cada tipo la respuesta no depende de la opinión sobre la obra."
1 arriba | de todos los sorteados, no de los visitados
2 abajo | las celdas
3 abajo | dilo: no se puede comprobar con la encuesta
:::

## Dónde leerlo
@lohr(8.1) explica el sesgo, @lohr(8.4) los mecanismos por los que falta gente y @lohr(8.5), el ajuste por pesos.

## Explícalo sin mirar
1. Por qué una tasa de respuesta baja no siempre sesga.
1. Por qué duplicar la muestra no reduce el sesgo.
1. Qué dos cosas debe explicar una buena celda de ajuste.
1. Qué parte del ajuste es un supuesto que no puedes comprobar.
:::modelo Por qué duplicar la muestra no arregla nada.
El sesgo depende de quién contesta y de cuánto se diferencia de quien no contesta. Con más entrevistas llegan más personas del mismo tipo. Si el resultado apunta a 45 % y el real es 42 %, con el doble de gente sigue apuntando a 45 %, con un margen más angosto.
- El sesgo no tiene $n$ en su fórmula.
- Más encuestas traen más de quienes sí contestan.
- El margen se achica alrededor del valor equivocado.
falta | Decir que mejora un poco. Mejora el azar, no el sesgo.
:::
