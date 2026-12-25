---
en: catastrophic health expenditure, out-of-pocket spending
simbolos: []
alias: [gasto de bolsillo, gasto catastrófico en salud, gasto en medicinas, dificultad económica por salud, catastrophic health expenditure, out of pocket, "3.8.2"]
preguntas: ["¿Cuándo el gasto en salud es demasiado para un hogar?", "¿Qué es un gasto catastrófico?"]
respuesta: "Es demasiado cuando se lleva más del 40 % de lo que queda después de cubrir lo básico. Antes se usaba el 10 % de todo el gasto."
formula: |
  $$\n{1}{\frac{S}{G-L}}>\n{2}{0.40}$$
  1 abajo | gasto en salud entre lo que queda tras lo básico
  2 arriba | el límite
  lee | el gasto en salud, dividido entre el gasto total menos la línea de lo básico, pasa del 40 %.
figura: gasto-salud
confunde:
  - [consumo-hogar, "**\"Si un hogar casi no gasta en salud, está protegido.\"** Es falso: puede ser que no se atienda porque no puede pagar. En la otra ficha se mide todo lo que consume un hogar. Aquí, cuánto le quita la salud a lo demás."]
---
## La idea
**Gasto de bolsillo** es lo que el hogar paga cuando se atiende: consulta, medicinas, análisis. No entra la cuota del seguro ni lo que después le devuelven.

¿Cuándo es demasiado? Hay dos reglas y dan listas distintas de hogares.

- **La regla anterior:** más del 10 % de todo lo que gasta el hogar.
- **La regla de 2025,** que usan ahora la OMS y los Objetivos de Desarrollo Sostenible: más del **40 % de lo que queda** después de lo básico.

**¿Qué es lo básico?** Una línea de pobreza por persona. La oficial se calcula para cada país y sube con lo que gasta el hogar del medio.

**¿Por qué cambió?** Porque el 10 % de un hogar pobre son sus comidas y el 10 % de uno rico, sus vacaciones. La regla nueva mira lo que de verdad se puede mover.

**Un hogar que ya está debajo de la línea no tiene nada que mover.** Con cualquier gasto en salud, se cuenta.

## Un ejemplo resuelto
Son datos inventados. Dos hogares de cuatro personas, con una línea de 400 soles por persona, o 1600 por hogar:

| | Gasto total | En salud | Del total | Queda tras lo básico | De lo que queda |
|:--|--:|--:|--:|--:|--:|
| Hogar A | 3000 | 330 | 11 % | 1400 | 24 % |
| Hogar B | 1800 | 100 | 6 % | 200 | 50 % |

:::anota
$$\frac{100}{1800-\n{1}{1600}}=50\,\%$$
1 abajo | lo básico para cuatro
:::
**Con la regla anterior se cuenta al A. Con la nueva, al B.** El que paga menos soles es el que se queda sin margen.

## Problemas
### Parte de lo que queda
Un hogar de cuatro personas gasta 2600 soles al mes, 300 en salud. La línea es 350 por persona. ¿Qué porcentaje de lo que le queda se va en salud?
:::respuesta 25 %
Correcto. No pasa del 40 %.
:::
:::si 11.5
Dividiste entre todo el gasto. Falta quitarle lo básico.
:::
:::si 13.3
Quitaste la línea de una sola persona. Son cuatro.
:::
:::pista
Lo básico es $4\cdot350$.
:::
:::solución
$$\frac{300}{2600-1400}=0.25$$
:::
### Hogares o personas
En una muestra hay 10 hogares. Dos pasan del límite y tienen 6 personas cada uno. Los otros ocho tienen 3 cada uno. ¿Qué porcentaje de las personas vive en un hogar que pasa del límite?
:::respuesta 33.3 % 0.1
Correcto.
:::
:::si 20
Es el porcentaje de hogares. El indicador cuenta personas.
:::
:::si 50
Dividiste 12 entre las 24 de los otros hogares. El total son 36.
:::
:::pista
Son 12 personas de $12+24$.
:::
:::solución
$$\frac{2\cdot6}{2\cdot6+8\cdot3}=\frac{12}{36}$$
:::
### Un distrito sin gasto
En un distrito alejado, solo el 1 % pasa del límite. En la capital, el 8 %. El informe concluye que el distrito está mejor protegido. ¿Qué falta mirar?
:::opciones
- Cuántos se enfermaron y no se atendieron :: Correcto. Quien no tiene posta cerca o no puede pagar gasta cero. Este número se lee siempre junto con el de cobertura de los servicios.
- Nada, 1 es menor que 8 :: Un gasto de cero puede ser buena salud, un buen seguro o ninguna atención.
- El precio de las medicinas :: Ayuda a explicar. Primero hay que saber si hubo atención.
:::
:::pista
¿Cuánto gasta quien no puede ir al médico?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **El período es corto.** Si se pregunta por cuatro semanas, una operación pone en rojo a pocos hogares y a los demás en cero. En un año el gasto se reparte.
- **Le van a devolver el dinero.** La encuesta suele anotar el pago y no el reembolso. El número queda alto.
- **Se compara con informes anteriores.** El de 10 % y el de 40 % son indicadores distintos. No se unen en una serie.
- **Se quedó justo debajo del límite.** Con 39 % también hay problemas. Conviene mostrar cuántos pasan de varios límites.

## En R
```r
total <- c(A = 3000, B = 1800); salud <- c(A = 330, B = 100)
round(rbind(antes = 100 * salud / total, ahora = 100 * salud / (total - 1600)), 1)     # 11.0 5.6; 23.6 50.0
c(100 * 300 / (2600 - 4 * 350), 100 * 12 / 36)                                         # 25.00000 33.33333
# Un hogar bajo la línea se cuenta si gastó algo: pasa <- ifelse(total <= linea, salud > 0, salud / (total - linea) > .4)
```

## Para el informe
:::anota
"{1:El 7 % de las personas} vive en un hogar donde {2:el gasto de bolsillo en salud supera el 40 % de lo que queda tras lo básico}. {3:El 12 % de los enfermos no se atendió por falta de dinero}."
1 arriba | personas, y no hogares
2 abajo | la regla de 2025
3 abajo | los que gastan cero
:::

## Dónde leerlo
- <a href="https://unstats.un.org/sdgs/metadata/files/Metadata-03-08-02.pdf" target="_blank" rel="noreferrer">Ficha del indicador 3.8.2, Naciones Unidas</a>, abierta y en inglés. La definición de 2025, la línea que usa y sus límites.
- <a href="https://worldbank.github.io/sdg-metadata/metadata/es/3-8-2" target="_blank" rel="noreferrer">La definición anterior, en español</a>, abierta. Con 10 % y 25 % del gasto total.
