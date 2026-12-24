---
orden: 1
titulo: Tamaño de la muestra
preguntas: ["¿Cuántas personas tengo que entrevistar?", "¿De qué tamaño debe ser mi muestra?", "¿Cuántas encuestas necesito para un margen de 5 puntos?"]
---
Primero se fija el margen de error aceptable. El número de entrevistas se calcula a partir de él.

## Margen de error aceptable
Depende de la decisión que se tomará con el dato. Si con 45 % y con 55 % la decisión es la misma, un margen de 5 puntos es suficiente. Para un porcentaje cercano a 50 y 95 % de confianza, ese margen pide 385 respuestas con [[cuanta-gente|muestra aleatoria simple]]. En una población de 300 personas bastan 169: el campo de población hace ese cálculo.
:::calculadora cuanta-gente e=5 p=50
:::

## Efecto de diseño
Si la muestra se elige por manzanas o por aulas, los vecinos se parecen y cada entrevista aporta menos información. Con 10 por manzana y una correlación de 0.05, el [[deff|efecto de diseño]] es 1.45: las 385 pasan a 559.
:::calculadora deff n=559 b=10 r=0.05
:::

## Grupo más pequeño del informe
El margen anterior es para el total. Si el informe da un dato por región, cada región necesita su propio margen, y ese requisito suele decidir el tamaño. Revisa [[publicable|criterios para publicar un dato]].

## Falta de respuesta
Si se espera que responda el 65 %, hay que visitar 860 viviendas para obtener 559 respuestas. Eso repone la cantidad y no corrige las diferencias entre quienes responden y quienes no. Ese problema está en [[no-responde|sesgo por falta de respuesta]].

## Texto para la propuesta
El texto usa los números de las calculadoras. Si el presupuesto se reduce, escribe las entrevistas posibles en la segunda y el margen se vuelve a calcular.
:::copia
Se realizarán {entrevistas} entrevistas{poblacion}, con un margen de error de ±{margen} puntos para porcentajes cercanos al {porcentaje} % y {confianza} % de confianza. El cálculo supone un efecto de diseño de {deff} ({grupo} entrevistas por manzana y correlación intraclase de {icc}). Con una tasa de respuesta de 65 %, se seleccionarán {viviendas} viviendas.
:::
