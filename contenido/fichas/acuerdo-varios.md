---
en: Krippendorff's alpha
simbolos: ["α", "D_o", "D_e"]
alias: [alfa de Krippendorff, acuerdo entre tres codificadores, varios codificadores, acuerdo con datos faltantes, Krippendorff's alpha]
preguntas: ["¿Cómo mido el acuerdo si son tres personas?", "¿Y si no todos codificaron todo?"]
respuesta: "El alfa de Krippendorff compara el desacuerdo que hubo con el que saldría repartiendo las marcas al azar. Vale 1 si no hay desacuerdo. Admite varias personas y faltantes."
formula: |
  $$\alpha=1-\frac{\n{1}{D_o}}{\n{2}{D_e}}$$
  1 arriba | desacuerdo que hubo
  2 abajo | desacuerdo al azar
  lee | alfa es uno menos el desacuerdo observado entre el que se esperaría al azar.
calculadora: acuerdo-varios
confunde:
  - [kappa, "Kappa es para dos personas que marcaron todo. El alfa sirve para dos o más, aunque falten marcas. Con dos personas y muchos casos dan casi lo mismo."]
  - [fiabilidad, "El alfa de Cronbach mide si varias preguntas van juntas. El de Krippendorff, si varias personas marcan lo mismo. Comparten la letra y nada más."]
---
## La idea
Tres personas codifican respuestas abiertas. Una faltó un día y dejó casos sin marcar. Kappa no alcanza: compara dos personas y pide que las dos hayan marcado todo.

El **alfa de Krippendorff** mira el desacuerdo:
1. En cada respuesta se forman todas las parejas de marcas. Se ve qué parte no coincide.
1. Se promedia sobre las respuestas, y cada una pesa según las marcas que tiene. Eso es $D_o$.
1. Se ponen todas las marcas en una bolsa y se calcula qué parte de las parejas no coincidiría si se sacaran al azar. Eso es $D_e$.

Una respuesta que marcó una sola persona no entra, porque no hay con quién compararla.

**Referencias.** Krippendorff pide 0.80 para apoyarse en un código y acepta desde 0.667 si las conclusiones son tentativas. Son costumbres, no leyes.

## Un ejemplo resuelto
¿La respuesta habla de seguridad? Tres personas marcaron cinco respuestas. Son datos inventados.

| Respuesta | Ana | Beto | Carla | Parejas que no coinciden |
|--:|:--|:--|:--|:--|
| 1 | sí | sí | sí | 0 de 3 |
| 2 | sí | sí | no | 2 de 3 |
| 3 | no | no | no | 0 de 3 |
| 4 | no | no | sin marca | 0 de 1 |
| 5 | sí | sí | sí | 0 de 3 |

Hay 14 marcas: 8 "sí" y 6 "no".
:::anota
$$D_o=\frac{\n{1}{3}\cdot\frac23}{\n{2}{14}}=0.143\qquad D_e=\frac{2\cdot\n{3}{8\cdot6}}{14\cdot13}=0.527$$
1 arriba | marcas de la respuesta 2
2 abajo | todas las marcas
3 arriba | un "sí" con un "no"
:::
:::anota
$$\alpha=1-\frac{0.143}{0.527}=\n{1}{0.729}$$
1 arriba | aceptable solo para algo tentativo
:::

El 2 de $D_e$ está porque la pareja puede salir en los dos órdenes, y el 13 porque la segunda marca se saca de las 13 que quedan.

## Problemas
### Alfa a partir de los desacuerdos
El desacuerdo observado es 0.10 y el que saldría al azar es 0.40. ¿Cuánto vale el alfa?
:::respuesta 0.75
Correcto.
:::
:::si 0.25
Ese es el cociente. Falta restarlo de 1.
:::
:::si 0.9
Ese es el acuerdo observado, sin descontar el azar.
:::
:::pista
$1-0.10/0.40$.
:::
:::solución
$1-0.25=0.75$.
:::
### Desacuerdo al azar
En total hay 20 marcas: 12 "sí" y 8 "no". ¿Cuánto vale $D_e$?
:::respuesta 0.505 0.002
Correcto.
:::
:::si 0.48
Esa cuenta devuelve la primera marca a la bolsa. Aquí la segunda se saca de las 19 que quedan.
:::
:::si 0.253
Falta contar los dos órdenes: "sí" y "no", y "no" y "sí".
:::
:::pista
$2\cdot12\cdot8/(20\cdot19)$.
:::
:::solución
$192/380=0.505$.
:::
### Un código flojo
Con todos los códigos juntos, el alfa es 0.86. El código "corrupción", que es el tema del estudio, tiene 0.41 por separado. ¿Qué se hace?
:::opciones
- Aclarar la regla de ese código, volver a marcarlo e informar el alfa por código :: Correcto. El promedio esconde justo el código que importa.
- Seguir, porque 0.86 pasa de 0.80 :: Ese número lo sostienen los otros códigos.
- Quitar el código :: Se perdería el tema del estudio. Primero se arregla la regla.
:::
:::pista
¿De qué código van a salir las conclusiones?
:::
:::solución
Se leen juntos los casos en que no coincidieron. Suele faltar decir si "todos roban" cuenta como corrupción.
:::

## Cuándo no vale
- **Con un código raro,** el alfa sale bajo aunque casi siempre coincidan, igual que [[kappa]]. Se informan también los conteos.
- **Con pocas respuestas repetidas** varía mucho. Con las cinco del ejemplo no se puede concluir nada.
- **Coincidir no es acertar.** Tres personas formadas igual pueden equivocarse igual.
- **Si las marcas tienen orden,** como leve, regular y grave, hay una versión que castiga menos a las vecinas.

## En R
```r
# Una fila por respuesta: cuántas personas marcaron sí y cuántas no
M <- cbind(si = c(3, 2, 0, 0, 3), no = c(0, 1, 3, 2, 0)); m <- rowSums(M); n <- sum(m); t <- colSums(M)
Do <- sum((m^2 - rowSums(M^2)) / (m - 1)) / n
De <- (n^2 - sum(t^2)) / (n * (n - 1))
c(Do, De, 1 - Do / De)                                                   # 0.143 0.527 0.729
```

## Para el informe
"Tres personas codificaron por separado 200 respuestas elegidas al azar. El alfa de Krippendorff fue 0.84 y, por código, entre 0.71 y 0.95."

## Dónde leerlo
<a href="https://www.asc.upenn.edu/sites/default/files/2021-03/Computing%20Krippendorff%27s%20Alpha-Reliability.pdf" target="_blank" rel="noreferrer">El propio Krippendorff</a>, en inglés, explica la cuenta paso a paso, con faltantes, varias categorías y escalas ordenadas.
