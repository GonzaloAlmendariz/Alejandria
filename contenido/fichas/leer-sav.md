---
en: importing SPSS files, labelled data
simbolos: []
alias: [abrir un sav, archivo de SPSS en R, haven, etiquetas de valores en R, read_sav, base de Stata en R]
preguntas: ["¿Cómo abro en R una base de SPSS?", "¿Por qué el promedio de una pregunta de sí o no me da 3?"]
respuesta: "Se abre con read_sav. Las respuestas llegan como números con su etiqueta al lado, y antes de analizar se decide, columna por columna, si queda la etiqueta o el número."
confunde:
  - [codigos-especiales, "Ahí están los códigos como 99 en cualquier base. Aquí, cómo llegan a R cuando la base ya los marcó en SPSS."]
---
## La idea
En SPSS una columna guarda dos cosas: el número, 1 o 2, y su etiqueta, "Sí" o "No". R no tiene una columna así. El paquete `haven` las trae juntas en un tipo de columna de paso, que no está pensado para analizar.

**Por cada columna se elige una salida:**

| La columna es | Se usa | Queda |
|:--|:--|:--|
| Una categoría: zona, sí o no | `as_factor()` | el texto de la etiqueta, en su orden |
| Una cantidad: edad, gasto | `zap_labels()` | el número solo |

**Los "No sabe" tienen su trampa.** SPSS permite marcar el 9 como "perdido". Al abrir la base:

- **Por defecto,** `read_sav` convierte esos 9 en vacíos. No se distingue ya quién dijo "No sabe" de quien no fue preguntado.
- **Con `user_na = TRUE`,** el 9 se queda como 9 y se puede contar. A cambio, entra en los promedios si no se quita.

Si nadie marcó el 9 como perdido en SPSS, llega como un número más en los dos casos.

## Un ejemplo resuelto
"¿Tiene agua en casa?" Sí es 1, No es 2 y No sabe es 9. Cinco personas: 1, 2, 2, 9, 1.

| Qué se hace | Resultado |
|:--|:--|
| Promedio con el 9 adentro | 3 |
| Promedio con el 9 vacío | 1.5 |
| `as_factor` y contar | Sí 2, No 2, No sabe 1 |

:::anota
$$\frac{1+2+2+\n{1}{9}+1}{5}=\n{2}{3}$$
1 arriba | un "No sabe" tratado como cantidad
2 abajo | no significa nada
:::
El 1.5 tampoco dice nada útil: es el promedio de dos códigos. La única tabla que se puede informar es la última.

## Problemas
### Un código entre las edades
Cuatro edades llegan como 30, 42, 99 y 48. En el cuestionario, 99 es "No responde" y nadie lo marcó como perdido. ¿Cuál es el promedio correcto de edad?
:::respuesta 40 0 años
Correcto. Se promedian las tres edades de verdad.
:::
:::si 54.75
Ahí el 99 entró como si alguien tuviera 99 años.
:::
:::pista
¿Cuántas de las cuatro son edades?
:::
:::solución
$(30+42+48)/3=40$. En R se cambia primero: `edad[edad == 99] <- NA`. Antes se comprueba que 99 no pueda ser una edad real en esa base.
:::
### Contar los que no saben
El cliente pide el porcentaje que respondió "No sabe". Al abrir la base, esa categoría no aparece en ninguna tabla. ¿Qué conviene hacer?
:::opciones
- Volver a abrirla con `user_na = TRUE` :: Correcto. Así los códigos marcados como perdidos llegan con su número y su etiqueta.
- Informar que nadie respondió "No sabe" :: Sí los hubo. Se convirtieron en vacíos al abrir.
- Contar los vacíos :: Se mezclan con quienes no fueron preguntados.
:::
:::pista
¿Qué hace `read_sav` con los códigos marcados como perdidos?
:::
:::solución
Con `user_na = TRUE` se cuentan los 9 y se separan de los vacíos de verdad, que son los saltos del cuestionario.
:::
### Zona con números
Después de abrir la base, un gráfico muestra las zonas "1" y "2". ¿Qué faltó?
:::opciones
- Pasar la columna por `as_factor()` :: Correcto. Toma el texto de las etiquetas y conserva su orden.
- Pasarla por `zap_labels()` :: Eso borra las etiquetas y deja solo el 1 y el 2.
- Pasarla por `as.character()` :: Escribe "1" y "2" como texto. Las etiquetas no aparecen.
:::
:::pista
¿Dónde están las palabras "urbana" y "rural"?
:::
:::solución
Las etiquetas viajan pegadas a la columna. `as_factor()` del paquete `haven` las pone en lugar de los números.
:::

## Cuándo no vale
- **Una base de Excel** no trae etiquetas. Hacen falta el diccionario y una recodificación: [[diccionario-base]] y [[recodificar-r]].
- **Las etiquetas pueden estar incompletas.** En una escala de 1 a 10 suelen tener etiqueta solo el 1 y el 10. Ahí se deja el número.
- **Una base de Stata** se abre igual, con `read_dta`. Sus perdidos llevan letras, como `.a` y `.b`, y `haven` las conserva.

## En R
```r
library(haven)
f <- tempfile(fileext = ".sav")
write_sav(data.frame(agua = labelled_spss(c(1, 2, 2, 9, 1), c("Si" = 1, "No" = 2, "No sabe" = 9), na_values = 9)), f)
a <- read_sav(f); sum(is.na(a$agua))                     # 1: el 9 llegó vacío
b <- read_sav(f, user_na = TRUE); table(as_factor(b$agua))    # Si 2, No 2, No sabe 1
mean(b$agua)                                             # 3, y no significa nada
```
Para toda la base de una vez, `as_factor(base)`. Conviene hacerlo solo con las columnas de categorías.

## Para el informe
"La categoría 'No sabe' se muestra aparte. Los porcentajes se calcularon sobre quienes recibieron la pregunta."

## Dónde leerlo
<a href="https://haven.tidyverse.org/articles/semantics.html" target="_blank" rel="noreferrer">La página del paquete haven</a> explica por qué las columnas con etiqueta son un paso intermedio y qué pasa con cada tipo de dato perdido. En inglés.
