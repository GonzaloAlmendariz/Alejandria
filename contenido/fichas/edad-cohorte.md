---
en: age-period-cohort identification problem
simbolos: ["edad = año - nacimiento"]
alias: [edad periodo y cohorte, efecto generación, efecto de edad, efecto de periodo, APC, cohorte de nacimiento, age period cohort]
preguntas: ["¿Los jóvenes confían menos por su edad o por su generación?", "¿Cambiarán de opinión al crecer?"]
respuesta: "La edad es el año menos el nacimiento. Con saber dos se sabe la tercera, y los datos solos no dicen cuál de las tres produce una tendencia."
formula: |
  $$\n{1}{\text{edad}}=\n{2}{\text{año}}-\n{3}{\text{nacimiento}}$$
  1 abajo | se cambia al crecer
  2 arriba | lo que pasa y afecta a todos
  3 abajo | la generación
  lee | la edad es el año menos el año de nacimiento.
figura: edad-cohorte
confunde:
  - [colinealidad, "**\"Con más datos se separan los tres efectos.\"** Es falso. Con dos variables parecidas, más datos ayudan. Aquí una es exactamente la resta de las otras dos, y ningún tamaño de muestra lo cambia."]
---
## La idea
En una encuesta, los jóvenes confían menos que los mayores. Hay tres explicaciones:
- **Edad:** la gente confía más conforme crece. Los jóvenes de hoy también lo harán.
- **Generación:** los nacidos después de cierto año confían menos y seguirán así.
- **Periodo:** algo pasó este año y movió a todos.

Una sola encuesta no distingue la edad de la generación: en un mismo año, cada edad es una generación. Hace falta repetirla.

**Ni repitiéndola se separan las tres tendencias.** Si a la edad se le suma una línea recta, se le puede quitar la misma al periodo y devolvérsela a la generación sin que cambie un solo dato:
:::anota
$$\n{1}{0.5\cdot\text{edad}}=\n{2}{0.5\cdot\text{año}}\;\n{3}{-0.5\cdot\text{nacimiento}}$$
1 abajo | solo edad
2 arriba | todos suben con los años
3 abajo | cada generación, más abajo
:::

Lo que **sí** se ve son los cambios de ritmo: un salto en un año, o una generación que se aparta de sus vecinas.

## Un ejemplo resuelto
Porcentaje que confía en la mayoría de la gente, datos inventados:

| Edad | 2005 | 2025 |
|:--|--:|--:|
| 20 | 30 | 30 |
| 40 | 40 | 40 |
| 60 | 50 | 50 |

**Primera lectura, edad.** Cada edad tiene el mismo valor en los dos años. Quienes tenían 20 en 2005 pasaron de 30 a 40: crecieron.

**Segunda lectura, periodo y generación.** Entre 2005 y 2025 todos subieron 10 puntos. Y cada generación empieza 10 puntos más abajo que la anterior: a los 40 años, los nacidos en 1965 tenían 40; los de 1985, que entraron 10 puntos más abajo, llegan a 40 por la subida general.

Las dos dan la misma tabla. La primera es más simple, y eso no la vuelve cierta. Para elegir hace falta algo de fuera: teoría, otros países o seguir a las mismas personas.

## Problemas
### Generación en una tabla
En una encuesta de 2025, ¿en qué año nacieron quienes tienen 35?
:::respuesta 1990
Correcto.
:::
:::si 2060
Sumaste la edad. Se resta.
:::
:::pista
Año menos edad.
:::
:::solución
$2025-35=1990$. En una encuesta de 2010 esas personas tenían 20 y se buscan en esa fila.
:::
### Cambio dentro de una generación
A los 25 años, en 2010, el 44 % de una generación usaba efectivo para todo. En 2025, a los 40, el 21 %. La misma edad, 40, tenía 58 % en 2010. ¿Cuántos puntos bajó la generación?
:::respuesta 23 puntos
Correcto.
:::
:::si 37
Comparaste a los de 40 de cada año. Son dos generaciones distintas.
:::
:::pista
Se sigue a los nacidos en 1985.
:::
:::solución
$44-21=23$. Puede ser por crecer o porque aparecieron los pagos con celular. Como a todas las edades bajó a la vez, lo segundo es más creíble.
:::
### Jóvenes de una sola encuesta
Una encuesta de 2025 encuentra que los menores de 30 votan menos. El titular dice: "La nueva generación abandona las urnas". ¿Qué se puede afirmar?
:::opciones
- Que hoy los jóvenes votan menos, sin saber si cambiarán al crecer :: Correcto. Con encuestas anteriores se vería si a su edad los de antes votaban igual de poco.
- Que esta generación votará menos toda su vida :: Hace falta ver qué hicieron otras generaciones a los 25 y qué hacen hoy.
- Que votar menos es propio de la edad :: También es posible, y una sola encuesta no lo prueba.
:::
:::pista
En un mismo año, ¿edad y generación son cosas distintas?
:::
:::solución
Si a los 25 años siempre se votó poco, es la edad. Si antes a los 25 se votaba más, es la generación o el periodo.
:::

## Cuándo no vale
- **Hay métodos que dan un número para cada uno de los tres efectos.** Todos agregan un supuesto que no se ve en los datos. Los especialistas discuten desde hace décadas cuáles son razonables. Si usas uno, di qué supone.
- **Con generaciones agrupadas en tramos anchos,** la cuenta deja de ser exacta y un programa puede dar resultados. El problema sigue ahí, escondido.
- **En una encuesta repetida las personas son otras.** "La generación cambió" incluye a quienes murieron o migraron.

## En R
```r
d <- expand.grid(edad = c(20, 40, 60), anio = c(2005, 2025))
d$y <- 20 + 0.5 * d$edad; d$nac <- d$anio - d$edad
coef(lm(y ~ edad, d))                          # 20 y 0.5
coef(lm(y ~ anio + nac, d))                    # 20, 0.5 y -0.5: la misma tabla
```

## Para el informe
"En 2025 los menores de 30 años confían 20 puntos menos que los mayores de 60. Con una sola encuesta no se puede saber si es por su edad o por su generación."

## Dónde leerlo
<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4357521/" target="_blank" rel="noreferrer">Un artículo sobre los modelos de edad, periodo y cohorte</a>, en inglés. Lo escriben defensores de uno de los métodos en respuesta a sus críticos, así que conviene leer también <a href="https://eprints.whiterose.ac.uk/154233/3/revised%20APC%20review%20paper.pdf" target="_blank" rel="noreferrer">una revisión de Andrew Bell</a>, que defiende la otra postura.
