---
en: behavioral design, behavioral diagnosis, EAST
alias: [diseño conductual, barreras de conducta, economía del comportamiento, empujones, nudge, behavioral insights, diagnóstico de barreras, EAST, embudo, recorrido del usuario]
preguntas: ["¿Por qué la gente no usa un servicio que le conviene?", "¿Qué pruebo para que más personas asistan?"]
respuesta: "Es seguir a la gente paso por paso hasta la conducta que se busca, ver dónde se pierde más y diseñar un cambio para ese paso."
figura: barreras-conducta
confunde:
  - [teoria-cambio, "La teoría de cambio va del programa al resultado final. Esto mira de cerca una sola conducta y los pasos que una persona da para llegar a ella."]
  - [cobertura, "**\"Si la gente no viene, es que no sabe que existe.\"** Es falso como punto de partida. Puede saberlo, querer venir y no poder. Antes de hacer una campaña se mide en qué paso se pierde."]
---
## La idea
Una campaña de vacunación tiene poca asistencia. Alguien propone más afiches. Antes de imprimirlos conviene saber en qué paso se pierde la gente.

**Cuatro pasos de trabajo:**

1. **Nombrar la conducta con precisión.** "Que los padres se preocupen más" no se puede medir. "Que lleven a su hijo a la segunda dosis en las fechas indicadas", sí.
1. **Dibujar el recorrido** y contar cuántos pasan cada paso.
1. **Entender el paso donde más se pierden,** con observación y entrevistas. ¿No lo entienden, no quieren, se olvidan o no pueden?
1. **Cambiar ese paso y probarlo** con un [[prueba-rapida|sorteo]].

**Para pensar el cambio** ayuda una lista del equipo británico de conducta, llamada EAST por sus iniciales en inglés:

| Que sea | Qué se cambia | Un resultado publicado |
|:--|:--|:--|
| **Fácil** | Quitar pasos, dejar hecha la opción útil | Con la energía renovable como opción inicial, los hogares suizos que la usan pasaron de 3 a 83 % |
| **Atractivo** | Que se note, que hable a la persona | Con una nota a mano en el sobre, la respuesta a una encuesta pasó de 19 a 36 % |
| **Social** | Mostrar que otros lo hacen | Una carta que decía que el 80 % receta menos bajó 3.3 % las recetas de antibióticos |
| **A tiempo** | En el momento de decidir | Pedir a la gente que anote la fecha de su vacuna subió la vacunación 4.2 puntos |

Son resultados elegidos por quienes promueven el método. Otros mensajes no lograron nada, y por eso se prueba siempre.

## Un ejemplo resuelto
De 1000 familias citadas, con números inventados:

| Paso | Llegan | Pasa este paso |
|:--|--:|--:|
| Reciben la carta | 900 | 90 % |
| La entienden | 720 | 80 % |
| Quieren ir | 650 | 90 % |
| **Sacan la cita** | 390 | **60 %** |
| Asisten | 312 | 80 % |

La mayor pérdida está entre querer ir y sacar la cita. Más afiches no la tocan. Las entrevistas dicen que hay que llamar en horario de oficina y nadie contesta.

**El cambio:** la carta llega con una cita ya asignada, que se puede mover. Si ese paso sube de 60 a 90 %, asisten $650\cdot0.9\cdot0.8=468$ familias en lugar de 312.

## Problemas
### Cuántos llegan al final
El 80 % recibe el aviso. De ellos, el 50 % se inscribe. De los inscritos, el 90 % asiste. ¿Qué parte de toda la gente asiste?
:::respuesta 0.36
Correcto.
:::
:::si 0.5
Es el paso más débil. Los otros dos también pierden gente.
:::
:::si 0.7333
Es el promedio de los tres pasos. Se multiplican, porque cada uno se aplica a los que quedaban.
:::
:::pista
De cada 100, 80 reciben el aviso. ¿Cuántos de esos 80 se inscriben?
:::
:::solución
$0.8\cdot0.5\cdot0.9=0.36$.
:::
### Qué cambia al arreglar un paso
En un recorrido, el 80 % recibe el aviso, el 50 % de ellos se inscribe y el 90 % de los inscritos asiste. Un formulario más corto sube la inscripción de 50 a 75 %. ¿Cuántas personas más asisten, de cada 1000?
:::respuesta 180 personas
Correcto: de 360 a 540.
:::
:::si 250
Son los 25 puntos sobre las 1000 personas. Solo 800 recibieron el aviso, y no todos los inscritos asisten.
:::
:::si 540
Es el nuevo total. Falta restar los 360 de antes.
:::
:::pista
$1000\cdot0.8\cdot0.75\cdot0.9$.
:::
:::solución
$540-360=180$.
:::
### Saben, quieren y no van
Las entrevistas muestran que las familias conocen la campaña, quieren vacunar a sus hijos y no tienen con quién dejar a los otros. ¿Qué se prueba?
:::opciones
- Vacunar también en el colegio o en el barrio :: Correcto. Quita la barrera que se encontró.
- Una carta que diga que la mayoría ya vacunó :: Ayuda a quien duda. Estas familias ya quieren ir.
- Un recordatorio el día anterior :: Ayuda a quien se olvida.
:::
:::pista
Cada cambio sirve para una barrera distinta.
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Un mensaje no reemplaza un servicio.** Si no hay vacunas o el centro queda a tres horas, ninguna carta lo arregla.
- **Un precio chico es una barrera grande** cuando se trata de prevención: ve [[funciona-prevencion|cobrar o regalar]].
- **El efecto suele ser chico y puede irse.** Se mide también unos meses después.
- **Decir que muchos incumplen puede empeorarlo.** Presenta el incumplimiento como lo normal.
- **Dejar hecha una opción compromete.** Tiene que convenirle a la persona y ser fácil de cambiar.

## Para el informe
:::anota
"De cada 100 familias citadas, asisten 31. {1:La mayor pérdida ocurre al sacar la cita}: lo logra el 60 % de quienes quieren ir. Se propone {2:enviar la carta con una cita asignada} y {3:probarlo con un sorteo entre 2000 familias}."
1 arriba | el paso, con su cifra
2 abajo | el cambio, para ese paso
3 abajo | cómo se sabrá si sirvió
:::

## Dónde leerlo
- Behavioural Insights Team, <a href="https://bi.team/wp-content/uploads/2014/04/BIT-EAST.pdf" target="_blank" rel="noreferrer">EAST: Four Simple Ways to Apply Behavioural Insights</a>, en inglés. Explica los cuatro principios y de ahí salen los resultados de la tabla. Se leyó casi completo.
