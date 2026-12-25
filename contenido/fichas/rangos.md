---
en: rank correlation, Spearman and Kendall
simbolos: ["r_s", "τ"]
alias: [correlación de Spearman, Spearman, rho de Spearman, Kendall, tau de Kendall, correlación de rangos, rango, relación monótona, correlación no paramétrica, rank correlation]
preguntas: ["¿Qué correlación uso con variables ordinales?", "¿Pearson o Spearman?"]
respuesta: "Es la correlación calculada con los lugares que ocupan los datos en lugar de sus valores. Mide si dos variables suben juntas, aunque no sea en línea recta."
formula: |
  $$\n{1}{r_s}=1-\frac{6\,\n{2}{\sum d_i^2}}{\n{3}{n(n^2-1)}}$$
  1 arriba | va de −1 a 1
  2 arriba | la diferencia entre los dos lugares, al cuadrado
  3 abajo | cuántos pares de datos hay
  lee | uno menos seis veces la suma de las diferencias de lugar al cuadrado, entre ene por ene al cuadrado menos uno.
figura: rangos
confunde:
  - [correlacion, "**\"Spearman es para datos que no son normales.\"** Es una simplificación. La diferencia principal es qué miden. La de Pearson pregunta por una recta. La de Spearman, si al subir una sube la otra, a cualquier ritmo."]
---
## La idea
Reemplaza cada valor por su **rango**: 1 para el menor, 2 para el siguiente, y así. Haz lo mismo con la otra variable y calcula la [[correlacion|correlación]] de siempre con los rangos. Eso es la correlación de Spearman.

Sirve en tres situaciones:
- **Una de las variables es ordinal.** Un nivel educativo tiene orden y no distancias.
- **La relación sube siempre, pero se curva.** El ingreso y el gasto en ocio, por ejemplo.
- **Hay valores muy lejanos.** El dato más alto recibe el último rango, sea 40 o 40 000.

Si hay empates, cada uno recibe el promedio de los lugares que ocupan: 5, 7, 7 y 9 reciben 1, 2.5, 2.5 y 4. Con empates la fórmula corta deja de ser exacta, y se calcula la correlación de los rangos. Es lo que hacen los programas.

La **tau de Kendall** hace otra pregunta con el mismo material. Toma todos los pares de personas y resta dos proporciones:
:::anota
$$\tau=\n{1}{P(\text{mismo orden})}-\n{2}{P(\text{orden contrario})}$$
1 arriba | quien tiene más de una tiene más de la otra
2 abajo | quien tiene más de una tiene menos de la otra
:::
Se interpreta más fácil y casi siempre da un número menor que el de Spearman. No se comparan entre sí.

## Un ejemplo resuelto
Seis comunidades, con sus horas de capacitación y su puntaje de gestión:

| Horas | 3 | 5 | 8 | 10 | 14 | 40 |
|:--|--:|--:|--:|--:|--:|--:|
| Puntaje | 2 | 4 | 3 | 7 | 9 | 8 |
| Rango de las horas | 1 | 2 | 3 | 4 | 5 | 6 |
| Rango del puntaje | 1 | 3 | 2 | 4 | 6 | 5 |
| Diferencia | 0 | −1 | 1 | 0 | −1 | 1 |

:::anota
$$r_s=1-\frac{6\cdot\n{1}{4}}{\n{2}{6\cdot35}}=0.89$$
1 arriba | las diferencias, al cuadrado y sumadas
2 abajo | seis comunidades: $6\,(36-1)$
:::

La de Pearson da 0.64. La diferencia la hace la comunidad con 40 horas, que está muy lejos del resto. Los rangos la dejan en su lugar, la última, sin importar por cuánto.

## Problemas
### Spearman con cinco datos
Cinco municipios tienen rangos 1, 2, 3, 4 y 5 en presupuesto, y 2, 1, 4, 3 y 5 en obras terminadas. Calcula la correlación de Spearman.
:::respuesta 0.8
Correcto.
:::
:::si 0.2
Falta restarlo de 1.
:::
:::si 0.6
Esa es la tau de Kendall.
:::
:::pista
Las diferencias son −1, 1, −1, 1 y 0.
:::
:::solución
Los cuadrados suman 4: $1-\dfrac{6\cdot4}{5\cdot24}=1-0.2=0.8$.
:::
### Dos correlaciones distintas
En una base, la correlación de Pearson entre área cultivada e ingreso es 0.35 y la de Spearman, 0.78. ¿Qué conviene hacer primero?
:::opciones
- Dibujar la nube de puntos :: Correcto. Una curva o unos pocos predios enormes pueden explicar la diferencia, y se tratan de manera distinta.
- Informar la de Spearman, que es más alta :: Se elige por la pregunta, no por el resultado.
- Informar el promedio de las dos :: Miden cosas distintas. El promedio no mide ninguna.
:::
:::pista
¿Qué formas de la nube dan una de Spearman alta y una de Pearson baja?
:::
:::solución
La relación sube casi siempre, y no en línea recta. Si es una curva, quizá convenga el logaritmo. Si son dos o tres predios enormes, hay que revisarlos.
:::

## Cuándo no vale
- **Una relación que sube y después baja** da cerca de cero también con rangos.
- **Los rangos pierden el tamaño.** No permiten decir cuántos soles cambia el ingreso.
- **Con muchos empates,** como en dos preguntas de cuatro opciones, conviene mirar la [[tabla-cruzada|tabla cruzada]] o una correlación policórica.

## En R
```r
horas <- c(3, 5, 8, 10, 14, 40); puntaje <- c(2, 4, 3, 7, 9, 8)
cor(horas, puntaje)                         # 0.642
cor(horas, puntaje, method = "spearman")    # 0.886
cor(horas, puntaje, method = "kendall")     # 0.733
```

## Para el informe
"Las comunidades con más horas de capacitación tienden a tener mayor puntaje de gestión (correlación de Spearman de 0.89, n = 6)."

## Dónde leerlo
<a href="https://openintro-ims.netlify.app/model-slr" target="_blank" rel="noreferrer">Introduction to Modern Statistics</a>, capítulo 7, en inglés, para la correlación común y sus límites. La de rangos la implementa y documenta la función `cor` de R: escribe `?cor`.
