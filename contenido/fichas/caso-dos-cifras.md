---
en: worked case, reconciling two surveys
simbolos: []
alias: [caso resuelto de dos encuestas distintas, dos estudios dan cifras distintas, reconciliar cifras, por qué no coinciden dos encuestas]
preguntas: ["Un estudio dice 42 % y otro 48 %. ¿Cuál está mal?", "¿Cómo explico por qué dos encuestas no coinciden?"]
respuesta: "Dos estudios dan 42 y 48 %. Se comparan solo las partes comparables, y de los seis puntos, cinco vienen de que uno no entrevistó en zona rural."
confunde:
  - [juntar-rondas, "Allí las dos encuestas miden lo mismo y se combinan. Aquí primero se averigua por qué difieren."]
  - [kitagawa, "Reparte una diferencia cuando se conocen todos los grupos de los dos lados. Aquí a uno le falta un grupo entero."]
---
## La idea
**El pedido.** El directorio tiene dos cifras de cuánta gente conoce la marca: 42 % en el estudio propio y 48 % en uno que compró. Quiere saber cuál es la buena.

Muchas veces **las dos están bien y contestan preguntas distintas.** Antes de buscar un error se llena esta tabla con las dos fichas técnicas:

| | Estudio A | Estudio B |
|:--|:--|:--|
| Población | Adultos de todo el país | Adultos de ciudades |
| Entrevistas | 1200 | 800 |
| Cómo se preguntó | En persona | Por teléfono |
| Pregunta | ¿Conoce la marca X? | ¿Conoce la marca X? |
| Fechas | Marzo | Abril |

**El orden de las sospechas:**

1. ¿Es la misma población? [[marco]]
1. ¿Es la misma pregunta, con las mismas opciones? [[cambio-pregunta]]
1. ¿Se divide entre los mismos? Todos, o solo quienes respondieron.
1. ¿Se preguntó de la misma manera? [[modo]]
1. ¿Lo que queda cabe en el margen? [[dos-proporciones]]

## Un ejemplo resuelto
En el estudio A, con datos inventados, 900 entrevistas son de ciudad y 300 rurales:

| Estudio A | Entrevistas | Conocen |
|:--|--:|--:|
| Ciudad | 900 | 47 % |
| Rural | 300 | 27 % |
| Total | 1200 | 42 % |

**1. Se compara ciudad con ciudad.** 47 % en A y 48 % en B. De los 6 puntos queda 1.
:::anota
$$48-42=\n{1}{(47-42)}+\n{2}{(48-47)}=5+1$$
1 abajo | B no tiene zona rural
2 abajo | lo que falta explicar
:::

**2. Se mira si ese punto cabe en el margen.** El error de la diferencia entre 900 y 800 entrevistas es de 2.4 puntos, y el margen, de casi 5. Un punto no llama la atención.

**3. Se responde.** Para hablar del país, 42 %. Para hablar de las ciudades, cerca de 47 %. No se promedian las dos cifras.

**Lo que esto no descarta:** que el teléfono y el mes hayan movido la cifra en sentidos contrarios. Se escribe como posible.

## Problemas
### Parte por población
Un estudio nacional da 30 %. Uno de solo jóvenes da 45 %. Entre los jóvenes del estudio nacional sale 43 %. ¿Cuántos puntos de los 15 vienen de la población distinta?
:::respuesta 13 0 puntos
Correcto. Quedan 2 por explicar.
:::
:::si 2
Eso es lo que queda después de comparar jóvenes con jóvenes.
:::
:::si 15
Esa es toda la diferencia.
:::
:::pista
De 30 a 43 cambia solo la población.
:::
:::solución
$43-30=13$ y $45-43=2$.
:::
### Total desde las partes
En un estudio, 600 personas son de la costa y 200 de la sierra. Conocen el programa 50 % y 30 %. ¿Qué porcentaje lo conoce en total?
:::respuesta 45 0 %
Correcto.
:::
:::si 40
Promediaste los dos porcentajes sin mirar que hay tres veces más personas en la costa.
:::
:::si 360
Esas son las personas que lo conocen.
:::
:::pista
$(300+60)/800$.
:::
:::solución
$360/800=45$ %. Si la muestra no respeta cuánta gente vive en cada zona, se usan los pesos.
:::
### Preguntas distintas
El estudio A pregunta "¿qué marcas conoce?" sin leer nombres. El B lee una lista. A da 20 % y B, 65 %. ¿Qué se informa?
:::opciones
- Las dos cifras, con el nombre de lo que mide cada una :: Correcto. Una es recuerdo espontáneo y la otra, con ayuda. No se espera que coincidan.
- El promedio, 42.5 % :: No mide ninguna de las dos cosas.
- La de B, porque es más alta y reciente :: Ser más alta es lo esperable cuando se lee la lista.
:::
:::pista
¿Qué hace la persona en cada caso, recordar o reconocer?
:::
:::solución
La diferencia es de la pregunta: [[conocimiento-marca]].
:::

## Cuándo no vale
- **Si no se tiene la base de los dos estudios,** se compara lo que permitan sus tablas publicadas. A veces la explicación no se puede comprobar.
- **Buscar hasta que cuadre** es un riesgo. Con suficientes cortes, algo siempre explica la diferencia. Se empieza por lo que ya se sabía distinto.
- **Que dos cifras coincidan no prueba que estén bien.** Pueden tener el mismo problema.
- **Con pocas entrevistas** casi cualquier diferencia cabe en el margen.

## En R
```r
(900 * 47 + 300 * 27) / 1200                            # 42
e <- 100 * sqrt(0.47 * 0.53 / 900 + 0.48 * 0.52 / 800)
c(error = e, margen = 1.96 * e)                         # 2.4 4.8
```

## Para el informe
"La diferencia con el estudio B se debe sobre todo a que este no incluye zona rural. Entre personas de ciudad, los dos dan casi lo mismo: 47 y 48 %. Para el total del país, la cifra es 42 %."

## Dónde leerlo
La ficha [[ficha-tecnica]] dice qué pedir de cada estudio, y [[error-total]] ordena todo lo que puede hacerlos distintos. Los datos de este caso son inventados.
