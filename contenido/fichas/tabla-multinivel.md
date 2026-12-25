---
en: reading a mixed model output
simbolos: []
alias: [salida de lmer, leer un modelo mixto, efectos fijos y aleatorios, fixed effects, random effects table, salida multinivel]
preguntas: ["¿Cómo leo la salida de lmer?", "¿Qué va en la tabla del informe?"]
respuesta: "Tiene dos partes. Una da los coeficientes, que se leen como en una regresión. La otra dice cuánto varían los grupos y las personas."
confunde:
  - [tabla, "Una regresión común tiene solo la parte de los coeficientes. La parte de las varianzas es lo nuevo."]
  - [dentro-entre, "\"Efectos fijos\" en esta salida son los coeficientes del modelo. En econometría, el mismo nombre se usa para poner una categoría por grupo."]
---
## La idea
Un modelo multinivel no da un coeficiente por escuela. Da **el promedio de todas y cuánto se apartan.**

| Parte | Qué contesta | Cómo se lee |
|:--|:--|:--|
| Efectos fijos | ¿Cuál es la relación promedio? | Coeficiente, error y t, como siempre |
| Efectos aleatorios | ¿Cuánto varían los grupos? | Una varianza por nivel y su raíz |
| Tamaños | ¿Con cuántos grupos? | Casos y grupos: importan los dos |

**La raíz es lo que se interpreta.** Una desviación de 3.3 entre escuelas dice que dos tercios de ellas están a menos de 3.3 puntos del promedio, si la forma es normal.

## Un ejemplo resuelto
Notas inventadas de 800 alumnos en 40 escuelas, según las horas de estudio (en desviaciones estándar). La salida de R, abreviada:

| Efectos aleatorios | Varianza | Desviación |
|:--|--:|--:|
| Escuela | 10.89 | 3.30 |
| Residuo | 68.44 | 8.27 |

| Efectos fijos | Estimado | Error | t |
|:--|--:|--:|--:|
| Intercepto | 50.56 | 0.60 | 84.5 |
| Horas | 2.01 | 0.31 | 6.5 |

**Horas:** una desviación más de estudio va con 2 puntos más, con intervalo de 1.4 a 2.6.

**Escuelas:** para un alumno con horas comunes, 95 % de las escuelas está entre
:::anota
$$\n{1}{50.56}\pm1.96\cdot\n{2}{3.30}=44.1\;\text{ a }\;57.0$$
1 arriba | promedio
2 abajo | desviación entre escuelas
:::

**Parte de la escuela,** después de considerar las horas: $10.89/(10.89+68.44)=13.7\,\%$.

Entre una escuela baja y una alta hay casi 13 puntos. La diferencia por horas es bastante menor.

## Problemas
### Parte del grupo en una salida
La salida dice: distrito, varianza de 12; residuo, varianza de 48. ¿Qué porcentaje de la variación que queda está entre distritos?
:::respuesta 20 0.01 %
Correcto.
:::
:::si 25
Dividiste entre 48. Falta sumar los 12 abajo.
:::
:::pista
$12/(12+48)$.
:::
:::solución
$12/60=0.20$.
:::
### Rango de los grupos
El intercepto es 60 y la desviación entre escuelas, 5. ¿Cuál es el límite de abajo del rango donde está 95 % de las escuelas?
:::respuesta 50.2 0.05
Correcto.
:::
:::si 55
Restaste una sola desviación. Eso cubre cerca de 68 %.
:::
:::pista
$60-1.96\cdot5$.
:::
:::solución
$60-9.8=50.2$.
:::
### Error del intercepto y desviación
En la salida, el intercepto tiene error de 0.6 y la escuela, desviación de 3.3. ¿Por qué son distintos?
:::opciones
- El primero dice qué tan bien se conoce el promedio, y el segundo, cuánto varían las escuelas :: Correcto. Con más escuelas baja el primero y no el segundo.
- Porque uno está en la escala equivocada :: Los dos están en puntos de la nota.
- Porque el modelo está mal ajustado :: Es lo normal en cualquier salida.
:::
:::pista
¿Cuál bajaría con 400 escuelas en lugar de 40?
:::
:::solución
Es la misma diferencia que hay entre error estándar y desviación estándar.
:::

## Cuándo no vale
- **La varianza sale cero.** No se interpreta como que los grupos son iguales. Puede ser falta de datos: [[pocos-grupos]].
- **Hay pendientes propias de cada grupo.** La varianza del nivel depende de dónde está el cero: [[pendientes-grupo]].
- **Resultado de sí o no.** Las varianzas están en logaritmos de momios. Se traducen con la [[momios-mediana]].

## En R
```r
library(lme4)
set.seed(12); escuela <- gl(40, 20); horas <- rnorm(800); u <- rnorm(40, 0, 4)
nota <- 50 + 2 * horas + u[escuela] + rnorm(800, 0, 8)
m <- lmer(nota ~ horas + (1 | escuela))
print(VarCorr(m), comp = c("Variance", "Std.Dev."))   # 10.89 y 68.44
round(coef(summary(m)), 2)                            # 50.56 y 2.01
```

## Para el informe
"Modelo lineal multinivel con 800 alumnos en 40 escuelas. Una desviación más de horas de estudio se asocia con 2.0 puntos más (intervalo de 95 %: 1.4 a 2.6). La desviación entre escuelas es de 3.3 puntos."

## Dónde leerlo
El libro <a href="https://m-clark.github.io/mixed-models-with-R/random_intercepts.html" target="_blank" rel="noreferrer">Mixed Models with R, de Michael Clark</a>, comenta línea por línea una salida como esta. En inglés.
