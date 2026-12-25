---
en: forced-choice versus check-all-that-apply
simbolos: []
alias: [marque todas las que correspondan, lista de opciones, opción por opción, sí o no en cada opción, check all that apply, select all, forced choice]
preguntas: ["¿Pido que marquen todas las que apliquen o pregunto una por una?", "¿Por qué en papel marcan menos cosas?"]
respuesta: "Pedir sí o no en cada opción hace pensar en todas. Con \"marque todas\" se marca menos, y una casilla vacía no dice si la persona leyó."
formula: |
  $$\n{1}{\text{sin marcar}}=\text{no le pasó}+\n{2}{\text{no la vio}}$$
  1 arriba | una sola casilla vacía
  2 abajo | se queda en las primeras
  lee | las casillas vacías juntan a quien no le pasó y a quien no la vio.
figura: lista-si-no
confunde:
  - [varias-menciones, "**\"Si no marcó la opción, la respuesta es no.\"** Es falso: también puede ser que no la leyó. En la otra ficha se calculan porcentajes cuando hay varias respuestas. Aquí se decide cómo preguntar para tenerlas."]
---
## La idea
"¿Cuáles de estas cosas le han pasado? **Marque todas las que correspondan.**" La persona marca dos o tres y sigue. Es natural: ya contestó algo.

**Con sí o no en cada una, tiene que pararse en todas:**

| | Sí | No |
|:--|:-:|:-:|
| Le cobraron de más en un taller | ○ | ○ |
| Perdió su trabajo | ○ | ○ |
| Se quedó sin seguro | ○ | ○ |

**Un experimento con 4581 personas en Estados Unidos** sorteó los dos formatos con doce experiencias. Con sí o no, **las doce** salieron más altas, unos 8 puntos en promedio:

| | Marque todas | Sí o no |
|:--|--:|--:|
| Le cobró de más un mecánico o reparador | 36 % | **52 %** |
| Perdió el empleo y le costó hallar otro, él o su familia | 51 % | **63 %** |
| El seguro le negó una atención | 13 % | **19 %** |

**El orden casi no cambió.** Si solo se quiere saber qué es lo más frecuente, los dos sirven. Si se quiere el porcentaje, va sí o no.

**Lo que no se arregla después.** Al recibir la base de "marque todas", una casilla vacía puede ser un no, algo que no leyó o que ya no quiso seguir. Con sí o no, un vacío es un vacío.

## Un ejemplo resuelto
Son datos inventados. A la mitad de 800 personas, por sorteo, se le pide marcar y a la otra mitad, sí o no. En "falta de agua" marcan 120 de 400 y dicen sí 160 de 400:
:::anota
$$\frac{160}{400}-\frac{\n{1}{120}}{400}=0.10$$
1 arriba | los que marcaron la casilla
:::
**Son 30 % y 40 %.** Diez puntos salen del formato. De los que habrían dicho sí, 40 de 160, la cuarta parte, dejó la casilla vacía.

**Lo que cuesta.** La lista tiene 12 opciones. Marcar toma 2 segundos por opción y contestar sí o no, 4: son 24 segundos más.

## Problemas
### Tiempo de una lista
Una lista tiene 12 opciones. Leer y marcar toma 2 segundos por opción. Contestar sí o no toma 5. ¿Cuántos segundos agrega el segundo formato?
:::respuesta 36
Correcto.
:::
:::si 60
Es todo lo que toma. Falta restar lo que tomaba marcar.
:::
:::si 3
Es lo que agrega una sola opción.
:::
:::pista
Cada opción agrega 3 segundos.
:::
:::solución
$$12\cdot(5-2)=36$$
:::
### Dos años, dos formatos
En 2024 se pidió marcar todas y el 20 % marcó "robo". En 2025 se pidió sí o no y fue el 29 %. ¿Subieron los robos?
:::opciones
- No se sabe, el formato solo puede dar esa diferencia :: Correcto. En el experimento de arriba, el cambio de formato movió una opción hasta 16 puntos.
- Sí, nueve puntos :: Se cambiaron dos cosas a la vez: el año y la pregunta.
- Sí, si las muestras son grandes :: Más gente repite el mismo efecto.
:::
:::pista
¿Qué más cambió entre los dos años?
:::
:::solución
La primera. Para poder comparar, en 2025 se le da el formato viejo a una parte de la muestra, por sorteo.
:::
### Una lista de cuarenta opciones
Se quiere saber qué comió la persona, con 40 alimentos. ¿Qué conviene?
:::opciones
- Agruparlos en ocho grupos, sí o no en cada uno, y abrir los que tengan sí :: Correcto. Se contesta sobre todos sin leer cuarenta filas seguidas.
- Marque todas, para que sea rápido :: Los de la mitad de la lista quedarán vacíos sin que se sepa por qué.
- Sí o no en los cuarenta, de corrido :: A la fila veinte la persona marca "no" sin leer.
:::
:::pista
¿Cómo hacer que piense en todo sin cansarla?
:::
:::solución
La primera. Los grupos se preguntan juntos, y los detalles después. Ve [[preguntas-filtro|preguntas filtro]].
:::

## Cuándo no vale
- **La lista es corta y excluyente.** "¿Qué transporte usó hoy?" con cuatro opciones se contesta bien marcando.
- **La gente tiende a decir que sí.** Con frases de opinión, sí o no sube el "sí" de más. Ayuda poner la respuesta completa: "Sí, me ha pasado".
- **El encuestador lee cada opción.** En persona ya es sí o no, siempre que lea todas y espere.
- **Se quiere lo que la persona recuerda sola.** Entonces no se muestra lista. Se anota lo que dice.

## En R
```r
marco <- 120 / 400; dijo <- 160 / 400
c(marco, dijo, puntos = dijo - marco, vacios = 1 - marco / dijo)      # 0.30 0.40 0.10 0.25
12 * (5 - 2)                                                           # 36
```

## Para el informe
:::anota
"{1:Se pidió sí o no en cada una de las doce experiencias}. {2:El 40 % dijo haber tenido cortes de agua}. {3:El orden de las doce se sorteó en cada entrevista}."
1 arriba | el formato, para poder comparar
2 abajo | la base son todos
3 abajo | ninguna gana por ir primero
:::

## Dónde leerlo
- <a href="https://www.pewresearch.org/methods/2019/05/09/when-online-survey-respondents-only-select-some-that-apply/" target="_blank" rel="noreferrer">Pew Research Center (2019)</a>, abierto y en inglés. El experimento con las doce experiencias.
- <a href="https://www.upf.edu/documents/3966940/3986764/RECSM_wp030.pdf" target="_blank" rel="noreferrer">Revilla (2013)</a>, abierto y en inglés. En México, de siete actividades políticas se declararon 1.88 con sí o no, y 1.53 al marcar.
