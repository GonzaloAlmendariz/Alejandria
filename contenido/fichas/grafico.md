---
en: choosing a chart
simbolos: []
alias: [visualización de datos, tipo de gráfico, gráfico de barras, gráfico circular, eje truncado, tinta proporcional, data visualization, bar chart, pie chart, chart selection]
preguntas: ["¿Qué gráfico uso?", "¿El eje tiene que empezar en cero?"]
respuesta: "El gráfico se elige por la comparación que el lector tiene que hacer. Una posición sobre un mismo eje se compara mejor que un área o un ángulo."
formula: |
  $$\n{1}{\frac{55-45}{50-45}}=2\qquad\n{2}{\frac{55}{50}}=1.1$$
  1 arriba | con el eje desde 45, una barra mide el doble
  2 abajo | en los datos, es 10 % mayor
  lee | si el eje empieza en 45, la barra de 55 se ve el doble de alta que la de 50, y solo es 10 % mayor.
figura: grafico
confunde:
  - [cuantiles, "**\"Un gráfico de barras sirve para cualquier dato.\"** Es falso. Una barra con la media esconde cómo se reparten los casos. Para eso va un histograma o el diagrama de caja de la otra ficha."]
---
## La idea
Antes de elegir, completa esta frase: "quiero que se vea que...". Lo que sigue dice qué se compara, y de ahí sale el gráfico.

| Qué se compara | Gráfico | Cuidado |
|:--|:--|:--|
| Cantidades entre categorías | barras horizontales, ordenadas | el eje empieza en cero |
| Partes de un total | una barra dividida en segmentos; circular con dos o tres partes | que sumen 100 % |
| Varios grupos en la misma escala de respuestas | barras al 100 %, una por grupo | el mismo orden de respuestas en todas |
| La forma de una variable | histograma | prueba varios anchos |
| La forma en varios grupos | cajas, una por grupo | con pocos casos, dibuja los puntos |
| Dos variables numéricas | nube de puntos | con miles de puntos, hazlos transparentes |
| Un cambio en el tiempo | línea | intervalos de tiempo iguales |
| Estimaciones con su error | punto con su intervalo | di qué intervalo es |

**Una barra se lee por su largo.** Si no empieza en cero, el largo miente. En cinco experimentos con 739 personas, más de ocho de cada diez exageraron la diferencia ante un eje cortado, y avisarles no lo evitó del todo. Un punto o una línea se leen por su posición, y ahí el eje puede empezar en otro valor, con los números a la vista.

**El orden es información.** Las categorías sin orden propio van de mayor a menor. Las que tienen uno (edad, acuerdo) lo conservan.

**Los colores separan grupos.** Si todas las barras miden la misma clase de cosa, llevan un solo color, y otro para la que se quiere señalar. Que se entienda también en blanco y negro.

## Un ejemplo resuelto
La aprobación pasó de 50 % a 55 %. En un gráfico de barras con el eje desde 45, la segunda barra mide el doble que la primera. El lector ve que la aprobación se duplicó.

Hay dos arreglos. Con barras, el eje va desde cero, y se ve un cambio chico, que es lo que hubo. Con dos puntos y sus intervalos se puede acercar el eje: si los márgenes son de 4 puntos, el gráfico muestra también que el cambio puede ser azar del sorteo.

## Problemas
### Exageración por el eje
Dos barras representan 80 y 90. El eje empieza en 70. ¿Cuántas veces más alta se ve la segunda?
:::respuesta 2
Correcto. En los datos es 1.125 veces.
:::
:::si 1.125
Esa es la razón entre los datos, no entre las barras dibujadas.
:::
:::pista
Resta 70 a cada valor.
:::
:::solución
Las alturas dibujadas son 10 y 20, así que se ve el doble. Los datos dicen $90/80=1.125$.
:::
### Satisfacción en cinco sedes
Hay que mostrar cómo se reparten cuatro respuestas de satisfacción en cinco sedes. ¿Cuál es la mejor opción?
:::opciones
- Cinco barras al 100 %, una por sede, con las respuestas en el mismo orden :: Correcto. Los extremos de cada barra comparten el mismo borde y se comparan de un vistazo.
- Cinco gráficos circulares :: Obliga a comparar ángulos en círculos separados. Son veinte porciones.
- Una barra por sede con la media :: Esconde si una sede tiene a mucha gente en los dos extremos.
:::
:::pista
¿Qué tiene que comparar el lector: respuestas de una sede o sedes entre sí?
:::
:::solución
Se comparan sedes, así que las barras van juntas y alineadas. El primer segmento y el último empiezan en el mismo borde en todas, y son los que mejor se comparan.
:::

## Cuándo no vale
- **A veces un cuadro es mejor.** Si el lector necesita los valores exactos, o son tres números, el gráfico estorba.
- **Una escala logarítmica no lleva barras desde cero,** porque el cero no existe en ella. Para cantidades usa puntos. Para cocientes, las barras salen de 1.
- **El gráfico no reemplaza el error.** Dos barras de alturas distintas parecen siempre una diferencia.
- **Con muchas líneas, dos medidas o miles de puntos** hace falta otra solución: [[graficos-repetidos]], [[doble-eje]] y [[puntos-encimados]].
- **Cómo se escribe en R** un gráfico de barras con sus intervalos está en [[grafico-r]].

## En R
```r
sedes <- c(Norte = 72, Sur = 58, Centro = 64)
barplot(sort(sedes), horiz = TRUE, xlim = c(0, 100), las = 1)   # ordenadas y desde cero
```

## Para el informe
El título lleva la pregunta o el tema, y el pie, la base: "Satisfacción con el servicio, por sede. Base: 420 usuarios."

## Dónde leerlo
<a href="https://clauswilke.com/dataviz/" target="_blank" rel="noreferrer">Fundamentals of Data Visualization</a>, de Claus Wilke, en inglés y gratuito: el capítulo 5 ordena los gráficos por pregunta y el 17 explica por qué una barra empieza en cero.
