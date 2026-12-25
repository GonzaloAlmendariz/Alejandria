---
en: NEET rate, not in employment, education or training
simbolos: []
alias: [ninis, nini, jóvenes que no estudian ni trabajan, NEET, NEET rate, desempleo juvenil]
preguntas: ["¿Cuántos jóvenes no estudian ni trabajan?", "¿En qué se diferencia del desempleo juvenil?"]
respuesta: "Es la parte de los jóvenes de 15 a 24 años que no estudia, no se capacita y no trabaja. Incluye a quienes buscan empleo y a quienes no."
formula: |
  $$t=\frac{J-(\n{1}{E}+\n{2}{T}-\n{3}{B})}{J}$$
  1 arriba | estudian o se capacitan
  2 abajo | trabajan
  3 arriba | hacen las dos cosas
  lee | a todos los jóvenes se les quitan los que estudian o trabajan, sin contar dos veces a quien hace ambas.
figura: sin-estudio-empleo
confunde:
  - [empleo, "**\"Un joven que no estudia ni trabaja está desempleado.\"** Es falso muchas veces: el desempleo exige estar buscando. En la otra ficha se divide entre quienes trabajan o buscan. Aquí, entre todos los jóvenes."]
---
## La idea
El desempleo juvenil mira solo a quienes trabajan o buscan trabajo. Una joven que cuida a su hermano y ya dejó el colegio no aparece ahí. En este indicador sí.

| | Estudia | No estudia |
|:--|:--|:--|
| **Trabaja** | Fuera del indicador | Fuera del indicador |
| **Busca trabajo** | Fuera del indicador | **Dentro** |
| **Ni trabaja ni busca** | Fuera del indicador | **Dentro** |

**Dentro hay dos grupos muy distintos.** Quien busca necesita un empleo. Quien no busca puede estar cuidando, enfermo, con una discapacidad o sin esperanza de encontrar. La OIT calcula que en 2025 había 262 millones en el mundo, uno de cada cuatro jóvenes. Por cada uno que buscaba había unos tres que no.

**Tres cuidados:**

- **Quien estudia y trabaja se cuenta una vez.** Es el error de cuenta más común.
- **Estudiar incluye capacitarse** en un curso para un oficio. Aprender en casa no cuenta.
- **El trabajo sin pago en la chacra propia** no cuenta como empleo en la norma nueva de la OIT, y en la anterior podía contar. No se comparan dos series con normas distintas.

## Un ejemplo resuelto
Son datos inventados. De 1000 jóvenes, 480 estudian, 420 trabajan y 90 hacen las dos cosas.
:::anota
$$\frac{1000-(480+420-\n{1}{90})}{1000}=\n{2}{19\,\%}$$
1 abajo | si no se restan, salen dos veces
2 arriba | 190 jóvenes
:::
De esos 190, 45 buscan trabajo. **Tres de cada cuatro no buscan.** Una feria de empleo no les sirve de mucho. Al preguntar por qué, 95 cuidan a alguien.

## Problemas
### Porcentaje del indicador
De 500 jóvenes, 230 estudian, 200 trabajan y 40 hacen las dos cosas. ¿Qué porcentaje no estudia ni trabaja?
:::respuesta 22
Correcto. Son 110.
:::
:::si 14
Restaste dos veces a los 40 que hacen ambas.
:::
:::si 78
Ese es el porcentaje que estudia o trabaja.
:::
:::pista
Estudian o trabajan $230+200-40$.
:::
:::solución
$$\frac{500-390}{500}=22\,\%$$
:::
### Los que no buscan
De 200 jóvenes que no estudian ni trabajan, 50 buscan empleo. ¿Qué porcentaje no busca?
:::respuesta 75
Correcto.
:::
:::si 25
Ese es el que busca.
:::
:::si 3
Es cuántos no buscan por cada uno que busca. Se pide el porcentaje.
:::
:::pista
150 de 200.
:::
:::solución
$$\frac{200-50}{200}=75\,\%$$
:::
### Un curso de computación
Un municipio quiere bajar este indicador con un curso de computación por las tardes. En su encuesta, la mitad del grupo cuida a niños pequeños. ¿Qué conviene?
:::opciones
- Ofrecer cuidado para los niños junto con el curso :: Correcto. Sin eso, la mitad del grupo no puede ir.
- Más vacantes en el curso :: Las vacantes no son lo que les falta.
- Una campaña para que quieran estudiar :: Supone que no quieren. Los datos dicen que no pueden.
:::
:::pista
¿Qué les impide ir?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La encuesta se hace en vacaciones.** Muchos estudiantes contestan que no están estudiando. Se pregunta si están matriculados o si seguirán.
- **Se mira solo el total.** Entre mujeres suele ser mucho más alto. Junto, tapa a los dos grupos.
- **Se usa la palabra "nini" en el informe.** Suena a que no hacen nada, y muchas cuidan un hogar todo el día.
- **Baja y se celebra.** Puede bajar porque dejaron los estudios por un trabajo malo.

## En R
```r
sin <- function(J, E, T, B) 100 * (J - (E + T - B)) / J
c(sin(1000, 480, 420, 90), sin(500, 230, 200, 40))       # 19 22
c(desempleo = 100 * 80 / (420 + 80), no_buscan = 100 * 150 / 200)   # 16 75
# Los 80 que buscan son los 45 de arriba y 35 que estudian
```

## Para el informe
:::anota
"El {1:19 % de los jóvenes de 15 a 24 años} no estudia, no se capacita y no trabaja. {2:Tres de cada cuatro no buscan empleo}. {3:La mitad cuida a alguien}."
1 arriba | sobre todos los jóvenes
2 abajo | por eso no salen en el desempleo
3 abajo | el dato para decidir
:::

## Dónde leerlo
- <a href="https://worldbank.github.io/sdg-metadata/metadata/en/8-6-1" target="_blank" rel="noreferrer">Ficha del indicador 8.6.1</a>, abierta y en inglés. La fórmula y qué cuenta como estudio y como empleo.
- <a href="https://www.ilo.org/resource/article/measuring-what-matters-neet-vs-youth-unemployment" target="_blank" rel="noreferrer">OIT, este indicador frente al desempleo juvenil</a>, abierto y en inglés. Las cifras de 2025.
