---
en: workload-based staffing, WISN
simbolos: ["H", "h", "a"]
alias: [carga de trabajo, dotación de personal, cuánto personal hace falta, dimensionamiento de personal, WISN, tiempo estándar, horas disponibles, staffing need, workload]
preguntas: ["¿Cuánto personal necesita este servicio?", "¿Cómo demuestro que falta gente?", "¿Cuántas horas al año trabaja una persona de verdad?"]
respuesta: "Se suman las horas que pide el trabajo de un año y se dividen entre las horas que una persona está disponible, quitando vacaciones, feriados y tareas de apoyo."
formula: |
  $$\text{personas}=\frac{\n{1}{H}}{\n{2}{h}\,(1-\n{3}{a})}$$
  1 arriba | horas de atención en el año
  2 abajo | horas de una persona en el año
  3 abajo | lo que se va en otras tareas
  lee | las horas de atención, entre las horas de una persona por la parte que le queda para atender.
figura: carga-trabajo
confunde:
  - [presupuesto, "Allí se calcula el equipo de una encuesta, que termina. Aquí, el de un servicio que atiende todo el año."]
  - [colas, "**\"Con el personal que sale de esta cuenta no habrá cola.\"** Es falso. La cuenta da justo lo necesario para hacer el trabajo. Para que la espera sea corta hace falta algo más."]
---
## La idea
Una red de salud pide 30 enfermeras más. La respuesta no puede ser "cuántas hay por habitante", porque dos centros con la misma población pueden tener trabajos muy distintos. Se parte del **trabajo que hay que hacer**. La Organización Mundial de la Salud tiene un método así, el WISN.

- $H$: **Las horas de atención en un año:** cuántas de cada tipo, por lo que dura cada una.
- $h$: **Las horas que una persona está disponible** en el año.
- $a$: **La parte de su tiempo que se va en apoyo:** informes, reuniones, limpieza de equipos.

**Las horas disponibles** son muchas menos que las del contrato. Un año tiene 260 días de lunes a viernes. Se quitan vacaciones, feriados, permisos y capacitación.

**Lo que dura cada atención** se decide con gente del oficio: el tiempo que toma hacerla **bien**, no el que toma hoy con la sala llena.

## Un ejemplo resuelto
Un centro con una enfermera. Cifras inventadas.

- Días: $260-30-12-8=210$. A 8 horas, 1680 en el año.
- Consultas: 8000 de 15 minutos, 2000 horas.
- Controles: 1200 de 30 minutos, 600 horas.
- Apoyo: 20 % de su tiempo.

:::anota
$$\frac{\n{1}{2000+600}}{\n{2}{1680}\cdot\n{3}{0.8}}=\n{4}{1.93}$$
1 arriba | horas de atención
2 abajo | horas de una persona
3 abajo | lo que le queda para atender
4 arriba | dos enfermeras
:::
Hay una y harían falta casi dos. **Lo que hay entre lo que hace falta** es $1/1.93=0.52$. Menos de 1 es sobrecarga: o se atiende más rápido de lo debido, o se deja trabajo sin hacer.

**El dato que mueve todo es la duración.** En un centro de Costa de Marfil con 2 parteras, con tiempos medidos por observación hacían falta 4. Con los que el personal declaró, 6.

## Problemas
### Cuántas personas
Un servicio hace 9000 atenciones al año, de 20 minutos cada una. Una persona dispone de 1500 horas al año para atender. ¿Cuántas hacen falta?
:::respuesta 2
Correcto.
:::
:::si 120
Usaste minutos con horas. 20 minutos son un tercio de hora.
:::
:::si 6
Dividiste las atenciones entre las horas, sin contar lo que dura cada una.
:::
:::pista
¿Cuántas horas suman las 9000 atenciones?
:::
:::solución
$9000/3=3000$ horas y $3000/1500=2$.
:::
### Con tareas de apoyo
Un servicio necesita 2400 horas de atención al año. Cada persona tiene 1600 horas y dedica 25 % a informes y reuniones. ¿Cuántas personas hacen falta?
:::respuesta 2
Correcto. A cada una le quedan 1200 horas para atender.
:::
:::si 1.5
Olvidaste el tiempo de apoyo.
:::
:::si 1.875
Sumaste 25 % al trabajo. El 25 % es del tiempo de cada persona, no de la atención.
:::
:::pista
¿Cuántas de las 1600 horas le quedan para atender?
:::
:::solución
$1600\cdot0.75=1200$ y $2400/1200=2$.
:::
### De dónde sale la duración
El personal dice que cada control toma 40 minutos. Con reloj, dura 18. La norma técnica pide 30. ¿Con cuál calculas?
:::opciones
- Con 30, y muestras qué pasa con los otros dos :: Correcto. La cuenta debe pagar una atención bien hecha. Los otros dos dicen que hoy se atiende más corto de lo que manda la norma.
- Con 18, porque es el dato medido :: Mide lo que se logra hoy, quizá con apuro. Se pagaría por seguir atendiendo mal.
- Con 40, porque el personal conoce su trabajo :: Quien pide más gente suele recordar los casos largos.
:::
:::pista
¿Qué atención quieres que el servicio pueda dar?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **El trabajo pasado no es la necesidad.** Si mucha gente no viene porque nunca hay citas, el registro cuenta de menos.
- **Los centros muy chicos** necesitan un mínimo para abrir todos los días, aunque la cuenta dé 0.4 personas.
- **Las guardias se calculan aparte.** Una persona de turno está ocupada aunque nadie llegue.
- **A veces no falta gente:** sobra papeleo, o la [[cuello-botella|etapa lenta]] es otra. Bajar $a$ de 40 a 20 % rinde lo mismo que contratar un tercio más.
- **Falta acomodar los descansos.** El número de personas se convierte en un horario en [[turnos-personal]].

## Para el informe
:::anota
"El centro necesita {1:1.9 enfermeras y tiene una}. La cuenta usa {2:15 minutos por consulta, lo que fija la norma}. {3:Si se quitaran los dos informes repetidos, bastaría con 1.7}."
1 arriba | lo que hay y lo que hace falta
2 abajo | el supuesto que más pesa
3 abajo | otra salida además de contratar
:::

## Dónde leerlo
- OMS, <a href="https://www.who.int/publications/i/item/9789240070066" target="_blank" rel="noreferrer">Workload Indicators of Staffing Need, manual del usuario</a>, en inglés. Es el método completo. No se leyó: aquí se siguió la descripción del estudio de abajo.
- Kpebo y otros, 2022, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9780760" target="_blank" rel="noreferrer">uso del WISN con enfermeras y parteras</a>, en inglés. De ahí sale el caso de Costa de Marfil.
