---
en: survey methodology statement
simbolos: ["±"]
alias: [ficha técnica, ficha técnica de encuesta, metodología de la encuesta, margen de error publicado, transparencia, AAPOR, encuesta electoral, leer una encuesta]
preguntas: ["¿Cómo sé si una encuesta publicada es seria?", "¿Qué debe decir una ficha técnica?", "¿El margen de error que publican es verdadero?"]
respuesta: "Busca cómo eligieron a la gente antes que cuántos eran. Después revisa si el margen usa ese diseño y cuántos no contestaron."
formula: |
  $$\text{margen}=\n{1}{1.96}\sqrt{\n{2}{\text{deff}}\cdot\frac{\n{3}{0.25}}{\n{4}{n}}}$$
  1 abajo | para acertar 95 de cada 100 veces
  2 arriba | el efecto de diseño, que muchas fichas omiten
  3 arriba | un medio por un medio: el porcentaje más difícil, 50
  4 abajo | cuántas entrevistas
  lee | multiplica el efecto de diseño por 0.25, divide entre las entrevistas, saca la raíz y multiplica por 1.96.
figura: ficha-tecnica
calculadora: deff
confunde:
  - [intervalo, "**\"El margen de ±3 puntos vale para todos los resultados del informe.\"** Es falso. Es el de un porcentaje cercano a 50 con toda la muestra. Cada dato y cada subgrupo tiene el suyo."]
---
## La idea
Una ficha técnica dice cómo se hizo una encuesta. Conviene revisarla en este orden:

1. **Población.** "Personas de 18 a más años en zonas urbanas" no equivale a "los peruanos".
1. **Marco muestral.** Un padrón, un mapa de manzanas, números de teléfono, gente que hizo clic.
1. **Sorteo en todas las etapas.** Si al final el encuestador elige por cuotas de sexo y edad, la probabilidad de cada persona no se conoce.
1. **Número de lugares y entrevistas en cada uno.** De ahí sale el [[deff|efecto de diseño]].
1. **Tasa de respuesta.** Se calcula entre los elegidos, no entre los que abrieron la puerta.
1. **Ponderación.** Qué ajustes se hicieron y con qué totales.
1. **Margen de error.** Si incluye o no el efecto de diseño.

**Comprobación del margen.** Calcula
:::anota
$$\frac{\n{1}{98}}{\n{2}{\sqrt n}}$$
1 arriba | 1.96 por 50 puntos
2 abajo | la raíz de las entrevistas que anuncian
lee | el margen, en puntos, si hubieran sorteado persona por persona.
:::
Si coincide con el margen publicado, usaron la fórmula de una muestra simple. Si el diseño fue por manzanas, el margen real suele ser mayor.

## Un ejemplo resuelto
El Barómetro de las Américas 2023 en el Perú declara ±2.5 puntos con 1535 casos, con un diseño de varias etapas y estratos.
:::anota
$$\frac{98}{\sqrt{1535}}=\n{1}{2.50}\qquad2.5\cdot\n{2}{\sqrt{1.5}}=\n{3}{3.1}$$
1 arriba | igual al publicado: es el de una muestra simple
2 abajo | si el efecto de diseño fuera 1.5
3 arriba | el margen que habría que publicar
:::

Ese 1.5 es una suposición para ver el orden de magnitud. Con la base de datos se puede calcular el real, pregunta por pregunta.

:::nota Margen simple en encuestas publicadas
Muchas encuestas serias publican el margen simple porque es más fácil de explicar. Si el diseño fue por conglomerados, ese margen subestima el error.
:::

## Problemas
### Margen con efecto de diseño
Una ficha dice: "1000 entrevistas en 100 manzanas, margen de ±3.1 puntos". Supón una correlación intraclase de 0.08. ¿Cuál es el margen con el diseño?
:::respuesta 4.06 0.05 puntos
Correcto: un punto más de lo publicado.
:::
:::si 3.1 vecinos
Ese es el de una muestra simple.
:::
:::si 5.33 sin-raiz
Multiplicaste por el efecto de diseño. Va su raíz.
:::
:::pista
Son 10 por manzana. El efecto de diseño es $1+9\cdot0.08$.
:::
:::solución
:::anota
$$\text{deff}=1+\n{1}{9}\cdot0.08=1.72\qquad3.099\cdot\n{2}{\sqrt{1.72}}\approx4.06$$
1 arriba | los otros nueve de su manzana
2 abajo | el margen va con la raíz
:::
:::
### Encuesta por internet con cuotas
"Encuesta a 2400 personas mayores de edad, por internet, con cuotas de sexo, edad y región. Margen de error de ±2 puntos." ¿Cuál es el problema más grave?
:::opciones
- Sin sorteo, ese margen no vale :: Correcto. La fórmula mide el azar de un sorteo, y aquí no lo hubo.
- 2400 personas son pocas para un país :: Son muchas. El tamaño de la población casi no importa.
- El margen debería ser de 1 punto :: $98/\sqrt{2400}=2.0$. La cuenta está bien hecha, para otro tipo de muestra.
:::
:::pista
¿Quién decidió qué personas entraban?
:::
:::solución
La primera. Puede ser útil igual, con otros argumentos: [[mal-elegidos|muchos, pero mal elegidos]].
:::

## Cuándo no vale
- **Una ficha completa no asegura preguntas neutrales.** Pide también el cuestionario.
- **El margen general no sirve para un subgrupo.** Con 200 casos de los 1000, es más del doble.
- **Un margen no incluye** a quienes no contestaron ni a quienes no estaban en la lista.
- **"Se completó la muestra" no dice cuántos se negaron.** Busca la [[tasas|tasa de respuesta]].
- **Cuando dos estudios no coinciden,** se comparan sus fichas por partes, como en [[caso-dos-cifras]].

:::anota
$$\frac{98}{\sqrt{1000}}=\n{1}{3.1}\qquad\frac{98}{\sqrt{200}}=\n{2}{6.9}$$
1 arriba | el margen que sale en la ficha
2 abajo | el de los 200 jóvenes de esa misma encuesta
:::

## En R
```r
margen <- function(n, b = 1, icc = 0)
  196 * sqrt(0.25 * (1 + (b - 1) * icc) / n)
margen(1535)             # 2.5
margen(1000, 10, 0.08)   # 4.06
```

## Para el informe
:::anota
"Muestra probabilística en tres etapas, estratificada por región: {1:100 manzanas, 10 viviendas por manzana} y un adulto sorteado por vivienda. Respondió el 62 % de los elegidos. Margen de ±4.1 puntos para un porcentaje de 50, {2:con el efecto de diseño incluido}."
1 arriba | con esto cualquiera puede rehacer el margen
2 abajo | muchas fichas omiten esta aclaración
:::

## Dónde leerlo
@lohr(16.5) repasa la calidad de una encuesta como un todo. La asociación AAPOR publica una lista de lo que toda encuesta debería declarar.
