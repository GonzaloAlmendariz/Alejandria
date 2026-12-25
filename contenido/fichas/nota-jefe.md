---
en: idiosyncratic rater effects, rater leniency
simbolos: ["x", "m", "s"]
alias: [evaluación de desempeño, performance appraisal, jefe estricto, jefe generoso, sesgo del evaluador, rater effects, calibración de notas]
preguntas: ["¿Cómo comparo las notas que ponen distintos jefes?", "¿Qué mide de verdad una evaluación de desempeño?"]
respuesta: "Un jefe pone 17 a casi todos y otro, 13. Para comparar, a cada nota se le resta el promedio de su jefe y se divide entre su dispersión."
formula: |
  $$z=\frac{\n{1}{x}-\n{2}{m}}{\n{3}{s}}$$
  1 arriba | nota de la persona
  2 arriba | promedio que pone ese jefe
  3 abajo | cuánto varían sus notas
  lee | la zeta es la nota menos el promedio del jefe, entre la desviación de sus notas.
figura: nota-jefe
confunde:
  - [evaluador-azar, "Aprovecha que unos evaluadores son más duros para medir un efecto. Aquí esa dureza estorba y se quita."]
  - [puntajes, "Usa la misma cuenta para comparar pruebas distintas. Aquí cada jefe es una prueba distinta."]
---
## La idea
Las notas de desempeño deciden bonos y despidos. **Dicen tanto del jefe como del trabajador.**

Un estudio con más de 4000 gerentes, calificados cada uno por siete personas, separó de dónde venían las diferencias. La forma de calificar de cada evaluador explicaba 62 % en un grupo y 53 % en otro. El desempeño de la persona, 21 y 25 %.

$x$ es la nota, $m$ el promedio que suele poner ese jefe y $s$, cuánto varían sus notas. El resultado dice si la persona está arriba o abajo **entre las de su mismo jefe.**

## Un ejemplo resuelto
Datos inventados. Ana tiene 17 con un jefe que promedia 17. Beto tiene 16 con una jefa que promedia 13, con desviación 2:
:::anota
$$\frac{\n{1}{16}-\n{2}{13}}{\n{3}{2}}=1.5$$
1 arriba | la nota de Beto
2 arriba | lo que suele poner su jefa
3 abajo | dispersión de sus notas
:::
Ana está justo en el promedio de su equipo. Beto, una desviación y media arriba. Con la nota sola, el bono era para Ana.

## Problemas
### Nota de un equipo exigente
Una persona tiene 15. Su jefe promedia 12, con desviación 2. ¿Cuántas desviaciones está por encima?
:::respuesta 1.5
Correcto.
:::
:::si 3
Son puntos. Falta dividir entre la desviación.
:::
:::si 7.5
Dividiste la nota sin restar el promedio.
:::
:::pista
Tres puntos, de dos en dos.
:::
:::solución
$(15-12)/2=1.5$.
:::
### Nota en una escala común
Se quiere pasar todas las notas a una escala con promedio 15 y desviación 2. ¿Qué nota le toca a quien está 1.5 desviaciones arriba?
:::respuesta 18
Correcto.
:::
:::si 16.5
Sumaste 1.5 puntos. Cada desviación vale 2.
:::
:::pista
Cada desviación son dos puntos.
:::
:::solución
$15+1.5\cdot2=18$.
:::
### Equipos distintos
Una jefa pone notas bajas. Al ajustar, su equipo queda igual que los demás. ¿Es justo?
:::opciones
- Depende: quizá su equipo de verdad rinde menos :: Correcto. El ajuste supone que todos los equipos son iguales en promedio.
- Sí, el ajuste siempre es justo :: Borra también las diferencias reales entre equipos.
- No, las notas nunca se ajustan :: Sin ajuste se premia a quien tiene un jefe generoso.
:::
:::pista
¿Qué supone el ajuste sobre los equipos?
:::
:::solución
La primera. Ayuda que algunas personas sean calificadas por dos jefes.
:::

## Cuándo no vale
- **Equipos de tres o cuatro personas.** El promedio y la desviación de tan pocas notas no son fiables.
- **Si todos reciben 18,** no hay dispersión que usar. El problema es la escala.
- **No corrige los favoritos.** Un jefe injusto dentro de su equipo sigue siéndolo.

## Para el informe
:::anota
"Las notas se compararon {1:dentro del equipo de cada jefe}, porque {2:sus promedios iban de 13 a 17}."
1 arriba | qué se hizo
2 abajo | por qué
:::

## Dónde leerlo
- Scullen, Mount y Goff (2000), <a href="https://academicnewsletter.sufe.edu.cn/info/372766" target="_blank" rel="noreferrer">estructura de las notas de desempeño</a>, en inglés. El estudio de los gerentes. Se leyó el resumen. Un análisis posterior, con otros datos, atribuye al evaluador <a href="https://research-portal.uea.ac.uk/en/publications/uncertainty-about-rater-variance-and-small-dimension-effects-impa/" target="_blank" rel="noreferrer">más de 49 %</a>.
