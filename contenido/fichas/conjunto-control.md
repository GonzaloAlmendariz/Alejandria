---
en: sufficient adjustment sets
simbolos: []
alias: [conjunto suficiente de ajuste, sufficient adjustment set, minimal adjustment set, conjunto mínimo, qué controles bastan]
preguntas: ["No medí la causa común. ¿Puedo controlar otra cosa?", "¿Hace falta controlar todo lo que influye en el resultado?"]
respuesta: "Basta una variable por cada camino que haya que cerrar. Suele haber varias listas posibles, y se elige la que se midió mejor."
confunde:
  - [puerta-trasera, "Allí está la condición que debe cumplir una lista. Aquí se comparan varias listas que la cumplen."]
  - [seleccion-por-pasos, "Un programa elige variables que predicen bien. No sabe qué caminos cierra."]
---
## La idea
Para cerrar un camino basta **una variable cualquiera del camino que no sea un choque.** No hace falta la causa común en persona.

Una familia con más ingreso elige colegio privado, y también paga tutoría, que sube la nota:
:::anota
$$\text{colegio}\leftarrow\n{1}{\text{ingreso}}\to\n{2}{\text{tutoría}}\to\text{nota}$$
1 abajo | cierra el camino
2 abajo | también lo cierra
:::
Si nadie midió el ingreso, sirve la tutoría.

**Cómo elegir entre listas que cumplen:**

1. La que tiene variables bien medidas. Una mala medida cierra a medias.
1. La que no deja grupos vacíos.
1. Si todo lo anterior es igual, la que está más cerca del resultado. Explica más de lo que varía y achica el margen.

Agregar más variables que cumplen no daña, pero cada una trae faltantes y supuestos.

## Un ejemplo resuelto
Efecto del colegio privado en la nota. El diagrama tiene dos caminos por atrás:

- Colegio ← ingreso → tutoría → nota
- Colegio ← distrito → nota

| Lista | Cierra los dos |
|:--|:--|
| Ingreso | No, falta el del distrito |
| Ingreso y distrito | Sí |
| **Tutoría y distrito** | **Sí** |
| Ingreso, tutoría y distrito | Sí, y una sobra |

La encuesta preguntó por la tutoría y no por el ingreso. **La tercera lista permite seguir.**

Si el diagrama tuviera también una flecha directa del ingreso a la nota, habría un tercer camino y la tutoría ya no alcanzaría.

## Problemas
### Listas mínimas
Hay dos caminos que cerrar y no comparten variables. En uno sirve cualquiera de 3 variables y en el otro, cualquiera de 2. ¿Cuántas listas de dos variables cumplen?
:::respuesta 6 0.001 listas
Correcto.
:::
:::si 5
Se combina cada una del primer camino con cada una del segundo.
:::
:::pista
Multiplica.
:::
:::solución
$3\cdot2=6$.
:::
### Sesgo que queda
Con todo en desviaciones, un camino aporta $0.5\cdot0.4$ y otro, $0.3\cdot0.2$. Se cierra solo el primero. ¿Cuánto queda del segundo?
:::respuesta 0.06 0.0005
Correcto. Se quitó la mayor parte.
:::
:::si 0.26
Es lo que había antes de cerrar ninguno.
:::
:::pista
$0.3\cdot0.2$.
:::
:::solución
$0.06$. Si solo se puede medir una variable, conviene la del camino que más aporta.
:::
### Todo lo que predice la nota
Un analista controla las 25 variables de la base que se relacionan con la nota. ¿Qué riesgo corre?
:::opciones
- Incluir alguna que el colegio produce :: Correcto. Las horas de estudio, por ejemplo, pueden ser parte del efecto.
- Ninguno, mientras más se controle mejor :: Controlar una consecuencia borra o inventa relación.
- Quedarse sin causas comunes :: Quizá las tenga todas. El problema es lo que sobra.
:::
:::pista
¿Todas ocurrieron antes de entrar al colegio?
:::
:::solución
Se parte del diagrama y se llega a una lista. No al revés.
:::

## Cuándo no vale
- **La variable elegida está después de la causa.** Aunque esté en el camino, puede borrar parte del efecto: [[malos]].
- **La variable elegida es también un choque de otro camino.** Cierra uno y abre otro: [[control-antes]].
- **Ninguna lista medida cierra todo.** Se informa qué camino queda abierto y cuánto podría pesar.

## En R
```r
# library(dagitty)
# d <- dagitty("dag { colegio <- ingreso -> tutoria -> nota
#   colegio <- distrito -> nota ; colegio -> nota }")
# adjustmentSets(d, exposure = "colegio", outcome = "nota")   # da las dos listas mínimas
set.seed(4); n <- 1e5; ing <- rnorm(n)
tut <- 0.7 * ing + rnorm(n); col <- 0.6 * ing + rnorm(n); nota <- 0.3 * col + 0.5 * tut + rnorm(n)
round(c(coef(lm(nota ~ col))[2], coef(lm(nota ~ col + ing))[2], coef(lm(nota ~ col + tut))[2]), 2)
# sin controles sale 0.45, y con cualquiera de los dos, cerca de 0.30
```

## Para el informe
"Se controló la tutoría y el distrito. Según el diagrama del anexo, eso basta para cerrar el camino del ingreso, que la encuesta no midió."

## Dónde leerlo
El <a href="https://arxiv.org/pdf/1508.04633" target="_blank" rel="noreferrer">manual de DAGitty</a> define las listas suficientes y mínimas, y el programa gratuito las encuentra a partir del dibujo. En inglés.
