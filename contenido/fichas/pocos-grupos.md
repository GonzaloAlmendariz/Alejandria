---
en: multilevel models with few clusters
simbolos: []
alias: [modelo multinivel con pocos grupos, few clusters, REML, Kenward-Roger, Satterthwaite, ajuste singular, singular fit, cuántos grupos necesito]
preguntas: ["¿Cuántas escuelas hacen falta para un multinivel?", "¿Qué hago con seis regiones?"]
respuesta: "Con menos de diez grupos conviene poner cada uno como categoría. Entre 10 y 50 se usa REML y una corrección de los grados de libertad."
confunde:
  - [cuantos-manzana, "Allí se decide cuántas entrevistas hacer en cada grupo. Aquí los grupos ya son pocos y hay que elegir el análisis."]
  - [t-no-z, "Es la misma corrección por pocos datos. Aquí los datos que se cuentan son los grupos."]
---
## La idea
La varianza entre grupos se estima con los grupos. **Con seis regiones, se estima con seis datos.** Tres cosas salen mal si se usa la fórmula de muestras grandes:

- La varianza entre grupos sale más chica de lo que es. El método de máxima verosimilitud divide entre $J$ en lugar de $J-1$. REML lo corrige.
- El margen usa 1.96 cuando debería usar un valor mayor.
- El programa puede dar varianza cero, o avisar que el ajuste es singular.

Para una variable del grupo, los grados de libertad son cerca de:
:::anota
$$\n{1}{J}-\n{2}{q}-1$$
1 arriba | grupos
2 abajo | variables del grupo en el modelo
:::

| Grupos | Qué conviene |
|:--|:--|
| Menos de 10 | Cada grupo como categoría, o un modelo bayesiano con previas razonables |
| 10 a 50 | REML, con Kenward-Roger o Satterthwaite |
| Más de 50 | El modelo usual funciona bien |

Son guías que salen de simulaciones. No hay un número que sirva siempre.

## Un ejemplo resuelto
Se evalúa si la presencia de una oficina regional va con más trámites resueltos. Hay 8 regiones y 1200 trámites. El modelo da una diferencia de 6 puntos, con error de 2.7.

Con 8 regiones y una variable de región quedan $8-1-1=6$ grados de libertad:
:::anota
$$6\pm\n{1}{2.45}\cdot\n{2}{2.7}=-0.6\;\text{ a }\;12.6$$
1 abajo | valor de t con 6
2 abajo | error del modelo
:::
Con 1.96 habría salido de 0.7 a 11.3, y se habría declarado un hallazgo. **Con ocho regiones no alcanza para afirmarlo.**

## Problemas
### Grados de libertad
Un modelo con 12 distritos usa dos variables del distrito. ¿Cuántos grados de libertad quedan para ellas?
:::respuesta 9 0.001
Correcto.
:::
:::si 11
Falta restar las dos variables.
:::
:::si 10
Falta restar el uno del promedio general.
:::
:::pista
$J-q-1$.
:::
:::solución
$12-2-1=9$.
:::
### Margen con seis grados
El error es 3 y hay 6 grados de libertad, con valor de 2.447. ¿Cuánto es el margen?
:::respuesta 7.34 0.01
Correcto.
:::
:::si 5.88
Usaste 1.96. Eso deja fuera más de lo que se promete.
:::
:::pista
Multiplica.
:::
:::solución
$2.447\cdot3=7.34$.
:::
### Cinco países
Una encuesta cubre cinco países, con 1000 personas en cada uno. Se quiere el efecto de la edad, tomando en cuenta el país. ¿Qué conviene?
:::opciones
- Poner cada país como categoría en la regresión :: Correcto. Quita las diferencias entre países sin tener que estimar su varianza con cinco datos.
- Un modelo multinivel con el país como grupo :: La varianza entre países saldría de cinco datos.
- Ignorar el país :: Las diferencias entre países se mezclarían con la edad.
:::
:::pista
¿La edad cambia dentro de cada país?
:::
:::solución
Si se quisiera el efecto de algo que es del país, con cinco no hay modelo que lo resuelva. Se describe cada caso.
:::

## Cuándo no vale
- **Los grupos son todos los que interesan.** Con las 25 regiones del Perú se puede preferir una categoría por región aunque sean más de 10.
- **Muchos grupos de un solo caso.** Hay cantidad, pero dentro de ellos no se aprende nada: las dos varianzas no se separan.
- **Resultados de sí o no con pocos casos positivos.** Hacen falta más grupos que en estas guías.

## En R
```r
round(qt(0.975, 8 - 1 - 1), 3)                       # 2.447
round(6 + c(-1, 1) * qt(0.975, 6) * 2.7, 1)          # -0.6 y 12.6
round(6 + c(-1, 1) * 1.96 * 2.7, 1)                  # 0.7 y 11.3
# lmerTest::lmer(y ~ oficina + (1 | region)) agrega los grados de libertad a la salida
```

## Para el informe
"El modelo se estimó por REML, con grados de libertad de Kenward-Roger, porque hay 8 regiones. La diferencia de 6 puntos tiene un intervalo de $-0.6$ a 12.6."

## Dónde leerlo
La <a href="https://www.github.com/bbolker/mixedmodels-misc/blob/master/glmmFAQ.rmd" target="_blank" rel="noreferrer">lista de preguntas de Ben Bolker sobre modelos mixtos</a> explica el ajuste singular y los grados de libertad. Los <a href="https://web.pdx.edu/~newsomj/mlrclass/ho_sample%20size.pdf" target="_blank" rel="noreferrer">apuntes de Jason Newsom</a> resumen cuántos grupos piden distintos estudios. En inglés.
