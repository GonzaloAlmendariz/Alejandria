---
en: survey methodology statement
simbolos: ["±"]
alias: [ficha técnica, ficha técnica de encuesta, metodología de la encuesta, margen de error publicado, transparencia, AAPOR, encuesta electoral, leer una encuesta]
preguntas: ["¿Cómo sé si una encuesta publicada es seria?", "¿Qué debe decir una ficha técnica?", "¿El margen de error que publican es verdadero?"]
respuesta: "Busca cómo eligieron a la gente antes que cuántos eran. Después revisa si el margen usa ese diseño y cuántos no contestaron."
formula: '\text{margen}=1.96\sqrt{\text{deff}\cdot\frac{0.25}n}'
figura: ficha-tecnica
calculadora: deff
confunde:
  - [intervalo, "El margen de la ficha es el de un porcentaje cercano a 50 con toda la muestra. Cada dato y cada subgrupo tiene el suyo."]
---
## La idea
Una ficha técnica dice cómo se hizo una encuesta. Léela en este orden:

1. **¿De quién habla?** "Personas de 18 a más años en zonas urbanas" no es "los peruanos".
1. **¿De dónde salió la lista?** Un padrón, un mapa de manzanas, números de teléfono, gente que hizo clic.
1. **¿Hubo sorteo en todas las etapas?** Si al final el encuestador elige por cuotas de sexo y edad, la probabilidad de cada persona no se conoce.
1. **¿Cuántos lugares y cuántas entrevistas en cada uno?** De ahí sale el [[deff|efecto de diseño]].
1. **¿Cuántos contestaron?** Entre los elegidos, no entre los que abrieron la puerta.
1. **¿Cómo se ponderó?**
1. **¿El margen considera el diseño?**

**Una cuenta que descubre mucho.** Calcula $98/\sqrt n$. Si coincide con el margen publicado, usaron la fórmula de una muestra simple. Si el diseño fue por manzanas, el margen verdadero es mayor.

## Un ejemplo resuelto
El Barómetro de las Américas 2023 en el Perú declara ±2.5 puntos con 1535 casos. $98/\sqrt{1535}=2.50$: es el margen de una muestra simple, aunque el diseño tuvo varias etapas y estratos.

Si el efecto de diseño fuera 1.5, el margen sería $2.5\cdot\sqrt{1.5}=3.1$. Ese 1.5 es una suposición mía para ver el orden de magnitud. Con la base de datos se puede calcular el real, pregunta por pregunta.

:::nota No es un pecado raro
Muchas encuestas serias publican el margen simple porque es corto de explicar. Lo importante es que tú sepas que se queda corto.
:::

## Problemas
### Rehacer el margen
Una ficha dice: "1000 entrevistas en 100 manzanas, margen de ±3.1 puntos". Supón una correlación intraclase de 0.08. ¿Cuál es el margen con el diseño?
:::respuesta 4.06 0.05
Correcto: un punto más de lo publicado.
:::
:::si 3.1
Ese es el de una muestra simple.
:::
:::si 5.33
Multiplicaste por el efecto de diseño. Va su raíz.
:::
:::pista
Son 10 por manzana. El efecto de diseño es $1+9\cdot0.08$.
:::
:::solución
$\text{deff}=1.72$ y $3.1\cdot\sqrt{1.72}\approx4.06$.
:::
### ¿Qué dato falta?
"Encuesta a 2400 personas mayores de edad, por internet, con cuotas de sexo, edad y región. Margen de error de ±2 puntos." ¿Cuál es el problema más grave?
:::opciones
- No hubo sorteo, así que ese margen no significa lo que dice :: Correcto. La fórmula mide el azar de un sorteo, y aquí no lo hubo.
- 2400 personas son pocas para un país :: Son muchas. El tamaño de la población casi no importa.
- El margen debería ser de 1 punto :: $98/\sqrt{2400}=2.0$. La cuenta está bien hecha, para otro tipo de muestra.
:::
:::pista
¿Quién decidió qué personas entraban?
:::
:::solución
La primera. Puede ser útil igual, con otras defensas: [[mal-elegidos|muchos, pero mal elegidos]].
:::

## Cuándo no vale
- **Una ficha impecable no asegura preguntas neutrales.** Pide también el cuestionario.
- **El margen general no sirve para un subgrupo.** Con 200 casos de los 1000, es más del doble.
- **Un margen no incluye** a quienes no contestaron ni a quienes no estaban en la lista.

## En R
```r
margen <- function(n, b = 1, icc = 0)
  196 * sqrt(0.25 * (1 + (b - 1) * icc) / n)
margen(1535)             # 2.5
margen(1000, 10, 0.08)   # 4.06
```

## Para el informe
"Muestra probabilística en tres etapas, estratificada por región: 100 manzanas, 10 viviendas por manzana y un adulto sorteado por vivienda. Respondió el 62 % de los elegidos. Margen de ±4.1 puntos para un porcentaje de 50, con el efecto de diseño incluido."

## Dónde leerlo
@lohr(16.5) repasa la calidad de una encuesta como un todo. La asociación AAPOR publica una lista de lo que toda encuesta debería declarar.
