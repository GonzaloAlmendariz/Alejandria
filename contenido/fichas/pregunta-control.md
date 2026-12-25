---
en: attention check, instructed response item
simbolos: [d, s, f]
alias: [pregunta de control, pregunta trampa, control de atención, attention check, instructional manipulation check, trap question]
preguntas: ["¿Pongo una pregunta para ver si están leyendo?", "¿Borro a los que fallan el control de atención?"]
respuesta: "Es una pregunta que solo falla quien no lee, como \"marque Azul\". Fallan también personas atentas, y muchas respuestas falsas la pasan."
formula: |
  $$\frac{\n{1}{d\,s}}{d\,s+\n{2}{(1-d)\,f}}$$
  1 arriba | descuidados que fallan
  2 abajo | atentos que también fallan
  lee | de todos los que fallan, la parte que de verdad contesta sin leer.
figura: pregunta-control
confunde:
  - [respuestas-apuradas, "**\"Quien falla el control no estaba leyendo.\"** Es falso para una parte: hay quien lee la orden y no la sigue porque le parece absurda. En la otra ficha se mira cuánto tardó y si marcó todo igual. Aquí se le pone una prueba."]
---
## La idea
En medio de una tabla aparece: "Para comprobar que está leyendo, marque *De acuerdo*". Quien va de largo marca otra cosa.

**El resultado depende de cómo se escriba.** En un panel de Alemania se sorteó el tipo de control entre 2900 personas:

| Control | Falla |
|:--|--:|
| Una orden dentro de un texto | **33.4 %** |
| Una frase absurda para aceptar o negar | 18.0 % |
| Una cuenta fácil | 2.2 % |

Como los grupos se sortearon, la gente es parecida. **La diferencia la pone el control.** Una orden que contradice la pregunta se falla mucho más, y hay quien la lee y decide no seguirla. Los autores concluyen que ningún control distinguió bien a quien contesta mal.

**Tampoco detiene a los falsos.** En un estudio con más de 60 000 entrevistas en Estados Unidos se buscaron respuestas inventadas. **El 84 % de ellas pasó el control.** Quien contesta por dinero aprende a buscarlo.

**Uso razonable:** dos controles sencillos, como una señal más entre varias. Y se decide antes de ver los resultados qué se hará con quien falle.

## Un ejemplo resuelto
Son números inventados. De 1000 personas, el 10 % contesta sin leer. De ellas falla el 70 %. De las atentas falla el 10 %:

| | Fallan |
|:--|--:|
| Sin leer, 100 | 70 |
| Atentas, 900 | 90 |

:::anota
$$\frac{70}{\n{1}{70+90}}=0.44$$
1 abajo | todos los que se borrarían
:::
**Más de la mitad de los borrados estaba leyendo.** Con una pregunta más clara, donde solo falla el 1 % de los atentos, serían 9 y la parte acertada subiría a $\frac{70}{79}=89$ %.

## Problemas
### Acierto del control
El 10 % contesta sin leer. El control falla en el 90 % de ellos y en el 10 % de los atentos. De los que fallan, ¿qué porcentaje no leía?
:::respuesta 50 %
Correcto.
:::
:::si 90
Es la parte de los que no leen que falla. Se pregunta al revés: de los que fallan, cuántos no leían.
:::
:::si 10
Es la parte que contesta sin leer entre todos, antes de mirar el control.
:::
:::pista
De 1000 personas, 90 sin leer y 90 atentas.
:::
:::solución
$$\frac{0.10\cdot0.90}{0.10\cdot0.90+0.90\cdot0.10}=0.50$$
:::
### Cambio al borrar
Al borrar a quienes fallaron, los menores de 25 pasan del 30 % al 22 % de la muestra. ¿Qué se hace?
:::opciones
- Informar los resultados con ellos y sin ellos, y revisar los pesos :: Correcto. El control quitó más jóvenes, y parte de lo que cambie será por eso.
- Nada, los que quedan son los buenos :: Falta gente que la población sí tiene.
- Volver a poner a los jóvenes solamente :: Así cada grupo queda con otra regla.
:::
:::pista
¿A quiénes sacó el control?
:::
:::solución
La primera.
:::
### Lugar del control
¿Dónde va un control en un experimento con dos mensajes?
:::opciones
- Antes de mostrar el mensaje :: Correcto. Si va después, el mensaje puede cambiar quién lo pasa, y al borrar se rompe el sorteo.
- Después del mensaje, para ver si lo leyeron :: Se quitarían personas distintas en cada grupo.
- Al final, para no molestar :: También viene después del mensaje.
:::
:::pista
¿Qué pasa si un mensaje aburre más que el otro?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Hay un encuestador.** Preguntar "marque Azul" en persona ofende. Él ya ve si la persona atiende.
- **Quien lee con dificultad.** Falla por eso y no por descuido. Borrarlo quita a los de menos estudios.
- **Un solo control decide.** Con dos o tres señales hay menos errores.
- **Se usa para no pagar.** Quien leyó y falló reclama, con razón. La regla se avisa al inicio.

## En R
```r
acierto <- function(d, s, f) d * s / (d * s + (1 - d) * f)
round(c(acierto(.1, .7, .1), acierto(.1, .7, .01)), 2)      # 0.44 0.89
acierto(.1, .9, .1)                                         # 0.5
```

## Para el informe
:::anota
"Se incluyeron {1:dos preguntas de control, antes de los resultados principales}. {2:El 3 % falló las dos}. {3:Con ellos y sin ellos, las conclusiones son las mismas}."
1 arriba | cuántas y dónde
2 abajo | la regla: fallar las dos
3 abajo | borrarlos no decide nada
:::

## Dónde leerlo
- <a href="https://www.gu.se/sites/default/files/2023-09/Comparing%20types%20of%20attentiveness%20measures%20-%20Lundmark%20Silber%20Rossman%20%20Gummer%20%282023%29.pdf" target="_blank" rel="noreferrer">Lundmark, Silber, Roßmann y Gummer (2023)</a>, presentación abierta y en inglés. Alemania y Suecia, con varios tipos de control.
- <a href="https://www.pewresearch.org/methods/2020/02/18/two-common-checks-fail-to-catch-most-bogus-cases/" target="_blank" rel="noreferrer">Pew Research Center (2020)</a>, abierto y en inglés. Las respuestas inventadas que pasan los controles.
