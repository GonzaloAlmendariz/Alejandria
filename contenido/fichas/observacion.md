---
en: field observation, Hawthorne effect, reactivity
simbolos: ["p̂_v", "p̂_o"]
alias: [observación de campo, observación participante, observación estructurada, ficha de observación, reactividad, efecto hawthorne, hawthorne, notas de campo, etnografía]
preguntas: ["¿Cuándo conviene observar en lugar de preguntar?", "¿La gente cambia si la miro?", "¿Qué anoto en una ficha de observación?"]
respuesta: "Es registrar lo que ocurre en el lugar donde ocurre, con una regla de qué y cuándo mirar. La presencia de quien observa puede cambiar lo observado."
formula: |
  $$\text{reactividad}\approx\n{1}{\hat p_v}-\n{2}{\hat p_o}$$
  1 abajo | qué parte cumple cuando ve que la miran
  2 arriba | qué parte cumple cuando no lo sabe
  lee | la parte que cumple con un observador a la vista, menos la que cumple con uno que nadie nota.
figura: observacion
confunde:
  - [sensible, "**\"Lo observé, así que es lo que hacen siempre.\"** Es falso si sabían que los mirabas. Cuando se pregunta, la gente mejora lo que cuenta. Cuando se observa, puede mejorar lo que hace mientras estás ahí."]
---
## La idea
Preguntar recoge lo que la gente recuerda y quiere decir. Observar recoge lo que hace. Hay dos maneras:

| | Abierta | Estructurada |
|:--|:--|:--|
| Sirve para | Entender un lugar que no conoces | Contar algo ya definido |
| Se anota | Notas de campo: hechos, frases, un croquis | Una ficha con casillas |
| Resultado | Descripción y preguntas nuevas | Porcentajes y tiempos |

**En las notas de campo** se separan tres cosas: lo que viste ("la enfermera atendió a cuatro personas en una hora"), lo que te dijeron y lo que piensas. Se pasan en limpio el mismo día.

**En una ficha de observación** se define antes:

- **Qué cuenta como un caso.** "Oportunidad de lavarse las manos" es cada vez que debía hacerlo.
- **Qué es cumplir,** con un ejemplo dudoso ya resuelto.
- **Cuándo se mira.** Los días y las horas se sortean. Ir solo por las mañanas describe las mañanas.

Dos personas observan lo mismo unas cuantas veces y se mide su [[kappa|acuerdo]].

**La reactividad** es el cambio de quien se sabe observado. En inglés se le llama efecto Hawthorne.

## Un ejemplo resuelto
Este dato es real. En un hospital de Taiwán se comparó la higiene de manos en 3047 pares de oportunidades, del mismo lugar, horario y ocupación. En una de cada par el observador estaba a la vista. En la otra, nadie sabía que observaba.
:::anota
$$\n{1}{78.2}-\n{2}{54.6}=\n{3}{23.6}\ \text{puntos}$$
1 abajo | con observador a la vista
2 arriba | sin saberlo
3 abajo | casi un cuarto de las oportunidades
:::
En enfermería la diferencia fue de 30 puntos y entre médicos, de 10.5. Un informe hecho solo con observadores a la vista habría dicho que enfermería cumple mucho más. Sin saberlo, cumplían casi lo mismo: 54.2 y 57.4 %.

**Una reserva de los autores:** los dos equipos de observadores eran distintos. Parte de la diferencia puede venir de quién miraba.

## Problemas
### Diferencia por observar
Con una supervisora presente, los docentes usaron el material en 126 de 150 clases. Con cámaras autorizadas meses antes, en 90 de 150. ¿De cuántos puntos porcentuales es la diferencia?
:::respuesta 24 puntos
Correcto.
:::
:::si 36
Esas son las clases de diferencia. Falta pasarlas a porcentaje.
:::
:::si 40
Dividiste entre 90. Eso dice que sube 40 % respecto de la cámara. La diferencia en puntos se saca restando los dos porcentajes.
:::
:::pista
Calcula primero los dos porcentajes.
:::
:::solución
$$\frac{126}{150}-\frac{90}{150}=84-60=24$$
:::
### Días de observación
Observas un comedor cinco días seguidos. Se sirvió la ración completa al 90, 82, 71, 70 y 71 % de los niños. ¿Qué harías con los datos?
:::opciones
- Mostrar los cinco días y avisar que los primeros pueden estar inflados por tu llegada :: Correcto. La baja y la calma posterior son lo que se espera cuando la gente se acostumbra. No es una prueba.
- Informar el promedio de los cinco, 76.8 % :: Mezcla los días en que tu presencia pesaba con los otros, y no lo dice.
- Informar 90 %, el primer día :: Es el día con mayor riesgo de que actuaran para ti.
:::
:::pista
¿Qué pasa entre el segundo día y el tercero?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Observar sin avisar** solo se justifica si nadie queda identificado, si no hay daño y si un comité lo aprobó. En casas y en conversaciones privadas siempre se pide permiso.
- **No explica por qué.** Ves que no usan el material. Para saber la razón hay que preguntar.
- **Lo que ocurre pocas veces** casi no se ve. Un accidente se estudia con registros y entrevistas.
- **La diferencia de la fórmula** mide reactividad solo si lo demás es igual: el lugar, la hora y quién observa.

## En R
```r
visto <- 126 / 150; camara <- 90 / 150
100 * (visto - camara)                               # 24
set.seed(36)
turnos <- expand.grid(dia = c("lun", "mar", "mié", "jue", "vie"), hora = 8:15)
nrow(turnos[sample(nrow(turnos), 10), ])             # 10 turnos sorteados de 40
```

## Para el informe
:::anota
"Se observaron 150 clases en {1:turnos sorteados}. Los docentes {2:sabían de la observación}, así que el uso real puede ser menor."
1 arriba | cuándo se miró
2 abajo | la posible reactividad y su dirección
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6090841" target="_blank" rel="noreferrer">El estudio del hospital de Taiwán (2018)</a>, abierto y en inglés. Trae la tabla por ocupación, área y turno.
