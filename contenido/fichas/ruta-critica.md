---
en: critical path, slack
simbolos: []
alias: [ruta crítica, camino crítico, holgura, cronograma, diagrama de Gantt, actividades previas, critical path method, CPM, slack, float]
preguntas: ["¿Qué actividad atrasa todo el proyecto?", "¿Puedo entregar antes si contrato más gente?", "¿Cuántos días me puedo atrasar aquí?"]
respuesta: "Es la cadena más larga de actividades que dependen una de otra. Su suma es el plazo mínimo: atrasar una de ellas un día atrasa la entrega un día."
formula: |
  $$\text{holgura}=\n{1}{\text{plazo}}-\n{2}{\text{cadena}}$$
  1 arriba | días de la ruta crítica
  2 abajo | la más larga que pasa por esa actividad
  lee | la holgura de una actividad es el plazo total menos la cadena más larga que pasa por ella.
figura: ruta-critica
confunde:
  - [presupuesto, "**\"Si termino antes cualquier actividad, entrego antes.\"** Es falso. Solo adelantan las de la ruta crítica. La otra ficha calcula cuántos días dura el campo; esta, cómo se encadena con lo demás."]
---
## La idea
Un estudio tiene siete actividades. Sumadas dan 74 días y el estudio dura 61. Algunas avanzan a la vez.

Para saber el plazo no se suma todo. Se anota, para cada actividad, **qué debe terminar antes**. Con eso se arman cadenas, y la más larga manda. Es la **ruta crítica** (*critical path*).

Las demás tienen **holgura**: días que se pueden atrasar sin mover la entrega.

De ahí salen tres decisiones:

1. **Dónde vigilar.** Un día perdido en la ruta crítica no se recupera solo.
1. **Dónde poner más gente.** Acortar algo que tiene holgura no adelanta nada.
1. **Cuándo cambia la ruta.** Al acortar la cadena más larga, otra pasa a mandar. Seguir acortando la primera ya no sirve.

## Un ejemplo resuelto
Una encuesta para una evaluación, con días hábiles inventados:

| Actividad | Días | Necesita | Termina el día | Holgura |
|:--|--:|:--|--:|--:|
| A. Diseño y muestra | 10 | | 10 | 0 |
| B. Permisos de los colegios | 15 | A | 25 | 0 |
| C. Cuestionario | 8 | A | 18 | 2 |
| D. Piloto | 5 | C | 23 | 2 |
| E. Campo | 20 | B y D | 45 | 0 |
| F. Base de datos | 6 | E | 51 | 0 |
| G. Informe | 10 | F | 61 | 0 |

Hay dos cadenas:

- **A, B, E, F, G:** $10+15+20+6+10=61$ días. Es la crítica.
- **A, C, D, E, F, G:** $10+8+5+20+6+10=59$ días.

Si los permisos salen en 11 días y no en 15, la entrega se adelanta solo **2 días**, no 4: la segunda cadena, de 59, pasa a mandar.

La holgura de C y D es **compartida**. Son 2 días entre las dos, no 2 para cada una.

## Problemas
### Plazo de un estudio
La actividad A dura 5 días. Después siguen B, de 12 días, y C, de 7, a la vez. D, de 6 días, empieza cuando B y C terminan. ¿Cuántos días dura todo?
:::respuesta 23 días
Correcto. La cadena es A, B y D.
:::
:::si 30
Sumaste todo. B y C avanzan a la vez.
:::
:::si 18
Esa es la cadena más corta. D espera a la más lenta.
:::
:::pista
D no empieza hasta que termine la más larga de las dos.
:::
:::solución
$5+12+6=23$ días.
:::
### Holgura de una actividad
En el mismo estudio, ¿cuántos días se puede atrasar C sin mover la entrega?
A dura 5 días; B, 12; C, 7; D, 6. B y C van después de A y D espera a las dos.
:::respuesta 5 días
Correcto.
:::
:::si 7
Esa es su duración.
:::
:::si 18
Esa es la cadena que pasa por C. Falta restarla del plazo.
:::
:::pista
El plazo es 23 días. La cadena por C suma $5+7+6$.
:::
:::solución
$23-18=5$ días.
:::
### Más gente para llegar
El cliente adelanta la entrega 3 días. En el cronograma, el campo espera a los permisos, que terminan el día 25, y al cuestionario con su piloto, que terminan el día 23. Alguien propone acortar el cuestionario 3 días. ¿Qué respondes?
:::opciones
- No adelanta nada, porque el cuestionario tiene holgura :: Correcto. Hay que acortar los permisos o algo que venga después.
- Adelanta los 3 días que se necesitan :: La entrega la fija la otra cadena, la de los permisos.
- Adelanta 1 día, porque ya tenía 2 de holgura :: La holgura no se resta de lo que se adelanta. Esa cadena no manda.
:::
:::pista
¿Está el cuestionario en la ruta crítica?
:::
:::solución
La primera. El campo viene después de las dos cadenas, así que acortarlo 3 días sí adelanta 3.
:::

## Cuándo no vale
- **Las duraciones son estimaciones.** Un plazo con la suma exacta de la ruta crítica se cumple pocas veces. Se deja una reserva al final, a la vista, y no escondida en cada actividad.
- **Supone que alcanza la gente.** Si la misma persona hace el cuestionario y tramita los permisos, no pueden ir a la vez.
- **Las esperas también son actividades.** La revisión del cliente, los feriados y las vacaciones escolares llevan sus días.
- **Vale para algo que se hace una vez.** En un servicio que atiende gente todos los días, lo que manda es la etapa con menos capacidad: ve [[cuello-botella|cuello de botella]].

## Para el informe
:::anota
"El plazo es de 61 días hábiles. {1:Los permisos de los colegios definen la fecha de entrega}: cada día de demora la atrasa un día. {2:Si no están listos el día 25, se avisará ese mismo día}."
1 arriba | de qué depende el plazo
2 abajo | qué pasa si falla
:::

## Dónde leerlo
- <a href="https://openpress.usask.ca/pm4id/?p=151" target="_blank" rel="noreferrer">Critical path and float</a>, capítulo de un libro abierto de la Universidad de Saskatchewan, en inglés. Explica la cuenta hacia adelante y hacia atrás con calendarios y feriados.
