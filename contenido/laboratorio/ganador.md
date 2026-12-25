---
orden: 20
titulo: La oferta más baja
capitulo: 305
fichas: [ganador-optimista, postores-precio]
linea: "Diez empresas calculan el costo del mismo trabajo y suman 10 % de utilidad. Gana la que ofrece menos."
apuesta:
  p: "¿Cuánto ganará en promedio la empresa que se queda con el trabajo? Si crees que perderá, escribe un número negativo."
  unidad: miles de soles
  min: -60
  max: 60
  rangos:
    - [20, 20, "Es el 10 % de los 200 mil que cuesta el trabajo. La ganadora ganaría eso si hubiera calculado bien, y ganó por calcular menos que las demás.", ["n=10 0.1", "n=5 0.1", "n=2 0.1"]]
    - [0, 0, "Los errores se compensan entre las diez empresas. En la que gana no, porque ganó la que calculó menos.", "n=10 0.1"]
segunda:
  - [[0], "Ahora se presentan solo dos empresas."]
---
Una entidad pide el mismo trabajo a diez empresas. Hacerlo cuesta 200 mil soles a cualquiera de ellas, y ninguna lo sabe.

Cada una calcula el costo por su cuenta. Se puede equivocar hasta en 30 mil soles, hacia arriba o hacia abajo, y en promedio acierta. A su cálculo le suma 10 % de utilidad. Se contrata a la que ofrece menos.

## Después
La ganadora pierde unos 7 mil soles en promedio. Las diez calculan bien en conjunto, pero no gana una cualquiera: gana la que calculó menos, que se quedó corta en unos 25 mil. El 10 % de utilidad no alcanza a cubrirlo.

Con solo dos empresas, la ganadora gana unos 9 mil. Mientras más se presentan, más se equivoca la que gana. Es la [[ganador-optimista|maldición del ganador]].

A la entidad tampoco le conviene. Una empresa que pierde dinero pide [[costo-final|adicionales]], baja la calidad o abandona.

## Señal de aprendizaje
Cuando una oferta gana por mucho, preguntas qué dejó de contar antes de celebrar el precio.

## Gemelo
### Tres empresas
Un trabajo cuesta 100 mil soles a cualquiera. Tres empresas lo calculan con errores parejos de hasta 20 mil hacia cada lado, y gana la que calcula menos. ¿Cuántos miles se espera que calcule la ganadora?
:::respuesta 90 0.3
Sí. Se queda corta en 10 mil.
:::
:::si 100
Ese es el promedio de las tres. Gana la más baja.
:::
:::si 80
Ese es el peor caso posible, no el esperado.
:::
:::pista
Tres cálculos dividen el tramo de 80 a 120 en cuatro partes iguales, en promedio.
:::
:::solución
$80+40/4=90$.
:::
