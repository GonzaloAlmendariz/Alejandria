---
en: ultimate cluster variance estimator
simbolos: [UPM, PSU, gl]
alias: [conglomerado último, último conglomerado, unidad primaria de muestreo, UPM, ultimate cluster, varianza de Taylor, linealización, svydesign, error estándar con diseño, with replacement variance, grados de libertad del diseño]
preguntas: ["¿Qué declaro como conglomerado si sorteé colegios y después aulas?", "¿Cómo calculo el error de una encuesta de varias etapas?", "¿Cuántos grados de libertad tiene mi encuesta?"]
respuesta: "Para estimar el error basta un número por cada unidad que se sorteó primero. Todo lo que pasó después ya está adentro de ese número."
formula: '\widehat V(\bar z)=\frac1{c(c-1)}\sum_{g=1}^c(z_g-\bar z)^2'
figura: ultimo
calculadora: ultimo
apuesta:
  p: "Sorteaste 30 colegios, después 2 aulas en cada uno y después 10 alumnos por aula. ¿Qué declaras como conglomerado?"
  o: [El colegio, El aula, "Los dos, en dos análisis separados"]
  x: "Dos aulas de un mismo colegio también se parecen. Si declaras el aula, ese parecido se pierde y el error sale chico."
confunde:
  - [conglomerados, "Allí se calcula el error verdadero, con toda la población a la vista. Aquí se estima con una sola muestra."]
  - [deff, "El efecto de diseño dice cuánto cambió el error. El conglomerado último es la manera de estimarlo."]
---
## Notación
Se sortean dos manzanas y un hogar en cada una. Salieron las casas A y D, que gastan 2 y 8.
- $c$ | **Cuántas unidades primarias se sortearon** (UPM): lo primero que entró al sorteo. | $2$
- $z_g$ | **Lo que estima la UPM $g$ por su cuenta.** Usa solo sus datos. | $2$ y $8$
- $\bar z$ | **El promedio de los $z_g$.** Es tu estimación. | $5$
- $\theta$ | **El valor real** que quieres estimar. | $5$
- $s_z^2$ | **La varianza muestral de los $z_g$,** entre $c-1$. | $18$
- $\widehat V(\bar z)$ | **La varianza estimada:** $s_z^2/c$. | $9$
- $S_b^2$ | **La varianza real entre UPM,** si se sortean sin reposición. | $8$

## Definición y supuestos
La **unidad primaria de muestreo** es lo primero que se sorteó: el conglomerado de la ENAHO, el colegio, la facultad. Todo lo que salió de una misma UPM forma un **conglomerado último**.

Cada $z_g$ puede venir de donde sea: varias etapas, pesos distintos, un salto sistemático adentro. Solo se pide que:
1. Cada $z_g$ sea insesgado para $\theta$.
1. Los $z_g$ sean independientes y tengan la misma varianza. Se cumple si las UPM se sortean con reposición y las etapas de adentro se hacen por separado.
1. $c\ge2$.

En (c) se quita la reposición, que es lo que pasa en la práctica.

## Teorema
### a. Insesgado
$$E\bigl[\widehat V(\bar z)\bigr]=V(\bar z)$$
### b. Con estratos se suma
$$\widehat V=\sum_h\widehat V_h\qquad\text{gl}=\text{UPM}-\text{estratos}$$
La primera parte se demuestra. Los grados de libertad son la regla usual.
### c. Sin reposición exagera un poco
Con $c$ de $C$ UPM del mismo tamaño,
$$E\bigl[\widehat V\bigr]-V=\frac{S_b^2}C$$

## Demostración
### 1. Un número por UPM
Los $z_g$ son $c$ números independientes, con el mismo promedio $\theta$ y la misma varianza, que llamo $\tau^2$. Entonces $V(\bar z)=\tau^2/c$.
:::usa independencia
La varianza de un promedio de independientes.
:::
:::nota Qué tiene adentro $\tau^2$
La diferencia entre UPM, la que hay entre aulas de una UPM y la que hay entre alumnos. No hace falta separarlas.
:::
### 2. La varianza muestral acierta en promedio
Dividir entre $c-1$ hace que $E(s_z^2)=\tau^2$. Por eso $E(s_z^2/c)=\tau^2/c=V(\bar z)$. **Queda probado (a).**
:::usa n-1
La misma cuenta del capítulo 1, con UPM en vez de hogares.
:::
:::cuenta Con manzanas y casas
Cada $z$ vale 2, 4, 6 u 8 con probabilidad $\tfrac14$, así que $\tau^2=5$ y $V(\bar z)=2.5$. La estimación de esta muestra fue 9. En las 16 muestras posibles, el promedio de esas estimaciones es 2.5.
:::
### 3. Estratos
El estimador es una suma de estimadores independientes, uno por estrato. Las varianzas se suman, y cada una se estima sin sesgo con sus propias UPM. **Queda probado (b).**
:::usa estratos
Sorteos separados son independientes.
:::
### 4. Sin reposición: el error verdadero
Llama $\mu_g$ al promedio real de la UPM $g$, y $V_g$ a la varianza de su estimación $z_g$. Separa qué UPM salieron y qué pasó adentro:
$$V=\Bigl(1-\frac cC\Bigr)\frac{S_b^2}c+\frac{\overline V}c$$
donde $\overline V$ es el promedio de los $V_g$.
:::usa conglomerados
El primer sumando es el de UPM completas. El segundo, el de la última parte de [[dos-etapas|dos etapas]].
:::
### 5. Lo que se estima
Si fijas qué UPM salieron, $E(s_z^2)$ es la varianza muestral de sus $\mu_g$ más el promedio de sus $V_g$. Al promediar sobre los sorteos da $S_b^2+\overline V$. Divide entre $c$ y resta el error verdadero:
$$\frac{S_b^2+\overline V}c-V=\frac{S_b^2}c-\frac{S_b^2}c+\frac{S_b^2}C=\frac{S_b^2}C$$
**Queda probado (c).** Se equivoca hacia el lado prudente, y casi nada si hay muchas UPM.

## Un ejemplo resuelto
Cinco manzanas sorteadas dan promedios de 18, 25, 21, 30 y 26 soles, con diez hogares en cada una.
- **Estimación:** $\bar z=24$.
- **Desvíos:** −6, 1, −3, 6 y 2. Sus cuadrados suman 86.
- **Varianza:** $86/(5\cdot4)=4.3$, y el error estándar es 2.07.
- **Grados de libertad:** 4. El corte es 2.78, no 1.96, y el intervalo va de 18.2 a 29.8.

:::nota Lo que no usaste
Los 50 datos sueltos. Dentro de cada manzana puede haber varias etapas y pesos raros, y la cuenta no cambia.
:::

## Problemas
### Tres colegios
Tres colegios sorteados según tamaño estiman 40, 52 y 46 % por su cuenta. ¿Cuál es el error estándar del promedio?
:::respuesta 3.464 0.02
Correcto.
:::
:::si 6
Esa es la desviación entre colegios. Falta dividir entre $\sqrt3$.
:::
:::si 2.828
Dividiste entre $c$ y no entre $c-1$.
:::
:::pista
El promedio es 46 y los desvíos, −6, 6 y 0.
:::
:::solución
$72/(3\cdot2)=12$ y $\sqrt{12}\approx3.46$.
:::
### Grados de libertad
Una encuesta tiene 24 estratos y 2 UPM en cada uno, con 960 entrevistas. ¿Cuántos grados de libertad tiene?
:::respuesta 24
Correcto: 48 UPM menos 24 estratos.
:::
:::si 959
Las entrevistas no cuentan. Cuentan las UPM.
:::
:::si 47
Falta descontar una por cada estrato, no solo una.
:::
:::pista
¿Cuántas UPM hay en total?
:::
:::solución
$48-24=24$.
:::
### ¿Qué va en ids?
Una encuesta nacional sorteó conglomerados y, en cada uno, 6 viviendas. Entrevistó a todos los adultos de cada vivienda. ¿Qué declaras?
:::opciones
- El conglomerado :: Correcto. Es lo primero que se sorteó, y contiene a las viviendas y a las personas.
- La vivienda :: Dejaría fuera el parecido entre viviendas vecinas.
- La persona :: Es la muestra simple disfrazada.
:::
:::pista
¿Qué se sorteó primero?
:::
:::solución
El conglomerado. Los pesos sí se calculan con todas las etapas.
:::
### Cuánto exagera
Sorteas 5 de 50 manzanas y las encuestas completas. ¿Cuántas veces la varianza verdadera es, en promedio, la estimada?
:::respuesta 1.111 0.01
Correcto: un 11 % de más en la varianza y un 5 % en el error estándar.
:::
:::si 0.9
Al revés: la estimada es más grande.
:::
:::pista
Sin segunda etapa, $\overline V=0$. Compara $S_b^2/c$ con $(1-c/C)S_b^2/c$.
:::
:::solución
$1/(1-0.1)=1.11$. Por eso, si visitas una parte grande de las UPM, conviene declarar la corrección por población finita.
:::
### El aula o el colegio
Muestra con números que declarar el aula puede dar un error mucho más chico que declarar el colegio. Usa dos colegios con dos aulas cada uno, y promedios de aula 30, 32 y 50, 52.
:::pista
Con aulas, cuatro números. Con colegios, dos.
:::
:::solución
Por aulas: promedio 41, cuadrados $121+81+81+121=404$, y $\sqrt{404/12}=5.8$. Por colegios: 31 y 51, cuadrados $200$, y $\sqrt{200/2}=10$. El primero supone que las dos aulas de un colegio son noticias independientes, y son casi la misma.
:::

## Cuándo no vale
- **Con una sola UPM en un estrato** no hay cómo medir la variación. Se junta con un estrato parecido, y se declara.
- **Con pocas UPM la propia estimación es inestable.** Usa la $t$ con los grados de libertad del diseño: [[t-no-z|t y no z]].
- **Para razones, medianas o regresiones** antes hay que convertir el estimador en una suma, o usar [[replicas|réplicas]].

## En R
```r
library(survey)
# ids: solo lo primero que se sorteó
d <- svydesign(ids = ~colegio, strata = ~region,
               weights = ~peso, data = base, nest = TRUE)
svymean(~gasto, d); degf(d)

z <- c(18, 25, 21, 30, 26)
sd(z) / sqrt(5)          # 2.07
```

## Para el informe
"Los errores estándar consideran la estratificación, los pesos y el conglomerado último (60 UPM en 12 estratos, 48 grados de libertad)."

## Dónde leerlo
@lohr(6.2) y @lohr(6.3) estiman el error con unidades primarias sorteadas con reposición. @lohr(9.1) trata la linealización que hace falta para otros estimadores.

## Explícalo sin mirar
1. Por qué basta un número por UPM.
1. Dónde quedó la variación entre alumnos, si no la calculaste.
1. Por qué declarar el aula en vez del colegio achica el error.
1. Hacia qué lado se equivoca cuando no hay reposición.
