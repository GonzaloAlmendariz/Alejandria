---
en: presenting regression results, regression table
simbolos: []
alias: [tabla de regresión, presentar una regresión, reportar una regresión, gráfico de coeficientes, coefplot, stargazer, modelsummary, asteriscos, estrellas de significancia, anexo de modelos]
preguntas: ["¿Cómo muestro una regresión en un informe?", "¿Qué debe llevar una tabla de regresión?"]
respuesta: "En el texto va una frase con el efecto en unidades que se entienden y su intervalo. La tabla completa va en el anexo, con nombres claros y sin asteriscos."
formula: |
  $$\n{1}{0.003}\cdot\n{2}{100}=\n{3}{0.3}$$
  1 arriba | puntos de nota por cada sol
  2 abajo | se cuenta de 100 en 100 soles
  3 arriba | puntos por cada 100 soles
  lee | cero punto cero cero tres por cien da cero punto tres.
confunde:
  - [tabla-informe, "Ahí están las reglas de cualquier tabla. Aquí, las de una regresión."]
  - [coeficiente, "Ahí se decide qué coeficiente se puede interpretar. Aquí, cómo se muestra."]
---
## La idea
La tabla que da el programa está hecha para quien estimó el modelo. Quien lee el informe quiere una cosa: **cuánto cambia el resultado y qué tan seguro es**.

**En el texto,** una o dos frases y, si hay varias variables, un gráfico con un punto y una línea para cada intervalo.

**En el anexo,** la tabla completa. Tiene que decir:
1. **Qué se explica** y en qué unidades, en el título.
1. **Qué modelo es:** recta, logística, con pesos, con errores agrupados y por qué grupo.
1. **Nombres que se entienden.** "Años de estudio de la madre", no "educ_m2".
1. **La categoría con la que se compara,** en cada variable de grupos. "Selva" no quiere decir nada sin "comparado con Lima".
1. **El coeficiente y su intervalo,** o su error estándar.
1. **Cuántos casos** entraron, y cuántos quedaron fuera por falta de datos.

**Las unidades se eligen.** Un coeficiente de 0.003 por sol no se puede leer. Es 0.3 por cada 100 soles.

**Sin asteriscos.** Hacen que se lean solo las filas con estrella, y un efecto grande e incierto se confunde con uno que no existe.

## Un ejemplo resuelto
Una regresión de la nota de lectura, en puntos, con 1200 alumnos de 60 escuelas. Datos inventados.

**Lo que da el programa:**
| | Estimate | Std. Error |
|:--|--:|--:|
| (Intercept) | 48.2137 | 2.1043 |
| prog | 4.1986 | 1.4977 |
| ing_hog | 0.00302 | 0.00098 |
| area2 | -6.3301 | 1.8012 |

**Lo que va en el anexo:**
| Diferencia en la nota de lectura, en puntos | Coeficiente | Intervalo de 95 % |
|:--|--:|:--|
| Con el programa, comparado con sin él | 4.2 | 1.3 a 7.1 |
| Por cada 100 soles más de ingreso del hogar | 0.3 | 0.1 a 0.5 |
| Zona rural, comparada con urbana | $-6.3$ | $-9.9$ a $-2.8$ |

*Regresión lineal con 1200 alumnos de 60 escuelas. Errores agrupados por escuela. Quedaron fuera 37 alumnos sin dato de ingreso.*

**Lo que va en el texto:** "Los alumnos del programa sacaron 4 puntos más. Con esta muestra, la diferencia podría estar entre 1 y 7."

:::anota
$$\n{1}{4.2}\pm1.96\cdot\n{2}{1.5}=\;1.3\;\text{ a }\;7.1$$
1 arriba | coeficiente
2 abajo | error estándar
:::

## Problemas
### Cambiar de unidad
Un modelo del peso al nacer da 0.0125 gramos por cada sol de ingreso mensual. ¿Cuántos gramos son por cada 500 soles?
:::respuesta 6.25 0.05
Correcto.
:::
:::si 0.0125
Ese es por cada sol. Falta multiplicar por 500.
:::
:::si 0.000025
Dividiste. Si por un sol son 0.0125, por 500 son más.
:::
:::pista
$0.0125\cdot500$.
:::
:::solución
$6.25$ gramos por cada 500 soles. El modelo es el mismo; solo cambia cómo se cuenta.
:::
### Intervalo desde la tabla
Un coeficiente es 12 y su error estándar, 5. ¿Cuál es el extremo de arriba del intervalo de 95 %?
:::respuesta 21.8 0.2
Correcto.
:::
:::si 17
Sumaste un error estándar. Son 1.96.
:::
:::si 2.2
Ese es el extremo de abajo.
:::
:::pista
$12+1.96\cdot5$.
:::
:::solución
$12+9.8=21.8$. El de abajo es 2.2.
:::
### Una fila sin estrella
En una tabla, "capacitación a docentes" tiene coeficiente 6, con intervalo de $-1$ a $13$, y no lleva asterisco. El informe dice "la capacitación no tuvo efecto". ¿Qué se corrige?
:::opciones
- La frase: puede haber un efecto grande y el estudio no alcanza a verlo :: Correcto. El intervalo llega hasta 13 puntos.
- Nada, el intervalo incluye el cero :: Incluye el cero y también el 13. No saber no es lo mismo que cero.
- Se quita la fila de la tabla :: Esconder lo que no salió claro engaña al lector.
:::
:::pista
¿Qué otros valores están dentro del intervalo?
:::
:::solución
"Los alumnos de docentes capacitados sacaron 6 puntos más, pero la muestra es chica: la diferencia podría ir de 1 punto menos a 13 más."
:::

## Cuándo no vale
- **En una revista académica** suelen pedir errores estándar y a veces asteriscos. Se sigue lo que pidan.
- **Con una logística,** la tabla de coeficientes no se entiende sola. Se reporta el [[efecto-promedio]] en puntos.
- **Los controles no se interpretan uno por uno.** Pueden ir juntos en una nota: [[coeficiente]].
- **Si hay una sola variable de interés,** una frase vale más que una tabla.

## En R
```r
4.1986 + c(-1.96, 1.96) * 1.4977                     # 1.3 y 7.1
100 * (0.00302 + c(-1.96, 0, 1.96) * 0.00098)        # 0.11, 0.30 y 0.49
-6.3301 + c(-1.96, 1.96) * 1.8012                    # -9.9 y -2.8
# tabla y gráfico desde el modelo m:
# modelsummary::modelsummary(m, statistic = "conf.int", stars = FALSE)
# modelsummary::modelplot(m)
```

## Para el informe
"Los alumnos del programa sacaron 4 puntos más que los demás, con un intervalo de 1 a 7. El modelo tiene en cuenta el ingreso del hogar y la zona. El detalle está en el anexo."

## Dónde leerlo
- <a href="https://blogs.ubc.ca/khead/research/research-advice/regression-tables" target="_blank" rel="noreferrer">Keith Head</a>, de la Universidad de Columbia Británica, da diez reglas cortas para tablas de regresión en artículos de economía.
- <a href="https://zief0002.github.io/musings/creating-tables-to-present-statistical-results.html" target="_blank" rel="noreferrer">Andrew Zieffler</a> muestra tablas hechas paso a paso y recomienda dejar los asteriscos. Los dos en inglés.
