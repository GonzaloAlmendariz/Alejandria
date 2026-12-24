---
orden: 9
titulo: Auditoría de una ficha técnica
capitulo: 7
fichas: [ultimo, ficha-tecnica]
linea: "Un informe promete 95 % de confianza. La nota al pie dice que se entrevistó a cuatro manzanas."
apuesta:
  p: "De 100 encuestas hechas así, ¿cuántas tendrían el valor real dentro de su margen?"
  unidad: de cada 100
  max: 100
  rangos:
    - [90, 100, "Ese es el nivel que anuncia la ficha. Vale para cien hogares sorteados uno por uno, y aquí se sortearon cuatro manzanas."]
segunda:
  - [[2, 0], "Ahora los vecinos de esa ciudad casi no se parecen."]
  - [[0, 0], "Ahora los vecinos de esa ciudad se parecen mucho."]
---
Recibes un informe para revisar: "100 hogares, 95 % de confianza". El margen se calculó como si los cien se hubieran sorteado uno por uno. La nota al pie dice que se entrevistó a cuatro manzanas completas, de 25 hogares cada una.

Elige cuánto se parecen los vecinos de esa ciudad y calcula cuántas veces acierta el margen.

## Después
La encuesta puede estar bien hecha y el margen, mal calculado. Con cuatro manzanas no hay cien datos independientes. Hay cuatro promedios, cada uno de 25 hogares vecinos.

Si el error se calcula con los promedios de las cuatro manzanas, el margen crece y su cobertura vuelve a acercarse al 95 %. Como son solo cuatro, el 1.96 se cambia por 3.18, que es una [[t-no-z|t con tres grados de libertad]]. Es la idea del [[ultimo|conglomerado último]].

## Señal de aprendizaje
Al leer una ficha técnica, buscas cuántas manzanas hubo antes que el tamaño de la muestra.

## Gemelo
### Margen corregido
Una encuesta tiene 600 casos, 12 por manzana, y los vecinos se parecen 0.10. La ficha dice ±4.0 puntos, como muestra simple. ¿Cuánto debería decir?
:::respuesta 5.8 0.06
Sí: el efecto de diseño es 2.1, y el margen crece con su raíz.
:::
:::si 8.4
Multiplicaste por el efecto de diseño. El margen crece con la raíz.
:::
:::si 5.93
Usaste 12. La primera persona de la manzana no repite a nadie, así que va $12-1$.
:::
:::si 4.4
Contaste mal el efecto de diseño: es $1+(12-1)\times0.10$.
:::
:::pista
Calcula $1+(b-1)\rho$ y saca su raíz.
:::
:::solución
$1+11\times0.10=2.1$, y $4.0\times\sqrt{2.1}=5.8$.
:::
