---
orden: 12
titulo: Orden de diez regiones
capitulo: 12
fichas: [areas, multinivel]
linea: "Una encuesta compara diez regiones y el informe destaca la primera. El orden puede cambiar en la siguiente encuesta."
apuesta:
  p: "De 100 encuestas iguales, ¿en cuántas saldrá primera la región que de verdad está primera?"
  unidad: de cada 100
  max: 100
  rangos:
    - [50, 100, "Sería así con diferencias grandes entre regiones o con muchas más entrevistas. Aquí la primera y la segunda se llevan un punto, y el margen de cada una es de unos 12."]
---
Una encuesta pregunta en diez regiones inventadas si se aprueba al gobierno regional. En cada una hay 100 entrevistas, agrupadas en manzanas. La aprobación real va de 40 a 48 de cada 100.

El informe quiere destacar en su título la región que salió primera.

## Después
Con 100 entrevistas por región, la que de verdad está primera sale primera unas 23 de cada 100 veces. Las otras veces gana una región que tuvo suerte con su muestra. Por eso, el resultado de la primera de la lista casi siempre es mayor que su valor real, unos 9 puntos en promedio.

Con 1600 entrevistas por región acierta cerca de 6 de cada 10 veces, y el exceso baja a poco más de 1 punto. Antes de destacar un primer lugar conviene calcular el margen de la diferencia con la segunda. Otra salida es acercar cada resultado al promedio general, como se hace en [[areas|áreas pequeñas]].

## Señal de aprendizaje
Ante una lista ordenada de regiones, calculas el margen de la diferencia entre las primeras antes de comentar el orden.

## Gemelo
### Dos regiones con el margen de cada una
La región A sale con 52 % y la región B con 47 %, cada una con un margen de ±4 puntos. ¿Cuál es el margen de la diferencia, en puntos?
:::respuesta 5.66 0.1
Sí. La diferencia es de 5 puntos y su margen, de 5.7. Con estos datos no se puede asegurar cuál va primera.
:::
:::si 8
Los márgenes no se suman. Se suman sus cuadrados y después se saca la raíz.
:::
:::si 4
Ese es el margen de cada región. La diferencia tiene el error de las dos.
:::
:::pista
Eleva al cuadrado cada margen, suma y saca la raíz.
:::
:::solución
$\sqrt{4^2+4^2}=\sqrt{32}\approx5.66$.
:::
