---
en: what works, tutoring
simbolos: ["d", "Φ"]
alias: [tutorías, reforzamiento escolar, clases particulares, tutoring, recuperar aprendizajes]
preguntas: ["¿Sirven las tutorías?", "¿Cuánto avanza un alumno con un tutor?"]
respuesta: "Sí, y bastante. Al juntar experimentos, un alumno del medio con tutor quedó mejor que 64 de cada 100 sin tutor. Rinde más dentro del horario escolar."
formula: |
  $$\text{lugar}=\n{1}{\Phi}(\n{2}{d})$$
  1 abajo | parte de la campana que queda detrás
  2 arriba | efecto, en desviaciones estándar
  lee | el lugar del alumno del medio es la parte de la curva normal que queda por debajo del efecto.
figura: politica-tutoria
confunde:
  - [duracion-efecto, "Dice cuánto queda del efecto con los años. La cifra de las tutorías es la del final del programa."]
---
## La idea
Una persona se sienta varias veces por semana con uno, dos o tres alumnos. Es caro y se sabe que funciona. Una revisión juntó experimentos con sorteo, desde inicial hasta fin de secundaria, y obtuvo un efecto promedio de **0.37 desviaciones estándar.**

Para entender ese número se piensa en el alumno del medio, el que supera a 50 de cada 100. Con tutor pasa a superar a **64 de cada 100** alumnos sin tutor.

**No todas rinden igual:**

- Rinden más con docentes o personal preparado que con voluntarios o padres.
- Rinden más en los primeros grados.
- Rinden más dentro del horario escolar que después de clases.

$d$ es el efecto y $\Phi$ dice qué parte de una curva normal queda por debajo.

## Un ejemplo resuelto
Con el promedio de la revisión:
:::anota
$$\Phi(\n{1}{0.37})=\n{2}{0.64}$$
1 arriba | el efecto promedio
2 arriba | supera a 64 de cada 100
:::
Una red de colegios quiere tutorías con voluntarios después de clases. **No debería prometer 0.37.** Sus dos diferencias, voluntarios y fuera de horario, van hacia abajo. Con un efecto supuesto de 0.15, el alumno del medio superaría a 56 de cada 100.

Y falta el costo: un tutor para tres alumnos cuesta casi lo mismo que uno para uno, y atiende al triple.

## Problemas
### Costo por alumno
Un tutor gana 1800 soles al mes y atiende 6 grupos de 3 alumnos. ¿Cuántos soles al mes cuesta cada alumno?
:::respuesta 100
Correcto.
:::
:::si 300
Es el costo por grupo. Cada grupo tiene tres alumnos.
:::
:::pista
¿Cuántos alumnos atiende en total?
:::
:::solución
$1800/(6\cdot3)=100$.
:::
### Del efecto a los puntos
En una prueba la desviación estándar es de 80 puntos. ¿Cuántos puntos es un efecto de 0.37?
:::respuesta 29.6
Correcto.
:::
:::si 37
Leíste el efecto como puntos. Está en desviaciones.
:::
:::pista
El efecto, por la desviación.
:::
:::solución
$0.37\cdot80=29.6$.
:::
### Un piloto pequeño
Un piloto con 40 alumnos dio 0.80. La revisión da 0.37. ¿Qué se espera al llevarlo a 200 colegios?
:::opciones
- Algo más cercano a 0.37, o menos :: Correcto. Un piloto chico varía mucho y tiene a los mejores tutores.
- 0.80, porque es el dato propio :: El dato propio cuenta, pero con 40 alumnos es muy ruidoso.
- Cero :: Nada indica que deje de servir.
:::
:::pista
¿Quién enseña en un piloto y quién en 200 colegios?
:::
:::solución
La primera. Conviene mezclar los dos datos y vigilar cuántas sesiones se dan de verdad.
:::

## Cuándo no vale
- **Si las sesiones no se dan.** El efecto es de programas donde el tutor llegó.
- **Casi todos los estudios son de países ricos.** En una escuela rural el tutor puede ser difícil de conseguir.
- **Comparar 0.37 con otra prueba.** El tamaño depende de qué tan pegada está la prueba a lo que se enseñó.

## Para el informe
:::anota
"Las tutorías subieron el aprendizaje {1:0.37 desviaciones en promedio, en experimentos de otros países}. {2:Aquí se supone 0.15}, por usar voluntarios fuera de horario."
1 arriba | la cifra y de dónde viene
2 abajo | el ajuste, a la vista
:::

## Dónde leerlo
- Nickow, Oreopoulos y Quan (2020), <a href="https://www.nber.org/papers/w27476" target="_blank" rel="noreferrer">The Impressive Effects of Tutoring</a>, en inglés. Se leyó el resumen.
