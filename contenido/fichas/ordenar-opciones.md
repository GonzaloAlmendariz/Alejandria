---
en: ranking question, random responses
simbolos: [h, m]
alias: [pregunta de orden, orden de preferencia, ranking question, posición promedio, rango promedio, top 3]
preguntas: ["¿Cuántas opciones puedo pedir que ordenen?", "¿Cómo analizo una pregunta de primero, segundo y tercero?"]
respuesta: "La persona pone las opciones en orden. Quien ordena sin leer acerca todas las posiciones al medio, y eso se corrige si se sabe cuántos fueron."
formula: |
  $$\bar r_{\text{real}}=\n{1}{m}+\frac{\bar r-m}{\n{2}{h}}$$
  1 arriba | la posición del medio
  2 abajo | parte que ordenó con atención
  lee | la posición real es la del medio más la distancia que se vio, dividida entre la parte que ordenó con atención.
figura: ordenar-opciones
confunde:
  - [mejor-peor, "**\"Si todas las posiciones promedio se parecen, a la gente le da igual.\"** Es falso si muchos ordenaron sin leer. En la otra ficha solo se marcan la mejor y la peor de un grupo chico. Aquí se ordena la lista completa."]
---
## La idea
"Ordene estos problemas del más grave al menos grave." Obliga a elegir: no se puede poner todo en primer lugar.

**Cuesta más de lo que parece.** Ordenar 4 cosas es fácil. Ordenar 12 obliga a comparar muchas veces, y la gente deja de leer. **Con más de 5 o 6 conviene otra cosa:**
- pedir solo las tres primeras, en orden;
- [[mejor-peor|la mejor y la peor]] de un grupo chico;
- [[comparacion-pares|comparar de a dos]].

**Quien no lee, ordena al azar.** En una encuesta de Estados Unidos sobre cuatro opciones, se estimó que cerca del **30 %** lo hizo así. El orden que salió con más frecuencia fue 1, 2, 3, 4: dejar la lista como venía.

**Se mide con una pregunta de prueba,** hecha igual y con una respuesta que se conoce: "ordene estos lugares del más chico al más grande: distrito, provincia, departamento". Y la lista se muestra **en un orden sorteado** para cada persona. Así, quien no lee reparte sus respuestas por igual.

## Un ejemplo resuelto
Son datos inventados. Se ordenan 3 problemas. En la pregunta de prueba acertó el 75 %.

Hay $3\cdot2\cdot1=6$ órdenes posibles, así que quien ordena al azar acierta 1 de cada 6 veces:
:::anota
$$h=\frac{0.75-\n{1}{1/6}}{1-1/6}=0.70$$
1 arriba | los que acertaron de suerte
:::
**El 70 % ordenó con atención.** El agua quedó en la posición 1.65 en promedio. La del medio es 2:
:::anota
$$2+\frac{\n{1}{1.65-2}}{0.70}=1.5$$
1 arriba | lo que se alejó del medio
:::
**Entre los que leyeron, el agua está en 1.5.** Los demás la empujaban hacia el medio.

## Problemas
### Posición al azar
Hay 5 opciones y todos ordenan al azar. ¿Qué posición promedio sale para cada una?
:::respuesta 3
Correcto.
:::
:::si 2.5
Es la mitad de 5. Las posiciones empiezan en 1: el medio de 1 a 5 es otro.
:::
:::si 1
Sería la primera para todos.
:::
:::pista
Promedia 1, 2, 3, 4 y 5.
:::
:::solución
$$\frac{1+5}{2}=3$$
:::
### Corrección de una posición
Hay 4 opciones y el 80 % ordenó con atención. Una opción quedó en la posición 2.1 en promedio. ¿En cuál está entre los que ordenaron con atención?
:::respuesta 2
Correcto.
:::
:::si 1.7
Restaste los 0.4 completos. Falta dividir esa distancia entre 0.8 y partir del medio.
:::
:::si 2.18
Multiplicaste la distancia por 0.8. Eso acerca todavía más al medio.
:::
:::pista
El medio es 2.5.
:::
:::solución
$$2.5+\frac{2.1-2.5}{0.8}=2$$
:::
### Una opción que casi nadie marcó
Se piden las tres primeras de 8. ¿Qué se hace con las que la persona no puso?
:::opciones
- Se informa el porcentaje que la puso entre las tres primeras :: Correcto. No se sabe en qué orden dejó las otras cinco, y así no hace falta suponerlo.
- Se les pone la posición 4 a todas :: Da a la última la misma posición que a la cuarta, y el promedio deja de entenderse.
- Se quitan y se promedia lo demás :: Una opción que solo una persona puso en primer lugar quedaría en la posición 1.
:::
:::pista
¿Qué se sabe de verdad de esas cinco?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **El orden no dice la distancia.** Primero y segundo pueden estar empatados para la persona, o muy lejos.
- **Obliga a elegir entre cosas que valen igual.** Si interesa cuántos aprueban cada una, se pregunta por cada una. Ve [[lista-si-no|sí o no por cada opción]].
- **Por teléfono.** Nadie recuerda siete opciones leídas. Hacen falta tarjetas o pantalla.
- **Los distraídos no son como los demás.** La corrección habla de los que leyeron. Los otros también tienen una opinión, y no se conoce.

## En R
```r
atentos <- function(aciertos, J) (aciertos - 1 / factorial(J)) / (1 - 1 / factorial(J))
real <- function(vista, J, h) (J + 1) / 2 + (vista - (J + 1) / 2) / h
h <- atentos(.75, 3);  c(h, real(1.65, 3, h))    # 0.7 1.5
c(mean(1:5), real(2.1, 4, .8))                   # 3 2
```

## Para el informe
:::anota
"Se ordenaron cuatro problemas, {1:mostrados en un orden al azar}. {2:El 80 % acertó la pregunta de prueba}. {3:El agua quedó en primer lugar para el 46 %}, y las posiciones promedio están corregidas."
1 arriba | nadie gana por ir arriba
2 abajo | cuántos leyeron
3 abajo | la cifra que más se entiende
:::

## Dónde leerlo
- <a href="https://www.cambridge.org/core/product/6960C9B762A182E2C5C064E4F32D26AD/core-reader" target="_blank" rel="noreferrer">Atsusaka y Kim (2025)</a>, abierto y en inglés. La pregunta de prueba, la corrección y el 30 %.
- <a href="https://ojs.ub.uni-konstanz.de/srm/article/view/6209/6063" target="_blank" rel="noreferrer">Moors y otros (2016)</a>, abierto y en inglés. Las mismas personas ordenaron y calificaron 17 aspectos de un trabajo.
