---
en: scaling survey weights in multilevel models
simbolos: []
alias: [escalar pesos, pesos en multinivel, weight scaling, pseudo máxima verosimilitud, peso del alumno y de la escuela, PISA multinivel]
preguntas: ["¿Puedo usar el peso de la encuesta en un modelo multinivel?", "¿Qué es escalar los pesos?"]
respuesta: "Hace falta un peso por nivel. Los de las personas se ajustan dentro de cada grupo para que sumen su número de casos."
confunde:
  - [pesos-regresion, "En una regresión común basta el peso final. Un modelo multinivel necesita saber qué parte viene de la escuela."]
  - [factor-expansion, "Ese factor lleva la muestra al tamaño de la población. Aquí los pesos de cada grupo se achican para que sumen sus casos."]
---
## La idea
El peso final de un alumno es el producto de dos: cuántas escuelas representa la suya y cuántos alumnos de su escuela representa él. **Un modelo multinivel usa los dos por separado,** porque cada nivel tiene su varianza.

Si los pesos de los alumnos entran sin ajustar, el modelo cree que el aula tiene muchos más alumnos de los que se evaluó. Resta muy poco azar y **las diferencias entre escuelas salen infladas,** sobre todo con pocos alumnos por escuela.

Hay dos ajustes, con $w$ los pesos de los alumnos de una escuela:
:::anota
$$\text{A:}\;\n{1}{w\cdot\frac{n}{\sum w}}\qquad\text{B:}\;\n{2}{w\cdot\frac{\sum w}{\sum w^2}}$$
1 abajo | suman los alumnos evaluados
2 abajo | suman el tamaño efectivo
:::
Un estudio que los comparó sugiere el A para los coeficientes y el B para las varianzas. También recomienda ajustar el modelo con A, con B y sin pesos. **Si los tres dicen lo mismo, el resultado es firme.**

## Un ejemplo resuelto
En una escuela se evaluó a 4 alumnos, con pesos 2, 2, 4 y 8. Suman 16 y sus cuadrados, 88.

| Alumno | Peso | Ajuste A | Ajuste B |
|--:|--:|--:|--:|
| 1 | 2 | 0.5 | 0.36 |
| 2 | 2 | 0.5 | 0.36 |
| 3 | 4 | 1 | 0.73 |
| 4 | 8 | 2 | 1.45 |
| **Suma** | **16** | **4** | **2.91** |

El factor de A es $4/16=0.25$ y el de B:
:::anota
$$\frac{\n{1}{16}}{\n{2}{88}}=0.182$$
1 arriba | suma de pesos
2 abajo | suma de sus cuadrados
:::
Con B, los cuatro alumnos cuentan como 2.91, porque uno pesa mucho más que los otros.

## Problemas
### Ajuste A
Cuatro alumnos de una escuela tienen pesos 1, 3, 4 y 4. ¿Cuánto pesa el segundo con el ajuste A?
:::respuesta 1 0.001
Correcto.
:::
:::si 0.25
Es la parte de la suma. Falta multiplicar por los 4 alumnos.
:::
:::pista
$3\cdot4/12$.
:::
:::solución
$12/12=1$.
:::
### Suma con el ajuste B
Cuatro alumnos tienen pesos 1, 3, 4 y 4. ¿Cuánto suman con el ajuste B?
:::respuesta 3.43 0.005
Correcto. Es el tamaño efectivo de esa escuela.
:::
:::si 4
Es lo que suman con el ajuste A.
:::
:::pista
$12^2/42$.
:::
:::solución
Los cuadrados suman $1+9+16+16=42$. Entonces $144/42=3.43$.
:::
### Base con un solo peso
Una base pública trae solo el peso final del alumno. Se quiere un modelo multinivel con escuelas. ¿Qué se hace?
:::opciones
- Buscar o pedir el peso de la escuela, y decir en el informe si no se consigue :: Correcto. El peso final mezcla los dos niveles y no se puede separar sin ese dato.
- Usar el peso final en los dos niveles :: Cada nivel recibiría un peso que no es el suyo.
- Quitar los pesos sin avisar :: Puede ser el camino, pero hay que decirlo y comparar.
:::
:::pista
¿De qué dos partes sale el peso final?
:::
:::solución
A veces la documentación dice cuántas escuelas había por estrato y cuántas se eligieron. Con eso se reconstruye.
:::

## Cuándo no vale
- **Lo que determinó los pesos ya está en el modelo,** como el estrato y el tamaño de la escuela. Los pesos agregan poco y ensanchan el margen.
- **Solo se quiere un promedio nacional.** Se usa el diseño de la encuesta y no hace falta un modelo.
- **`lme4` con el argumento `weights`.** Esos pesos son de precisión, no de encuesta. No hacen esto.

## En R
```r
w <- c(2, 2, 4, 8)
A <- w * length(w) / sum(w); B <- w * sum(w) / sum(w^2)
A; round(B, 2)                           # suman 4 y 2.91
round(c(sum(A), sum(B)), 2)
w <- c(1, 3, 4, 4); round(sum(w)^2 / sum(w^2), 2)   # 3.43
```

## Para el informe
"El modelo usa pesos de escuela y de alumno. Los de alumno se ajustaron para sumar el número de evaluados en cada escuela. Con el otro ajuste y sin pesos, el coeficiente cambia menos de 0.1."

## Dónde leerlo
El <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2717116/" target="_blank" rel="noreferrer">artículo de Adam Carle</a> da las dos fórmulas y recomienda cuándo usar cada una. En inglés.
