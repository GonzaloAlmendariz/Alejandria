---
en: bullying prevalence, definition-based and behavior-based scales
simbolos: []
alias: [acoso escolar, bullying, violencia en el colegio, burlas en clase, maltrato entre alumnos, bullying prevalence]
preguntas: ["¿Cuántos alumnos sufren acoso?", "¿Pregunto con la palabra bullying o por conductas?"]
respuesta: "Depende de la pregunta. Con la palabra \"bullying\" lo dice uno de cada diez, y con una lista de conductas, casi cuatro. Se fija el corte antes."
formula: |
  $$B=\frac{\n{1}{s}}{\n{2}{a}}$$
  1 arriba | alumnos que pasan el corte
  2 abajo | todos los alumnos
  lee | la parte con acoso son los alumnos que pasan el corte entre todos.
figura: acoso-escolar
confunde:
  - [victimizacion, "**\"En un colegio es 9 % y en otro 36 %: el segundo es cuatro veces peor.\"** Es falso si uno usó la palabra y el otro una lista. En la otra ficha se pregunta por un delito, que casi todos reconocen. Aquí la palabra misma asusta."]
---
## La idea
El acoso tiene tres rasgos: **se quiere hacer daño, se repite y hay desventaja** de fuerza o de grupo. Una pelea entre dos iguales no lo es.

**Se pregunta de dos maneras:**
- **Con la palabra.** Se lee una definición y se pregunta "¿te han hecho bullying?".
- **Con conductas.** "¿Te han puesto apodos que duelen?, ¿te han dejado fuera a propósito?, ¿te han pegado?". Nunca se nombra.

**Un estudio en Suecia usó las dos con los mismos alumnos,** cada año de cuarto a octavo grado. Con el corte de dos o tres veces al mes, la palabra daba entre 7 y 10 % de víctimas. Las conductas, entre 36 y 40 %.

**Ninguna es la verdadera.** Con la palabra, muchos callan: nadie quiere llamarse víctima. Con las conductas entran también burlas entre amigos.

**El corte es una decisión:** cuántas conductas y cada cuánto. "Dos o tres veces al mes" es muy usado porque pide que se repita. Con "alguna vez en el año" sale casi todo el colegio.

## Un ejemplo resuelto
Son datos inventados, de 200 alumnos y una lista de seis conductas:

| Corte | Una o más conductas | Dos o más |
|---|--:|--:|
| Alguna vez en el año | 140 | 92 |
| Dos o tres veces al mes | 72 | 38 |
| Cada semana | 40 | 18 |

:::anota
$$\frac{\n{1}{72}}{\n{2}{200}}=36\,\%$$
1 arriba | al menos una, dos o tres veces al mes
2 abajo | todos los alumnos
:::
**Con los mismos alumnos se puede decir 9 % o 70 %.** El informe elige un corte antes de ver los datos y lo mantiene cada año.

**Para actuar sirve otra tabla:** en qué lugar pasa. Si 50 de los 72 dicen "en el baño y en el recreo", ya se sabe por dónde empezar.

## Problemas
### Corte semanal
En un colegio de 200 alumnos, 72 sufren al menos una conducta cada mes y 40 cada semana. ¿Qué porcentaje la sufre cada semana?
:::respuesta 20
Correcto.
:::
:::si 40
Esos son los alumnos.
:::
:::si 55.6
Dividiste entre los 72 del corte mensual.
:::
:::pista
$40/200$.
:::
:::solución
$$\frac{40}{200}=20\,\%$$
:::
### Una pregunta y la otra
De 200 alumnos, 72 marcaron conductas repetidas. De ellos, 15 dijeron "sí" a la palabra bullying. ¿Qué porcentaje de los que marcaron conductas usó la palabra?
:::respuesta 20.8 0.2
Correcto. Cuatro de cada cinco no se nombran víctimas.
:::
:::si 7.5
Dividiste entre los 200.
:::
:::si 79.2
Esos son los que no usaron la palabra.
:::
:::pista
$15/72$.
:::
:::solución
$$\frac{15}{72}=20.8\,\%$$
:::
### Después de una campaña
Un colegio hizo una campaña contra el bullying. Al mes, los que dicen "me han hecho bullying" pasan de 8 a 14 %. Las conductas quedan en 36 %. ¿Qué pasó?
:::opciones
- Más alumnos reconocen lo que les pasa, y las conductas siguen igual :: Correcto. Para las víctimas es un paso. Para la campaña, falta lo principal.
- El acoso casi se duplicó :: Las conductas no cambiaron.
- La campaña fracasó y se cancela :: Un mes es poco, y nombrarlo ayuda a pedir ayuda.
:::
:::pista
¿Cuál de las dos preguntas depende de conocer la palabra?
:::
:::solución
La primera. Por eso conviene hacer las dos preguntas, primero la lista.
:::

## Cuándo no vale
- **Sin privacidad.** El que molesta puede estar en la carpeta de al lado. Se contesta sin nombre y con las hojas separadas.
- **Sin saber qué hacer después.** Antes de preguntar se acuerda [[aviso-riesgo|a quién se avisa]] si alguien está en peligro.
- **Comparar colegios con pocos alumnos.** Uno de 60 puede pasar de 10 a 20 % por seis niños.
- **Solo a los alumnos presentes.** El que dejó de ir por miedo no está ese día.

## En R
```r
mes <- c(`0` = 128, `1` = 34, `2` = 18, `3` = 10, `4` = 6, `5` = 3, `6` = 1)   # conductas al mes
100 * c(una = sum(mes[-1]), dos = sum(mes[-(1:2)])) / sum(mes)                 # 36 19
round(100 * 15 / 72, 1)                                                        # 20.8
```

## Para el informe
:::anota
"{1:El 36 % sufrió al menos una de seis conductas, dos o tres veces al mes o más}. {2:Solo el 9 % lo llamó bullying}. {3:La mayoría ocurre en el baño y en el recreo}."
1 arriba | la lista y el corte, en la misma frase
2 abajo | la otra pregunta
3 abajo | lo que se puede cambiar
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11874513/" target="_blank" rel="noreferrer">Estudio sueco que compara las dos preguntas</a>, abierto, en inglés. Cinco años, con unos 1500 alumnos cada vez.
