---
en: reading a regression table
simbolos: ["***", SE, N]
alias: [tabla de regresión, leer una tabla, asteriscos, estrellas de significancia, errores entre paréntesis, categoría de referencia, stargazer, modelsummary, artículo académico, paper, constante, efectos fijos sí]
preguntas: ["¿Cómo leo la tabla de regresión de un artículo?", "¿Qué significan los asteriscos y el número entre paréntesis?"]
respuesta: "Primero se identifica qué es y, en qué unidades está y qué fila responde la pregunta. Los asteriscos se miran al final."
figura: tabla-publicada
confunde:
  - [coeficiente, "**\"Sin asteriscos, no hay efecto.\"** Es falso. Puede haberlo y faltar datos para verlo, y eso se nota en el intervalo. La otra ficha trata de qué fila admite una lectura causal. Esta, de cómo leer cualquiera."]
---
## La idea
Seis preguntas, en este orden:

1. **¿Qué es $y$ y en qué unidades está?** Puntos, soles, logaritmo, sí o no. Está en el título. Sin eso, los números no se pueden interpretar.
1. **¿Qué fila responde la pregunta?** Suele ser la primera. Las demás son controles.
1. **¿Contra quién se compara?** Si hay "secundaria" y "superior", la que falta es la referencia. "Superior: 6.0" es 6 más que quienes tienen primaria, no que los de secundaria.
1. **¿Qué va entre paréntesis?** Casi siempre el error estándar. A veces es la t o el valor p. Lo dice la nota al pie. Con el error, arma el intervalo: coeficiente más o menos dos errores.
1. **¿Cómo se calculó el error?** "Agrupados por aula (40)". Cuenta los grupos.
1. **¿Qué cambia de una columna a otra?** Los controles que se agregan. Un cambio grande del coeficiente puede venir de una variable omitida en la primera columna o de un [[malos|control que no corresponde]] en la segunda. En una [[si-no|logística]] puede cambiar aunque ninguna de las dos tenga sesgo. Revisa también si cambió $N$.

Los asteriscos se miran después. Una casilla, por partes:
:::anota
$$\n{1}{3.1}\;(\n{2}{1.6})\;\n{3}{*}$$
1 arriba | el coeficiente, en las unidades de $y$
2 abajo | su error estándar
3 arriba | el valor p bajó de un umbral; no dice si es grande
:::

## Un ejemplo resuelto
Nota de matemática, de 0 a 100.

| | (1) | (2) |
|---|---|---|
| Programa | 4.8 (1.9)** | 3.1 (1.6)* |
| Mujer | | 1.2 (0.7)* |
| Secundaria | | 2.5 (0.9)*** |
| Superior | | 6.0 (1.1)*** |
| Constante | 58.2 (1.3)*** | 54.0 (1.5)*** |
| N | 1000 | 940 |
| R² | 0.02 | 0.11 |

Errores agrupados por aula (40). * p < 0.10, ** p < 0.05, *** p < 0.01. Educación de la madre: la referencia es primaria.

- **El programa,** con controles: 3.1 puntos. El intervalo va de casi nada a 6.
- **El coeficiente bajó de 4.8 a 3.1,** pero también se perdieron 60 alumnos. No se sabe cuánto es por los controles y cuánto por ellos.
- **Superior contra secundaria:** $6.0-2.5=3.5$ puntos. Su error no está en la tabla.
- **54.0** es la nota predicha para un varón, con madre de primaria y sin programa.
- **R² de 0.11** no es malo. Dice que las notas varían por muchas otras cosas.

El intervalo del programa:
:::anota
$$\n{1}{3.1}\pm\n{2}{2\cdot1.6}=3.1\pm3.2$$
1 arriba | lo que se estimó
2 abajo | dos errores estándar
:::

## Problemas
### Nota predicha
Con la columna (2), ¿qué nota se predice para una mujer con madre de secundaria que recibió el programa?
:::respuesta 60.8
Correcto.
:::
:::si 57.7
Faltó el programa.
:::
:::si 6.8
Faltó la constante.
:::
:::pista
Suma la constante y las tres filas.
:::
:::solución
:::anota
$$\n{1}{54.0}+\n{2}{3.1}+\n{3}{1.2}+\n{4}{2.5}=60.8$$
1 arriba | la constante
2 abajo | recibió el programa
3 arriba | es mujer
4 abajo | madre con secundaria
:::
:::
### Límite del intervalo
En la columna (1), ¿cuál es el límite inferior del intervalo de 95 % del programa? Usa 1.96.
:::respuesta 1.08 0.02
Correcto. Con 40 aulas convendría la t, que da 0.96.
:::
:::si 2.9
Restaste un solo error estándar.
:::
:::pista
El número entre paréntesis es el error estándar.
:::
:::pista
$4.8-1.96\cdot1.9$.
:::
:::solución
:::anota
$$\n{1}{4.8}-\n{2}{1.96}\cdot\n{3}{1.9}=1.08$$
1 arriba | el coeficiente
2 abajo | para un 95 %
3 arriba | el número entre paréntesis
:::
:::
### Tamaño y asteriscos
Una regresión explica una nota de 0 a 100. El programa A tiene un coeficiente de 0.2 con error estándar de 0.05 y tres asteriscos. El programa B, de 6 con error estándar de 3.5 y sin asteriscos. ¿Cuál tiene el mayor efecto estimado?
:::opciones
- El programa B, con más incertidumbre :: Correcto. Se estiman 6 puntos y el intervalo va de −0.9 a 12.9.
- El programa A, porque tiene asteriscos :: Los asteriscos indican que el efecto se distingue de cero. El tamaño es de 0.2 puntos sobre 100.
- El programa A, porque el efecto de B es cero :: Que B no tenga asteriscos no significa que su efecto sea cero.
:::
:::pista
Mira primero el coeficiente y después su error.
:::
:::solución
A: $0.2\pm1.96\cdot0.05$, de 0.1 a 0.3. B: $6\pm1.96\cdot3.5$, de −0.9 a 12.9.
:::

## Cuándo no vale
- **Sin asteriscos no quiere decir "no hay efecto".** Mira el intervalo: puede caber un efecto grande.
- **Dos filas, una con asteriscos y otra sin,** no son por eso distintas entre sí.
- **Si la tabla no dice unidades, $N$ ni cómo se calculó el error,** no se puede interpretar. Conviene pedir ese dato.
- **Se quiere leer el coeficiente de un control.** Contesta otra pregunta: [[coeficientes-controles]].

## En R
```r
library(modelsummary)
modelsummary(list(m1, m2), stars = FALSE, statistic = "conf.int",
             vcov = ~aula, gof_map = c("nobs", "r.squared"))
```

## Para el informe
:::anota
"El programa {1:se asocia con 3.1 puntos más en matemática} (IC 95 %: −0.1 a 6.3; {2:940 alumnos en 40 aulas})."
1 arriba | el tamaño, con sus unidades
2 abajo | el número de grupos, además del de alumnos
:::

## Dónde leerlo
@lohr(11.4) sobre cómo interpretar una regresión hecha con datos de encuesta.
