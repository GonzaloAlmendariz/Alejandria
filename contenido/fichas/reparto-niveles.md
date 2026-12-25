---
en: variance components, one-way random effects
simbolos: ["τ²"]
alias: [componentes de varianza, variance components, varianza entre escuelas, reparto de la varianza, modelo vacío, null model, partición de varianza, VPC]
preguntas: ["¿Cuánto de las diferencias se debe a la escuela?", "¿Los promedios de las escuelas varían tanto como parece?"]
respuesta: "Los promedios de los grupos varían por dos razones: los grupos son distintos y cada uno tiene pocos casos. Se resta la segunda para conocer la primera."
formula: |
  $$\hat\tau^2=\n{1}{s^2_{\text{promedios}}}-\frac{\n{2}{s^2_{\text{dentro}}}}{\n{3}{n}}$$
  1 abajo | cuánto varían los promedios
  2 arriba | cuánto varían los alumnos de un aula
  3 abajo | alumnos por aula
  lee | lo que varían las aulas de verdad es lo que se ve menos lo que pondría el azar.
figura: reparto-niveles
apuesta:
  p: "Veinte aulas son idénticas en calidad. Se toma una prueba a 10 alumnos de cada una. ¿Qué se ve en los promedios?"
  o: ["Diferencias entre aulas, por azar", "El mismo promedio en todas", "Diferencias solo si la prueba es mala"]
  x: "Con 10 alumnos, cada promedio se mueve por quiénes tocaron. Esa variación hay que restarla."
confunde:
  - [entre-dentro, "Allí se parte la variación de una población completa. Aquí hay una muestra, y parte de lo que se ve entre grupos es azar."]
  - [icc, "La correlación intraclase es la proporción que sale de este reparto. Aquí se calcula cada parte."]
---
## Notación
Cuatro aulas inventadas, con las notas de tres alumnos de cada una.

| Aula | Notas | Promedio |
|:--|:--|--:|
| A | 10, 12, 14 | 12 |
| B | 13, 15, 17 | 15 |
| C | 11, 13, 15 | 13 |
| D | 18, 20, 22 | 20 |

- $J$ | **Cantidad de grupos.** | $4$
- $n$ | **Casos en cada grupo,** iguales en todos. | $3$
- $\tau^2$ | **Varianza verdadera entre los grupos.** Se lee "tau al cuadrado". |
- $\hat\tau^2$ | **La misma varianza, calculada con la muestra.** | $11.33$
- $\sigma^2$ | **Varianza verdadera dentro de un grupo.** |
- $s^2_{\text{promedios}}$ | **Varianza de los promedios que se ven.** | $12.67$
- $s^2_{\text{dentro}}$ | **Promedio de las varianzas de cada grupo.** | $4$
- $\theta_g,\;\bar\varepsilon_g$ | **Nivel verdadero del grupo $g$** y lo que el azar le agrega a su promedio. |

## Definición y supuestos
Cada promedio que se ve es la suma de dos cosas:
:::anota
$$\bar y_g=\n{1}{\theta_g}+\n{2}{\bar\varepsilon_g}$$
1 arriba | cómo es el aula
2 abajo | quiénes tocaron ese día
:::

1. Los grupos son una muestra al azar de muchos grupos.
1. Los casos de un grupo son una muestra al azar de ese grupo.
1. Todos los grupos tienen la misma varianza dentro, $\sigma^2$, y la misma cantidad de casos.

## Teorema
### a. Los promedios varían de más
:::anota
$$E(s^2_{\text{promedios}})=\n{1}{\tau^2}+\n{2}{\frac{\sigma^2}{n}}$$
1 arriba | diferencias verdaderas
2 abajo | azar de cada promedio
:::
### b. La resta corrige
$\hat\tau^2=s^2_{\text{promedios}}-s^2_{\text{dentro}}/n$ acierta en promedio a $\tau^2$.
### c. Parte de cada nivel
La proporción de la variación total que está entre grupos es $\tau^2/(\tau^2+\sigma^2)$. Es también la correlación entre dos casos del mismo grupo.

## Demostración
**El plan.** Los promedios que se ven son datos sueltos, uno por grupo. Se calcula la varianza de uno y se usa que la varianza de una muestra acierta en promedio.

### 1. Varianza de un promedio
Lo que es el aula y quiénes tocaron no tienen relación. Las varianzas se suman:
:::anota
$$V(\bar y_g)=V(\theta_g)+V(\bar\varepsilon_g)=\n{1}{\tau^2}+\n{2}{\frac{\sigma^2}{n}}$$
1 abajo | entre aulas
2 arriba | varianza de un promedio de $n$
:::
Los $J$ promedios son independientes y tienen esa misma varianza. La varianza de una muestra acierta en promedio a la de la población. **Queda probado (a).**
:::cuenta Lo que se ve en las cuatro aulas
Los promedios son 12, 15, 13 y 20, y el general es 15. Los cuadrados suman $9+0+4+25=38$. Entre 3, da 12.67.
:::
### 2. La resta
Dentro de cada grupo, la varianza de la muestra acierta en promedio a $\sigma^2$. El promedio de varias también. Entonces
:::anota
$$E(\hat\tau^2)=\n{1}{\tau^2+\frac{\sigma^2}{n}}-\n{2}{\frac{\sigma^2}{n}}=\tau^2$$
1 abajo | por (a)
2 arriba | lo que se resta
:::
**Queda probado (b).**
:::cuenta Entre aulas
$12.67-4/3=11.33$. El azar puso 1.33 de los 12.67.
:::
### 3. La proporción
Dos alumnos del mismo grupo comparten $\theta_g$ y nada más. Su covarianza es $\tau^2$ y cada uno tiene varianza $\tau^2+\sigma^2$. La correlación es el cociente. **Queda probado (c).**
:::cuenta Parte del aula
$11.33/(11.33+4)=0.74$. En este ejemplo inventado, 74 % de la variación está entre aulas. En pruebas reales suele ser bastante menos.
:::

## Un ejemplo resuelto
Una red de colegios ve que los promedios de sus aulas tienen una desviación de 6 puntos. Dentro de un aula, la desviación entre alumnos es 20, y hay 16 alumnos por aula.
:::anota
$$\hat\tau^2=\n{1}{6^2}-\frac{\n{2}{20^2}}{16}=36-25=11$$
1 abajo | lo que se ve
2 arriba | entre alumnos
:::
La desviación verdadera entre aulas es $\sqrt{11}=3.3$ puntos, casi la mitad de lo que parecía. La parte del aula es $11/(11+400)=2.7\,\%$.

**Es el primer paso de un análisis con grupos.** Si la parte del grupo es muy chica, buscar qué hacen distinto las mejores aulas es buscar entre puro azar.

## Problemas
### Varianza entre escuelas
Los promedios de 30 escuelas tienen una varianza de 9. Dentro de cada una, la varianza es 40 y hay 10 alumnos. ¿Cuánto varían de verdad las escuelas?
:::respuesta 5 0.001
Correcto.
:::
:::si 9
Es lo que se ve. Incluye el azar de tener 10 alumnos por escuela.
:::
:::pista
Resta $40/10$.
:::
:::solución
$9-4=5$.
:::
### Parte de la escuela
La varianza entre escuelas es 5 y la varianza dentro, 40. ¿Qué porcentaje de la variación está entre escuelas?
:::respuesta 11.1 0.05 %
Correcto.
:::
:::si 12.5
Dividiste entre 40. El total incluye las dos partes.
:::
:::pista
$5/45$.
:::
:::solución
$5/(5+40)=0.111$.
:::
### Diferencias por puro azar
Todas las aulas son iguales. La desviación entre alumnos es 12 y hay 16 por aula. ¿Qué desviación se espera entre los promedios?
:::respuesta 3 0.001
Correcto. Con 3 puntos de desviación, entre 40 aulas habrá algunas muy por encima de otras.
:::
:::si 0
Serían iguales solo si se evaluara a muchísimos alumnos.
:::
:::si 9
Es la varianza. Falta la raíz.
:::
:::pista
$12/\sqrt{16}$.
:::
:::solución
$12/4=3$.
:::
### Varianza negativa
Los promedios tienen varianza 3. Dentro, la varianza es 40, con 10 alumnos por grupo. La resta da $-1$. ¿Qué se informa?
:::opciones
- Cero: los promedios varían menos de lo que daría el azar solo :: Correcto. No hay señal de diferencias entre grupos en estos datos.
- $-1$, tal como sale :: Una varianza no puede ser negativa. El estimador puede fallar por azar.
- 3, lo que se ve entre los promedios :: Eso es menos que lo que pondría el azar, que es 4.
:::
:::pista
¿Cuánto variarían los promedios si todos los grupos fueran iguales?
:::
:::solución
Los programas dan cero y avisan. No prueba que los grupos sean idénticos: dice que no se nota.
:::
### Reparto con un cambio de escala
Demuestra que la parte del grupo no cambia si las notas pasan de una escala de 0 a 20 a una de 0 a 100.
:::pista
Todas las notas se multiplican por 5.
:::
:::solución
Al multiplicar todo por 5, las dos varianzas se multiplican por 25. En $\tau^2/(\tau^2+\sigma^2)$, el 25 está arriba y en los dos términos de abajo. Se cancela y queda la misma proporción.
:::

## Cuándo no vale
- **Grupos de tamaños muy distintos.** La resta simple pierde precisión y se usa un programa de modelos mixtos.
- **Muy pocos grupos.** Con cinco, $\hat\tau^2$ puede ser cualquier cosa: [[pocos-grupos]].
- **Los grupos no son una muestra.** Con las 25 regiones de un país se puede calcular igual, pero describe a esas regiones y no a otras.

## En R
```r
nota <- c(10, 12, 14, 13, 15, 17, 11, 13, 15, 18, 20, 22); aula <- gl(4, 3)
m <- tapply(nota, aula, mean); dentro <- mean(tapply(nota, aula, var))
tau2 <- var(m) - dentro / 3
round(c(var(m), dentro, tau2, tau2 / (tau2 + dentro)), 2)   # 12.67, 4, 11.33 y 0.74
# lme4::lmer(nota ~ 1 + (1 | aula)) da las mismas dos varianzas
```

## Para el informe
"El 11 % de la variación en las notas está entre escuelas y el 89 %, entre alumnos de una misma escuela."

## Dónde leerlo
El libro <a href="https://m-clark.github.io/mixed-models-with-R/random_intercepts.html" target="_blank" rel="noreferrer">Mixed Models with R, de Michael Clark</a>, empieza por este modelo y muestra cómo leer las dos varianzas. En inglés.

## Explícalo sin mirar
1. Por qué los promedios varían más que los grupos.
1. Qué se resta y por qué.
1. Qué significa que la parte del grupo sea 10 %.
:::modelo Por qué los promedios varían más que los grupos.
Cada promedio sale de unos pocos alumnos. Si hubieran tocado otros, el promedio sería distinto. Entonces dos aulas iguales pueden dar promedios diferentes. Lo que se ve entre promedios junta esa diferencia por azar con la diferencia verdadera entre aulas.
- El promedio de un aula depende de quiénes tocaron.
- Aulas iguales dan promedios distintos.
- Lo que se ve es la suma de las dos cosas.
falta | Que con más alumnos por aula, la parte del azar baja.
:::
