---
orden: 15
titulo: Los veinte peores centros
capitulo: 31
fichas: [regresion-media, linea-base]
linea: "Se ayuda a los veinte centros de salud con peor resultado y al año siguiente mejoran. El programa no hizo nada."
apuesta:
  p: "¿Cuántos puntos subirán en promedio los veinte peores centros?"
  unidad: puntos
  min: -30
  max: 50
  rangos:
    - [0, 0, "Es el efecto real del programa. La subida que se mide es otra cosa: esos centros se eligieron en un mal momento.", peores]
    - [13.8, 14, "Coincide con lo lejos que estaban del promedio. Vuelven solo en la parte que era pasajera.", peores]
segunda:
  - [[0, null], "Ahora el 80 % de la diferencia entre centros es estable. Lo demás es igual."]
---
Cien centros de salud reciben cada año un puntaje. El promedio es 50 y la desviación, 10. La mitad de la variación entre centros es estable: unos son mejores que otros. La otra mitad cambia de un año a otro, por epidemias, renuncias o suerte.

Un programa llega a los 20 centros con peor puntaje. Es un programa que no sirve: no cambia nada. Al año siguiente se vuelve a medir.

## Después
Los 20 peores estaban unos 14 puntos por debajo del promedio. En parte son centros con problemas de siempre y en parte tuvieron un mal año. Lo segundo no se repite, y suben solos unos 7 puntos.

Mientras más cambia el puntaje de un año a otro, mayor es la subida. Con 80 % estable suben cerca de 3 puntos. Con 20 %, cerca de 11. Elegidos al azar, no suben.

Es la [[regresion-media|regresión a la media]]. Aparece cada vez que un programa atiende a los que están peor y el informe compara antes y después. Para separarla hace falta un grupo parecido que también estaba mal y no recibió el programa.

## Señal de aprendizaje
Ante una mejora de los peores, preguntas cuánto mejoraron otros que estaban igual de mal y no recibieron nada.

## Gemelo
### Escuelas con peor nota
Las escuelas elegidas estaban 12 puntos por debajo del promedio. El 75 % de la diferencia entre escuelas es estable. ¿Cuántos puntos subirán solas, sin ningún programa?
:::respuesta 3
Sí. Solo vuelve la parte pasajera, 25 % de 12.
:::
:::si 9
Esa es la parte estable. Es la que se mantiene.
:::
:::si 12
Eso sería volver hasta el promedio. Una parte de la distancia es de siempre.
:::
:::pista
De los 12 puntos, ¿qué parte es pasajera?
:::
:::solución
$(1-0.75)\times12=3$.
:::
