---
en: survey reminders, follow-up emails, response by wave
simbolos: []
alias: [recordatorio de encuesta, seguimiento por correo, insistir, segunda invitación, correos rebotados, reminder email, follow-up, nonresponse follow-up]
preguntas: ["¿Cuántos recordatorios conviene mandar?", "¿Se manda el recordatorio a todos?"]
respuesta: "Es volver a invitar solo a quien todavía no contestó. Cada envío agrega menos gente que el anterior, y esa gente suele ser distinta de la que contestó primero."
formula: |
  $$t=\frac{\n{1}{r_0+r_1+\dots+r_k}}{\n{2}{E-b}}$$
  1 arriba | respuestas de cada envío
  2 abajo | enviados menos rebotados
  lee | la tasa es la suma de las respuestas de cada envío, entre los correos que sí llegaron.
figura: recordatorios-correo
confunde:
  - [respuestas-tardias, "**\"El segundo recordatorio casi no trajo a nadie, no valió la pena.\"** Es falso si esa poca gente opina distinto. En la otra ficha se usa a los últimos para imaginar a los que faltan. Aquí se decide cuántas veces insistir."]
---
## La idea
La mayoría de quienes no contestan un correo no dijo que no. No lo vio, o lo dejó para después. **El recordatorio es la mejora más barata que tiene una encuesta en línea.**

**Reglas que casi siempre valen:**

- **Solo a quien falta.** Recordar a quien ya contestó molesta y provoca repetidas. Hace falta un [[enlace-unico|enlace personal]].
- **Otro día y a otra hora.** Quien no abrió un lunes a las 9 quizá abre un jueves a las 7 de la noche.
- **Un texto distinto.** El mismo asunto se vuelve a ignorar.
- **Fecha de cierre** en el último, y que sea verdad.

**Un caso real.** En una encuesta a médicos de Estados Unidos se enviaron 4648 correos y 682 rebotaron. A los demás se les mandaron seis recordatorios por correo en casi dos meses. **Después de cada uno llegaron más respuestas,** y al final abrió la encuesta y contestó algo el 11.4 %. La terminó el 8.5 %.

En el mismo estudio se sorteó a quién ofrecerle un libro y a quién mandarle además una carta. Ninguna de las dos cosas cambió la respuesta de forma clara.

**Los rebotados no son personas que no quisieron.** Se cuentan aparte. Si son muchos, el problema es la lista.

## Un ejemplo resuelto
Son datos inventados. Una universidad escribe a 2000 egresados y rebotan 100. Les pregunta si trabajan en lo que estudiaron:

| Envío | Respuestas | Trabaja en lo suyo | Acumulado |
|:--|--:|--:|--:|
| Primero | 190 | 80 % | 80.0 % |
| Recordatorio 1 | 120 | 70 % | 76.1 % |
| Recordatorio 2 | 70 | 60 % | 73.2 % |
| Recordatorio 3 | 30 | 50 % | 71.5 % |

:::anota
$$\frac{\n{1}{190+120+70+30}}{\n{2}{2000-100}}=21.6\,\%$$
1 arriba | los cuatro envíos
2 abajo | los correos que llegaron
:::
**Con el primer envío la respuesta era 10 % y el empleo, 80 %.** Al insistir, la respuesta se duplicó y el empleo bajó más de ocho puntos. A quien le va bien contesta primero.

**¿Cuándo parar?** Cuando el envío trae muy poca gente y la cifra ya no se mueve. Aquí el tercero todavía la movió casi dos puntos. Convenía probar otro medio, como una llamada.

## Problemas
### Tasa con rebotados
Se enviaron 1500 correos y rebotaron 300. Contestaron 180 al inicio y 120 después del recordatorio. ¿Qué porcentaje respondió?
:::respuesta 25
Correcto.
:::
:::si 20
Dividiste entre 1500. A 300 no les llegó nada.
:::
:::si 15
Dejaste fuera a los que contestaron con el recordatorio.
:::
:::pista
$300/1200$.
:::
:::solución
$$\frac{180+120}{1500-300}=25\,\%$$
:::
### Resultado con todos
Al primer envío contestan 200 personas y el 75 % está satisfecho. Al recordatorio, 100 personas y el 45 %. ¿Qué porcentaje de todos está satisfecho?
:::respuesta 65
Correcto.
:::
:::si 60
Promediaste los dos porcentajes. El primer grupo es el doble de grande.
:::
:::si 75
Ese es solo el primer envío.
:::
:::pista
$(150+45)/300$.
:::
:::solución
$$\frac{150+45}{300}=65\,\%$$
:::
### Un envío más
Después de tres recordatorios, el cuarto traería unas 10 respuestas más, y el resultado no se mueve desde el segundo. ¿Qué conviene?
:::opciones
- Parar los correos y llamar a una muestra de los que faltan :: Correcto. Llega a gente que el correo no alcanza, y se ve si es distinta.
- Mandar el cuarto y el quinto :: Traen a pocos, del mismo tipo, y algunos marcarán el correo como no deseado.
- Cerrar y no decir nada de los que faltan :: La cifra quedaría sin su limitación.
:::
:::pista
¿Qué falta saber de los que no contestaron?
:::
:::solución
La primera. Es la idea de la [[segunda-visita|segunda visita]]: buscar a fondo a unos pocos.
:::

## Cuándo no vale
- **No hay enlace personal.** Sin él no se sabe a quién le falta. Se escribe a todos, con "si ya contestó, ignore este mensaje".
- **La persona pidió no recibir más.** Se la retira de la lista ese día.
- **La opinión cambia rápido.** En una encuesta electoral, quien contesta tres semanas después opina sobre otra situación.
- **La cifra que se quedó quieta** puede seguir lejos de la verdad, si los que nunca contestan son otros.

## En R
```r
r <- c(190, 120, 70, 30); p <- c(.8, .7, .6, .5)
round(100 * sum(r) / (2000 - 100), 1)                          # 21.6
round(100 * cumsum(r * p) / cumsum(r), 1)                      # 80.0 76.1 73.2 71.5
```

## Para el informe
:::anota
"{1:Se envió la invitación a 1900 correos válidos y tres recordatorios}. {2:Contestaron 410 (21.6 %)}. {3:El empleo bajó de 80 a 71.5 % al sumar a los que tardaron más}."
1 arriba | el esfuerzo
2 abajo | lo que se logró
3 abajo | una pista de quiénes faltan
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5045523/" target="_blank" rel="noreferrer">Premios y recordatorios en una encuesta a médicos, 2016</a>, abierto, en inglés. Un experimento con las dos cosas y la respuesta en el tiempo.
