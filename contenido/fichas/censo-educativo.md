---
en: Peruvian school census
simbolos: []
alias: [censo educativo, censo escolar, escale, siagie, código modular, código de local, matrícula escolar, padrón de colegios]
preguntas: ["¿Cuántos colegios hay en un distrito?", "¿Por qué la matrícula sale mayor que la cantidad de niños?"]
respuesta: "Es el registro anual que cada colegio llena con su matrícula, docentes y local. Cuenta servicios educativos, y un mismo local puede tener varios."
formula: |
  $$\text{tasa}=\frac{\n{1}{\text{matrícula}}}{\n{2}{\text{población de esa edad}}}$$
  1 arriba | la informa el colegio, donde estudia
  2 abajo | la estima el INEI, donde vive
  lee | arriba y abajo vienen de dos fuentes, y pueden no cuadrar.
figura: censo-educativo
confunde:
  - [asistencia-escolar, "**\"Un distrito con 105 % de matrícula cuenta mal.\"** Es falso: van niños de otros distritos. La otra ficha usa una encuesta, donde el niño y su edad salen de la misma casa. Aquí la matrícula viene del colegio y la población, de una proyección."]
---
## La idea
Cada año, el director de cada colegio informa al Ministerio de Educación cuántos alumnos, docentes y aulas tiene. Los datos se bajan gratis de la página ESCALE. Es la mejor lista de colegios del país, y sirve de marco para casi cualquier muestra.

En 2022 había 9 421 114 estudiantes en todos los niveles: 74 % en instituciones públicas y 26 % en privadas. Y 585 655 docentes.

**La trampa está en qué es "un colegio".** Hay dos códigos:

- **Código modular:** uno por cada nivel. El inicial, la primaria y la secundaria del mismo colegio son tres códigos.
- **Código de local:** uno por edificio.

Si cuentas filas, cuentas niveles. Si vas a visitar edificios, necesitas el otro código.

**Dos fuentes de matrícula.** El censo se llena una vez al año. El SIAGIE es el sistema donde el colegio registra a cada alumno durante el año. Las dos cifras se acercan, y no son iguales.

**Tasas por distrito.** El colegio informa a quienes *estudian* ahí. La población cuenta a quienes *viven* ahí. En un distrito con colegios grandes, la tasa pasa de 100 %.

## Un ejemplo resuelto
Son datos inventados. Un distrito tiene 2000 niños de 6 a 11 años. En sus primarias hay 2100 matriculados.
:::anota
$$\frac{\n{1}{2100}}{\n{2}{2000}}=105\,\%$$
1 arriba | 300 vienen de otros distritos
2 abajo | 200 de ellos no están en ninguno de esos colegios
:::
**De los 2000 niños que viven ahí, 1800 estudian en el distrito.** Los otros 200 pueden estudiar en otro lado o no estudiar. La tasa de 105 % no permite saberlo. Una encuesta de hogares, sí.

## Problemas
### Edificios que visitar
La lista de un distrito tiene 120 códigos modulares. En 30 edificios funcionan los tres niveles, con un código cada uno. Los demás códigos están solos en su edificio. ¿Cuántos edificios hay?
:::respuesta 60
Correcto. Son 30 con tres niveles y 30 con uno.
:::
:::si 120
Esos son los códigos modulares, uno por nivel.
:::
:::si 40
Dividiste todo entre 3, y no todos los edificios tienen tres niveles.
:::
:::pista
Los 30 edificios usan 90 códigos.
:::
:::solución
$$30+(120-90)=60$$
:::
### Alumnos por docente
Una provincia tiene 4800 alumnos y 300 docentes. ¿Cuántos alumnos hay por docente?
:::respuesta 16
Correcto.
:::
:::si 0.06
Dividiste al revés: esos son docentes por alumno.
:::
:::si 4500
Restaste. Se pide un cociente.
:::
:::pista
4800 entre 300.
:::
:::solución
$$\frac{4800}{300}=16$$
No es el tamaño del aula: hay docentes que no tienen una sección a cargo y otros que tienen varias.
:::
### Sorteo de colegios
Se quiere elegir 20 colegios de una región. Se bajan los códigos modulares y se sortean 20 filas. ¿Qué puede salir mal?
:::opciones
- Que un colegio con tres niveles tenga el triple de probabilidad de salir :: Correcto. Está tres veces en la lista. O se sortea por local, o se sortea un nivel a la vez.
- Que salgan colegios cerrados :: Puede pasar y se revisa, pero la lista trae el estado de cada uno.
- Nada: todas las filas tienen la misma probabilidad :: Las filas sí. Los colegios, no.
:::
:::pista
¿Cuántas veces está cada edificio?
:::
:::solución
La primera. Es un problema del [[marco|marco]], y también se corrige con pesos.
:::

## Cuándo no vale
- **Para saber quién no va al colegio.** Solo están los matriculados. Se usa una encuesta.
- **Para la asistencia.** Estar matriculado no es ir.
- **Sin revisar los colegios que no informaron.** Un cero puede ser un vacío: [[codigos-especiales|códigos especiales]].
- **Las cifras de esta ficha son de 2022.** Cada año sale una base nueva.

## En R
```r
lista <- data.frame(modular = 1:120, local = c(rep(1:30, each = 3), 31:60))
c(filas = nrow(lista), edificios = length(unique(lista$local)))        # 120 60
100 * 2100 / 2000                                                     # 105
round(9421114 / 585655, 1)                                            # 16.1
```

## Para el informe
:::anota
"Fuente: {1:Ministerio de Educación, Censo Educativo 2022}. {2:Se contaron locales, no niveles}. {3:La matrícula es la de los colegios del distrito, vivan o no ahí los alumnos}."
1 arriba | fuente y año
2 abajo | qué es una unidad
3 abajo | cómo se lee la tasa
:::

## Dónde leerlo
- <a href="https://escale.minedu.gob.pe/documents/inicio/Bases%20de%20datos/A.%20Censo%20Educativo/2022/Presentaciones/PPT_Censo_Educativo_2022_final.pdf" target="_blank" rel="noreferrer">Minedu, resultados del Censo Educativo 2022</a>, abierto. Matrícula, docentes y relación con el SIAGIE.
- <a href="https://escale.minedu.gob.pe/documents/inicio/Guias%20e%20instructivos%20Censo%20Escolar/FAQ-Censo-Escolar_2015.pdf" target="_blank" rel="noreferrer">Minedu, preguntas frecuentes de 2015</a>, abierto. Quién lo llena y los dos códigos.
