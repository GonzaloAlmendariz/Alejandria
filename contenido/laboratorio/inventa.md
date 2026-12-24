---
orden: 3
titulo: Una medida de variación
capitulo: 1
fichas: [varianzas]
antes: varianzas
linea: "Cuatro pueblos con el mismo promedio y distinto error de muestreo. Hay que ordenarlos sin tomar muestras."
apuesta:
  p: "Con una muestra de dos casas, ¿en qué pueblo será mayor el error, por lo general?"
  o: ["Olmos: 2, 2, 8 y 8", "Alisos: 3, 4, 6 y 7", "Sauces: 2, 3, 7 y 8", "Cedros: 1, 5, 5 y 9"]
---
Son cuatro pueblos de cuatro casas. En todos se gasta 5 soles en promedio. La muestra es de dos casas y la estimación es su promedio.

Arma una fórmula que ordene los pueblos del menor al mayor error. Solo puede usar los datos de las cuatro casas, sin tomar muestras. Prueba varias combinaciones y compara el orden en la tabla.

## Después
La diferencia entre la casa mayor y la menor pone a Cedros como el de mayor error, y no lo es. La distancia promedio pone a Sauces por encima de Cedros, y tampoco es correcto. Solo elevar al cuadrado y promediar ordena bien los cuatro.

El error de la muestra depende del pueblo únicamente a través de la [[varianzas|varianza]]. Por eso se usa esa fórmula: es la que predice el error.

## Señal de aprendizaje
Entre dos pueblos, reconoces el de mayor varianza aunque sus extremos estén más cerca, y explicas por qué los extremos no bastan.

## Gemelo
### Dos pueblos más
En un pueblo de cuatro casas gastan 4, 4, 10 y 10. En otro, 3, 7, 7 y 11. Los dos promedian 7. La muestra es de dos casas. ¿Cuál es el error estándar en el pueblo donde es mayor? Escríbelo con dos decimales.
:::respuesta 1.732 0.01
Sí: es el primero, aunque sus extremos estén más cerca. En el segundo el error es 1.63.
:::
:::si 1.633
Ese es el del segundo. Compara las dos varianzas.
:::
:::si 2.449
Falta la corrección por población finita: la muestra es la mitad del pueblo.
:::
:::pista
La varianza del primero divide entre 3: $S^2=36/3$.
:::
:::solución
En el primero, $S^2=36/3=12$ y el error es $\sqrt{(1-2/4)\cdot12/2}=\sqrt3\approx1.73$. En el segundo, $S^2=32/3$ y el error es 1.63.
:::
