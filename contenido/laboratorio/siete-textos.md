---
orden: 24
titulo: El mejor de siete mensajes
capitulo: 311
fichas: [frase-mensaje, muchas]
linea: "Un hospital prueba siete textos nuevos para que la gente no falte a su cita. Ninguno funciona mejor que el de siempre, y nadie lo sabe."
apuesta:
  p: "¿Cuántos puntos menos de faltas parecerá lograr, en promedio, el mejor de los siete?"
  unidad: puntos
  min: -10
  max: 11
  rangos:
    - [0, 0, "Es lo que logra cada texto de verdad. El que se mira no es uno cualquiera: es el que mejor salió de siete.", "k=7 n=200"]
segunda:
  - [[null, 2], "Ahora cada texto se envía a 2000 pacientes."]
---
Un hospital manda un recordatorio antes de cada cita y aun así falta el 11 % de los pacientes. Escribe siete textos nuevos y sortea quién recibe cada uno. A 200 personas les toca cada texto, y a otras 200, el de siempre.

Tú sabes algo que el hospital no sabe: los ocho textos son igual de buenos. Con todos falta el 11 %.

Al final se compara el mejor de los siete con el de siempre.

## Después
El mejor parece bajar las faltas en 3 puntos. No hace nada: tuvo suerte. Entre siete textos iguales, alguno queda por debajo solo por quiénes recibieron cada uno.

Con 2000 pacientes por texto la mejora falsa baja a cerca de 1 punto. Con un solo texto nuevo es cero en promedio, aunque en una prueba cualquiera puede salir a favor o en contra.

La salida es sencilla: el ganador se prueba otra vez, solo contra el de siempre y con gente nueva. Así hicieron en el hospital de la ficha [[frase-mensaje|texto de un mensaje]].

## Señal de aprendizaje
Cuando te muestran un ganador, preguntas entre cuántos ganó y si se volvió a probar.

## Gemelo
### Diez carteles
Se prueban 10 carteles que no sirven, cada uno contra el de siempre. En cada comparación hay 5 % de riesgo de creer que sirve. ¿Cuántos se espera que parezcan servir?
:::respuesta 0.5 0.01
Sí. En la mitad de las pruebas así, más o menos, aparece un ganador falso.
:::
:::si 5
Es el porcentaje de riesgo. Falta aplicarlo a los diez.
:::
:::si 0
Ninguno sirve. Se pregunta cuántos parecerán servir por azar.
:::
:::pista
Diez carteles, cada uno con 5 de cada 100 de equivocarse.
:::
:::solución
$10\cdot0.05=0.5$.
:::
