---
orden: 7
titulo: Auditoría de una ficha técnica
capitulo: 7
fichas: [ultimo, ficha-tecnica]
linea: "Un informe promete 95 % de confianza. En letra chica dice que fueron cuatro manzanas. ¿Lo firmas?"
apuesta:
  p: "De 100 encuestas hechas así, ¿cuántas tendrían el valor real dentro de su margen?"
  unidad: de cada 100
  max: 100
  rangos:
    - [90, 100, "Le creíste a la ficha. El 95 % vale para cien hogares sorteados uno por uno, y aquí se sortearon cuatro manzanas."]
---
Te llega un informe para revisar: "100 hogares, 95 % de confianza". El margen se calculó como si los cien se hubieran sorteado uno por uno. En letra chica dice que se entrevistó a cuatro manzanas completas, de 25 hogares.

Elige cuánto se parecen los vecinos de esa ciudad y di cuánto confías en el margen.

## Después
La encuesta puede estar bien hecha. Lo que falla es la cuenta. Con cuatro manzanas no tienes cien datos separados: tienes cuatro, y cada uno viene con muchos detalles.

Si calculas el error con los promedios de las cuatro manzanas, el margen crece y vuelve a cumplir casi lo que promete. Como son solo cuatro, el 1.96 se cambia por 3.18, que es una [[t-no-z|t con tres grados de libertad]]. Es la idea del [[ultimo|conglomerado último]].

## Se nota que lo aprendiste cuando
Ante una ficha técnica preguntas cuántas manzanas hubo antes de mirar el tamaño de la muestra.

## Gemelo
### Corrige el margen
Una encuesta tiene 600 casos, 12 por manzana, y los vecinos se parecen 0.10. La ficha dice ±4.0 puntos, como muestra simple. ¿Cuánto debería decir?
:::respuesta 5.8 0.06
Sí: el efecto de diseño es 2.1, y el margen crece con su raíz.
:::
:::si 8.4
Multiplicaste por el efecto de diseño. El margen crece con la raíz.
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
