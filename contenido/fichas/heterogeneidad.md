---
en: heterogeneity, random-effects model, prediction interval
simbolos: ["τ", "τ²", "I²", "hat(μ)"]
alias: [heterogeneidad, efectos aleatorios, random effects, I cuadrado, I2, tau cuadrado, prediction interval, variación entre estudios]
preguntas: ["Los estudios dan resultados distintos, ¿qué puedo esperar en mi región?", "¿Qué dice el I²?"]
respuesta: "Mide cuánto cambia el efecto verdadero de un estudio a otro. Con eso se calcula qué se puede esperar en un lugar nuevo."
formula: |
  $$\hat\mu\pm\n{1}{t_{k-1}}\sqrt{\n{2}{\tau^2}+\n{3}{\text{EE}^2}}$$
  1 abajo | cerca de 2, y mayor con pocos estudios
  2 arriba | cuánto difieren de verdad los lugares
  3 abajo | lo que no se sabe del promedio
  lee | el efecto promedio, más y menos un múltiplo de la raíz de la variación entre lugares más el error del promedio al cuadrado.
figura: heterogeneidad
confunde:
  - [intervalo, "**\"El intervalo de confianza del promedio dice qué pasará en el próximo lugar.\"** Es falso. Dice dónde está el efecto promedio. El próximo lugar puede quedar lejos de ese promedio, y para él se usa el intervalo de predicción, que es más ancho."]
  - [efectos-grupo, "Ahí se comparan grupos dentro de un estudio. Aquí se comparan estudios completos, que difieren en gente, lugar y forma de aplicar el programa."]
---
## La idea
Cinco regiones evaluaron el mismo programa, cada una con error estándar de 1 punto. Los efectos fueron 0, 2, 4, 6 y 8. El azar de la muestra no explica diferencias tan grandes: el programa **funcionó distinto** en cada región.

El modelo de **efectos aleatorios** (*random effects*) acepta eso. Cada lugar tiene su propio efecto verdadero, y esos efectos varían alrededor de un promedio:

- $\mu$ | **El efecto promedio** entre los lugares posibles. |
- $\tau$ | **Cuánto se apartan de ese promedio los efectos verdaderos.** Está en las mismas unidades que el efecto. |
- $Q,\;k$ | **El desacuerdo observado y el número de estudios.** Salen del [[metaanalisis|metaanálisis]]. |
- $\text{EE}$ | **El error estándar del promedio $\hat\mu$.** |
- $t_{k-1}$ | **El valor de la tabla $t$** con $k-1$ grados de libertad. |

**El I²** dice qué parte del desacuerdo no se debe al azar de las muestras:
:::anota
$$I^2=\frac{\n{1}{Q}-\n{2}{(k-1)}}{Q}$$
1 arriba | el desacuerdo que se ve
2 abajo | el que se esperaba solo por azar
:::
No dice si las diferencias son grandes. Con estudios enormes, diferencias de medio punto dan un I² de 90 %. Para saber si importan se mira $\tau$.

## Un ejemplo resuelto
Las cinco regiones tienen el mismo peso. El promedio es 4.

- **Desacuerdo:** $Q=16+4+0+4+16=40$, y se esperaba 4. $I^2=36/40=90\,\%$.
- **Variación entre regiones:** los efectos observados tienen varianza 10. De ahí, 1 viene del error de cada estudio. Quedan $\tau^2=9$ y $\tau=3$ puntos.
- **Error del promedio:** $\sqrt{(9+1)/5}=1.41$.

Con cuatro grados de libertad, $t=2.78$:
:::anota
$$4\pm2.78\cdot\n{1}{1.41}\qquad 4\pm2.78\sqrt{\n{2}{9}+2}$$
1 abajo | intervalo del promedio: de 0.1 a 7.9
2 arriba | región nueva: de $-5.2$ a $13.2$
:::
Las dos respuestas son correctas y contestan preguntas distintas. **¿El programa funciona en promedio?** Probablemente sí. **¿Funcionará en una sexta región?** No se puede asegurar: puede ayudar mucho, no hacer nada o perjudicar.

El trabajo útil empieza ahí: buscar qué tenían las regiones con 6 y 8 puntos que no tenían las de 0 y 2.

### Qué tan distinto resulta un programa en otro lugar
Una revisión de Eva Vivalt juntó cientos de resultados de evaluaciones en países en desarrollo. Dentro de un mismo tipo de programa, los efectos variaban mucho: en promedio, la desviación estándar era el doble del efecto medio. También encontró que los programas a cargo del Estado tenían efectos menores que los aplicados por organizaciones o académicos.

## Problemas
### Parte del desacuerdo que no es azar
Un metaanálisis de 7 estudios da $Q=24$. ¿Cuánto vale I², en porcentaje?
:::respuesta 75 %
Correcto.
:::
:::si 70.8
Restaste 7. Los grados de libertad son $k-1=6$.
:::
:::si 25
Ese es el desacuerdo que sí se espera por azar.
:::
:::pista
$(24-6)/24$.
:::
:::solución
$18/24=0.75$.
:::
### Intervalo de predicción
El efecto promedio es 5, con error estándar de 1.5. La variación entre lugares es $\tau=2$. Con muchos estudios, usa 2 en lugar de $t$. ¿Cuál es el extremo inferior para un lugar nuevo?
:::respuesta 0
Correcto. En un lugar nuevo el efecto podría ser casi nulo.
:::
:::si 2
Ese es el extremo del intervalo del promedio. Falta la variación entre lugares.
:::
:::si 1
Usaste solo $\tau$. El promedio tampoco se conoce exactamente.
:::
:::si -2
Sumaste $2+1.5$. Se suman los cuadrados y después se saca la raíz.
:::
:::pista
$\sqrt{2^2+1.5^2}$.
:::
:::solución
$\sqrt{4+2.25}=2.5$ y $5-2\cdot2.5=0$.
:::
### Lectura de un I² alto
Tres estudios con 50 000 personas cada uno dan efectos de 4.0, 4.4 y 4.8 puntos, con error estándar de 0.1. El I² es 94 %. ¿Qué se concluye?
:::opciones
- Difieren de verdad, pero la diferencia es chica para decidir :: Correcto. Los tres efectos rondan los 4 puntos. El I² es alto porque los estudios son muy precisos.
- No se pueden promediar :: Se puede, y el promedio describe bien a los tres.
- El programa no es confiable :: En los tres lugares dio casi lo mismo.
:::
:::pista
¿Cuánto vale $\tau$, más o menos?
:::
:::solución
La primera. $\tau$ es de unos 0.4 puntos.
:::

## Cuándo no vale
- **Con pocos estudios** $\tau$ se estima muy mal. Con tres, un $\tau$ de cero no prueba que los lugares sean iguales. El manual Cochrane pide al menos diez estudios para buscar qué explica las diferencias.
- **El lugar nuevo tiene que parecerse a los estudiados.** El intervalo supone que es uno más del mismo conjunto.
- **Los efectos aleatorios no arreglan estudios sesgados.** Les dan más peso a los estudios chicos que el modelo de efecto común, y esos suelen exagerar.
- **Saber que el efecto cambia no dice de qué depende.** Para buscarlo, con cautela, está la [[metarregresion|metarregresión]].

## En R
```r
y <- c(0, 2, 4, 6, 8); ee <- rep(1, 5); k <- length(y); w <- 1 / ee^2
Q <- sum(w * (y - weighted.mean(y, w))^2)
tau2 <- max(0, (Q - (k - 1)) / (sum(w) - sum(w^2) / sum(w)))
w2 <- 1 / (ee^2 + tau2); mu <- sum(w2 * y) / sum(w2); e <- sqrt(1 / sum(w2)); t <- qt(0.975, k - 1)
c(I2 = (Q - (k - 1)) / Q, tau = sqrt(tau2), mu = mu, EE = e)
round(rbind(promedio = mu + c(-1, 1) * t * e, lugar_nuevo = mu + c(-1, 1) * t * sqrt(tau2 + e^2)), 1)
# library(metafor); predict(rma(yi = y, sei = ee, method = "DL", test = "knha"))
```

## Para el informe
:::anota
"En promedio el programa subió 4 puntos. {1:En una región nueva el efecto podría estar entre −5 y 13}. {2:Antes de extenderlo conviene saber por qué dos regiones no mejoraron}."
1 arriba | esto le importa a quien va a aplicarlo
2 abajo | qué hacer con esa información
:::

## Dónde leerlo
- Manual Cochrane, <a href="https://www.cochrane.org/handbook/current/chapter-10" target="_blank" rel="noreferrer">capítulo 10</a>, secciones sobre heterogeneidad e intervalo de predicción, en inglés.
- Vivalt, <a href="https://gwern.net/doc/statistics/meta-analysis/2014-vivalt.pdf" target="_blank" rel="noreferrer">How much can we generalize from impact evaluation results?</a>, versión de 2014, en inglés. La versión publicada puede tener cifras distintas.
