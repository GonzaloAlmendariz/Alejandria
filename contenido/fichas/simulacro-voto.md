---
en: mock ballot poll, secret ballot simulation
simbolos: []
alias: [simulacro de votación, cédula de práctica, voto secreto en encuesta, réplica de la cédula, mock ballot, simulated ballot]
preguntas: ["¿Por qué el simulacro da distinto que la encuesta?", "¿Qué es un simulacro de votación?"]
respuesta: "Es una encuesta donde la persona marca una cédula parecida a la real, sin decir en voz alta su voto. Muestra cuántos votos saldrían blancos o nulos."
formula: |
  $$v=\frac{\n{1}{a}}{\n{2}{100-n-z}}$$
  1 arriba | votos de la opción
  2 abajo | sin blancos, nulos ni los que no contestan
  lee | los votos válidos de una opción son los suyos, entre cien menos los nulos y blancos y menos los que no contestaron.
figura: simulacro-voto
confunde:
  - [conteo-rapido, "**\"En el simulacro bajó: está perdiendo apoyo.\"** Es falso si solo cambió la manera de preguntar. En la otra ficha se cuentan votos de verdad, después de la elección. Aquí se practica antes."]
---
## La idea
En la encuesta se pregunta: "Si las elecciones fueran mañana, ¿por quién votaría?". En el simulacro se entrega una **réplica de la cédula,** la persona la marca y la deposita. Se parece más a lo que hará el domingo.

**Qué cambia:**

- **Nadie escucha.** Quien tenía vergüenza de decirlo, lo marca.
- **Aparecen los errores.** Dos marcas donde iba una, un número mal puesto. Eso es un voto nulo, y en una pregunta no se ve.
- **Desaparece el "no sé".** Con la cédula en la mano hay que marcar algo o dejarla en blanco.

**Un caso real.** El 5 y 6 de marzo de 2026, Ipsos hizo las dos cosas en el Perú, con el mismo tipo de muestra y para presidente:

| | Encuesta | Simulacro |
|:--|--:|--:|
| Personas | 1202 | 1182 |
| Blanco, viciado o ninguno | 20 % | 34.8 % |
| No precisa | 12 % | no hay |

**Los dos suman algo parecido: 32 y 34.8 %.** Es lo que se vería si, con la cédula en la mano, quienes "no precisan" terminan sin elegir a nadie.

**En el Perú el reglamento lo trata aparte.** Su informe lleva la cédula que se usó. Encuestas y simulacros se pueden difundir hasta el domingo anterior a la elección. La ficha técnica debe decir quién pagó, a quién representa, cuántas personas, margen de error y puntos de muestreo, entre otros datos.

## Un ejemplo resuelto
Son datos inventados, de una misma semana:

| De cada 100 | Encuesta | Simulacro |
|:--|--:|--:|
| Opción A | 18 | 17 |
| Opción B | 15 | 13 |
| Otras | 35 | 35 |
| Blanco, nulo o ninguno | 20 | 35 |
| No precisa | 12 | 0 |

:::anota
$$\frac{18}{\n{1}{68}}=26.5\,\%\qquad\frac{17}{\n{2}{65}}=26.2\,\%$$
1 abajo | válidos en la encuesta
2 abajo | válidos en el simulacro
:::
**A no cambió.** Sobre el total baja un punto. Sobre los válidos, que es como se anuncia el resultado oficial, está igual.

**Lo nuevo es el 35 % que no elige a nadie.** Es una de cada tres personas.

## Problemas
### Votos válidos en el simulacro
En un simulacro, A saca 21 de cada 100 cédulas. Hay 18 en blanco y 12 nulas. ¿Qué porcentaje de los votos válidos tiene A?
:::respuesta 30
Correcto.
:::
:::si 21
Ese es sobre todas las cédulas.
:::
:::si 25.6
Quitaste solo las cédulas en blanco. Las nulas tampoco son válidas.
:::
:::pista
Válidas: $100-18-12$.
:::
:::solución
$$\frac{21}{70}=30\,\%$$
:::
### Nulos por error
En la encuesta, 240 de 1200 dicen que votarían en blanco o nulo. En el simulacro, con otras 1200 personas, hay 390 cédulas en blanco o nulas. ¿Cuántos puntos más son?
:::respuesta 12.5
Correcto. Parte son personas que no precisaban y parte, errores al marcar.
:::
:::si 150
Esas son cédulas, no puntos.
:::
:::si 62.5
Eso es cuánto creció respecto de los 240, no en puntos.
:::
:::pista
$390/1200-240/1200$.
:::
:::solución
$$32.5-20=12.5$$
:::
### Comparación en el tiempo
En febrero hubo encuesta y A sacó 24 %. En marzo hubo simulacro y sacó 19 %. Un titular dice "A se desploma". ¿Qué falta?
:::opciones
- Comparar encuesta con encuesta, o las dos sobre votos válidos :: Correcto. Cambió la manera de preguntar, y eso solo ya baja la cifra.
- Nada, son cinco puntos :: Con más nulos, todas las opciones bajan sobre el total.
- Una muestra más grande :: No arregla que sean dos preguntas distintas.
:::
:::pista
¿Qué más cambió además del mes?
:::
:::solución
La primera. Si el 24 era sobre 70 válidos y el 19 sobre 55, son 34 y 35 %.
:::

## Cuándo no vale
- **La cédula de práctica es distinta de la real.** Si cambia el orden o el tamaño, los errores al marcar también cambian.
- **La persona vota con el encuestador al lado.** Sin una urna o un sobre, no es secreto.
- **No predice quién irá.** Marca todo el que fue entrevistado, también quien no pensaba votar. Está en [[votante-probable|votante probable]].

## En R
```r
enc <- c(A = 18, B = 15, otras = 35); sim <- c(A = 17, B = 13, otras = 35)
round(100 * enc["A"] / sum(enc), 1)                            # 26.5
round(100 * sim["A"] / sum(sim), 1)                            # 26.2
c(21 / 70, (390 - 240) / 1200)                                 # 0.300 y 0.125
```

## Para el informe
:::anota
"{1:Simulacro con réplica de la cédula y urna}, en 1182 hogares. {2:El 35 % dejó la cédula en blanco o la marcó mal}. {3:No se compara con la encuesta de febrero, que fue con pregunta}."
1 arriba | qué se hizo
2 abajo | lo que solo así se ve
3 abajo | con qué no se mezcla
:::

## Dónde leerlo
- <a href="https://www.ipsos.com/sites/default/files/ct/news/documents/2026-03/Informe%20Encuesta%20Nacional%20Urbano%20Rural%20-%20Per%C3%BA%2021%20-%20Encuesta%20y%20Simulacro%20de%20voto%20Presidente%20al%206%20de%20marzo%202026%20%28PUBLICACI%C3%93N%29.pdf" target="_blank" rel="noreferrer">Ipsos Perú, encuesta y simulacro del 5 y 6 de marzo de 2026</a>, abierto. Los dos resultados y su ficha técnica.
- <a href="https://busquedas.elperuano.pe/dispositivo/NL/2381011-1" target="_blank" rel="noreferrer">JNE, Reglamento sobre Encuestas Electorales, Resolución 0107-2025</a>, abierto. Qué debe decir el informe y hasta cuándo se difunde.
