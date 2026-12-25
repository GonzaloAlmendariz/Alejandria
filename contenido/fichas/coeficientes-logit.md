---
en: noncollapsibility, comparing logit coefficients across models
simbolos: []
alias: [no colapsabilidad, comparar coeficientes entre modelos, modelos anidados, coeficiente que crece al agregar controles, KHB, comparar logits entre grupos, rescaling]
preguntas: ["Agregué un control y la razón de momios creció. ¿Había sesgo?", "¿Puedo comparar los coeficientes de dos logísticas?"]
respuesta: "En una logística, el coeficiente cambia al agregar una variable aunque no hubiera sesgo. Para comparar modelos se usan efectos en puntos."
formula: |
  $$\n{1}{4}\;\text{y}\;\n{1}{4}\;\longrightarrow\;\n{2}{3.45}$$
  1 arriba | razón de momios en cada grupo
  2 abajo | la de todos juntos, sin ningún sesgo
  lee | cuatro en un grupo y cuatro en el otro dan tres punto cuarenta y cinco juntos.
figura: coeficientes-logit
confunde:
  - [omitida, "**\"El coeficiente cambió al controlar, así que faltaba una variable.\"** En una recta, sí. En una logística puede cambiar sin que haya sesgo."]
  - [mediacion, "Restar dos coeficientes logísticos para medir una vía da un número equivocado por esta misma razón."]
---
## La idea
En una regresión lineal, si se agrega una variable que no tiene relación con el programa, el coeficiente del programa no cambia. Por eso se lee el cambio como una señal de sesgo.

**En una logística eso no vale.** El coeficiente se aleja de cero al agregar cualquier variable que explique el resultado, aunque el programa se haya sorteado.

La razón está en la curva. Los momios de dos grupos juntos no son el promedio de los momios de cada grupo. El efecto en puntos sí es un promedio, y por eso no se mueve.

**Qué se puede comparar y qué no:**
| Comparación | Coeficientes logísticos | Efectos en puntos |
|:--|:--|:--|
| El mismo modelo con más controles | No | Sí |
| El mismo modelo en hombres y en mujeres | No | Sí |
| Dos variables dentro de un modelo | Sí, con cuidado por las unidades | Sí |

## Un ejemplo resuelto
Un curso se sorteó entre 400 personas: 200 con secundaria completa y 200 sin ella. En cada grupo, la mitad recibió el curso. Se mira quién consiguió trabajo. Datos inventados.

| | Sin curso | Con curso | En puntos | Razón de momios |
|:--|--:|--:|--:|--:|
| Con secundaria | 50 % | 80 % | 30 | **4** |
| Sin secundaria | 20 % | 50 % | 30 | **4** |
| Todos juntos | 35 % | 65 % | 30 | **3.45** |

:::anota
$$\frac{\n{1}{0.65/0.35}}{\n{2}{0.35/0.65}}=3.45$$
1 arriba | momios de todos, con curso
2 abajo | momios de todos, sin curso
:::

El curso se sorteó, así que no hay ningún sesgo. Aun así, la razón de momios pasa de 3.45 a 4 al agregar la secundaria al modelo. **Un informe descuidado diría que "al controlar por educación el efecto es mayor".** En puntos es 30 en los tres renglones.

## Problemas
### Todos juntos
Se sortea una visita. En un barrio la probabilidad de reciclar pasa de 0.6 a 0.9, y en otro, de 0.1 a 0.4. Los dos tienen la misma cantidad de gente. ¿Cuánto es la razón de momios de los dos juntos?
:::respuesta 3.45 0.03
Correcto.
:::
:::si 6
Esa es la de cada barrio: $9/1.5=6$ y $0.667/0.111=6$. Juntos es menor.
:::
:::si 30
Ese es el efecto en puntos.
:::
:::pista
Los promedios son 0.35 sin visita y 0.65 con ella.
:::
:::solución
$(0.65/0.35)/(0.35/0.65)=1.857/0.538=3.45$. En cada barrio es 6, y en puntos es 30 en los dos y juntos.
:::
### Efecto en puntos
Un programa sorteado sube la asistencia de 0.70 a 0.80 en colegios urbanos y de 0.40 a 0.60 en rurales. Los rurales son el 25 % de los estudiantes. ¿Cuánto es el efecto promedio, en puntos?
:::respuesta 12.5 0.1
Correcto.
:::
:::si 15
Promediaste como si hubiera la misma cantidad de cada tipo.
:::
:::si 17.5
Pusiste los pesos al revés. Los rurales son el 25 %.
:::
:::pista
$0.75\cdot10+0.25\cdot20$.
:::
:::solución
$7.5+5=12.5$ puntos. El promedio de los efectos en puntos es el efecto de todos juntos, sin sorpresas.
:::
### El modelo con más controles
En un informe, la razón de momios de un programa sorteado es 1.8 sola y 2.1 con diez controles. ¿Qué se concluye del cambio?
:::opciones
- Casi nada, conviene mirar el cambio en puntos :: Correcto. La razón de momios sube al agregar variables que explican el resultado.
- Que el sorteo salió mal :: Puede ser, pero esto no lo prueba. Se mira si los grupos se parecen.
- Que sin controles el efecto estaba sesgado :: Con un sorteo no hay sesgo por falta de controles.
:::
:::pista
¿Qué pasó en la tabla del curso al separar por secundaria?
:::
:::solución
Se calcula el efecto promedio en puntos con cada modelo. Si casi no cambia, los controles solo dieron precisión.
:::

## Cuándo no vale
- **Con un resultado raro,** la razón de momios casi coincide con la de probabilidades y el problema casi desaparece.
- **Un cambio en puntos sí avisa de sesgo** en un estudio sin sorteo, con las mismas cautelas de [[omitida]].
- **Para una vía intermedia** en una logística hay métodos propios, como el de Karlson, Holm y Breen, o se trabaja en puntos.

## En R
```r
p0 <- c(0.5, 0.2); p1 <- c(0.8, 0.5); mom <- function(p) p / (1 - p)
mom(p1) / mom(p0)                                    # 4 y 4
mom(mean(p1)) / mom(mean(p0))                        # 3.45
100 * mean(p1 - p0)                                  # 30 puntos
b <- data.frame(si = c(50, 80, 20, 50), no = c(50, 20, 80, 50), curso = c(0, 1, 0, 1), sec = c(1, 1, 0, 0))
exp(coef(glm(cbind(si, no) ~ curso, binomial, b))[2])         # 3.45
exp(coef(glm(cbind(si, no) ~ curso + sec, binomial, b))[2])   # 4
```

## Para el informe
"El efecto se reporta en puntos porcentuales, porque se puede comparar entre modelos. Es de 30 puntos con y sin controles."

## Dónde leerlo
Unas <a href="https://academicweb.nd.edu/~rwilliam/ndonly/rwpubs/Comparing%20logit%20&%20probit%20coefficients%20between%20nested%20models.pdf" target="_blank" rel="noreferrer">láminas de Richard Williams</a> muestran el problema con datos hechos a propósito y comparan cuatro soluciones. En inglés.
