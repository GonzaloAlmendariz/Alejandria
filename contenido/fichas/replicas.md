---
en: replication methods for variance
simbolos: [JK1, BRR]
alias: [réplica, jackknife, navaja, pesos replicados, replicate weights, BRR, repetidas balanceadas, fay, medias muestras, bootstrap de rao-wu, bootstrap para encuestas, JKn]
preguntas: ["¿Qué hago con los pesos replicados que trae mi base?", "¿Cómo saco el error de una mediana o un índice poco común?", "¿Qué es el jackknife?"]
respuesta: "Calculas tu resultado muchas veces, quitando o repitiendo unidades primarias, y mides cuánto varía. Sirve para cualquier estimador que sepas calcular."
formula: |
  $$\widehat V_{\text{JK}}=\n{1}{\frac{c-1}c}\n{2}{\sum_{g=1}^c}\bigl(\n{3}{\hat\theta_{(g)}}-\n{4}{\hat\theta}\bigr)^2$$
  1 abajo | casi 1: los movimientos se suman, no se promedian
  2 arriba | quitas una manzana cada vez
  3 abajo | tu resultado sin la manzana $g$
  4 arriba | tu resultado con todas
  lee | quita una manzana cada vez, eleva al cuadrado lo que cambió el resultado, suma todo y multiplica por $c$ menos uno entre $c$.
figura: replicas
apuesta:
  p: "Quitas una de tus 20 manzanas y el promedio casi no se mueve. ¿El error estándar es así de chico?"
  o: ["No, hay que agrandar esos movimientos", "Sí, es exactamente ese movimiento", "No se puede saber sin otra encuesta"]
  x: "Quitar una de veinte cambia poco el promedio. La fórmula multiplica la suma de cuadrados por casi 1, en vez de dividirla entre 20."
confunde:
  - [boot-no, "**\"Con más réplicas, el error estándar baja.\"** Es falso. Las réplicas solo lo calculan, y su valor depende de cuántas unidades primarias se sortearon. El bootstrap común remuestrea personas. El de encuestas, unidades primarias, y una menos por estrato."]
---
## Notación
Se sortearon $c=4$ aulas de 20, 30, 20 y 30 alumnos, y dijeron que sí 14, 15, 8 y 23.
:::anota
$$\n{1}{\hat\theta}_{\n{2}{(3)}}=\frac{\n{3}{14+15+23}}{\n{4}{20+30+30}}=0.65$$
1 arriba | theta con sombrero: cualquier resultado que calculas
2 abajo | el paréntesis dice cuál falta: el aula 3
3 arriba | los síes de las otras
4 abajo | los alumnos de las otras
:::
- $\hat\theta$ | **Tu resultado con toda la muestra.** | $60/100=0.60$
- $\hat\theta_{(g)}$ | **El resultado sin la unidad primaria $g$.** | $0.575,\ 0.643,\ 0.650,\ 0.529$
- $z_g$ | **Lo que estima cada UPM,** como en [[ultimo|conglomerado último]]. |
- $s_z^2$ | **La varianza muestral de los $z_g$.** |
- $R$ | **Cuántas réplicas** se hacen. | $4$
- $\delta_h=\pm1$ | **Cuál de las dos UPM del estrato $h$** entra en una media muestra. |
- $\bar z$ | **El promedio de los $z_g$.** |
- $c,\;m$ | **Cuántas UPM hay en tu muestra** y cuántas se vuelven a sortear en el bootstrap. | $5$ y $4$
- $h,\;H$ | **El estrato** y cuántos hay. |
- $\hat\theta_r$ | **El resultado de la réplica $r$.** |
- $d_h$ | **La mitad de la distancia** entre las dos UPM del estrato $h$. |

## Definición y supuestos
Una **réplica** es tu mismo cálculo con otros pesos. Con cuatro aulas, los pesos de la réplica sin la primera son
:::anota
$$\n{1}{0},\quad\n{2}{\tfrac43,\;\tfrac43,\;\tfrac43}$$
1 arriba | la que se va
2 abajo | tres representan a las cuatro
lee | quita un aula, agranda las demás para que ocupen su lugar y vuelve a calcular.
:::

Hay tres métodos conocidos:
- **Jackknife:** se quita una UPM y las demás se agrandan por $\tfrac c{c-1}$.
- **Medias muestras:** con dos UPM por estrato, en cada estrato se queda una sola, con el doble de peso.
- **Bootstrap de encuestas:** se sortean con reemplazo $c-1$ de las $c$ UPM.

El teorema trata un promedio de $z_g$, donde se puede comparar con la fórmula conocida, $s_z^2/c$. Las réplicas son útiles sobre todo en los estimadores que no son un promedio: ahí aproximan bien el error si hay muchas UPM y el estimador es suave. Eso último se enuncia sin demostrar.

## Teorema
### a. Jackknife
Si $\hat\theta=\bar z$, entonces
:::anota
$$\n{1}{\widehat V_{\text{JK}}}=\n{2}{\frac{s_z^2}c}$$
1 arriba | quitando de a una
2 abajo | la fórmula del conglomerado último
:::
### b. Medias muestras
Si $\hat\theta=\sum_h\bar z_h$, al recorrer las $2^H$ medias muestras
:::anota
$$\n{1}{\frac1{2^H}\sum_r(\hat\theta_r-\hat\theta)^2}=\n{2}{\sum_h\frac{s_{zh}^2}2}$$
1 arriba | aquí sí se promedia
2 abajo | la fórmula conocida, con dos UPM por estrato
:::
### c. Bootstrap
Al promediar $m=c-1$ UPM sorteadas con reemplazo de las $c$, la varianza del remuestreo es
:::anota
$$V_{\text{boot}}=\n{1}{\frac{s_z^2}c}$$
1 abajo | otra vez la misma: por eso se saca una menos
:::

## Demostración
**El plan.** Para saber si un método de réplicas funciona, se prueba con un promedio, donde el error ya se conoce. Se calcula cuánto se mueve el resultado al quitar o repetir unidades, se elevan al cuadrado esos movimientos y se juntan. En cada método se busca qué hace falta para que den justo la varianza conocida.

### 1. Cambio al quitar una UPM
Sin la UPM $g$, el promedio de las demás es
:::anota
$$\hat\theta_{(g)}=\frac{\n{1}{c\,\bar z}-\n{2}{z_g}}{\n{3}{c-1}}$$
1 arriba | el total de todas
2 arriba | menos la que quitas
3 abajo | entre las que quedan
:::

Réstale $\bar z$:
:::anota
$$\hat\theta_{(g)}-\bar z=\frac{\n{1}{\bar z-z_g}}{\n{2}{c-1}}$$
1 arriba | cuánto se aparta la que quitaste
2 abajo | dividido entre las otras $c-1$
:::
:::cuenta Con 18, 25, 21, 30 y 26
Sin la primera, el promedio pasa de 24 a 25.5. El desvío era −6 y $6/4=1.5$.
:::
### 2. Factor del jackknife
Eleva al cuadrado y suma:
:::anota
$$\sum_g(\hat\theta_{(g)}-\bar z)^2=\frac{\n{1}{(c-1)\,s_z^2}}{\n{2}{(c-1)^2}}=\n{3}{\frac{s_z^2}{c-1}}$$
1 arriba | la suma de los desvíos al cuadrado
2 abajo | lo que se achicó, al cuadrado
3 arriba | por $\tfrac{c-1}c$ queda $\tfrac{s_z^2}c$
:::
**Queda probado (a).**
:::usa ultimo a
$s_z^2/c$ es el estimador del conglomerado último.
:::
:::cuenta Con 18, 25, 21, 30 y 26
Los cinco cambios al cuadrado suman $5.375$. Por $\tfrac45$ da $4.3$, igual que $s_z^2/c=21.5/5$.
:::
### 3. Medias muestras en un estrato
Con dos UPM, quedarse con una mueve el promedio en $\pm d_h$:
:::anota
$$d_h=\n{1}{\frac{z_{h1}-z_{h2}}2}\qquad d_h^2=\n{2}{\frac{s_{zh}^2}2}$$
1 arriba | el promedio está justo a la mitad entre las dos
2 abajo | la varianza de dos números es su diferencia al cuadrado, entre 2
:::
:::cuenta Con 18 y 25
$d_h=\tfrac{18-25}2=-3.5$ y $d_h^2=12.25$. La varianza muestral es $24.5$, y su mitad, $12.25$.
:::
### 4. Medias muestras en todos los estratos
Los movimientos se suman: $\hat\theta_r-\hat\theta=\sum_h\delta_hd_h$. Al cuadrado:
:::anota
$$(\hat\theta_r-\hat\theta)^2=\n{1}{\sum_hd_h^2}+\n{2}{\sum_{h\ne k}\delta_h\delta_k\,d_hd_k}$$
1 arriba | igual en todas las medias muestras
2 abajo | la mitad de las veces suma y la otra resta: se cancela
:::
Queda $\sum_hd_h^2$. **Queda probado (b).**
:::cuenta Con otro estrato de 21 y 30
Los movimientos posibles son $\pm3.5\pm4.5$: $8$, $1$, $-1$ y $-8$. Sus cuadrados promedian $32.5=12.25+20.25$.
:::
:::nota Medias muestras balanceadas
No hacen falta las $2^H$. Basta un grupo de medias muestras donde cada producto $\delta_h\delta_k$ sume cero. Por eso se llaman repetidas balanceadas.
:::
### 5. Bootstrap con $c-1$ UPM
Las $c$ UPM son ahora la población, y de ahí sacas $m$ con reemplazo:
:::anota
$$V_{\text{boot}}=\frac{\n{1}{\tfrac{c-1}c\,s_z^2}}{\n{2}{m}}=\frac{s_z^2}c$$
1 arriba | su varianza, dividiendo entre $c$ porque ahora son todas
2 abajo | con $m=c-1$ se cancela
:::
**Queda probado (c).** Con $m=c$ faltaría el factor $\tfrac{c-1}c$.
:::usa boot-no
Corrige el bootstrap que subestima el error.
:::
:::cuenta Con cinco UPM
$\tfrac45\cdot21.5=17.2$. Entre $m=4$ da $4.3$, lo mismo que el jackknife.
:::

## Un ejemplo resuelto
El porcentaje de las cuatro aulas es una [[razon|razón]]: 60 síes entre 100 alumnos. Al quitar un aula cambian los dos números:

| Sin el aula | Síes y alumnos | Resultado | Se mueve |
|---|---|---|---|
| 1 | 46 de 80 | 0.575 | −0.025 |
| 2 | 45 de 70 | 0.643 | 0.043 |
| 3 | 52 de 80 | 0.650 | 0.050 |
| 4 | 37 de 70 | 0.529 | −0.071 |

:::anota
$$\sqrt{\n{1}{\tfrac34}\cdot\n{2}{0.0101}}=\n{3}{0.087}$$
1 arriba | cuatro aulas: tres cuartos
2 abajo | los cuatro movimientos, al cuadrado y sumados
3 arriba | 8.7 puntos de error estándar
:::

La fórmula por [[delta|linealización]] da 0.085. Con cien alumnos independientes habría dado 0.049.

:::nota Bases con pesos replicados
No necesitas saber estratos ni UPM. ERCE 2019, por ejemplo, entrega 100 pesos con la variante de Fay. El manual de la base indica el método y las constantes: úsalos tal como están.
:::

## Problemas
### Promedio sin una UPM
Quince UPM estiman en promedio 40. La UPM 7 dio 68. ¿Cuánto vale el promedio sin ella?
:::respuesta 38 0.05
Correcto: se mueve 28/14 = 2.
:::
:::si 42
Quitar una UPM alta baja el promedio.
:::
:::si 38.13
Dividiste entre 15. Quedan 14.
:::
:::pista
Recupera el total a partir del promedio y quita la UPM. ¿Cuántas quedan?
:::
:::pista
$(15\cdot40-68)/14$.
:::
:::solución
:::anota
$$\frac{\n{1}{15\cdot40}-\n{2}{68}}{\n{3}{14}}=\frac{532}{14}=38$$
1 arriba | el total de las quince
2 arriba | menos la que quitas
3 abajo | quedan catorce
:::
:::
### Error estándar con ocho réplicas
Un jackknife con 8 UPM da movimientos cuyos cuadrados suman 0.0032. ¿Cuál es el error estándar?
:::respuesta 0.0529 0.0005
Correcto.
:::
:::si 0.02
Promediaste los ocho cuadrados. El jackknife los suma casi completos.
:::
:::si 0.0028 sin-raiz
Esa es la varianza. Falta la raíz.
:::
:::pista
$\tfrac78\cdot0.0032$.
:::
:::solución
:::anota
$$\sqrt{\n{1}{\tfrac78}\cdot0.0032}=\sqrt{0.0028}\approx0.053$$
1 arriba | ocho UPM: siete octavos, casi todo
:::
:::
### Pesos con la variante de Fay
Una base trae $R=100$ réplicas de Fay con $k=0.5$. La fórmula es $\widehat V=\dfrac1{R(1-k)^2}\sum_r(\hat\theta_r-\hat\theta)^2$. La suma da 36. ¿Cuál es el error estándar?
:::respuesta 1.2
Correcto.
:::
:::si 0.6
Olvidaste el factor $(1-k)^2$. En Fay los pesos se mueven solo la mitad, y hay que compensarlo.
:::
:::si 1.44 sin-raiz
Falta la raíz.
:::
:::pista
$100\cdot0.25=25$.
:::
:::solución
:::anota
$$\sqrt{\frac{36}{\n{1}{100}\cdot\n{2}{0.25}}}=1.2$$
1 abajo | las réplicas: aquí sí se promedia
2 abajo | los pesos se movieron la mitad; al cuadrado, un cuarto
:::
:::
### Método para una mediana
Quieres el error de la mediana del ingreso en una encuesta por manzanas. ¿Qué método conviene?
:::opciones
- Bootstrap de unidades primarias :: Correcto. La mediana salta de un dato a otro, y quitar una sola UPM a la vez no la mueve de manera pareja.
- Jackknife quitando una UPM :: Es el método que falla con la mediana, porque no es un estimador suave.
- Bootstrap de personas :: Ignora que los vecinos salieron juntos.
:::
:::pista
¿Cuál de los tres necesita que el resultado cambie poco a poco?
:::
:::solución
La primera. También sirven las medias muestras.
:::
### Medias muestras con tres estratos
Escribe las $2^3$ combinaciones de $\delta_1,\delta_2,\delta_3$ y encuentra cuatro que basten para que todos los productos sumen cero.
:::pista
Elige $\delta_3=\delta_1\delta_2$.
:::
:::solución
$(1,1,1)$, $(1,-1,-1)$, $(-1,1,-1)$ y $(-1,-1,1)$. $\delta_1\delta_2$ vale $1,-1,-1,1$ y suma 0. También $\delta_1\delta_3$, que es $1,-1,1,-1$, y $\delta_2\delta_3$, que es $1,1,-1,-1$. Con cuatro medias muestras tienes la misma respuesta que con ocho.
:::

## Cuándo no vale
- **El jackknife falla con la mediana** y otros percentiles.
- **Con pocas UPM,** las réplicas no agregan información. Los grados de libertad son los mismos.
- **Las réplicas deben rehacer todo el proceso.** Si calibraste, cada réplica se vuelve a calibrar. Las bases oficiales suelen traerlo hecho.
- **Con una muestra simple de personas,** se quita una persona cada vez: [[quitar-uno]].

:::anota
$$\text{mediana de }\{10,\,12,\,\n{1}{20},\,\n{2}{31},\,35\}$$
1 arriba | es esta, y casi nada la mueve
2 abajo | hasta que de golpe salta a esta
:::

## En R
```r
library(survey)
d  <- svydesign(ids = ~aula, weights = ~peso, data = base)
jk <- as.svrepdesign(d, type = "JK1")
svymean(~si, jk)
bt <- as.svrepdesign(d, type = "subbootstrap", replicates = 500)

# a mano, con las cuatro aulas
s <- c(14, 15, 8, 23); m <- c(20, 30, 20, 30)
r <- sapply(1:4, function(g) sum(s[-g]) / sum(m[-g]))
sqrt(3/4 * sum((r - 0.6)^2))     # 0.087
```

## Para el informe
:::anota
"Los errores estándar se calcularon con jackknife, eliminando {1:una unidad primaria} a la vez."
1 abajo | un colegio o una manzana entera, nunca una persona
:::

## Dónde leerlo
@lohr(9.2) presenta los grupos aleatorios. @lohr(9.3) reúne medias muestras, jackknife, bootstrap y el uso de pesos replicados.

## Explícalo sin mirar
1. Qué hay que quitar en cada réplica, y por qué no personas.
1. Por qué los movimientos del jackknife no se promedian.
1. Por qué el bootstrap de encuestas saca una UPM menos.
1. Qué necesitas saber para usar los pesos replicados de una base ajena.
:::modelo Por qué los movimientos del jackknife no se promedian.
Al quitar una unidad de muchas, el resultado casi no cambia. Ese movimiento es mucho menor que el que habría con otra muestra. Con 20 unidades, quitar una mueve el promedio 1/19 de lo que ella se aparta. Por eso se suman los cuadrados y se multiplican por 19/20, en vez de dividirlos entre 20.
- Cada réplica es casi igual a la muestra completa.
- Los movimientos quedan muy chicos.
- La suma casi completa los devuelve a su tamaño.
falta | Tomar la desviación de las réplicas como error estándar. Eso vale para el bootstrap, no para el jackknife.
:::
