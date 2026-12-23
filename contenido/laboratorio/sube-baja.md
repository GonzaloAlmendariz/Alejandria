---
orden: 9
titulo: "¿Sube o baja?"
capitulo: 11
fichas: [omitida, malos]
linea: "Ocho comparaciones a las que les falta un dato. Di hacia dónde se desvía el número."
apuesta:
  p: "Son ocho casos. ¿En cuántos vas a acertar?"
  unidad: de ocho
  max: 8
  rangos: []
---
Te muestran una relación entre dos cosas y te dicen qué quedó fuera de la cuenta. Tú dices si el número observado sale más alto de lo que es, más bajo, o ninguna de las dos cosas.

Primero di cuántas vas a acertar. Sirve para saber si te tienes la confianza justa.

## Después
Son dos preguntas y se multiplican los signos. ¿Lo que falta sube o baja con $x$? ¿Lo que falta sube o baja con $y$? Si los dos signos son iguales, el número sale más alto de lo que es. Si son distintos, sale más bajo, y hasta puede cambiar de signo. Es la fórmula de la [[omitida|variable omitida]] sin números.

Hay tres casos donde la regla no decide. Si no conoces uno de los signos, no se puede saber. Si $x$ se sorteó, lo que falta no va con $x$ y no hay sesgo en promedio. Y si lo que falta viene después de $x$, agregarlo empeora las cosas: es un [[malos|mal control]].

## Se nota que lo aprendiste cuando
Lees un resultado y dices de qué lado está el error, sin tener el dato que falta.

## Gemelo
### La cuenta completa
Cada año de estudio se asocia con 120 soles más de ingreso. Falta la riqueza de la familia. Un punto más de riqueza sube el ingreso en 50 soles, y cada año de estudio va con 0.6 puntos más de riqueza. ¿Cuánto vale el año de estudio con la riqueza incluida?
:::respuesta 90
Sí: el número salía 30 más alto de lo que es.
:::
:::si 150
Sumaste el sesgo. Los dos signos son positivos, así que lo observado ya lo trae adentro.
:::
:::si 70
Restaste el efecto completo de la riqueza. Falta multiplicarlo por 0.6.
:::
:::pista
El sesgo es el efecto de lo que falta por cuánto cambia con x.
:::
:::solución
$120-50\times0.6=90$.
:::
