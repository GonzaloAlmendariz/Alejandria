---
orden: 11
titulo: Dirección del sesgo
capitulo: 11
fichas: [omitida, malos]
linea: "Ocho comparaciones con una variable omitida. Hay que indicar hacia dónde se desvía el resultado."
apuesta:
  p: "Son ocho casos. ¿En cuántos crees que acertarás?"
  unidad: de ocho
  max: 8
  rangos: []
---
Cada caso muestra una relación entre dos variables y nombra una tercera que quedó fuera. Indica si el número observado es más alto que el real, más bajo o ninguna de las dos opciones.

Primero escribe cuántas esperas acertar. Al final se compara con tus aciertos.

## Después
La regla son dos preguntas, y se multiplican los signos. ¿Lo que falta sube o baja con $x$? ¿Lo que falta sube o baja con $y$? Si los dos signos son iguales, el número sale más alto de lo que es. Si son distintos, sale más bajo, y hasta puede cambiar de signo. Es la fórmula de la [[omitida|variable omitida]] sin números.

Hay tres casos donde la regla no decide. Si no conoces uno de los signos, no se puede saber. Si $x$ se sorteó, lo que falta no va con $x$ y no hay sesgo en promedio. Y si lo que falta es consecuencia de $x$, agregarlo introduce un sesgo: es un [[malos|mal control]].

## Señal de aprendizaje
Al leer un resultado, indicas la dirección del sesgo sin tener el dato que falta.

## Gemelo
### Cálculo del sesgo
Cada año de estudio se asocia con 120 soles más de ingreso. Falta la riqueza de la familia. Un punto más de riqueza sube el ingreso en 50 soles, y cada año de estudio va con 0.6 puntos más de riqueza. ¿Cuánto vale el año de estudio con la riqueza incluida?
:::respuesta 90
Sí: el número salía 30 más alto de lo que es.
:::
:::si 150
Sumaste el sesgo. Los dos signos son positivos, así que lo observado ya lo incluye.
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
