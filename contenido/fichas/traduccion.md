---
en: questionnaire translation, TRAPD
simbolos: []
alias: [traducción, traducción de un cuestionario, adaptación, retrotraducción, back translation, TRAPD, quechua, aimara, lenguas originarias, encuesta bilingüe, equivalencia]
preguntas: ["¿Cómo traduzco un cuestionario al quechua?", "¿Basta con traducir de ida y vuelta?"]
respuesta: "Un cuestionario se traduce en equipo: dos versiones independientes, revisión conjunta, decisión, prueba con hablantes y registro de cada cambio."
figura: traduccion
confunde:
  - [validez, "**\"Si al traducir de vuelta sale lo mismo, la traducción es buena.\"** Es falso. Una traducción palabra por palabra vuelve perfecta y puede sonar extraña o decir otra cosa. La validez pregunta si mides el concepto. Aquí se cuida que lo midas igual en cada lengua."]
---
## La idea
Si la pregunta cambia de sentido al cambiar de lengua, las dos poblaciones contestaron encuestas distintas. **La diferencia entre ellas mezcla lo que piensan con lo que se les preguntó.** Aumentar la muestra no lo corrige.

El método recomendado se conoce por sus siglas en inglés, TRAPD:

1. **Traducir** (*translation*). Dos personas traducen por separado.
1. **Revisar** (*review*). Comparan las versiones en una reunión con alguien que conoce el tema y las encuestas.
1. **Decidir** (*adjudication*). Una persona responsable aprueba la versión que se probará.
1. **Probar** (*pretesting*). Se prueba con hablantes de esa lengua, con [[cognitiva|entrevistas cognitivas]].
1. **Documentar** (*documentation*). Se anota qué se cambió y por qué.

**La retrotraducción** (*back translation*), que traduce de vuelta para comparar, fue lo usual durante años. Compara dos textos en la lengua original y dice poco del texto que oirá la gente. La guía de la Universidad de Michigan ya no la recomienda como método principal.

**Lo que más falla**
- Las escalas. "Regular" puede ser neutro en una lengua y negativo en otra.
- Las unidades y los ejemplos: cuadras donde no hay cuadras, comidas que nadie conoce.
- La traducción en el momento. Si cada encuestador traduce al hablar, hay tantos cuestionarios como encuestadores.

## Un ejemplo resuelto
Una encuesta inventada pregunta por la atención en la posta. En castellano, 60 % responde "buena" o "muy buena". En quechua, 45 %. Para saber cuánto se debe a la traducción, a 400 personas bilingües se les sortea la versión: 58 % en castellano y 49 % en quechua.

:::anota
$$\n{1}{60-45}=15\qquad\n{2}{58-49}=9\qquad15-9=\n{3}{6}$$
1 arriba | diferencia entre las dos poblaciones
2 abajo | la misma clase de gente, distinta versión
3 arriba | lo que queda sin la traducción
:::

La versión explica unos 9 de los 15 puntos. Con 200 personas por versión, el margen de esos 9 puntos es de casi 10, así que es un indicio y no una medida exacta. Alcanza para revisar la escala en quechua antes de publicar que la atención es peor.

## Problemas
### Forma de traducir en campo
Presupuesto para una encuesta en castellano y quechua. ¿Qué opción conviene?
:::opciones
- Una versión escrita en quechua, revisada en equipo y probada :: Correcto. Todos leen lo mismo, y los errores se encuentran antes.
- Encuestadores bilingües que traduzcan al preguntar :: Cada uno elegirá sus palabras. La diferencia entre encuestadores se mezcla con la de las personas.
- Una traducción sola, comparada con otra de vuelta al castellano :: La comparación se hace en castellano. No muestra cómo suena en quechua.
:::
:::pista
¿En cuál oyen todos la misma pregunta?
:::
:::solución
La primera.
:::
### Parte que se debe a la versión
En dos regiones con lenguas distintas, una respuesta difiere en 20 puntos. Entre personas bilingües con versión sorteada difiere en 8. Si ese efecto fuera igual para todos, ¿cuántos puntos quedan de diferencia entre las regiones?
:::respuesta 12 puntos
Correcto.
:::
:::si 28
Sumaste. El efecto de la versión ya está dentro de los 20 puntos.
:::
:::pista
Quita de la diferencia total lo que produce la versión.
:::
:::solución
$20-8=12$. El supuesto es fuerte: las personas bilingües pueden reaccionar distinto a las dos versiones que quienes hablan una sola lengua.
:::

## Cuándo no vale
- **Las personas bilingües no representan a quienes hablan solo una lengua.** El experimento da una pista y no una corrección exacta.
- **Dentro de una misma lengua hay variantes.** El quechua de Áncash y el de Cusco necesitan versiones distintas, probadas cada una.
- **Si el concepto no existe en la otra cultura,** traducir no alcanza. Hay que preguntar por algo equivalente y decirlo en el informe.
- **Una buena traducción no garantiza que los promedios se puedan comparar.** Se comprueba con los datos: [[invarianza]].

## Para el informe
:::anota
"El cuestionario se tradujo al quechua chanka {1:con dos traducciones independientes y una revisión conjunta}. Se probó con {2:14 hablantes de tres distritos} y se modificaron cinco preguntas."
1 arriba | el proceso, y no solo quién tradujo
2 abajo | la prueba se hizo en la lengua de destino
:::

## Dónde leerlo
- La guía de la <a href="https://ccsg.isr.umich.edu/chapters/translation/overview/?print=yes" target="_blank" rel="noreferrer">Universidad de Michigan para encuestas entre culturas</a> explica TRAPD paso por paso y por qué dejó de recomendar la retrotraducción. Está en inglés.
- @lohr(16.3) trata los errores de medición, que incluyen los que vienen del cuestionario.
