---
orden: 1
titulo: Decidir cuánta gente encuestar
preguntas: ["¿Cuántas personas tengo que entrevistar?", "¿De qué tamaño debe ser mi muestra?", "¿Cuántas encuestas necesito para un margen de 5 puntos?"]
---
Se decide hacia atrás. Primero dices cuánto error aguantas, y el número de entrevistas sale de ahí.

## Escribe el margen que aguantas
Piensa en la decisión que depende del dato. Si con 45 % y con 55 % harías lo mismo, un margen de 5 puntos alcanza. Para un porcentaje cercano a 50 y 95 % de confianza, ese margen pide 385 respuestas con [[cuanta-gente|muestra aleatoria simple]].
:::calculadora cuanta-gente e=5 p=50
:::

## Corrige por cómo vas a elegirlos
Si vas por manzanas o por aulas, los vecinos se parecen y cada entrevista cuenta menos. Con 10 por manzana y un parecido de 0.05, el [[deff|efecto de diseño]] es 1.45: las 385 pasan a 559.
:::calculadora deff n=559 b=10 r=0.05
:::

## Mira el grupo más chico que vas a publicar
El margen de arriba es para el total. Si prometes un dato por región, cada región necesita su propio margen, y suele ser ella la que decide el tamaño. Revisa [[publicable|cuándo un dato se publica]].

## Suma a los que no van a contestar
Si esperas que responda el 65 %, tienes que tocar 860 puertas para juntar 559 respuestas. Eso repone la cantidad. No arregla que quienes faltan sean distintos: para eso está [[no-responde|cuándo sesga no contestar]].

## Escríbelo con sus supuestos
Deja por escrito de dónde salió cada número. Así, si alguien recorta el presupuesto, se ve qué margen se pierde.
:::copia
Se realizarán 559 entrevistas, con un margen de error de ±5 puntos para porcentajes cercanos al 50 % y 95 % de confianza. El cálculo supone un efecto de diseño de 1.45 (10 entrevistas por manzana y correlación intraclase de 0.05). Con una tasa de respuesta de 65 %, se seleccionarán 860 viviendas.
:::
