---
en: plotting Likert scales, diverging stacked bars, net balance
simbolos: []
alias: [gráfico de escala Likert, barras divergentes, saldo de opinión, saldo neto, balance de respuestas, top two box, dos respuestas más altas, barras apiladas al 100]
preguntas: ["¿Cómo dibujo una pregunta de acuerdo?", "¿Dónde pongo el ni de acuerdo ni en desacuerdo?"]
respuesta: "Se usa una barra de 100 % por pregunta, siempre con el mismo orden de respuestas. El saldo resume en un número: porcentaje a favor menos porcentaje en contra."
formula: |
  $$\text{saldo}=\n{1}{\%\text{ a favor}}-\n{2}{\%\text{ en contra}}$$
  1 abajo | de acuerdo y muy de acuerdo
  2 arriba | en desacuerdo y muy en desacuerdo
  lee | el saldo es el porcentaje a favor menos el porcentaje en contra.
figura: acuerdo-grafico
confunde:
  - [likert, "Ahí se modela la escala para comparar grupos. Aquí se dibuja y se resume para un informe."]
  - [nps, "El NPS es un saldo de otra pregunta, de 0 a 10, con sus propios cortes."]
---
## La idea
Hay dos dibujos habituales para diez afirmaciones con cinco respuestas:

- **Barra de 100 %.** Todas empiezan y terminan en el mismo lugar. Se comparan muy bien los dos extremos, porque comparten borde. Las respuestas del medio se comparan mal.
- **Barra que sale del centro.** Lo que está en contra va a la izquierda y lo que está a favor, a la derecha. Se ve de un vistazo hacia qué lado se inclina cada pregunta. Las porciones de un mismo lado se comparan mal.

**El centro es el problema de la segunda.** Si la respuesta neutra se parte en dos mitades, el gráfico dice que la mitad está casi a favor y la otra casi en contra, y eso no lo dijo nadie. Se dibuja aparte, a un costado.

**El orden de las respuestas no cambia** de una barra a otra. El de las preguntas sí: de mayor a menor acuerdo.

**El saldo** es un buen resumen para ordenar y seguir en el tiempo. No reemplaza al gráfico, porque dos situaciones muy distintas dan el mismo saldo.

## Un ejemplo resuelto
Dos barrios contestan si quieren un parque nuevo:

| | A favor | Neutro | En contra |
|:--|--:|--:|--:|
| Barrio A | 55 % | 5 % | 40 % |
| Barrio B | 20 % | 75 % | 5 % |

:::anota
$$\n{1}{55-40}=15\qquad\n{2}{20-5}=15$$
1 abajo | un barrio dividido
2 arriba | un barrio al que le da igual
:::

El saldo es el mismo y lo que hay que hacer, no. En el A habrá conflicto. En el B falta informar.

## Problemas
### Saldo de una pregunta
Un 48 % está de acuerdo, un 19 % es neutro y un 33 % está en desacuerdo. ¿Cuál es el saldo?
:::respuesta 15 puntos 0.1
Correcto.
:::
:::si 81
Los sumaste. Esos son los que tienen una opinión.
:::
:::si 29
Restaste los neutros. Se resta quienes están en contra.
:::
:::pista
A favor menos en contra.
:::
:::solución
$48-33=15$ puntos a favor.
:::
### Respuesta neutra
En una pregunta, el 45 % marcó "ni de acuerdo ni en desacuerdo". ¿Cómo se muestra?
:::opciones
- Con su porción y su porcentaje, en un color suave :: Correcto. Que casi la mitad no se incline es un resultado.
- Se quita y se recalcula sobre los demás :: Cambia los porcentajes. Un 30 % pasaría a verse como 55 %.
- Se reparte mitad y mitad entre los dos lados :: Inventa opiniones.
:::
:::pista
¿Qué dijo esa gente?
:::
:::solución
"No sabe" es otra cosa y va aparte: esa persona no se ubicó en la escala.
:::
### Comparación de la segunda respuesta
En barras de 100 %, el lector quiere comparar "de acuerdo", que va segunda, entre ocho preguntas. ¿Qué ayuda más?
:::opciones
- Escribir el porcentaje dentro de cada porción :: Correcto. Como no comparten borde, el largo se compara mal y el número lo resuelve.
- Colores más distintos :: Se distinguirían mejor las porciones, no sus largos.
- Ordenar las preguntas al azar :: Lo haría más difícil.
:::
:::pista
¿Todas las porciones "de acuerdo" empiezan en el mismo lugar?
:::
:::solución
Si esa respuesta es la importante, se puede hacer un gráfico solo con ella, en barras simples.
:::

## Cuándo no vale
- **Si las preguntas están escritas en sentidos contrarios,** "me siento seguro" y "me da miedo salir", estar de acuerdo no es siempre bueno. Se invierte una o se separan.
- **Al sumar las dos respuestas a favor,** se suma antes de redondear. Mira [[redondeo-total]].
- **El saldo tiene más margen que un porcentaje,** a veces casi el doble: [[diferencia-opciones|diferencia entre dos opciones]].

## En R
```r
A <- c(favor = 55, neutro = 5, contra = 40); B <- c(favor = 20, neutro = 75, contra = 5)
sapply(list(A = A, B = B), function(p) p[["favor"]] - p[["contra"]])     # 15 y 15
barplot(cbind(A, B), horiz = TRUE, col = c("#1d4a94", "#dddddd", "#b3261e"), las = 1)
```

## Para el informe
"Pregunta: ¿Está de acuerdo con construir un parque nuevo? Base: 210 vecinos. El 55 % está a favor, el 40 % en contra y al 5 % le da igual."

## Dónde leerlo
<a href="https://www.jstatsoft.org/article/view/v057i05" target="_blank" rel="noreferrer">Heiberger y Robbins, 2014</a>, en inglés, defienden las barras que salen del centro. <a href="https://www.datawrapper.de/blog/divergingbars" target="_blank" rel="noreferrer">Datawrapper</a> explica por qué prefiere las de 100 %. Conviene leer a los dos.
