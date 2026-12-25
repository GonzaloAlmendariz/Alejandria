---
en: ultimate cluster variance estimator
simbolos: [UPM, PSU, gl]
alias: [conglomerado último, último conglomerado, unidad primaria de muestreo, UPM, ultimate cluster, varianza de Taylor, linealización, svydesign, error estándar con diseño, with replacement variance, grados de libertad del diseño, lonely psu]
preguntas: ["¿Qué declaro como conglomerado si sorteé colegios y después aulas?", "¿Cómo calculo el error de una encuesta de varias etapas?", "¿Cuántos grados de libertad tiene mi encuesta?"]
respuesta: "Para estimar el error basta un número por cada unidad que se sorteó primero. Lo que pasó después ya está incluido en ese número."
formula: |
  $$\n{1}{\widehat V}(\bar z)=\n{2}{\frac1{c(c-1)}}\n{3}{\sum_{g=1}^c}(\n{4}{z_g}-\bar z)^2$$
  1 arriba | cuánto varía tu resultado, estimado con tus datos
  2 abajo | $c$ es cuántas manzanas sorteaste, no cuánta gente
  3 arriba | recorre las manzanas
  4 abajo | un solo número por manzana
  lee | suma las distancias de cada manzana al promedio, al cuadrado, y divide entre $c$ por $c$ menos uno.
figura: ultimo
calculadora: ultimo
apuesta:
  p: "Sorteaste 30 colegios, después 2 aulas en cada uno y después 10 alumnos por aula. ¿Qué declaras como conglomerado?"
  o: [El colegio, El aula, "Los dos, en dos análisis separados"]
  x: "Dos aulas de un mismo colegio también se parecen. Si declaras el aula, ese parecido se pierde y el error sale chico."
confunde:
  - [conglomerados, "**\"Para estimar el error hay que medir por separado lo que varía cada etapa.\"** Es falso. Basta con un número por cada unidad que se sorteó primero, porque ya trae lo que pasó adentro. En la otra ficha el error se calcula con toda la población a la vista. Aquí se estima con una sola muestra."]
  - [deff, "El efecto de diseño dice cuánto cambió el error. El conglomerado último es la manera de estimarlo."]
---
## Notación
Se sortean dos manzanas y un hogar en cada una. Salieron las casas A y D, que gastan 2 y 8.
:::anota
$$\n{1}{\bar z}=\frac{\n{2}{z_1}+\n{3}{z_2}}{2}=\frac{2+8}2=5$$
1 abajo | el promedio de las manzanas: tu resultado
2 arriba | lo que dice la primera, ella sola
3 arriba | lo que dice la segunda
:::
- $c$ | **Cuántas unidades primarias se sortearon** (UPM): lo primero que entró al sorteo. | $2$
- $z_g$ | **Lo que estima la UPM $g$ por su cuenta.** Usa solo sus datos. | $2$ y $8$
- $\bar z$ | **El promedio de los $z_g$.** Es tu estimación. | $5$
- $\theta$ | **El valor real** que quieres estimar. | $5$
- $s_z^2$ | **La varianza muestral de los $z_g$,** entre $c-1$. | $18$
- $\widehat V(\bar z)$ | **La varianza estimada:** $s_z^2/c$. | $9$
- $S_b^2$ | **La varianza real entre UPM,** si se sortean sin reemplazo. | $8$
- $\tau^2$ | **La varianza real de los $z_g$** de un sorteo a otro. Se lee "tau". | $5$, con reemplazo
- $C$ | **Cuántas UPM hay en total.** | $2$
- $\mu_g,\;V_g$ | **El promedio real de la UPM $g$** y la varianza de su estimación $z_g$. | $3$ y $7$, y $1$ en las dos
- $\overline V$ | **El promedio de los $V_g$.** | $1$

## Definición y supuestos
La **unidad primaria de muestreo** es lo primero que se sorteó: el conglomerado de la ENAHO, el colegio, la facultad. Todo lo que salió de una misma UPM forma un **conglomerado último**.

:::boceto resumidas 18 25 21 30 26

Cada $z_g$ puede venir de donde sea: varias etapas, pesos distintos, un salto sistemático adentro. Con esos números calculas la varianza de un promedio:
:::anota
$$\widehat V(\bar z)=\n{1}{\frac1c}\cdot\frac{\n{2}{\sum_g(z_g-\bar z)^2}}{\n{3}{c-1}}$$
1 abajo | más manzanas, menos error
2 arriba | qué tan lejos cae cada manzana del promedio
3 abajo | manzanas menos una
lee | la varianza de los números de manzana, entre cuántas manzanas hay.
:::

Solo se pide que:
1. Cada $z_g$ sea insesgado para $\theta$.
1. Los $z_g$ sean independientes y tengan la misma varianza. Se cumple si las UPM se sortean con reemplazo y las etapas de adentro se hacen por separado.
1. $c\ge2$.

En (c) el sorteo es sin reemplazo, como se hace en la práctica.

## Teorema
### a. Estimador insesgado
:::anota
$$E\bigl[\n{1}{\widehat V(\bar z)}\bigr]=\n{2}{V(\bar z)}$$
1 arriba | lo que calculas con una sola encuesta
2 abajo | la varianza real si repites la encuesta
:::
### b. Suma por estratos
:::anota
$$\widehat V=\n{1}{\sum_h\widehat V_h}\qquad\text{gl}=\n{2}{\text{UPM}-\text{estratos}}$$
1 arriba | la cuenta en cada estrato, y las sumas
2 abajo | en cada estrato se gasta uno en su promedio
:::
La primera parte se demuestra. Los grados de libertad son la regla usual.
### c. Sesgo sin reemplazo
Con $c$ de $C$ UPM del mismo tamaño,
:::anota
$$E\bigl[\widehat V\bigr]-V=\frac{\n{1}{S_b^2}}{\n{2}{C}}$$
1 arriba | qué tan distintas son las manzanas
2 abajo | todas las que hay: si son muchas, casi cero
:::

## Demostración
**El plan.** El error tiene una fuente por etapa, y parece que habría que medirlas todas. Pero cada unidad que se sorteó primero da un solo número, y en él ya está lo que pasó adentro. Basta medir cuánto varían esos números. Los pasos 4 y 5 calculan cuánto sobra si se sortearon sin reemplazo.

### 1. Varianza de un promedio de UPM
Los $z_g$ son $c$ números independientes, con el mismo promedio $\theta$ y la misma varianza, que llamo $\tau^2$. Entonces $V(\bar z)=\tau^2/c$.
:::usa independencia
La varianza de un promedio de independientes.
:::
:::cuenta De dos a veinte UPM
Con $\tau^2=5$ y dos UPM, la varianza es $2.5$ y el error, $1.58$. Con veinte, $5/20=0.25$ y el error baja a $0.5$.
:::
:::nota Componentes de $\tau^2$
La diferencia entre UPM, la que hay entre aulas de una UPM y la que hay entre alumnos. No hace falta separarlas.
:::
### 2. Varianza muestral insesgada
:::anota
$$E\Bigl(\frac{\n{1}{s_z^2}}c\Bigr)=\frac{\n{2}{\tau^2}}c=\n{3}{V(\bar z)}$$
1 arriba | dividida entre $c-1$, acierta en promedio
2 arriba | la varianza real de cada $z_g$
3 abajo | lo del paso 1
:::
**Queda probado (a).**
:::usa n-1 c
La misma cuenta de la [[n-1|división entre $n-1$]], con UPM en vez de hogares.
:::
:::cuenta Con manzanas y casas
Cada $z$ vale 2, 4, 6 u 8 con probabilidad $\tfrac14$, así que $\tau^2=5$ y $V(\bar z)=2.5$. La estimación de esta muestra fue 9. En las 16 muestras posibles, el promedio de esas estimaciones es 2.5.
:::
### 3. Suma de los estratos
El estimador es una suma de estimadores independientes, uno por estrato. Las varianzas se suman, y cada una se estima sin sesgo con sus propias UPM. **Queda probado (b).**
:::usa estratos ficha
Sorteos separados son independientes.
:::
:::cuenta Dos estratos inventados
En uno salen 4 y 6: $s_z^2=2$ y aporta $1$. En el otro, 10 y 16: $s_z^2=18$ y aporta $9$. La suma es $10$, con $4-2=2$ grados de libertad.
:::
### 4. Error real sin reemplazo
Llama $\mu_g$ al promedio real de la UPM $g$, y $V_g$ a la varianza de su estimación $z_g$. Separa qué UPM salieron y qué pasó adentro:
:::anota
$$V=\n{1}{\Bigl(1-\frac cC\Bigr)\frac{S_b^2}c}+\n{2}{\frac{\overline V}c}$$
1 arriba | qué manzanas te tocaron
2 abajo | a quién elegiste adentro de cada una
:::
donde $\overline V$ es el promedio de los $V_g$.
:::usa conglomerados
El primer sumando es el de UPM completas. El segundo, el de la última parte de [[dos-etapas|dos etapas]].
:::
:::cuenta Con las dos manzanas
Son todas las que hay, así que $1-\tfrac22=0$. Solo queda lo de adentro: $\tfrac12=0.5$.
:::
### 5. Esperanza del estimador
Si fijas qué UPM salieron, $E(s_z^2)$ es la varianza muestral de sus $\mu_g$ más el promedio de sus $V_g$. Al promediar sobre los sorteos da $S_b^2+\overline V$. Divide entre $c$ y resta el error verdadero:
:::anota
$$\n{1}{\frac{S_b^2+\overline V}c}-V=\frac{S_b^2}c-\n{2}{\Bigl(1-\frac cC\Bigr)\frac{S_b^2}c}=\n{3}{\frac{S_b^2}C}$$
1 arriba | lo que estimas, en promedio
2 abajo | lo de adentro ya se canceló; queda esto
3 arriba | lo que sobra: nunca es negativo
:::
**Queda probado (c).** En promedio sobrestima la varianza, y muy poco si hay muchas UPM.
:::cuenta Con las dos manzanas
$\tfrac{8+1}2-0.5=4$, que es $S_b^2/C=\tfrac82$. Con 2 de 100 manzanas, la diferencia sería 50 veces menor.
:::

## Un ejemplo resuelto
Cinco manzanas sorteadas dan promedios de 18, 25, 21, 30 y 26 soles, con diez hogares en cada una.
El promedio es 24.
:::anota
$$\widehat V=\frac{\n{1}{(-6)^2}+1^2+(-3)^2+6^2+2^2}{\n{2}{5\cdot4}}=\frac{86}{20}=\n{3}{4.3}$$
1 arriba | la manzana de 18 está 6 abajo
2 abajo | cinco manzanas, por cinco menos una
3 arriba | con raíz, 2.07 soles de error estándar
:::
:::anota
$$24\pm\n{1}{2.78}\cdot2.07\;\Rightarrow\;\n{2}{18.2\text{ a }29.8}$$
1 arriba | más que 1.96, porque hay 4 grados de libertad
2 abajo | donde puede estar el promedio real
:::

:::nota Datos que no se usan
Los 50 datos sueltos. Dentro de cada manzana puede haber varias etapas y pesos distintos, y el cálculo no cambia.
:::

## Problemas
### Error estándar con tres colegios
Tres colegios sorteados según tamaño estiman 40, 52 y 46 % por su cuenta. ¿Cuál es el error estándar del promedio?
:::respuesta 3.464 0.02 puntos
Correcto.
:::
:::si 6
Esa es la desviación entre colegios. Falta dividir entre $\sqrt3$.
:::
:::si 2.828 n-menos-1
Dividiste entre $c$ y no entre $c-1$.
:::
:::pista
El promedio es 46 y los desvíos, −6, 6 y 0.
:::
:::solución
:::anota
$$\sqrt{\frac{\n{1}{36+36+0}}{\n{2}{3\cdot2}}}=\sqrt{12}\approx3.46$$
1 arriba | 40, 52 y 46 contra su promedio, 46
2 abajo | tres colegios, por tres menos uno
:::
:::
### Grados de libertad con 24 estratos
Una encuesta tiene 24 estratos y 2 UPM en cada uno, con 960 entrevistas. ¿Cuántos grados de libertad tiene?
:::respuesta 24
Correcto: 48 UPM menos 24 estratos.
:::
:::si 959 vecinos
Las entrevistas no cuentan. Cuentan las UPM.
:::
:::si 47
Falta descontar una por cada estrato, no solo una.
:::
:::pista
¿Cuántas UPM hay en total?
:::
:::solución
:::anota
$$\n{1}{24\cdot2}-\n{2}{24}=24$$
1 arriba | dos UPM en cada estrato
2 abajo | uno menos por cada estrato
:::
:::
### Conglomerado que se declara
Una encuesta nacional sorteó conglomerados y, en cada uno, 6 viviendas. Entrevistó a todos los adultos de cada vivienda. ¿Qué declaras?
:::opciones
- El conglomerado :: Correcto. Es lo primero que se sorteó, y contiene a las viviendas y a las personas.
- La vivienda :: Dejaría fuera el parecido entre viviendas vecinas.
- La persona :: Eso equivale a tratarla como muestra simple.
:::
:::pista
¿Qué se sorteó primero?
:::
:::solución
El conglomerado. Los pesos sí se calculan con todas las etapas.
:::
### Sobrestimación sin reemplazo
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
:::anota
$$\frac{\n{1}{S_b^2/5}}{\n{2}{(1-0.1)\,S_b^2/5}}=\frac1{0.9}=1.11$$
1 arriba | lo que estimas
2 abajo | lo verdadero: viste 5 de 50
:::
Por eso, si visitas una parte grande de las UPM, conviene declarar la corrección por población finita.
:::
### Error por aula y por colegio
Muestra con números que declarar el aula puede dar un error mucho más chico que declarar el colegio. Usa dos colegios con dos aulas cada uno, y promedios de aula 30, 32 y 50, 52.
:::pista
Con aulas, cuatro números. Con colegios, dos.
:::
:::solución
Por aulas: promedio 41, cuadrados $121+81+81+121=404$, y $\sqrt{404/12}=5.8$. Por colegios: 31 y 51, cuadrados $200$, y $\sqrt{200/2}=10$. El primero supone que las dos aulas de un colegio son independientes, y sus promedios son casi iguales.
:::

## Cuándo no vale
- **Con una sola UPM en un estrato** no hay cómo medir la variación. Se junta con un estrato parecido, y se declara.
- **Con pocas UPM la propia estimación es inestable.** Usa la $t$ con los grados de libertad del diseño: [[t-no-z|distribución t]].
- **Para razones, medianas o regresiones** antes hay que convertir el estimador en una suma, o usar [[replicas|réplicas]].
- **Un caso completo,** con una meta que no se sabe si se cumplió, está en [[caso-satisfaccion]].

:::anota
$$\widehat V=\frac1{\n{1}{1\cdot0}}(z_1-\bar z)^2$$
1 abajo | con una sola UPM divides entre cero
:::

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
:::anota
"Los errores estándar consideran la estratificación, los pesos y el conglomerado último ({1:60 UPM en 12 estratos}, {2:48 grados de libertad})."
1 arriba | con estos dos números cualquiera puede revisar tu cuenta
2 abajo | 60 menos 12
:::

## Dónde leerlo
@lohr(6.2) y @lohr(6.3) estiman el error con unidades primarias sorteadas con reposición. @lohr(9.1) trata la linealización que hace falta para otros estimadores.

## Explícalo sin mirar
1. Por qué basta un número por UPM.
1. Dónde quedó la variación entre alumnos, si no la calculaste.
1. Por qué declarar el aula en vez del colegio subestima el error.
1. Hacia qué lado se equivoca cuando el sorteo es sin reemplazo.
:::modelo Por qué declarar el aula en vez del colegio achica el error.
Dos aulas de un mismo colegio se parecen. Si se declara el aula, el programa las cuenta como dos datos separados y no ve ese parecido. Trabaja como si hubiera más unidades independientes de las que hay. El error sale corto y el intervalo, demasiado angosto.
- Lo primero que se sorteó fue el colegio.
- El parecido entre aulas de un colegio queda fuera.
- El error sale más chico que el real.
falta | Creer que un error más chico es una mejora.
:::
