---
en: fear of crime, safety walking alone after dark
simbolos: []
alias: [percepción de inseguridad, miedo al delito, temor al delito, caminar de noche, sensación de seguridad, fear of crime, walking alone]
preguntas: ["¿Cómo pregunto si la gente se siente segura?", "¿Qué hago con quien nunca sale de noche?"]
respuesta: "Es la parte de la gente que se siente segura caminando sola de noche por su barrio. Quien nunca sale se cuenta aparte, porque puede no salir por miedo."
formula: |
  $$S=\frac{\n{1}{m+g}}{\n{2}{t}}$$
  1 arriba | "muy segura" más "segura"
  2 abajo | todas las personas entrevistadas
  lee | la seguridad es quienes se sienten muy seguros o seguros, entre todos los entrevistados.
figura: temor-noche
confunde:
  - [victimizacion, "**\"El 84 % cree que será víctima: el delito está en todas partes.\"** Es falso: en la misma encuesta lo fue el 24 %. En la otra ficha se mide lo que pasó. Aquí, lo que la gente siente, que cambia la vida igual."]
---
## La idea
Hay varias preguntas que parecen iguales y miden cosas distintas:

- **Lo que se espera:** "¿cree que será víctima de un delito en los próximos doce meses?".
- **Lo que se siente en un lugar:** "¿qué tan seguro se siente al caminar solo de noche por su barrio?".
- **Lo que pasó:** "¿fue víctima en los últimos doce meses?".

**En el Perú urbano, a fines de 2025, dieron 84, 56 y 24 %.** La primera pregunta por todo el país y por el futuro, y recoge lo que se ve en las noticias. La segunda habla de un lugar que la persona conoce.

**La segunda es la del indicador internacional.** Se pregunta "¿qué tan seguro se siente caminando solo por su zona después de que oscurece?", con cuatro respuestas y una quinta: "nunca salgo solo de noche".

**Esa quinta respuesta importa.** Hay quien no sale por miedo, y quien no sale porque cuida niños o camina con dificultad. Se le pregunta "¿y si tuviera que salir, qué tan seguro se sentiría?".

**El miedo tiene efectos propios.** Quien deja de estudiar de noche o cierra antes su negocio pierde algo, aunque nunca le roben. Por eso conviene preguntar también qué dejó de hacer.

## Un ejemplo resuelto
Son datos inventados, de 1000 personas:

| | Personas |
|---|--:|
| Muy segura | 90 |
| Segura | 260 |
| Insegura | 300 |
| Muy insegura | 150 |
| Nunca sale sola de noche | 200 |

:::anota
$$\frac{\n{1}{90+260}}{\n{2}{1000}}=35\,\%$$
1 arriba | se sienten seguras
2 abajo | todas, también las que no salen
:::
**Sin las 200 daría 43.8 %.** Es una cifra más bonita, y deja fuera a quienes ya se encerraron.

**De las 200, 140 son mujeres.** Si se quitan, el barrio parece más seguro justo para ellas.

## Problemas
### Seguridad de un barrio
De 500 personas, 40 se sienten muy seguras, 135 seguras, 200 inseguras o muy inseguras, y 125 nunca salen solas de noche. ¿Qué porcentaje se siente seguro?
:::respuesta 35
Correcto.
:::
:::si 46.7
Quitaste a quienes no salen. Pueden no salir por miedo.
:::
:::si 27
Faltan las que se sienten muy seguras.
:::
:::pista
$(40+135)/500$.
:::
:::solución
$$\frac{175}{500}=35\,\%$$
:::
### Quienes no salen
De las 200 personas que nunca salen de noche, 130 dicen que se sentirían inseguras. Otras 450 sí salen y se sienten inseguras. De 1000 entrevistadas, ¿qué porcentaje se siente o se sentiría insegura?
:::respuesta 58
Correcto.
:::
:::si 45
Faltan las que no salen y se sentirían inseguras.
:::
:::si 65
Contaste a las 200. Hay 70 que no salen por otra razón.
:::
:::pista
$(450+130)/1000$.
:::
:::solución
$$\frac{580}{1000}=58\,\%$$
:::
### Barrio alumbrado
Se cambia el alumbrado de un barrio. Los robos no bajan, y la seguridad sube de 30 a 45 %. ¿Sirvió?
:::opciones
- Sí para algo: la gente se siente mejor, y se revisa si sale más :: Correcto. Son dos resultados distintos, y los dos se informan.
- No, porque los robos siguen :: El miedo también le cuesta a la gente.
- Sí, el barrio es más seguro :: Se siente más seguro. Los robos no bajaron.
:::
:::pista
¿Qué midió cada cifra?
:::
:::solución
La primera. También hay que ver si más gente en la calle quiere decir más ocasiones de robo.
:::

## Cuándo no vale
- **La pregunta no menciona el delito.** Alguien puede sentirse inseguro por los perros o por el tránsito.
- **"Su barrio" no tiene borde.** Para uno es la cuadra y para otro, el distrito.
- **Después de una noticia.** Un caso muy comentado sube la cifra unas semanas. Se anota qué pasó durante el campo.
- **Comparar preguntas distintas.** Una serie que cambia de "su barrio" a "su ciudad" se rompe.

## En R
```r
r <- c(muy_segura = 90, segura = 260, insegura = 300, muy_insegura = 150, no_sale = 200)
100 * sum(r[1:2]) / sum(r)              # 35
100 * sum(r[1:2]) / sum(r[1:4])         # 43.75
```

## Para el informe
:::anota
"El {1:35 % se siente seguro al caminar solo de noche por su barrio}. {2:El 20 % nunca lo hace, y está incluido en el total}. {3:En los últimos doce meses fue víctima el 22 %}."
1 arriba | la pregunta completa
2 abajo | dónde quedaron
3 abajo | la experiencia, al lado
:::

## Dónde leerlo
- <a href="https://unstats.un.org/sdgs/metadata/files/Metadata-16-01-04.pdf" target="_blank" rel="noreferrer">Naciones Unidas, indicador 16.1.4</a>, abierto, en inglés. La pregunta exacta, la cuenta y sus límites.
- <a href="https://www.inei.gob.pe/media/MenuRecursivo/boletines/seguridad_ciudadana_jul_dic_2025.pdf" target="_blank" rel="noreferrer">INEI, seguridad ciudadana, julio a diciembre de 2025</a>, abierto. Las tres cifras del Perú urbano, con sus definiciones.
