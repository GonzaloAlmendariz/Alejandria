---
en: park use, momentary scans, SOPARC
simbolos: []
alias: [uso de un parque, uso de espacios públicos, conteo en un parque, barridos de observación, plaza, losa deportiva, SOPARC, park use]
preguntas: ["¿Cuánta gente usa un parque?", "¿Cada cuánto cuento a la gente de una plaza?"]
respuesta: "Se cuenta a los presentes en varios momentos sorteados. El promedio por las horas abiertas, dividido entre lo que dura una visita, da el número de visitas."
formula: |
  $$V=\frac{\n{1}{b}\cdot\n{2}{H}}{\n{3}{s}}$$
  1 arriba | personas presentes, en promedio
  2 arriba | horas abiertas
  3 abajo | horas que dura una visita
  lee | las visitas son los presentes por las horas abiertas, entre lo que dura cada visita.
figura: uso-parque
confunde:
  - [conteo-asistentes, "**\"Conté 39, 60 y 21 personas: en el día fueron 120.\"** Es falso: hay quien estuvo en dos conteos y quien no estuvo en ninguno. En la otra ficha se cuenta un evento de un día. Aquí, un lugar que se usa siempre."]
---
## La idea
Un parque no tiene puerta ni entradas. Para saber cuánto se usa alcanza con **pasar varias veces y contar a los que están en ese momento,** como quien toma fotos.

**Cómo se hace.** El parque se divide en zonas: juegos, losa, bancas, sendero. En cada paso se mira cada zona de izquierda a derecha y se cuenta. Se anota también si la gente está sentada, camina o hace ejercicio, y la edad aproximada.

**De las fotos a las visitas:**
1. Presentes en promedio por horas abiertas: **horas de uso.**
1. Eso entre lo que dura una visita: **visitas.** La duración se pregunta a la salida.

**¿Cuántas veces hay que pasar?** Un estudio con diez parques contó cada hora, 14 horas al día, durante dos semanas. Encontró que con cuatro pasadas al día, cuatro días de la semana, el resultado era casi el mismo.

**Lo que más sorprende es lo vacío.** En ese estudio, a una hora cualquiera, el 76 % de las zonas no tenía a nadie. Eso también es un resultado: dice qué zona arreglar.

## Un ejemplo resuelto
Son datos inventados. Un parque abre 12 horas. En cuatro pasadas de un día, elegidas al azar dentro de cada tramo de tres horas, había 20, 10, 30 y 60 personas. Una visita dura 45 minutos:

:::anota
$$\frac{\n{1}{30}\cdot\n{2}{12}}{\n{3}{0.75}}=480$$
1 arriba | el promedio de las cuatro
2 arriba | horas abiertas
3 abajo | 45 minutos, en horas
:::
**Son 360 horas de uso y 480 visitas.** Sumar las cuatro pasadas daba 120.

**Por sexo.** De las 120 personas vistas, 48 eran mujeres: 40 %. En la losa, 6 de 40. El promedio del parque escondía que la losa es casi solo de hombres.

## Problemas
### Visitas de un día
En una plaza abierta 10 horas hay 24 personas en promedio. Cada visita dura media hora. ¿Cuántas visitas hay en el día?
:::respuesta 480
Correcto.
:::
:::si 240
Esas son las horas de uso. Con visitas de media hora caben dos en cada una.
:::
:::si 120
Multiplicaste por la media hora. Va dividido: visitas más cortas son más visitas.
:::
:::pista
$24\cdot10/0.5$.
:::
:::solución
$$\frac{240}{0.5}=480$$
:::
### Horas de uso
En cinco pasadas repartidas en el día hay 8, 12, 20, 35 y 25 personas. El parque abre 14 horas. ¿Cuántas horas de uso suma?
:::respuesta 280
Correcto.
:::
:::si 100
Esa es la suma de las pasadas.
:::
:::si 20
Ese es el promedio de presentes. Falta multiplicar por las horas.
:::
:::pista
El promedio es 20.
:::
:::solución
$$20\cdot14=280$$
:::
### Hora de las pasadas
El equipo solo puede pasar de 9 a. m. a 12 m., de lunes a viernes. El parque es para jóvenes que estudian. ¿Qué se hace?
:::opciones
- Mover pasadas a la tarde y al sábado, aunque haya menos en total :: Correcto. Pocas pasadas bien repartidas dicen más que muchas a la misma hora.
- Hacer más pasadas por la mañana :: Serían muchas fotos del parque vacío.
- Multiplicar por dos para compensar :: No se sabe cuánto más se usa en la tarde.
:::
:::pista
¿A qué hora van los jóvenes?
:::
:::solución
La primera. El calendario se sortea dentro de cada tramo del día, para que ninguno quede sin ver.
:::

## Cuándo no vale
- **Días raros.** Lluvia, feriados o un campeonato. Se anota y se repite.
- **Personas distintas.** Son visitas. Para saber cuánta gente es, están las [[personas-distintas|personas distintas]].
- **Edad a simple vista.** Se usan grupos amplios: niños, adolescentes, adultos y mayores. En el estudio que probó el método, dos observadores coincidieron en más del 80 %.
- **Quien no va.** Mirar el parque no dice por qué los demás no lo usan. Eso se pregunta en las casas.

## En R
```r
pasadas <- c(20, 10, 30, 60); horas <- 12; dura <- 0.75
uso <- mean(pasadas) * horas
c(horas_de_uso = uso, visitas = uso / dura)       # 360 480
100 * 48 / sum(pasadas)                           # 40
```

## Para el informe
:::anota
"El parque suma {1:unas 480 visitas al día}. {2:Se contó en 32 momentos, repartidos en dos semanas y en todo el horario}. {3:El 40 % son mujeres, y en la losa, el 15 %}."
1 arriba | visitas, y no personas
2 abajo | cuántas pasadas y cuándo
3 abajo | lo que el total no muestra
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3689589" target="_blank" rel="noreferrer">Cuántas observaciones hacen falta en un parque</a>, abierto, en inglés. Diez parques contados cada hora, y qué se pierde al pasar menos.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2957838" target="_blank" rel="noreferrer">SOPARC, el método original</a>, abierto, en inglés. Las zonas, los códigos y el acuerdo entre observadores.
