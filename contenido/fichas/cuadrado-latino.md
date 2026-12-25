---
en: Latin square design
simbolos: []
alias: [cuadrado latino, cuadro latino, latin square, dos factores de bloqueo, rotar versiones por semana y lugar, contrabalanceo]
preguntas: ["¿Cómo controlo el lugar y la semana a la vez?", "¿Cómo roto cuatro versiones entre cuatro locales?"]
respuesta: "Es una tabla donde cada versión aparece una vez en cada fila y en cada columna. Aparta dos fuentes de variación, como el lugar y la semana, con pocos datos."
formula: |
  $$\text{grados del resto}=\n{1}{(k-1)}\n{2}{(k-2)}$$
  1 arriba | las versiones, menos una
  2 abajo | y menos dos
  lee | los grados de libertad del resto son k menos uno por k menos dos.
figura: cuadrado-latino
confunde:
  - [bloques, "Aparta una sola fuente de variación. Aquí son dos, y cada combinación de fila y columna lleva una sola versión."]
  - [diseno-cruzado, "Cuando las filas son personas y las columnas, momentos, es un diseño cruzado. Ahí hay que cuidar lo que deja la versión anterior."]
---
## La idea
Se comparan tres formas de atender, A, B y C. Hay tres oficinas y tres semanas. Las oficinas son distintas y las semanas también: en la última hay más gente.

Probar todo con todo serían $3\cdot3\cdot3=27$ pruebas, y en una oficina cabe una sola forma por semana. El cuadrado usa 9:

| | Semana 1 | Semana 2 | Semana 3 |
|:--|:--:|:--:|:--:|
| Oficina 1 | A | B | C |
| Oficina 2 | B | C | A |
| Oficina 3 | C | A | B |

**Cada forma pasa una vez por cada oficina y una vez por cada semana.** Por eso, al promediar las tres A, las tres oficinas y las tres semanas pesan lo mismo que al promediar las tres B.

**El sorteo** consiste en barajar las filas, las columnas y qué letra es cada forma.

Con pocas versiones queda muy poco para estimar el azar: 2 grados de libertad con tres, 6 con cuatro, 12 con cinco. Lo usual es **repetir el cuadrado** con otras oficinas.

## Un ejemplo resuelto
Minutos por trámite, inventados y sin azar para ver la cuenta limpia:

| | Semana 1 | Semana 2 | Semana 3 | Promedio |
|:--|--:|--:|--:|--:|
| Oficina 1 | A 11 | B 16 | C 21 | 16 |
| Oficina 2 | B 18 | C 23 | A 19 | 20 |
| Oficina 3 | C 25 | A 21 | B 26 | 24 |
| Promedio | 18 | 20 | 22 | 20 |

:::anota
$$\bar Y_A=\frac{\n{1}{11}+\n{2}{21}+\n{3}{19}}3=17$$
1 arriba | oficina 1, semana 1
2 abajo | oficina 3, semana 2
3 arriba | oficina 2, semana 3
:::

B promedia 20 y C, 23. Entre A y C hay 6 minutos.

**Con el mismo orden en todas las oficinas,** A en la semana 1, B en la 2 y C en la 3, la diferencia entre C y A saldría de 10: los 6 de la forma de atender y 4 de la semana. No habría cómo separarlos.

## Problemas
### Pruebas necesarias
Cinco versiones de un afiche se rotan entre cinco locales y cinco semanas, en un cuadrado latino. ¿Cuántas pruebas son?
:::respuesta 25 0
Correcto.
:::
:::si 125
Eso sería cruzar todo con todo.
:::
:::si 5
Eso alcanza para una sola fila.
:::
:::pista
Una por cada local y cada semana.
:::
:::solución
$5\cdot5=25$, la quinta parte de las 125 combinaciones.
:::
### Promedio de una versión
En un cuadrado de tres por tres, la versión B obtuvo 40 en el local 1, 46 en el local 2 y 52 en el local 3. El promedio de toda la tabla es 43. ¿Cuánto se aparta B del promedio general?
:::respuesta 3 0
Correcto.
:::
:::si 46
Ese es su promedio. Falta restar el general.
:::
:::si 9
Esa es la distancia de su mayor valor.
:::
:::pista
Promedia los tres valores y resta 43.
:::
:::solución
$(40+46+52)/3-43=3$. Se puede comparar directo porque B pasó por los tres locales y las tres semanas.
:::
### Un cuadrado que no lo es
En una tabla de tres por tres, la oficina 1 usa A, B, C; la 2 usa B, C, A; y la 3 usa B, A, C. ¿Qué problema tiene?
:::opciones
- En la primera semana B aparece dos veces y C, ninguna :: Correcto. Las semanas ya no pesan lo mismo en cada versión.
- A la oficina 3 le falta una versión :: Tiene las tres. El problema está en las columnas.
- Ninguno, porque cada oficina usa las tres :: Hace falta también que cada semana tenga las tres.
:::
:::pista
Lee la tabla por columnas.
:::
:::solución
La columna 1 queda B, B y no tiene C. Es un diseño en bloques por oficina, que sirve, pero ya no aparta la semana.
:::

## Cuándo no vale
- **Si la versión funciona distinto según la oficina o la semana,** el cuadrado no puede verlo y lo mezcla con el azar.
- **Si una versión deja huella en la siguiente,** el cuadrado de arriba no lo corrige: en él, a la A siempre la sigue la B. Hay cuadrados donde cada versión sigue a cada otra las mismas veces.
- **Pide el mismo número** de versiones, filas y columnas, o un múltiplo.
- **Si se pierde una casilla,** ya no está equilibrado y hay que analizarlo con una regresión.

## En R
```r
d <- expand.grid(semana = factor(1:3), oficina = factor(1:3))
d$forma <- factor(c("A","B","C", "B","C","A", "C","A","B"))
d$y <- c(11,16,21, 18,23,19, 25,21,26)
tapply(d$y, d$forma, mean)              # 17 20 23
# con azar: anova(lm(y ~ oficina + semana + forma, d))
```

## Para el informe
"Las tres formas de atención rotaron por las tres oficinas y las tres semanas, de modo que cada una pasó una vez por cada oficina y cada semana."

## Dónde leerlo
El libro de <a href="https://people.math.ethz.ch/~meier/teaching/anova/block-designs.html" target="_blank" rel="noreferrer">Lukas Meier</a> usa cuatro máquinas, cuatro operarios y cuatro días. En inglés.
