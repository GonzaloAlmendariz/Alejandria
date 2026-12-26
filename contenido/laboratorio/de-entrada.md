---
orden: 23
titulo: Un plan de ahorro con la casilla marcada
capitulo: 311
fichas: [opcion-inicial]
linea: "En una empresa el 60 % quiere el plan de ahorro y solo 18 % está inscrito. Ahora todos quedarán dentro, salvo quien pida salir."
apuesta:
  p: "¿Cuántos de cada 100 trabajadores quedarán inscritos con el cambio?"
  unidad: de cada 100
  min: 0
  max: 100
  rangos:
    - [60, 60, "Son los que quieren el plan. También se quedan los que no lo quieren y no hacen el trámite de salir.", "d=1 a=0.3"]
    - [70, 70, "Restaste a todos los que hacen trámites. De ellos solo salen los que no quieren el plan.", "d=1 a=0.3"]
    - [48, 48, "Restaste de los que quieren. Quienes no quieren y no piden salir también quedan inscritos.", "d=1 a=0.3"]
segunda:
  - [[null, 2], "Ahora salir es muy fácil y hace el trámite el 90 % de la gente."]
---
Una empresa ofrece un plan de ahorro. El 60 % de sus trabajadores lo quiere. Pero hay que llenar un formulario, y solo el 30 % de la gente hace trámites, quiera o no el plan. Por eso están inscritos 18 de cada 100.

La empresa cambia una sola cosa: desde hoy todos quedan inscritos, y quien no quiera llena el mismo formulario para salir.

## Después
Quedan inscritos 88 de cada 100. Se quedan los 60 que querían y, de los 40 que no querían, los 28 que no hicieron el trámite.

La gente quiere lo mismo que antes. Cambió quién tiene que moverse. Es la [[opcion-inicial|opción inicial]].

Cuando salir es fácil y lo hace el 90 %, quedan 64, muy cerca de los 60 que lo quieren. Con un trámite fácil casi no importa cuál es la opción inicial.

## Señal de aprendizaje
Cuando la inscripción sube mucho de golpe, preguntas cuántos saben que están inscritos.

## Gemelo
### Un seguro escolar
En un colegio todas las familias quedan inscritas en un seguro. El 30 % no lo quiere y, de ellas, la mitad pide salir. ¿Cuántas de cada 100 quedan inscritas?
:::respuesta 85
Sí. Salen 15.
:::
:::si 70
Son las que quieren el seguro. De las otras 30, la mitad no pidió salir.
:::
:::si 50
La mitad que sale es solo de las que no quieren.
:::
:::pista
De 100 familias, ¿cuántas piden salir?
:::
:::solución
$100-30\cdot0.5=85$.
:::
