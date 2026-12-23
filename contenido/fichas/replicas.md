---
en: replication methods for variance
simbolos: [JK1, BRR]
alias: [réplica, jackknife, navaja, pesos replicados, replicate weights, BRR, repetidas balanceadas, fay, medias muestras, bootstrap de rao-wu, bootstrap para encuestas, JKn]
preguntas: ["¿Qué hago con los pesos replicados que trae mi base?", "¿Cómo saco el error de una mediana o un índice raro?", "¿Qué es el jackknife?"]
respuesta: "Calculas tu resultado muchas veces, quitando o repitiendo unidades primarias, y mides cuánto se mueve. Sirve para cualquier estimador que sepas calcular."
formula: '\widehat V_{\text{JK}}=\frac{c-1}c\sum_{g=1}^c\bigl(\hat\theta_{(g)}-\hat\theta\bigr)^2'
figura: replicas
apuesta:
  p: "Quitas una de tus 20 manzanas y el promedio casi no se mueve. ¿El error estándar es así de chico?"
  o: ["No, hay que agrandar esos movimientos", "Sí, es exactamente ese movimiento", "No se puede saber sin otra encuesta"]
  x: "Quitar una de veinte cambia poco el promedio. La fórmula multiplica la suma de cuadrados por casi 1, en vez de dividirla entre 20."
confunde:
  - [boot-no, "El bootstrap común remuestrea personas. El de encuestas remuestrea unidades primarias, y una menos por estrato."]
---
## Notación
Se sortearon $c=4$ aulas de 20, 30, 20 y 30 alumnos, y dijeron que sí 14, 15, 8 y 23.
- $\hat\theta$ | **Tu resultado con toda la muestra.** | $60/100=0.60$
- $\hat\theta_{(g)}$ | **El resultado sin la unidad primaria $g$.** | $0.575,\ 0.643,\ 0.650,\ 0.529$
- $z_g$ | **Lo que estima cada UPM,** como en [[ultimo|conglomerado último]]. |
- $s_z^2$ | **La varianza muestral de los $z_g$.** |
- $R$ | **Cuántas réplicas** se hacen. | $4$
- $\delta_h=\pm1$ | **Cuál de las dos UPM del estrato $h$** entra en una media muestra. |

## Definición y supuestos
Una **réplica** es tu mismo cálculo con otros pesos. Hay tres recetas conocidas:
- **Jackknife:** se quita una UPM y las demás se agrandan por $\tfrac c{c-1}$.
- **Medias muestras:** con dos UPM por estrato, en cada estrato se queda una sola, con el doble de peso.
- **Bootstrap de encuestas:** se sortean con reposición $c-1$ de las $c$ UPM.

El teorema trata un promedio de $z_g$, donde se puede comparar con la fórmula conocida, $s_z^2/c$. La utilidad está en los estimadores que no son un promedio: ahí las réplicas aproximan bien si hay muchas UPM y el estimador es suave. Eso último se enuncia sin demostrar.

## Teorema
### a. Jackknife
Si $\hat\theta=\bar z$, entonces $\widehat V_{\text{JK}}=\dfrac{s_z^2}c$.
### b. Medias muestras
Si $\hat\theta=\sum_h\bar z_h$, el promedio de $(\hat\theta_r-\hat\theta)^2$ sobre las $2^H$ medias muestras es $\displaystyle\sum_h\frac{s_{zh}^2}2$.
### c. Bootstrap
Al promediar $m=c-1$ UPM sorteadas con reposición de las $c$, la varianza del remuestreo es $\dfrac{s_z^2}c$.

## Demostración
### 1. Cuánto se mueve al quitar una
Sin la UPM $g$, el promedio de las demás es $\hat\theta_{(g)}=\dfrac{c\bar z-z_g}{c-1}$. Réstale $\bar z$:
$$\hat\theta_{(g)}-\bar z=\frac{\bar z-z_g}{c-1}$$
Cada movimiento es el desvío de la UPM que quitaste, achicado $c-1$ veces.
:::cuenta Con 18, 25, 21, 30 y 26
Sin la primera, el promedio pasa de 24 a 25.5. El desvío era −6 y $6/4=1.5$.
:::
### 2. Agrandarlo de vuelta
Eleva al cuadrado y suma: $\sum_g(\hat\theta_{(g)}-\bar z)^2=\dfrac{(c-1)s_z^2}{(c-1)^2}=\dfrac{s_z^2}{c-1}$. Multiplica por $\tfrac{c-1}c$. **Queda probado (a).**
:::usa ultimo
$s_z^2/c$ es el estimador del conglomerado último.
:::
### 3. Medias muestras: un estrato
Con dos UPM, quedarse con una mueve el promedio en $\pm d_h$, con $d_h=\tfrac{z_{h1}-z_{h2}}2$. Y $d_h^2=\tfrac{s_{zh}^2}2$, porque la varianza muestral de dos números es la mitad de su diferencia al cuadrado.
### 4. Todos los estratos a la vez
$\hat\theta_r-\hat\theta=\sum_h\delta_hd_h$. Al cuadrado:
$$\sum_hd_h^2+\sum_{h\ne k}\delta_h\delta_k\,d_hd_k$$
Entre las $2^H$ combinaciones, $\delta_h\delta_k$ vale 1 la mitad de las veces y −1 la otra mitad. Los productos se cancelan y queda $\sum_hd_h^2$. **Queda probado (b).**
:::nota Balanceadas
No hacen falta las $2^H$. Basta un grupo de medias muestras donde cada producto $\delta_h\delta_k$ sume cero. Por eso se llaman repetidas balanceadas.
:::
### 5. Bootstrap con una menos
Las $c$ UPM son ahora la población. Su varianza, entre $c$, es $\tfrac{c-1}cs_z^2$. El promedio de $m$ extracciones con reposición tiene esa varianza entre $m$. Con $m=c-1$ queda $s_z^2/c$. **Queda probado (c).** Con $m=c$ faltaría el factor $\tfrac{c-1}c$.
:::usa boot-no
Es el arreglo para el bootstrap que sale angosto.
:::

## Un ejemplo resuelto
El porcentaje de las cuatro aulas es una [[razon|razón]]: 60 síes entre 100 alumnos. Al quitar un aula cambian los dos números:

| Sin el aula | Síes y alumnos | Resultado | Se mueve |
|---|---|---|---|
| 1 | 46 de 80 | 0.575 | −0.025 |
| 2 | 45 de 70 | 0.643 | 0.043 |
| 3 | 52 de 80 | 0.650 | 0.050 |
| 4 | 37 de 70 | 0.529 | −0.071 |

Los cuadrados suman 0.0101. Por $\tfrac34$ da 0.0075, y el error estándar es **0.087**. La fórmula por linealización, del capítulo 17, da 0.085. Como cien alumnos sueltos habría dado 0.049.

:::nota Si tu base ya trae pesos replicados
No necesitas saber estratos ni UPM. ERCE 2019, por ejemplo, entrega 100 pesos con la variante de Fay. El manual de la base dice la receta y las constantes: cópialas, no las adivines.
:::

## Problemas
### Quitar una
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
$(15\cdot40-68)/14$.
:::
:::solución
$532/14=38$.
:::
### Ocho réplicas
Un jackknife con 8 UPM da movimientos cuyos cuadrados suman 0.0032. ¿Cuál es el error estándar?
:::respuesta 0.0529 0.0005
Correcto.
:::
:::si 0.02
Promediaste los ocho cuadrados. El jackknife los suma casi completos.
:::
:::si 0.0028
Esa es la varianza. Falta la raíz.
:::
:::pista
$\tfrac78\cdot0.0032$.
:::
:::solución
$\sqrt{0.0028}\approx0.053$.
:::
### Pesos con la variante de Fay
Una base trae $R=100$ réplicas de Fay con $k=0.5$. La fórmula es $\widehat V=\dfrac1{R(1-k)^2}\sum_r(\hat\theta_r-\hat\theta)^2$. La suma da 36. ¿Cuál es el error estándar?
:::respuesta 1.2
Correcto.
:::
:::si 0.6
Olvidaste el factor $(1-k)^2$. En Fay los pesos se mueven solo la mitad, y hay que compensarlo.
:::
:::si 1.44
Falta la raíz.
:::
:::pista
$100\cdot0.25=25$.
:::
:::solución
$\sqrt{36/25}=1.2$.
:::
### ¿Cuál usarías?
Quieres el error de la mediana del ingreso en una encuesta por manzanas. ¿Qué receta conviene?
:::opciones
- Bootstrap de unidades primarias :: Correcto. La mediana salta de un dato a otro, y quitar una sola UPM a la vez no la mueve de manera pareja.
- Jackknife quitando una UPM :: Es la receta que falla con la mediana, porque no es un estimador suave.
- Bootstrap de personas :: Ignora que los vecinos salieron juntos.
:::
:::pista
¿Cuál de las tres necesita que el resultado cambie de a poquitos?
:::
:::solución
La primera. También sirven las medias muestras.
:::
### Tres estratos
Escribe las $2^3$ combinaciones de $\delta_1,\delta_2,\delta_3$ y encuentra cuatro que basten para que todos los productos sumen cero.
:::pista
Elige $\delta_3=\delta_1\delta_2$.
:::
:::solución
$(1,1,1)$, $(1,-1,-1)$, $(-1,1,-1)$ y $(-1,-1,1)$. $\delta_1\delta_2$ vale $1,-1,-1,1$ y suma 0. También $\delta_1\delta_3$, que es $1,-1,1,-1$, y $\delta_2\delta_3$, que es $1,1,-1,-1$. Con cuatro medias muestras tienes la misma respuesta que con ocho.
:::

## Cuándo no vale
- **El jackknife falla con la mediana** y otros percentiles.
- **Con pocas UPM,** las réplicas tampoco inventan información. Los grados de libertad son los mismos.
- **Las réplicas deben rehacer todo el proceso.** Si calibraste, cada réplica se vuelve a calibrar. Las bases oficiales suelen traerlo hecho.

## En R
```r
library(survey)
d  <- svydesign(ids = ~aula, weights = ~1, data = base)
jk <- as.svrepdesign(d, type = "JK1")
svymean(~si, jk)
bt <- as.svrepdesign(d, type = "subbootstrap", replicates = 500)

# a mano, con las cuatro aulas
s <- c(14, 15, 8, 23); m <- c(20, 30, 20, 30)
r <- sapply(1:4, function(g) sum(s[-g]) / sum(m[-g]))
sqrt(3/4 * sum((r - 0.6)^2))     # 0.087
```

## Para el informe
"Los errores estándar se calcularon con jackknife, eliminando una unidad primaria a la vez."

## Dónde leerlo
@lohr(9.2) presenta los grupos aleatorios. @lohr(9.3) reúne medias muestras, jackknife, bootstrap y el uso de pesos replicados.

## Explícalo sin mirar
1. Qué hay que quitar en cada réplica, y por qué no personas.
1. Por qué los movimientos del jackknife no se promedian.
1. Por qué el bootstrap de encuestas saca una UPM menos.
1. Qué necesitas saber para usar los pesos replicados de una base ajena.
