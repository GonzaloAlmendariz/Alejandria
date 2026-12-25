---
en: target trial emulation, immortal time bias
alias: [ensayo emulado, emulación de un ensayo, tiempo inmortal, sesgo de tiempo inmortal, hora cero, target trial, target trial emulation, immortal time bias, time zero]
preguntas: ["Los que terminaron el programa desertan menos, ¿es por el programa?", "¿Desde qué día empiezo a contar en una base de registros?"]
respuesta: "Consiste en describir el sorteo que te habría gustado hacer y copiarlo con registros. Obliga a decidir quién entra, a qué grupo y desde qué día."
figura: ensayo-emulado
confunde:
  - [emparejar, "**\"Si ajusto por todas las diferencias, el día en que empiezo a contar no importa.\"** Es falso. Aunque los grupos sean iguales, clasificarlos con algo que pasó después crea una diferencia. Emparejar corrige quiénes son; esto corrige cómo se armó la comparación. Hacen falta los dos."]
  - [sesgo-seleccion, "Allí los grupos ya eran distintos antes. Aquí se vuelven distintos por la regla que usó quien analizó."]
---
## La idea
Un colegio dice que su tutoría evita la deserción: de los alumnos que asistieron cinco meses o más, solo desertó el 10 %. Entre los demás, el 40 %.

Pero para asistir cinco meses hay que **no haber desertado en cinco meses**. Quien se fue en marzo no podía estar en el primer grupo, aunque hubiera empezado la tutoría. A ese tiempo en que la deserción es imposible por la forma de armar los grupos se le llama **tiempo inmortal** (*immortal time*), porque se describió primero en estudios sobre muertes.

La solución es escribir el sorteo que se habría querido hacer, el **ensayo que se quiere imitar** (*target trial*), y copiarlo con los registros:

| Decisión | En un sorteo | Con los registros |
|---|---|---|
| Quién puede entrar | Alumnos matriculados en marzo | Los mismos |
| Qué se compara | Tutoría o nada | Quien empieza en marzo y quien no |
| Desde cuándo se cuenta | El día del sorteo | El día en que se cumplen los requisitos |
| Cómo se asigna | Al azar | Se ajusta por lo que hizo que unos entraran |

La regla central es que tres cosas ocurran **el mismo día**: cumplir los requisitos, quedar en un grupo y empezar a contar. Ese día es la **hora cero** (*time zero*).

## Un ejemplo resuelto
Mil alumnos iguales, 500 con tutoría y 500 sin ella. **La tutoría no sirve de nada:** en cada grupo desertan 100 antes del quinto mes y 40 después. Datos inventados.

| Cómo se arman los grupos | Con tutoría | Sin tutoría |
|---|---|---|
| Por quienes llegaron a cinco meses | 40 de 400: 10 % | 240 de 600: 40 % |
| Por quienes empezaron en marzo | 140 de 500: 28 % | 140 de 500: 28 % |

En la primera fila, los 100 que dejaron la tutoría porque desertaron pasaron al otro grupo. Una tutoría inútil parece bajar la deserción 30 puntos.

## Problemas
### Deserción según quiénes empezaron
Doscientos alumnos empezaron una tutoría. En los primeros meses desertaron 40, y más tarde otros 20. ¿Qué proporción de los que empezaron desertó?
:::respuesta 0.3
Correcto.
:::
:::si 0.125
Son 20 de los 160 que quedaban. Los 40 primeros también empezaron la tutoría.
:::
:::si 0.1
Contaste solo a los que desertaron más tarde.
:::
:::pista
Todos los que desertaron, entre todos los que empezaron.
:::
:::solución
$(40+20)/200=0.3$.
:::
### Hora cero de un programa de empleo
Se quiere saber si un curso de tres meses ayuda a conseguir trabajo. ¿Desde cuándo se cuenta el tiempo de búsqueda?
:::opciones
- Desde el día en que cada uno se inscribió o pudo inscribirse, en los dos grupos :: Correcto. Ese día los dos cumplen los requisitos y todavía no se sabe quién terminará.
- Desde el fin del curso para unos y desde la inscripción para otros :: Los del curso tendrían tres meses de búsqueda sin contar.
- Desde el fin del curso, solo con quienes lo terminaron :: Quien consiguió trabajo en el segundo mes dejó el curso, y quedaría fuera justo por tener éxito.
:::
:::pista
¿Qué día se parecen los dos grupos?
:::
:::solución
La primera. Para quienes no se inscribieron se elige una fecha comparable, por ejemplo el día en que preguntaron por el curso.
:::
### Clientes antiguos de un crédito
Se comparan quienes hoy tienen un crédito hace dos años o más con quienes no tienen. ¿Qué falta en el primer grupo?
:::opciones
- Los que tomaron el crédito y dejaron de pagar antes de los dos años :: Correcto. Quedan los que les fue bien, y el crédito parece mejor de lo que es.
- Los que nunca pidieron un crédito :: Esos están en el segundo grupo.
- Nadie, si la base está completa :: La base puede estar completa y la regla dejar gente fuera.
:::
:::pista
¿Qué tuvo que pasar para llegar a dos años?
:::
:::solución
La primera. Se cuenta desde que cada uno recibió el crédito, con todos los que lo recibieron.
:::

## Cuándo no vale
- **No reemplaza al sorteo.** Quita el error de cómo se armaron los grupos. Si quienes entraron eran más motivados, la comparación sigue mal: ve [[no-medido|sensibilidad a un factor no medido]].
- **Contar desde el inicio mide el efecto de empezar,** no el de completar. Para el segundo hacen falta métodos que corrigen el abandono.
- **A veces no se sabe a qué grupo pertenece alguien en la hora cero.** Si la regla es "empezar en los tres primeros meses", el primer día todos podrían cumplirla. Hay técnicas que cuentan a cada persona en los dos grupos hasta que se define.

## Para el informe
:::anota
"Se compararon {1:todos los que empezaron la tutoría en marzo}, la hayan terminado o no, con alumnos matriculados el mismo mes que no la empezaron. {2:Los dos grupos se siguieron desde el mismo día}."
1 arriba | nadie sale por lo que pasó después
2 abajo | la hora cero
:::

## Dónde leerlo
- Hernán y otros, 2016, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5124536" target="_blank" rel="noreferrer">Specifying a target trial prevents immortal time bias</a>, en inglés. Muestra cuatro maneras de equivocarse en la hora cero y cómo evitarlas.
