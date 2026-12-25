---
en: Peruvian national learning assessment
simbolos: []
alias: [enla, ece, evaluación censal de estudiantes, evaluación nacional de logros de aprendizaje, nivel satisfactorio, medida promedio, umc, prueba nacional]
preguntas: ["¿Qué significa estar en nivel satisfactorio?", "¿Por qué sube el promedio y no el satisfactorio?"]
respuesta: "Es la prueba del Ministerio de Educación a los estudiantes. Da un puntaje promedio y la parte que llega a cada nivel, que se mueven distinto."
formula: |
  $$P(\text{satisfactorio})=1-\Phi\Bigl(\frac{\n{1}{c}-\n{2}{m}}{\n{3}{s}}\Bigr)$$
  1 arriba | puntaje desde el que es satisfactorio
  2 arriba | medida promedio
  3 abajo | desviación estándar de los puntajes
  lee | la parte de la curva que queda a la derecha del corte.
figura: evaluacion-escolar
confunde:
  - [valores-plausibles, "**\"567 en Lectura y 567 en Matemática es el mismo nivel.\"** Es falso: cada curso tiene su escala y sus cortes. La otra ficha explica cómo se estima el puntaje de un grupo. Aquí, cómo se leen los dos números que se publican."]
---
## La idea
Cada año salen titulares como "solo 3 de cada 10 entienden lo que leen". Vienen de una prueba nacional. Se publican dos números:

- **La medida promedio.** El promedio de los puntajes de un grupo.
- **El porcentaje en cada nivel.** Previo al inicio, en inicio, en proceso y satisfactorio. Los cortes se fijaron una vez, el primer año de cada prueba.

**Satisfactorio** es haber aprendido lo que se espera al terminar el grado. No es "aprobado", y quien está en proceso no deja de saber leer.

**Los dos números se mueven distinto.** El promedio recoge el avance de todos. El porcentaje solo cambia cuando alguien cruza el corte. Un avance grande de los que están más abajo puede no moverlo.

Estos son los resultados nacionales de segundo de secundaria en 2019:

| Curso | Medida promedio | Satisfactorio |
|:--|--:|--:|
| Lectura | 567 | 14.5 % |
| Matemática | 567 | 17.7 % |
| Ciencia y Tecnología | 501 | 9.7 % |

**Lectura y Matemática tienen el mismo promedio y distinto porcentaje.** Se compara un curso consigo mismo a lo largo de los años, no con otro.

## Un ejemplo resuelto
Son datos inventados. Los puntajes siguen una [[normal|curva normal]] con promedio 500 y desviación estándar 100. El corte es 584.
:::anota
$$1-\Phi\Bigl(\frac{\n{1}{584-500}}{100}\Bigr)=1-\Phi(0.84)=\n{2}{20\,\%}$$
1 arriba | distancia del promedio al corte
2 abajo | llega al nivel satisfactorio
:::
Al año siguiente el promedio sube 10 puntos: $1-\Phi(0.74)=23\,\%$. **Diez puntos de promedio fueron 3 puntos de porcentaje.** Si el corte estuviera más lejos, habrían sido menos.

## Problemas
### Porcentaje que pasa el corte
Los puntajes de una región tienen promedio 520 y desviación estándar 80, con forma normal. El corte es 600. ¿Qué porcentaje llega a satisfactorio?
:::respuesta 15.9 0.2
Correcto. El corte está a una desviación estándar.
:::
:::si 84.1
Esos son los que no llegan.
:::
:::si 50
Eso sería si el corte fuera el promedio.
:::
:::pista
$\Phi(1)=0.841$.
:::
:::solución
$$1-\Phi\Bigl(\frac{600-520}{80}\Bigr)=1-0.841=15.9\,\%$$
:::
### Cobertura de la prueba
Se programó evaluar a 2000 estudiantes de una zona, en 50 colegios. Se evaluó a 1300, en 45 colegios. ¿Qué porcentaje de estudiantes se evaluó?
:::respuesta 65
Correcto.
:::
:::si 90
Esa es la cobertura de colegios.
:::
:::si 35
Esos son los que faltaron.
:::
:::pista
1300 de 2000.
:::
:::solución
$$\frac{1300}{2000}=65\,\%$$
En 2009 el ministerio pedía al menos 70 % de estudiantes y 80 % de colegios para publicar una zona. Con 65 %, esta no se publicaba.
:::
### Escuela con mejor porcentaje
En una escuela con 18 alumnos por año, el satisfactorio pasó de 17 % a 33 %. ¿Qué se dice?
:::opciones
- Que son tres alumnos más, y que puede ser azar :: Correcto. De 3 a 6 alumnos. Cada año son niños distintos.
- Que la escuela duplicó su aprendizaje :: El porcentaje se duplicó. Con 18 alumnos, tres bastan para eso.
- Que el director hizo un buen trabajo :: Puede ser, y con un solo año no se sabe.
:::
:::pista
¿Cuántos alumnos son el 17 % de 18?
:::
:::solución
La primera. Conviene juntar varios años.
:::

## Cuándo no vale
- **Comparar cursos, grados o países con los puntajes.** Cada prueba tiene su escala.
- **Comparar años en que la prueba fue distinta.** En 2021 se hizo por internet y solo a quienes tenían conexión: el 48 % de los matriculados. El ministerio avisó que no representaba a todos.
- **Ordenar colegios.** Un colegio con familias de más ingresos sale arriba sin enseñar mejor: [[comparar-centros|comparación entre centros]].
- **Los puntajes no son normales.** La fórmula sirve para entender. El porcentaje publicado se cuenta con los datos.

## En R
```r
sat <- function(m, s, corte) 100 * (1 - pnorm((corte - m) / s))
round(c(sat(500, 100, 584), sat(510, 100, 584), sat(520, 80, 600)), 1)     # 20.0 23.0 15.9
round(18 * c(.17, .33))                                                    # 3 6
```

## Para el informe
:::anota
"En 2019, {1:el 14.5 % de los estudiantes de segundo de secundaria} llegó al nivel satisfactorio en Lectura. {2:La medida promedio fue de 567}. {3:El puntaje no se compara con el de otros cursos}."
1 arriba | grado y parte
2 abajo | el otro número
3 abajo | el aviso
:::

## Dónde leerlo
- <a href="https://umc.minedu.gob.pe/wp-content/uploads/2020/06/Reporte-UGEL-150102-01-San-Juan-de-Miraflores.pdf" target="_blank" rel="noreferrer">Minedu, reporte de una UGEL en 2019</a>, abierto. Qué es la medida promedio, los niveles y las cifras nacionales.
- <a href="https://umc.minedu.gob.pe/wp-content/uploads/2023/02/PPT-WEB-EVA.pdf" target="_blank" rel="noreferrer">Minedu, evaluación virtual de 2021</a>, abierta. A quiénes alcanzó y con quiénes se comparó.
- <a href="https://repositorio.minedu.gob.pe/bitstream/20.500.12799/4041/1/InformeUGEL2009.pdf" target="_blank" rel="noreferrer">Minedu, informe para las UGEL de 2009</a>, abierto. La regla de cobertura.
