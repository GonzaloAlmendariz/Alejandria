---
en: what works, cash transfers
simbolos: []
alias: [qué funciona en transferencias, transferencias monetarias, transferencias condicionadas, bonos, Juntos, Pensión 65, cash transfers, CCT, propensión a consumir]
preguntas: ["¿Sirve dar dinero a los hogares pobres?", "¿La gente deja de trabajar si le dan un bono?", "¿Qué no se logra con una transferencia?"]
respuesta: "El dinero mejora lo que se compra: comida, animales, asistencia a la escuela y al centro de salud. Cambia mucho menos lo que depende de la calidad del servicio."
formula: |
  $$\text{parte gastada}=\frac{\n{1}{\text{aumento del consumo}}}{\n{2}{\text{monto recibido}}}$$
  1 arriba | contra el grupo de comparación
  2 abajo | en el mismo periodo y por persona
  lee | de cada sol entregado, cuánto se gastó de más.
figura: funciona-transferencias
confunde:
  - [focalizar-o-todos, "Allí se decide a quién dar. Aquí se ve qué cambia en quien recibe."]
  - [resultado-sustituto, "**\"Si más niños van al centro de salud, habrá menos desnutrición.\"** Es falso. La visita es un paso. En muchos estudios subieron los controles y no cambiaron el peso ni la talla."]
  - [dinero-especie, "Esa compara el dinero con vales o alimentos. Esta reúne lo que logra el dinero."]
---
## La idea
Un gobierno quiere entregar dinero cada mes y le piden una lista de lo que mejorará. Aquí la evidencia es abundante. Una revisión reunió 165 estudios de 56 programas y contó, en cada tema, **cuántos de los que hallaron un cambio lo hallaron en la dirección buena**:

| Tema | Mejoró | De los que hallaron un cambio |
|:--|--:|--:|
| Gasto total del hogar | 25 | 26 |
| Gasto en alimentos | 22 | 24 |
| Asistencia a la escuela | 12 | 13 |
| Animales del hogar | 12 | 12 |
| Violencia física contra las mujeres | 6 | 6 |

Otros temas casi no se movieron. En pruebas de matemática y puntajes combinados, ninguno de 5 estudios halló mejora. En bajo peso, 1 de 8.

**El patrón.** El dinero alcanza para lo que se compra o para llegar a un servicio. Lo que ocurre dentro del servicio depende de la escuela y del centro de salud.

**¿Se deja de trabajar?** En 9 de 14 estudios, el trabajo de los adultos no cambió. En los que cambió, casi siempre subió.

**Lo que ayuda:** montos más altos, recibirlos más tiempo y explicar bien para qué es. Cuando se compararon con condiciones y sin ellas, las primeras lograron más en educación o salud en 6 de 8 estudios.

## Un ejemplo resuelto
Un bono de 200 soles al mes por hogar. Después de un año, el consumo de quienes lo recibieron es 150 soles mayor que el del grupo de comparación. Cifras inventadas.
:::anota
$$\frac{\n{1}{150}}{\n{2}{200}}=\n{3}{0.75}$$
1 arriba | soles de más al mes
2 abajo | soles recibidos al mes
3 arriba | de cada sol, 75 céntimos en consumo
:::
Los otros 25 céntimos fueron a ahorro, animales, deudas o a trabajar menos. **No se perdieron:** hay que preguntar por ellos en la encuesta.

### Dos programas del Perú
- **Pensión 65.** Se comparó a personas apenas por debajo y apenas por encima del [[rd|corte del puntaje de pobreza]]. El consumo por adulto subió 40 % y el puntaje de depresión bajó 9 %. Quienes trabajaban por un pago pasaron de 51 a 47 %. No se vieron cambios en la salud física.
- **Juntos.** Un [[emparejar|emparejamiento]] con datos de 2006 y 2007 halló más controles y vacunas en niños pequeños y más ingreso en dinero. No halló cambios en hemoglobina, talla ni peso, con una muestra chica para esas medidas.

## Problemas
### Un pago cada dos meses
Un programa entrega 240 soles cada dos meses. El consumo del hogar es 90 soles **al mes** mayor que el del grupo de comparación. ¿Qué parte del dinero se gasta?
:::respuesta 0.75
Correcto. Son 120 soles al mes.
:::
:::si 0.375
Dividiste un aumento mensual entre un pago de dos meses.
:::
:::si 1.3333
Dividiste al revés.
:::
:::pista
Lleva las dos cifras al mismo periodo.
:::
:::solución
$240/2=120$ y $90/120=0.75$.
:::
### Qué prometer
Una transferencia condicionada a la asistencia escolar empezará el próximo año. ¿Qué resultado es razonable poner como meta principal?
:::opciones
- Que más niños vayan a la escuela :: Correcto. Es lo que casi siempre mejoró, y depende de la decisión de la familia.
- Que suban las notas de matemática :: Los estudios que lo midieron no hallaron mejora. Depende de lo que pase en la clase.
- Que baje la desnutrición crónica en un año :: Cambia lento y depende de mucho más que el dinero.
:::
:::pista
¿Qué parte depende de tener dinero y qué parte, de la calidad de la escuela?
:::
:::solución
La primera. Si se quiere que aprendan más, se agrega un [[funciona-aprendizaje|programa que cambie las clases]].
:::
### El que dejó de trabajar
Un programa para mayores de 65 bajó el trabajo pagado de 51 a 47 %. Un titular dice: "El bono vuelve ociosa a la gente". ¿Qué respondes?
:::opciones
- Bajó 4 puntos entre adultos mayores, y puede ser parte de lo que se buscaba :: Correcto. Poder dejar un trabajo pesado a los 70 años es un resultado, no una falla. En adultos en edad de trabajar, la mayoría de estudios no halló cambios.
- Que el dato es falso :: El dato es correcto. Lo que falta es decir de quiénes habla.
- Que habría que quitar el bono a quien deje de trabajar :: Eso cambia el programa, y nadie ha dicho que el fin fuera que siguieran trabajando.
:::
:::pista
¿Quiénes son los que reciben y para qué se creó el programa?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La cuenta de la tabla solo mira los estudios con un cambio claro.** Hubo otros en los que no se pudo ver nada. En los indicadores de pobreza fueron 3 de 9.
- **Un voto por estudio no dice el tamaño** ni distingue un estudio grande de uno chico. Para eso está el [[metaanalisis|metaanálisis]].
- **El consumo se mide mal.** Si se pregunta distinto o en otra época del año, cambia más que por el programa.
- **Los precios pueden subir** donde casi todos reciben y hay pocas tiendas.

## Para el informe
:::anota
"Se puede esperar {1:más gasto en alimentos y más asistencia a la escuela}, los resultados que con más frecuencia mejoran en 165 estudios. {2:No corresponde prometer mejores notas ni menos desnutrición} solo con el dinero. {3:Para eso hacen falta cambios en la escuela y en el centro de salud}."
1 arriba | lo que tiene respaldo
2 abajo | lo que no
3 abajo | qué haría falta además
:::

## Dónde leerlo
- ODI, 2016, <a href="https://assets.publishing.service.gov.uk/media/57bafc8fe5274a096800000a/Cash_transfers_what_does_the_evidence_say_Policy_Briefing.pdf" target="_blank" rel="noreferrer">Understanding the impact of cash transfers: the evidence</a>, en inglés. De ahí salen los conteos.
- Bando, Galiani y Gertler, <a href="https://www.nber.org/papers/w22995.pdf" target="_blank" rel="noreferrer">The Effects of Non-Contributory Pensions on Material and Subjective Well Being</a>, en inglés, sobre Pensión 65.
- Perova y Vakis, <a href="https://www.mef.gob.pe/contenidos/pol_econ/documentos/Perova_Vakis_JuntosIE.pdf" target="_blank" rel="noreferrer">evaluación de Juntos</a>, en inglés.
