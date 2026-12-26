---
en: l-diversity, homogeneity attack
simbolos: []
alias: [l-diversidad, l-diversity, ataque de homogeneidad, revelación de un atributo, attribute disclosure, grupo con la misma respuesta]
preguntas: ["¿Se puede saber qué contestó alguien sin reconocer su fila?", "¿Alcanza con que haya cinco personas iguales?"]
respuesta: "Si todos los de un grupo contestaron lo mismo, se sabe qué contestó cada uno. Hay que mirar también que las respuestas sean variadas."
confunde:
  - [anonimizar, "El k-anonimato cuenta cuántas personas se parecen. Esto mira qué contestaron esas personas."]
  - [falacia-ecologica, "Allí es un error pasar del grupo a la persona. Si el 100 % del grupo contestó igual, deja de serlo."]
---
## La idea
Una base cumple con tener al menos cinco personas en cada combinación de sexo, edad y distrito. Parece segura. Pero si las cinco de un grupo dijeron que tienen una deuda, **quien conozca a cualquiera de ellas ya sabe que debe.** No hizo falta hallar su fila.

La medida es cuántas respuestas distintas hay en cada grupo, para cada dato delicado. Se pide un mínimo de 2 o 3, y que ninguna concentre casi todo:
:::anota
$$\frac{\n{1}{\text{respuesta más común del grupo}}}{\n{2}{\text{personas del grupo}}}$$
1 arriba | cuántas la dieron
2 abajo | cuántas son
:::
Si da cerca de 1, el grupo revela. Conviene compararlo con toda la base: si en general 20 % debe y en un grupo es 90 %, se aprende mucho.

**Con preguntas de sí o no** solo puede haber dos respuestas. Un grupo donde nadie dijo que sí casi nunca es un problema: el que preocupa es aquel donde todos lo dijeron.

## Un ejemplo resuelto
Base inventada. En general, 25 % declara una deuda atrasada.

| Grupo | Personas | Con deuda | Parte |
|:--|--:|--:|--:|
| Mujer, 30 a 39, distrito A | 8 | 2 | 25 % |
| Hombre, 30 a 39, distrito A | 6 | 1 | 17 % |
| Mujer, 60 o más, distrito A | 9 | 1 | 11 % |
| **Mujer, 60 o más, distrito B** | 5 | 5 | **100 %** |

Los cuatro tienen cinco o más personas. El último revela a todas.

**El arreglo** es juntar los distritos A y B para las mujeres de 60 o más. Quedan 14 personas, 6 con deuda:
:::anota
$$\frac{\n{1}{6}}{\n{2}{14}}=43\,\%$$
1 arriba | con deuda
2 abajo | en el grupo nuevo
:::
Sigue siendo más que en el resto de la base, pero ya no se puede afirmar nada de una vecina.

## Problemas
### Seguridad de quien adivina
En un grupo de 12 personas, 9 contestaron que sí. Alguien sabe que su vecina está en ese grupo y apuesta a que contestó que sí. ¿Con qué probabilidad acierta?
:::respuesta 75 0.01 %
Correcto.
:::
:::si 8.33
Es la probabilidad de hallar su fila. No la necesita para adivinar la respuesta.
:::
:::pista
Los que dijeron que sí entre todos.
:::
:::solución
$9/12=0.75$.
:::
### Respuestas distintas
En un grupo, 4 personas tienen ingreso bajo, 1 tiene ingreso medio y ninguna tiene ingreso alto. ¿Cuántos valores distintos hay en ese grupo?
:::respuesta 2 0.001
Correcto. Cumple con dos, pero casi todas están en uno.
:::
:::si 3
Esas son las opciones de la pregunta. En el grupo solo aparecen dos.
:::
:::pista
Cuenta solo las que aparecen.
:::
:::solución
Bajo y medio. Quien apueste a "bajo" acierta 80 % de las veces.
:::
### Una aldea
En una aldea participaron las 9 familias. Todas dijeron que venden su cosecha sin factura. El informe quiere decir que es la práctica general. ¿Qué conviene?
:::opciones
- Decirlo de la provincia, sin nombrar la aldea :: Correcto. Con el nombre se señala a las nueve familias.
- Nombrarla, porque no se dan nombres de personas :: Son todas las familias del lugar. No hace falta un nombre.
- Quitar el hallazgo del informe :: Es un resultado útil. Basta con contarlo en un nivel más amplio.
:::
:::pista
¿Qué sabría un inspector después de leerlo?
:::
:::solución
La misma idea vale para una empresa, una escuela o un área de trabajo donde todos contestan igual.
:::

## Cuándo no vale
- **El dato no es delicado.** Que todos en un grupo tengan televisor no daña a nadie.
- **El patrón es el hallazgo.** A veces hay que publicar que en un grupo casi todos sufren algo. Se elige un grupo grande y se piensa en las consecuencias.
- **Quien mira tiene otra pista.** Con ella puede descartar respuestas y quedarse con una.

## En R
```r
grupo <- rep(c("M30A", "H30A", "M60A", "M60B"), c(8, 6, 9, 5))
debe <- c(rep(1:0, c(2, 6)), rep(1:0, c(1, 5)), rep(1:0, c(1, 8)), rep(1, 5))
tapply(debe, grupo, function(x) length(unique(x)))   # M60B tiene una sola respuesta
round(tapply(debe, grupo, mean), 2)                  # 0.17, 0.25, 0.11 y 1
round(mean(debe[grupo %in% c("M60A", "M60B")]), 2)   # 0.43 al juntar
```

## Para el informe
"Además de exigir cinco personas por grupo, se revisó que en ninguno más de 80 % diera la misma respuesta en las preguntas delicadas. Dos grupos se juntaron por ese motivo."

## Dónde leerlo
Machanavajjhala y otros, <a href="https://www.cs.rochester.edu/~muthuv/ldiversity-TKDD.pdf" target="_blank" rel="noreferrer">l-Diversity: Privacy Beyond k-Anonymity</a>, muestra este ataque y otro que usa lo que ya se sabe de la persona. En inglés.
