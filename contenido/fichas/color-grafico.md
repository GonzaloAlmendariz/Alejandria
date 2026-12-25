---
en: color in charts, contrast ratio, colour blindness
simbolos: ["L_1", "L_2"]
alias: [colores de un gráfico, daltonismo, contraste, contraste de color, paleta de colores, accesibilidad, color blindness, rojo y verde, semáforo]
preguntas: ["¿Qué colores uso?", "¿Por qué no conviene rojo y verde?"]
respuesta: "Pocos colores, cada uno con un significado, y nunca como única señal. Cerca de 8 de cada 100 hombres distinguen mal algunos colores, casi siempre el rojo del verde."
formula: |
  $$\text{contraste}=\frac{\n{1}{L_1}+0.05}{\n{2}{L_2}+0.05}$$
  1 arriba | luz del color más claro, de 0 a 1
  2 abajo | luz del más oscuro
  lee | el contraste es la luz del color claro más cinco centésimas, entre la del oscuro más cinco centésimas.
calculadora: color-grafico
confunde:
  - [mapas-coropletas, "Ahí se decide en qué valor cambia el color. Aquí, qué colores usar y cuántos."]
---
## La idea
El color hace tres trabajos distintos, y cada uno pide otra clase de paleta:

| Trabajo | Paleta | Ejemplo |
|:--|:--|:--|
| Separar grupos | Hasta cuatro colores bien distintos | Costa, sierra, selva |
| Mostrar una cantidad | Un solo color, de claro a oscuro | Pobreza por distrito |
| Mostrar dos lados de un punto medio | Dos colores que se aclaran al centro | De acuerdo y en desacuerdo |

**Casi siempre basta con uno.** Un color para lo que se señala y gris para lo demás. Si cada barra tiene un color distinto, el lector busca qué significa, y no significa nada.

**El color no va solo.** El rojo y el verde juntos son la pareja que más se confunde. Se agrega otra señal: el nombre al lado de la línea, un signo o un orden. La prueba es imprimirlo en blanco y negro.

**El contraste se mide.** Va de 1, el mismo color, a 21, negro sobre blanco. Las normas de accesibilidad piden 4.5 para el texto y 3 para las líneas y barras.

**El mismo color, lo mismo siempre.** Si la costa es azul en la página 3, es azul en la 40.

## Un ejemplo resuelto
En una reunión hay 20 hombres. ¿Qué probabilidad hay de que alguno distinga mal los colores?
:::anota
$$1-\n{1}{0.92^{20}}=1-0.189=\n{2}{81\,\%}$$
1 abajo | que los veinte los distingan bien
2 arriba | casi seguro hay alguien
:::

Un semáforo de rojo y verde sin palabras deja a esa persona fuera de la reunión. Con "Cumplido" y "Atrasado" escritos, no.

## Problemas
### Alguien en la sala
En un taller hay 25 hombres. Si el 8 % distingue mal algunos colores, ¿qué probabilidad hay de que haya al menos uno?
:::respuesta 87.6 % 0.2
Correcto.
:::
:::si 12.4
Esa es la probabilidad de que no haya ninguno.
:::
:::si 200
Sumaste 8 % por persona. Una probabilidad no pasa de 100.
:::
:::pista
Primero, que ninguno: $0.92^{25}$.
:::
:::solución
$1-0.92^{25}=1-0.124=87.6\,\%$. Entre las mujeres es mucho menos común: 0.5 %.
:::
### Contraste de un texto
Un gris claro tiene una luz de 0.45 y va sobre blanco, que tiene 1. ¿Cuál es el contraste?
:::respuesta 2.1 0.01
Correcto. No llega a 4.5, así que no sirve para texto.
:::
:::si 2.22
Falta sumar 0.05 arriba y abajo.
:::
:::pista
$1.05$ arriba.
:::
:::solución
$1.05/0.50=2.1$. Tampoco llega a 3, lo que se pide para una línea.
:::
### Doce colores
Un gráfico de barras muestra el gasto de 12 oficinas, cada una con su color y una leyenda. ¿Qué cambias?
:::opciones
- Un solo color y el nombre al lado de cada barra :: Correcto. El color no decía nada que el nombre no diga mejor.
- Colores más fuertes, para que se distingan :: Doce colores distinguibles no existen, y la leyenda seguiría ahí.
- Un color por cada nivel de gasto :: El largo de la barra ya muestra el gasto.
:::
:::pista
¿Qué dato lleva el color?
:::
:::solución
Si interesa una oficina, esa va en color y las otras once en gris.
:::

## Cuándo no vale
- **El color tiene significados propios.** Rojo se lee como malo aunque sea un partido político. Se respetan los colores que el lector ya conoce.
- **El contraste no lo es todo.** Dos colores pueden tener contraste con el fondo y confundirse entre sí.
- **El 8 % es de poblaciones europeas.** En otras la proporción cambia, y casi siempre es menor.

## En R
```r
luz <- function(rgb) { v <- rgb / 255; v <- ifelse(v <= .04045, v / 12.92, ((v + .055) / 1.055)^2.4); sum(c(.2126, .7152, .0722) * v) }
contraste <- function(a, b) { L <- sort(c(luz(a), luz(b)), decreasing = TRUE); (L[1] + .05) / (L[2] + .05) }
c(contraste(c(255, 255, 255), c(0, 0, 0)), contraste(c(255, 255, 255), c(29, 74, 148)))    # 21 y 8.5
1 - .92^c(20, 25)                                                        # 0.811 y 0.876
```
`hcl.colors(4, "viridis")` da una paleta que se distingue también en blanco y negro.

## Para el informe
Nada que escribir. Se revisa antes de entregar: imprimir una página en blanco y negro y ver si todavía se entiende.

## Dónde leerlo
<a href="https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-colours-in-charts" target="_blank" rel="noreferrer">La guía de colores del gobierno británico</a>, en inglés: cuántos usar y qué contraste piden las normas. Los errores comunes, en el <a href="https://clauswilke.com/dataviz/color-pitfalls.html" target="_blank" rel="noreferrer">capítulo 19</a> del libro de Claus Wilke.
