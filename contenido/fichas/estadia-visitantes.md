---
en: length-biased sampling, tourist expenditure survey
simbolos: ["ē", n]
alias: [encuesta a turistas, gasto turístico, estadía, noches de estadía, sesgo por duración, encuesta en hoteles, perfil del turista, length-biased sampling, stock sampling]
preguntas: ["¿Encuesto a los turistas en la calle o cuando se van?", "¿Por qué la estadía promedio sale tan larga?", "¿Cómo calculo el gasto total de los turistas?"]
respuesta: "Quien se queda más días tiene más oportunidades de ser encuestado. Si preguntas a los que están hoy, la estadía promedio sale larga, y se corrige dividiendo entre los días."
formula: |
  $$\bar e=\frac{\n{1}{n}}{\n{2}{\sum 1/e_i}}$$
  1 arriba | personas encuestadas
  2 abajo | cada una vale uno entre sus días
  lee | los encuestados, entre la suma de uno sobre los días de cada uno.
figura: estadia-visitantes
confunde:
  - [puntos, "**\"Sorteé hoteles y cuartos, así que la muestra es de turistas.\"** Es falso: es de noches de turista. En la otra ficha se divide entre las veces que alguien va a un lugar. Aquí, entre los días que se queda. Es la misma idea, y también vale para pacientes en cama o personas sin trabajo."]
---
## La idea
Hay dos momentos para encuestar a un visitante:

- **Cuando se va,** en el aeropuerto o el terminal. Cada viaje tiene una sola salida, así que todos tienen la misma probabilidad. Además ya sabe cuánto gastó.
- **Mientras está,** en el hotel o la plaza. Quien se queda nueve noches puede salir en cualquiera de las nueve. Quien se queda una, solo en esa.

**Los que están hoy no son los que llegaron.** Se ven más estadías largas, y quienes se quedan más gastan distinto.

**La corrección** es dividir cada respuesta entre los días de estadía. Hace falta preguntar **cuántos días se quedará en total**, no cuántos lleva.

**Para el gasto del año** se multiplican tres cosas: visitantes, días y gasto por día. El número de visitantes viene de un registro. Si los días salen inflados, el gasto total también.

**En la salida también hay huecos.** La guía de Naciones Unidas avisa que las salas de espera exclusivas quedan fuera, y se sospecha que quienes las usan gastan de otra manera. También avisa que dejar que quien entrevista elija a quién preguntar tuerce la muestra.

## Un ejemplo resuelto
Son datos inventados. Cada día llegan a una ciudad 10 personas que se quedan 1 día y 10 que se quedan 9. **La estadía promedio es 5.**

Un día cualquiera hay 10 de las primeras y 90 de las segundas. Se encuesta a las 100:
:::anota
$$\frac{\n{1}{10\cdot1+90\cdot9}}{100}=8.2\qquad\frac{\n{2}{100}}{\n{3}{10+10}}=5$$
1 arriba | el promedio directo
2 arriba | los encuestados
3 abajo | $\tfrac{10}1+\tfrac{90}9$
:::
**El promedio directo da 8.2 y el corregido, 5.** Con 8.2 el gasto anual saldría 64 % más alto.

## Problemas
### Estadía promedio
En los hoteles encuestas a 100 personas: 60 se quedarán 2 días y 40, 4 días. ¿Cuál es la estadía promedio de quienes llegan?
:::respuesta 2.5 días
Correcto.
:::
:::si 2.8
Ese es el promedio de los que están hoy. Los de 4 días tenían el doble de oportunidades de salir.
:::
:::si 3
Promediaste 2 y 4 sin mirar cuántos hay.
:::
:::pista
$60/2=30$ y $40/4=10$.
:::
:::solución
$$\frac{100}{30+10}=2.5$$
Por cada 40 que llegan, 30 se quedan 2 días y 10 se quedan 4.
:::
### Camas de un hospital
Un hospital mira hoy a sus 200 internados y calcula que en promedio pasan 14 días. El registro de altas da 5 días. ¿Quién se equivoca?
:::opciones
- Nadie: los internados de hoy incluyen de más a los de estadía larga :: Correcto. Las altas cuentan a cada paciente una vez. Las camas de hoy lo cuentan según cuánto se queda.
- El registro, porque 200 pacientes son muchos :: El tamaño no quita ese efecto.
- El cálculo de hoy, porque faltan datos :: Está bien para otra pregunta: cómo son los pacientes que ocupan camas hoy.
:::
:::pista
¿En cuál de los dos un paciente de 30 días cuenta más?
:::
:::solución
La primera. Para decidir personal de esta noche sirve la foto. Para el paciente típico, las altas.
:::

## Cuándo no vale
- **El que está hoy no sabe cuánto se quedará.** Contesta lo que planea. A la salida ya se sabe.
- **Los de estadía muy corta casi no salen,** y pesan mucho. Un error en ellos mueve todo. El margen crece. Ve [[desiguales|pesos desiguales]].
- **Las llegadas cambian con la fecha.** La cuenta supone un flujo parecido en los días previos. En Fiestas Patrias no lo es.
- **El gasto se paga de muchas maneras.** Un paquete comprado afuera no deja todo su dinero en la ciudad. Se pregunta aparte.
- **En una familia gasta uno por todos.** Se pregunta por el grupo y se divide entre sus miembros.

## En R
```r
e <- c(rep(1, 10), rep(9, 90))
c(directo = mean(e), corregido = length(e) / sum(1 / e))          # 8.2 5
e <- c(rep(2, 60), rep(4, 40))
c(directo = mean(e), corregido = length(e) / sum(1 / e))          # 2.8 2.5
```

## Para el informe
:::anota
"La estadía promedio es de {1:5 días}. Se encuestó a visitantes alojados, y {2:cada respuesta se dividió entre los días de estadía} para describir a quienes llegan."
1 arriba | de quienes llegan, no de los que están
2 abajo | la corrección, dicha
:::

## Dónde leerlo
- <a href="https://millenniumindicators.un.org/wiki/spaces/M2CG/pages/5309414/F.1.+Organization+of+surveys+at+different+border+points" target="_blank" rel="noreferrer">Naciones Unidas, encuestas en puntos de salida</a>, abierta y en inglés. A quién se deja fuera en un aeropuerto.
- <a href="https://ageconsearch.umn.edu/record/95610/files/loomis%20-%20current.pdf" target="_blank" rel="noreferrer">Loomis, encuestas en el lugar y en los hogares</a>, abierto y en inglés. En un río de Estados Unidos, encuestar en el lugar casi duplicó el valor que la gente le daba a la visita. Con la corrección, la diferencia dejó de notarse.
