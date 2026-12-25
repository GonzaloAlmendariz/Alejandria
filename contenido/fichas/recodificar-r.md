---
en: recoding variables, case_when, cut
simbolos: []
alias: [agrupar edades, crear categorías, case_when, cut, rangos de edad, variable nueva a partir de otra]
preguntas: ["¿Cómo agrupo las edades en rangos?", "¿Cómo compruebo que agrupé bien?"]
respuesta: "Se crea una columna nueva y se conserva la original. Después se cruzan las dos, para ver que nadie quedó fuera ni en el grupo equivocado."
figura: recodificar-r
confunde:
  - [reglas-base, "Las reglas buscan datos imposibles. Aquí se agrupan datos que ya se revisaron."]
---
## La idea
Pasar 60 edades distintas a cuatro grupos parece trivial, y es donde más errores se cuelan sin aviso. Hay tres:

**1. El orden de las condiciones.** `case_when` se queda con la **primera** que se cumple:

```r
case_when(edad >= 18 ~ "18 o más",
          edad >= 35 ~ "35 o más")    # nunca se llega aquí
```

**2. El borde.** ¿Quién cumple justo 35 va en "18 a 35" o en "35 a 60"? En `cut`, el borde entra por defecto en el grupo de abajo. Con `right = FALSE` entra en el de arriba, que es lo usual con edades.

**3. Lo que no cae en ninguna condición** queda vacío, sin aviso. Un 999 o una edad de 17, por ejemplo.

**La comprobación es una sola línea:** por cada grupo, la edad menor, la mayor y cuántos hay.

## Un ejemplo resuelto
Seis edades: 18, 34, 35, 59, 60 y 82, con los cortes 18, 35 y 60.

| Grupo | Con `right = FALSE` | Por defecto |
|:--|:--|:--|
| 18 a 34 | 18, 34 | 34, 35 |
| 35 a 59 | 35, 59 | 59, 60 |
| 60 o más | 60, 82 | 82 |
| Vacío | nadie | 18 |

Por defecto, quien tiene 18 desaparece y los de 35 y 60 caen un grupo más abajo. Mirar el mínimo y el máximo de cada grupo lo muestra enseguida.

## Problemas
### La primera que se cumple
En una base hay 90 personas de 18 a 34 años y 110 de 35 o más. Se corre el `case_when` de arriba. ¿A cuántas les pone "18 o más"?
:::respuesta 200 0 personas
Correcto. Todas cumplen la primera condición, y ahí se detiene.
:::
:::si 90
Es lo que se quería. Para lograrlo, la condición más exigente va primero.
:::
:::pista
¿Quien tiene 50 años cumple la primera condición?
:::
:::solución
$90+110=200$. Se arregla poniendo primero `edad >= 35`, o escribiendo los dos límites en cada condición.
:::
### Quiénes quedaron fuera
Una base de 1000 personas se agrupa con `cut`. Los grupos suman 420, 310 y 255. ¿Cuántas personas quedaron sin grupo?
:::respuesta 15 0 personas
Correcto. Esas 15 se miran una por una antes de seguir.
:::
:::si 985
Son las que sí tienen grupo.
:::
:::pista
Suma los tres grupos y compara con el total.
:::
:::solución
$1000-(420+310+255)=15$. Pueden ser edades vacías, códigos como 999 o un borde mal puesto.
:::
### Cambiar la columna original
Para ahorrar espacio, alguien escribe los grupos encima de la columna `edad`. ¿Qué se pierde?
:::opciones
- La edad exacta, y con ella poder agrupar de otro modo o comprobar :: Correcto. La columna nueva lleva otro nombre: `edad_g`.
- Nada, los grupos tienen la misma información :: Con "35 a 59" ya no se sabe si eran 36 o 58.
- Solo los decimales :: Se pierden los años dentro de cada grupo.
:::
:::pista
El cliente pide después otros cortes. ¿De dónde salen?
:::
:::solución
De una cantidad salen los grupos que se quiera. De los grupos no se vuelve a la cantidad.
:::

## Cuándo no vale
- **Para un modelo** suele ser mejor la edad en años que en grupos. Agrupar bota información.
- **Los cortes se deciden antes de ver el resultado.** Si se mueven hasta que algo sale, la prueba ya no vale: [[muchas]].
- **Si son muchas equivalencias,** como 40 ocupaciones en 6 grupos, no se escriben condiciones. Se arma una tabla de dos columnas y se une: [[unir-bases]].

## En R
```r
edad <- c(18, 34, 35, 59, 60, 82)
g <- cut(edad, c(18, 35, 60, Inf), right = FALSE, labels = c("18 a 34", "35 a 59", "60 o más"))
table(g, useNA = "ifany")                          # 2, 2 y 2
sapply(split(edad, g), range)                      # de 18 a 34, de 35 a 59, de 60 a 82
sum(is.na(cut(edad, c(18, 35, 60, Inf))))          # 1: el de 18 quedó fuera
```

## Para el informe
"La edad se agrupó en tres rangos: 18 a 34, 35 a 59 y 60 o más años cumplidos."

## Dónde leerlo
<a href="https://dplyr.tidyverse.org/articles/recoding-replacing.html" target="_blank" rel="noreferrer">La guía del paquete dplyr</a> sobre recodificar: el orden de las condiciones, los vacíos y cómo hacer que el programa se detenga si algo no cae en ningún grupo. En inglés.
