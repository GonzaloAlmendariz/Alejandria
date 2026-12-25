---
orden: 21
titulo: Una ventanilla casi siempre ocupada
capitulo: 70
fichas: [colas, ley-little]
linea: "Atender a una persona toma 6 minutos. La ventanilla está ocupada 90 % del día y al jefe le parece eficiente."
apuesta:
  p: "¿Cuántos minutos espera en promedio una persona antes de que la atiendan?"
  unidad: minutos
  min: 0
  max: 300
  rangos:
    - [5, 6, "Es lo que espera quien llega y encuentra a una sola persona. Con 90 % de ocupación suele haber varias delante.", "o=0.9"]
    - [3, 3, "Es la mitad de una atención. Sería así si las personas llegaran una por una, a intervalos iguales.", "o=0.9"]
segunda:
  - [[1, null], "Ahora la ventanilla está ocupada 80 % del tiempo."]
---
En una oficina hay una ventanilla. Atender a cada persona toma 6 minutos en promedio, aunque unas tardan dos y otras quince. La gente llega cuando puede, sin cita.

La ventanilla está ocupada 90 % del tiempo. Queda libre 10 %, así que el personal alcanza.

## Después
La espera promedio es de 54 minutos, nueve veces lo que dura la atención. Cuando llegan varios juntos se forma una fila, y con 10 % de tiempo libre tarda muchísimo en desaparecer.

Con 80 % de ocupación la espera baja a 24 minutos, y con 50 % a 6. Lo que manda es el [[colas|tiempo libre]], no el ocupado. Pasar de 10 a 20 % de tiempo libre reduce la espera a menos de la mitad.

Juntar dos ventanillas en una sola fila también ayuda. Con el doble de público y la misma ocupación, la espera baja de 54 a unos 26 minutos.

## Señal de aprendizaje
Cuando te muestran un servicio ocupado casi todo el tiempo, preguntas cuánto espera la gente.

## Gemelo
### Un consultorio
Una consulta dura 15 minutos en promedio y el médico está ocupado 75 % del tiempo. Los pacientes llegan sin cita. ¿Cuántos minutos se espera en promedio?
:::respuesta 45
Sí. Tres veces lo que dura una consulta.
:::
:::si 11.25
Multiplicaste 15 por 0.75. Falta dividir entre el tiempo libre.
:::
:::si 60
Eso incluye la propia consulta. Se pregunta por la espera.
:::
:::pista
Tiempo ocupado entre tiempo libre, por lo que dura una atención.
:::
:::solución
$0.75/0.25\cdot15=45$.
:::
