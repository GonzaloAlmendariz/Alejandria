---
en: contrasting groups method
simbolos: []
alias: [grupos de contraste, método de los grupos contrastados, contrasting groups, corte con docentes, corte a partir de alumnos]
preguntas: ["Los docentes saben quién está listo. ¿Puedo usar eso para fijar el corte?", "¿Qué pasa si aprobar mal es peor que reprobar mal?"]
respuesta: "Los docentes dicen qué alumnos están listos, sin ver sus puntajes. El corte se pone donde la mitad de quienes tienen ese puntaje está lista."
confunde:
  - [corte-jueces, "Allí se juzgan las preguntas, pensando en un alumno imaginario. Aquí se juzga a alumnos reales."]
  - [punto-corte, "Es la misma cuenta: el corte depende de cuánto cuesta cada error."]
---
## La idea
Quien enseña conoce a sus alumnos. Se le pide que diga quién está listo para el curso siguiente y quién no, **antes de ver los puntajes.** Después se cruza con la prueba.

En los puntajes bajos casi nadie está listo; en los altos, casi todos. En algún punto hay mitad y mitad. Ahí va el corte.

**Los dos errores no siempre pesan igual.** Si aprobar a quien no sabe hace el doble de daño que reprobar a quien sí sabe, no basta con que la mitad esté lista:
:::anota
$$\text{parte lista en el corte}=\frac{\n{1}{\text{daño de aprobar mal}}}{\text{daño de aprobar mal}+\n{2}{\text{daño de reprobar mal}}}$$
1 arriba | por ejemplo, 2
2 abajo | por ejemplo, 1
:::
Con daño doble, dos de cada tres.

## Un ejemplo resuelto
Datos inventados: 190 alumnos clasificados por sus docentes.

| Puntaje | Alumnos | Listos | Parte lista |
|:--|--:|--:|--:|
| 20 a 22 | 40 | 10 | 25 % |
| 23 a 25 | 45 | 18 | 40 % |
| 26 a 28 | 55 | 33 | 60 % |
| 29 a 31 | 50 | 40 | 80 % |

El 50 % queda entre el grupo de 23 a 25, cuyo centro es 24, y el de 26 a 28, cuyo centro es 27:
:::anota
$$24+\n{1}{3}\cdot\frac{\n{2}{50-40}}{60-40}=25.5$$
1 arriba | puntos entre los dos centros
2 arriba | lo que falta para la mitad
:::

**Si aprobar mal hace el doble de daño,** se busca 66.7 %: $27+3\cdot6.7/20=28$. El corte sube dos puntos y medio.

## Problemas
### Puntaje del corte
Entre quienes sacan 40, el 35 % está listo. Entre quienes sacan 50, el 60 %. ¿En qué puntaje está lista la mitad, si sube parejo?
:::respuesta 46 0.05 puntos
Correcto.
:::
:::si 45
Ese es el centro entre los dos puntajes. El 50 % está más cerca de 60 que de 35.
:::
:::pista
Hay que recorrer 15 de los 25 puntos que separan los porcentajes.
:::
:::solución
$40+10\cdot15/25=46$.
:::
### Daño triple
En un examen para manejar buses, aprobar a quien no sabe se considera tres veces peor que reprobar a quien sabe. ¿Qué porcentaje de personas listas debe haber en el corte?
:::respuesta 75 0.1 %
Correcto.
:::
:::si 66.7
Eso corresponde a un daño doble.
:::
:::pista
$3/(3+1)$.
:::
:::solución
$3/4=75$ %. En el corte, por cada persona no lista que aprueba hay tres listas, y los dos daños se igualan.
:::
### Orden del trabajo
¿Qué hay que evitar al pedir la clasificación a los docentes?
:::opciones
- Que vean los puntajes antes de clasificar :: Correcto. Copiarían la prueba, y el corte solo se confirmaría a sí mismo.
- Que conozcan a los alumnos :: Es justo lo que hace falta.
- Que haya alumnos de todos los niveles :: Hacen falta de todos para ver cómo cambia la parte lista.
:::
:::pista
Las dos fuentes deben ser independientes.
:::
:::solución
El método compara dos miradas. Si una copia a la otra, no hay nada que comparar.
:::

## Cuándo no vale
- **Docentes con distinta exigencia** ponen el límite en lugares distintos. Se acuerda antes, por escrito, qué quiere decir "listo".
- **Con pocos alumnos por puntaje** los porcentajes saltan. Se agrupan puntajes o se ajusta una curva. Una guía pide al menos cien alumnos en cada nivel.
- **Si la prueba mide otra cosa** que lo que mira el docente, la parte lista casi no sube con el puntaje y no hay un corte claro.

## En R
```r
x <- c(21, 24, 27, 30); listos <- c(10, 18, 33, 40); de <- c(40, 45, 55, 50)
approx(listos / de, x, xout = c(.5, 2/3))$y             # 25.5 y 28
b <- coef(glm(cbind(listos, de - listos) ~ x, binomial))
unname(-b[1] / b[2])                                    # 25.3 con una curva logística
```

## Para el informe
"El corte es 26 puntos. En ese puntaje, la mitad de los alumnos había sido considerada lista por su docente, que no conocía el resultado de la prueba."

## Dónde leerlo
El <a href="https://www.ets.org/Media/Research/pdf/Cut_Scores_Primer.pdf" target="_blank" rel="noreferrer">manual del ETS sobre cortes</a> desarrolla este método con sus tablas, incluido el caso en que un error es peor que el otro. En inglés.
