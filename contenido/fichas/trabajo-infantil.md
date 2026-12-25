---
en: child labour
simbolos: [h]
alias: [trabajo infantil, niños que trabajan, trabajo adolescente, horas de trabajo de niños, tareas del hogar en niños, child labour, child labor]
preguntas: ["¿Cuándo el trabajo de un niño cuenta como trabajo infantil?", "¿Le pregunto al niño o a la madre?", "¿Ayudar en la chacra cuenta?"]
respuesta: "Es la parte de los niños de 5 a 17 años que trabaja más horas de las que corresponden a su edad. El límite cambia con la edad."
formula: |
  $$\text{tasa}=\frac{\n{1}{\#\{h\ge\text{límite de su edad}\}}}{\n{2}{\text{niños de 5 a 17}}}$$
  1 arriba | horas de la semana pasada
  2 abajo | trabajen o no
  lee | de cada cien niños, cuántos pasan las horas de su edad.
figura: trabajo-infantil
confunde:
  - [empleo, "**\"Si no le pagan, no es trabajo.\"** Es falso. Ayudar en la chacra o en la tienda de la familia cuenta. En la otra ficha se mide a la población de 14 años a más que trabaja o busca trabajo."]
---
## La idea
Un niño de 7 años que cuida animales todas las tardes y una joven de 16 que atiende una tienda cinco horas a la semana no son el mismo caso. Por eso el límite depende de la edad.

Naciones Unidas usa estos límites por semana:

| Edad | Trabajo que produce | Tareas del hogar |
|:--|--:|--:|
| 5 a 11 | 1 hora | 21 horas |
| 12 a 14 | 14 horas | 21 horas |
| 15 a 17 | 43 horas | sin límite |

Se informan dos tasas: una solo con lo que produce, y otra que suma las tareas del hogar. **La segunda cambia sobre todo la cifra de las niñas.** Se dice siempre cuál es.

**Traer agua y leña** se cuenta en este indicador como tarea del hogar.

**La tabla no lo ve todo.** Un trabajo peligroso cuenta desde la primera hora, y la tabla usa solo las horas. La ley de cada país también puede poner otros límites.

**Una sola pregunta se queda corta.** En Tanzania se sorteó qué cuestionario recibía cada hogar. Con una pregunta sobre trabajo, participaba el 55 % de los niños varones de 10 a 15 años. Con tres, una por tipo de trabajo, el 71 %. Quién contestaba, el niño o un adulto, no cambió el resultado de manera clara.

## Un ejemplo resuelto
Son datos inventados. En una comunidad hay 200 niños de 5 a 17 años.

| Edad | Niños | Pasan el límite |
|:--|--:|--:|
| 5 a 11 | 110 | 33 |
| 12 a 14 | 50 | 12 |
| 15 a 17 | 40 | 3 |

:::anota
$$\frac{\n{1}{33+12+3}}{200}=24\,\%\qquad\frac{33}{110}=\n{2}{30\,\%}$$
1 arriba | cada uno con el límite de su edad
2 abajo | los más chicos, donde basta una hora
:::
**La tasa más alta está en los más chicos.** No porque trabajen más horas, sino porque a su edad una hora ya cuenta. Las horas se informan aparte.

## Problemas
### Tasa en un grupo
Cinco niños trabajaron la semana pasada: uno de 7 años, 3 horas; dos de 13 años, 10 y 15 horas; dos de 16 años, 20 y 45 horas. ¿Qué porcentaje está en trabajo infantil?
:::respuesta 60
Correcto.
:::
:::si 100
Trabajar no alcanza. Desde los 12 años importa cuántas horas.
:::
:::si 40
Te faltó el de 7 años. A esa edad basta una hora.
:::
:::pista
Los límites son 1, 14 y 43 horas.
:::
:::solución
El de 7 años, el de 13 con 15 horas y el de 16 con 45. Son 3 de 5.
:::
### Pregunta única
Un cuestionario tiene una sola pregunta: "¿Su hijo trabaja?". Casi todos responden que no. ¿Qué se cambia?
:::opciones
- Se pregunta por cada tipo de actividad, con ejemplos, y después por las horas :: Correcto. Muchas familias no llaman trabajo a ayudar en la chacra. Los ejemplos las hacen recordar.
- Se le pregunta al niño y se deja igual :: Con la misma pregunta es probable que también diga que no.
- Se cambia "trabaja" por "trabajo infantil" :: Suena a falta, y menos gente diría que sí.
:::
:::pista
¿La familia usa la palabra "trabajo" para lo que hace el niño?
:::
:::solución
La primera. "La semana pasada, ¿ayudó en la chacra o con los animales? ¿En un negocio de la familia? ¿Hizo algo por un pago?".
:::

## Cuándo no vale
- **Se preguntó en vacaciones.** En época de clases las horas son otras. Se dice el mes.
- **Se compara con una cifra oficial que usa otros límites.** Primero se recalcula con los mismos.
- **Se quiere saber del trabajo oculto.** Trata, explotación sexual o actividades ilegales no salen en una encuesta de hogares.
- **Solo se cuentan horas.** Un trabajo nocturno o con pesticidas es grave con pocas. Se pregunta por las condiciones.
- **Se entrevista a niños sin preparación.** Hace falta permiso, privacidad y saber qué hacer ante un caso grave: ve [[entrevista-menores|entrevistas a menores]].

## En R
```r
edad <- c(7, 13, 13, 16, 16); h <- c(3, 10, 15, 20, 45)
limite <- ifelse(edad <= 11, 1, ifelse(edad <= 14, 14, 43))
100 * mean(h >= limite)                                       # 60
round(100 * c(total = 48/200, chicos = 33/110), 0)            # 24 30
```

## Para el informe
:::anota
"El 24 % de los niños de 5 a 17 años {1:trabajó la semana anterior más horas que el límite de su edad} (1, 14 y 43 horas). La cifra {2:no incluye tareas del hogar}. Los límites son {3:los de Naciones Unidas, no los de la ley peruana}."
1 arriba | la definición
2 abajo | cuál de las dos tasas es
3 abajo | para que nadie la compare mal
:::

## Dónde leerlo
- <a href="https://unstats.un.org/sdgs/metadata/files/Metadata-08-07-01.pdf" target="_blank" rel="noreferrer">Naciones Unidas, indicador 8.7.1</a>, abierto y en inglés. Los límites, las dos tasas y lo que dejan fuera.
- <a href="https://docs.iza.org/dp5156.pdf" target="_blank" rel="noreferrer">Dillon y otros (2010)</a>, abierto y en inglés. El sorteo de cuestionarios en Tanzania.
