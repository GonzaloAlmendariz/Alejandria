---
en: training evaluation, Kirkpatrick levels
simbolos: []
alias: [evaluación de capacitaciones, evaluar un taller, niveles de kirkpatrick, kirkpatrick, transferencia al trabajo, encuesta de satisfacción de un taller, training evaluation, transfer of training]
preguntas: ["¿Cómo evalúo una capacitación?", "¿Sirve la encuesta que se pasa al final del taller?"]
respuesta: "Se mira si gustó, si aprendieron, si lo usan y si cambió algo. Que guste no dice casi nada de lo demás."
formula: |
  $$\text{lo usan}=n\cdot\n{1}{p}\cdot\n{2}{q}$$
  1 arriba | parte que aprendió
  2 abajo | de esos, los que lo usan
  lee | quienes lo usan son los asistentes, por la parte que aprendió, por la parte de esos que lo aplica.
figura: evaluar-capacitacion
confunde:
  - [antes-recordado, "Esa es una manera de preguntar cuánto cambió cada uno. Esta ordena todo lo que se puede medir de un taller."]
  - [diagnostico-organizacion, "**\"El personal lo hace mal, así que hay que capacitarlo.\"** Es falso si ya sabe hacerlo y le falta tiempo o material. La otra ficha busca la causa antes de elegir el remedio."]
---
## La idea
Al final de casi todo taller se reparte una encuesta: ¿le gustó?, ¿el expositor fue claro? Sale 4.7 de 5 y se informa que la capacitación fue un éxito. Ese número habla del taller, no de lo que pasó después.

Hay cuatro cosas que mirar, conocidas como los **niveles de Kirkpatrick**:

| Nivel | Pregunta | Cómo se mide | Cuándo |
|:--|:--|:--|:--|
| Reacción | ¿Les gustó? ¿Les pareció útil? | Encuesta corta | Al salir |
| Aprendizaje | ¿Saben hacer algo que antes no? | Prueba o demostración, antes y después | Primer y último día |
| Conducta | ¿Lo hacen en su trabajo? | Observación o registros | A los dos o tres meses |
| Resultados | ¿Cambió lo que importaba? | El indicador del servicio | Después de unos meses |

**Un nivel no garantiza el siguiente.** Una revisión de 34 estudios midió cuánto se parecen, con una [[correlacion|correlación]] que va de 0, nada, a 1, del todo:

| Se compara | Correlación |
|:--|--:|
| Que guste y que aprendan | 0.02 |
| Que parezca útil y que aprendan | 0.26 |
| Que guste y que lo usen | 0.07 |
| Que parezca útil y que lo usen | 0.18 |

Si solo hay lugar para dos preguntas al salir, que sean sobre utilidad: "¿Qué de esto usará la próxima semana?" y "¿Qué se lo puede impedir?".

**Lo que más pesa está fuera del aula.** Quien vuelve a un puesto sin equipo, sin tiempo o con un jefe que prefiere lo de antes no aplica lo que aprendió. Por eso se pregunta también qué lo impidió.

## Un ejemplo resuelto
Una red de salud capacita a 200 personas en registrar anemia con una tableta. Cifras inventadas:

:::anota
$$\n{1}{200}\cdot\n{2}{0.75}\cdot\n{3}{0.40}=60$$
1 arriba | asistieron
2 abajo | pasaron la prueba práctica
3 arriba | de esos, los que lo usan a los tres meses
:::

La satisfacción fue 4.7 de 5. Solo 60 de 200 lo usan. Se preguntó por qué a los 90 que saben y no lo usan: 70 dijeron que en su centro no hay conexión.

El taller costó 90 000 soles: 450 por asistente y **1500 por persona que lo usa**. Repetir el taller no resuelve nada. Falta conexión.

## Problemas
### Personas que lo usan
Asisten 120 personas a un curso. Aprende la mitad. De quienes aprenden, 60 % lo aplica. ¿Cuántas personas lo aplican?
:::respuesta 36
Correcto.
:::
:::si 72
Es el 60 % de todos. Solo pueden aplicarlo quienes aprendieron.
:::
:::si 60
Esos aprendieron. Falta ver cuántos lo aplican.
:::
:::pista
Primero, cuántos aprendieron.
:::
:::solución
$120\cdot0.5\cdot0.6=36$.
:::
### Costo por persona que aplica
Un curso para 100 personas cuesta 18 000 soles. Lo aplican 45. ¿Cuántos soles costó por cada persona que lo aplica?
:::respuesta 400
Correcto.
:::
:::si 180
Es el costo por asistente.
:::
:::pista
Se divide entre quienes lo aplican.
:::
:::solución
$18\,000/45=400$.
:::
### Un 4.8 de satisfacción
Un proveedor muestra una satisfacción de 4.8 sobre 5 y pide renovar el contrato. ¿Qué le pides antes de decidir?
:::opciones
- Una prueba de lo aprendido y cuántos lo usan a los tres meses :: Correcto. Que guste casi no se relaciona con que aprendan.
- Nada, 4.8 es una nota muy alta :: Las notas de salida casi siempre son altas, también en talleres que no enseñan.
- Que suba a 5 :: Un taller más entretenido no enseña más por eso.
:::
:::pista
¿Qué esperabas que cambiara con el curso?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **No dice si fue por el taller.** Para eso hace falta un grupo que todavía no lo recibió. Si se capacita por turnos, el segundo turno sirve: ve [[por-fases|entrada por fases]].
- **Los resultados tienen muchas causas.** En un taller de dos días, medir la mortalidad del distrito es perder el tiempo. Se mide hasta la conducta.
- **La revisión reunió pocos estudios en algunas comparaciones,** de tres a dieciséis. Las cifras orientan.

## Para el informe
:::anota
"De 200 capacitados, {1:60 usan el registro a los tres meses}. {2:La mayoría de quienes saben y no lo usan no tiene conexión}. {3:No recomendamos repetir el taller}, sino conectar esos centros."
1 arriba | uso, no satisfacción
2 abajo | qué lo impide
3 abajo | una decisión que ahorra dinero
:::

## Dónde leerlo
- Alliger y otros, 1997, <a href="https://scispace.com/pdf/a-meta-analysis-of-the-relations-among-training-criteria-fmpsav5yk0.pdf" target="_blank" rel="noreferrer">revisión de las relaciones entre los niveles</a>, en inglés. De ahí salen las correlaciones.
