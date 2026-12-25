---
en: intercept survey, time-location sampling
simbolos: [v_i]
alias: [encuesta en lugares, encuesta de salida, intercepción, punto de afluencia, encuesta a la salida, tiempo y lugar, visitantes, mercado, boca de urna, intercept survey, time-location sampling, exit survey]
preguntas: ["¿Puedo encuestar a la salida de un mercado?", "¿A quién representa una encuesta en la calle?", "¿Visitas o personas?"]
respuesta: "Es una encuesta que se hace donde pasa la gente. Quien va más seguido tiene más oportunidades de salir, así que su respuesta se divide entre sus visitas."
formula: |
  $$\hat{\bar Y}=\frac{\sum_i\n{1}{y_i}\,/\,\n{2}{v_i}}{\sum_i\n{3}{1/v_i}}$$
  1 arriba | la respuesta de cada persona
  2 arriba | cuántas veces va, por ejemplo al mes
  3 abajo | lo que pesa: quien va mucho pesa menos
  lee | un promedio en que cada respuesta se divide entre las visitas de quien contesta.
figura: puntos
confunde:
  - [cuotas, "**\"Encuestar en la calle nunca es un sorteo.\"** Es falso si se sortean los lugares, los días y las horas y se elige a una de cada tantas personas que pasan. Se vuelve una muestra por cuotas cuando el encuestador decide a quién detener."]
---
## La idea
Para algunas poblaciones no hay lista: pacientes de una posta, compradores de un mercado, pasajeros, migrantes. Se las encuentra **donde pasan**.

**El sorteo se hace en tres pasos.** Primero se listan los lugares con sus días y turnos, y se sortean combinaciones: "posta 4, martes, de 8 a 12". Después, en cada turno, se cuenta a todos los que salen y se detiene a una de cada $k$ personas. La cuenta total se anota siempre, porque de ahí sale el peso.

**Lo que se sorteó son visitas.** Hay que decidir a quién se quiere describir:

- **Visitas:** "el 65 % de las atenciones termina bien". Se usa el peso del sorteo.
- **Personas:** "el 56 % de los usuarios está conforme". El peso se divide entre las visitas de cada una.

Por eso hace falta una pregunta más: **"en las últimas cuatro semanas, ¿cuántas veces vino?"**. Sin ella no se puede pasar de visitas a personas.

:::anota
$$\n{1}{w_i}=\n{2}{\frac{\text{turnos}}{\text{turnos sorteados}}}\cdot\n{3}{k}\cdot\frac1{\n{4}{v_i}}$$
1 arriba | peso como persona
2 abajo | qué parte de los turnos se cubrió
3 arriba | se detuvo a una de cada tantas
4 abajo | sus visitas en ese tiempo
:::

## Un ejemplo resuelto
A la salida de un mercado contestan 200 personas. La mitad va 4 veces al mes y el 80 % está conforme. La otra mitad va una vez y lo está el 50 %.

**Visitas:** $(80+50)/200=65\,\%$.
:::anota
$$\text{Personas: }\frac{\n{1}{100/4}\cdot80+\n{2}{100/1}\cdot50}{25+100}=56\,\%$$
1 arriba | los frecuentes, divididos entre 4
2 abajo | los de una vez
:::
**Las dos cifras son correctas** y contestan preguntas distintas. El error es publicar 65 % como "los compradores del mercado".

## Problemas
### De visitas a personas
En una posta contestan 60 personas que van 4 veces al mes, con 75 % de conformes, y 60 que van una vez, con 35 %. ¿Qué porcentaje de las personas está conforme?
:::respuesta 43 %
Correcto.
:::
:::si 55
Ese es el porcentaje de las visitas. Quien va 4 veces salió con más facilidad.
:::
:::si 67
Multiplicaste por las visitas. Hay que dividir: quien va más tiene que pesar menos.
:::
:::pista
Los 60 frecuentes equivalen a $60/4=15$ personas.
:::
:::solución
:::anota
$$\frac{\n{1}{15}\cdot75+60\cdot35}{15+60}=43$$
1 arriba | 60 entre 4 visitas
:::
:::
### Turnos cubiertos
Una encuesta a la salida se hace solo de lunes a viernes por la mañana. ¿Qué se puede decir?
:::opciones
- Algo sobre quienes van de lunes a viernes por la mañana :: Correcto. Quien va de tarde o en fin de semana nunca pudo salir.
- Algo sobre todos, si se pondera por edad y sexo :: Quien trabaja en ese horario no va, y quizá opina distinto aunque tenga la misma edad.
- Algo sobre todos, si se entrevista a mucha gente :: Más entrevistas en el mismo horario siguen trayendo a la misma clase de gente.
:::
:::pista
¿Quién no pudo salir?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Quien nunca va no está.** Una encuesta en postas no dice nada de quienes no se atienden.
- **La gente recuerda mal cuántas veces va.** Un error ahí pasa directo al peso. Se pregunta por un período corto.
- **Los pesos salen muy dispares,** porque hay gente que va todos los días. Se calcula su [[desiguales|efecto en el margen]].
- **Quienes salen en el mismo turno se parecen.** El turno se trata como [[ultimo|conglomerado]].

## Para el informe
:::anota
"Se sortearon {1:48 turnos de 6 horas en 12 mercados} y se entrevistó a una de cada 8 personas que salían. Los resultados describen a {2:las personas que compraron en el último mes}, con pesos según sus visitas."
1 arriba | lugares, días y horas
2 abajo | personas, no visitas
:::

## Dónde leerlo
- @lohr(14.1) reúne formas de llegar a poblaciones difíciles de listar.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3368048" target="_blank" rel="noreferrer">Un estudio con 124 locales en cuatro zonas</a>, abierto y en inglés, muestra cuánto cambia un porcentaje al ponderar por asistencia: en un caso, de 47 a 35 %.
