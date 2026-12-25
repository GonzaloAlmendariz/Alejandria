---
orden: 22
titulo: Cinco tareas para la misma fecha
capitulo: 46
fichas: [ruta-critica, casos-parecidos]
linea: "Un proyecto abre cuando están listas cinco tareas. Cada responsable cumple 80 de cada 100 veces."
apuesta:
  p: "De cada 100 proyectos así, ¿cuántos abrirán a tiempo?"
  unidad: de cada 100
  max: 100
  rangos:
    - [80, 80, "Es la probabilidad de una tarea. Para abrir tienen que cumplir las cinco a la vez.", ["k=2 0.8", "k=5 0.8", "k=10 0.8"]]
    - [50, 70, "Descontaste algo, y es más. Con dos tareas ya se abre a tiempo solo 64 de cada 100 veces.", "k=5 0.8"]
segunda:
  - [[3], "Ahora son diez tareas."]
---
Una clínica abre cuando están listas cinco cosas: la obra, los equipos, el permiso, el personal y el sistema. Cada una avanza por su cuenta y no depende de las demás.

El responsable de cada una dice con honestidad que cumple la fecha con 80 % de probabilidad. El director lo anota y anuncia el día de la apertura.

## Después
Solo 33 de cada 100 proyectos abren a tiempo. Basta que se atrase una, y con cinco hay cinco oportunidades. Con diez tareas quedan 11 de cada 100.

Nadie mintió ni trabajó mal. El problema es sumar plazos que por separado parecen buenos. Los adelantos no compensan: si el permiso sale dos semanas antes y los equipos llegan un día tarde, se abre tarde.

Para abrir a tiempo 80 de cada 100 veces, cada una de las cinco tendría que cumplir más de 95. Sale más barato dejar días de reserva al final del proyecto que pedirle a cada tarea que sea casi perfecta. La [[ruta-critica|ruta crítica]] dice dónde ponerlos.

## Señal de aprendizaje
Cuando varias partes tienen que estar listas a la vez, multiplicas las probabilidades antes de anunciar una fecha.

## Gemelo
### Tres permisos
Un estudio necesita tres permisos, que no dependen entre sí. Cada uno sale a tiempo 9 de cada 10 veces. ¿De cada 100 veces, en cuántas salen los tres a tiempo?
:::respuesta 72.9 0.6
Sí. Más de una de cada cuatro veces habrá que esperar.
:::
:::si 90
Es la probabilidad de un solo permiso.
:::
:::si 70
Restaste 10 por cada permiso. Se parece, pero cuenta dos veces los casos en que fallan dos.
:::
:::pista
Tienen que cumplirse los tres.
:::
:::solución
$0.9^3=0.729$.
:::
