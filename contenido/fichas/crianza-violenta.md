---
en: violent discipline, physical punishment, psychological aggression
simbolos: []
alias: [disciplina violenta, castigo físico, gritos a los hijos, maltrato infantil en casa, violent discipline, corregir con golpes]
preguntas: ["¿Cómo pregunto a los padres si les pegan a sus hijos?", "¿Los gritos cuentan?"]
respuesta: "Es la parte de los niños que en el último mes recibió un castigo físico o insultos y gritos de un adulto de su casa. Se pregunta acción por acción."
formula: |
  $$V=\n{1}{f}+\n{2}{g}-\n{3}{a}$$
  1 abajo | castigo físico
  2 arriba | gritos o insultos
  3 abajo | los dos
  lee | la crianza violenta es la parte con castigo físico, más la de gritos, menos la que tiene las dos.
figura: crianza-violenta
confunde:
  - [violencia-encuesta, "**\"El 32 % con castigo físico y el 48 % con gritos: 80 % en total.\"** Es falso: muchos niños reciben los dos y se cuentan dos veces. En la otra ficha una mujer cuenta lo que vive. Aquí contesta, muchas veces, quien lo hace."]
---
## La idea
Si se pregunta "¿usted maltrata a su hijo?", todos dicen que no. Se pregunta de otra manera:

1. **Se empieza por lo que nadie esconde.** "¿Le explicó por qué estuvo mal?, ¿le quitó un permiso?". Esas no son violentas, y sin ellas la lista parecería una acusación.
1. **Se nombran acciones concretas:** lo sacudió, le gritó, le dio una palmada, le dijo tonto o flojo, le pegó con una correa.
1. **Se pregunta por el último mes.** Es reciente y se recuerda.
1. **Se pregunta por "usted o alguien de esta casa".** Así cuenta lo que hizo otro adulto, y a quien contesta le cuesta menos decirlo.

**El indicador de Naciones Unidas** junta el castigo físico y la agresión psicológica. Hoy se mide de 1 a 14 años.

**Una palmada cuenta.** Se define como físico lo que busca causar dolor o molestia, aunque no lastime. Por eso la cifra sorprende: es mucho más de lo que la gente llama maltrato. En el informe se separa **el castigo severo,** como golpes en la cabeza o con un objeto.

**En los hogares con varios niños se suele sortear uno.** Ese niño representa a los demás, y por eso pesa por todos los de su casa.

## Un ejemplo resuelto
Son datos inventados, de 1000 niños: 320 con castigo físico, 480 con gritos o insultos y 240 con los dos:

:::anota
$$\n{1}{32}+\n{2}{48}-\n{3}{24}=56\,\%$$
1 abajo | físico
2 arriba | gritos o insultos
3 abajo | contados dos veces
:::
**Más de la mitad.** De ellos, 24 % recibió solo gritos, 8 % solo físico y 24 % las dos cosas. Severo fue el 4 %.

**Se pregunta también si cree que hace falta pegar para educar.** Dice que sí el 15 %, y castiga físicamente el 32 %. **La mitad lo hace sin creer que sirva.** A esas familias les ayuda más aprender otra manera que oír que está mal.

## Problemas
### Total sin repetir
El 25 % de los niños recibió castigo físico, el 45 % gritos o insultos y el 20 % los dos. ¿Qué porcentaje recibió alguno?
:::respuesta 50
Correcto.
:::
:::si 70
Contaste dos veces a los que reciben los dos.
:::
:::si 90
Sumaste también los que reciben los dos.
:::
:::pista
$25+45-20$.
:::
:::solución
$$25+45-20=50\,\%$$
:::
### Peso del niño elegido
Se entrevistó por un niño en cada hogar. En los 60 hogares de un hijo hay 24 casos, y en los 40 hogares de tres hijos, 28. ¿Qué porcentaje de los niños es?
:::respuesta 60
Correcto.
:::
:::si 52
Ese es el de los hogares. Los niños de casas con tres pesan tres.
:::
:::si 55
Promediaste los dos porcentajes.
:::
:::pista
$(24\cdot1+28\cdot3)/(60\cdot1+40\cdot3)$.
:::
:::solución
$$\frac{24+84}{60+120}=60\,\%$$
:::
### Después de un taller
Padres que fueron a un taller contra los golpes contestan antes y después. El castigo físico que cuentan baja de 32 a 15 %. ¿Se cree?
:::opciones
- A medias: aprendieron también qué respuesta se espera. Se pregunta a los niños mayores o a otro adulto :: Correcto. El taller enseña a contestar tanto como a criar.
- Sí, bajó a la mitad :: Falta saber cuánto es vergüenza nueva.
- No, los padres mienten siempre :: Antes del taller un tercio lo contó.
:::
:::pista
¿Quién contesta y qué oyó en el taller?
:::
:::solución
La primera. También ayuda un [[lista-directa|experimento de lista]] y un grupo sin taller.
:::

## Cuándo no vale
- **Buscar casos.** La encuesta mide a la población. Si aparece un niño en peligro, se sigue el [[aviso-riesgo|protocolo acordado]].
- **Comparar con lo que cuentan los adolescentes.** Ellos hablan de toda su vida o del año, y suelen contar más.
- **Quedarse en el total.** Un grito y una paliza suman igual. Siempre se separa lo severo.

## En R
```r
f <- 0.32; g <- 0.48; a <- 0.24
100 * (f + g - a)                                              # 56
round(100 * weighted.mean(c(24 / 60, 28 / 40), c(60 * 1, 40 * 3)))   # 60
```

## Para el informe
:::anota
"{1:El 56 % de los niños de 1 a 14 años recibió gritos, insultos o castigo físico en el último mes}, {2:según un adulto de su casa}. {3:El castigo severo fue de 4 %}."
1 arriba | todo junto, dicho con sus nombres
2 abajo | quién lo cuenta
3 abajo | lo más grave, aparte
:::

## Dónde leerlo
- <a href="https://worldbank.github.io/sdg-metadata/metadata/en/16-2-1" target="_blank" rel="noreferrer">Naciones Unidas, indicador 16.2.1</a>, abierto, en inglés. Las definiciones y las acciones que se preguntan.
