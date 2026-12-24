---
orden: 1
titulo: Tamaño de la muestra
preguntas: ["¿Cuántas personas tengo que entrevistar?", "¿De qué tamaño debe ser mi muestra?", "¿Cuántas entrevistas necesito para un margen de 5 puntos?"]
---
Un estudio suele empezar con un dato fijo: el margen de error, el número de entrevistas o el presupuesto. Los demás se calculan a partir de él.

## Dato fijo del estudio
El margen depende de la decisión que se tomará con el resultado. Si con 45 % y con 55 % la decisión es la misma, un margen de 5 puntos es suficiente. Para un porcentaje cercano a 50 y 95 % de confianza, ese margen pide 385 respuestas con [[cuanta-gente|muestra aleatoria simple]]. En una población de 300 personas bastan 169.
:::campos fijo e n s q p c N
:::

## Efecto de diseño
Si la muestra se elige por manzanas o por aulas, los vecinos se parecen y cada entrevista aporta menos información. Con 10 por manzana y una correlación de 0.05, el [[deff|efecto de diseño]] es 1.45 y las 385 pasan a 559. La correlación sale de una encuesta anterior con la misma pregunta o, si no hay, de un tema parecido: [[icc|correlación intraclase]].
:::campos origen tema b r variable
:::

## Grupo más pequeño del informe
El margen anterior es para el total. Si el informe da un dato por región, cada región necesita su propio margen, y ese requisito suele decidir el tamaño. Revisa [[publicable|criterios para publicar un dato]].
:::campos k
:::

## Falta de respuesta
Si se espera que responda el 65 %, hay que visitar 860 viviendas para obtener 559 respuestas. Eso repone la cantidad y no corrige las diferencias entre quienes responden y quienes no. Ese problema está en [[no-responde|sesgo por falta de respuesta]].
:::campos t
:::
