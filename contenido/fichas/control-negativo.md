---
en: negative control outcome, falsification test
simbolos: []
alias: [control negativo, prueba de falsificación, resultado que no debía cambiar, resultado testigo, negative control, falsification test, placebo outcome, sesgo de voluntario sano]
preguntas: ["¿Cómo compruebo que mi comparación es justa?", "¿Cómo sé si la diferencia ya venía de antes?"]
respuesta: "Se mira algo que el programa no puede cambiar. Si también ahí difieren los grupos, la comparación ya venía cargada."
formula: |
  $$\text{queda}=\n{1}{\text{lo visto}}-\n{2}{\text{el testigo}}$$
  1 arriba | diferencia en lo que el programa busca cambiar
  2 abajo | diferencia en lo que no puede cambiar
  lee | lo que queda es la diferencia que ves menos la que aparece donde el programa no puede actuar.
figura: control-negativo
confunde:
  - [balance, "Allí se compara cómo eran los grupos al inicio. Aquí se busca un resultado posterior que el programa no pueda mover. Se usa cuando lo que preocupa no se midió."]
  - [no-medido, "**\"Si el testigo sale igual en los dos grupos, no hay sesgo.\"** Es falso. Dice que no se vio esa clase de sesgo. La otra ficha calcula cuánto sesgo haría falta para borrar el resultado."]
---
## La idea
Las personas mayores que se vacunan contra la gripe mueren mucho menos. Un estudio de Estados Unidos siguió a 72 527 durante ocho años. En la temporada de gripe, el riesgo de morir de los vacunados fue 0.56 veces el de los demás.

Los autores miraron también **los meses anteriores a la gripe**, cuando la vacuna no tenía de qué proteger. Ahí el riesgo fue 0.39 veces. La ventaja era mayor cuando la vacuna no podía actuar. Quienes se vacunaban ya estaban más sanos.

Ese resultado imposible es el **control negativo** (*negative control*) o testigo. Sirve cuando hay dudas de que los grupos sean comparables y no se puede medir en qué difieren.

**Cómo se elige.** Tiene que cumplir dos cosas:

1. **El programa no lo puede cambiar.** Por el tiempo, por el tema o por el lugar.
2. **Lo afectan las mismas cosas que preocupan.** Si temes que participen los más motivados, la motivación tiene que notarse también en el testigo.

| Programa | Testigo posible |
|:--|:--|
| Tutoría de matemática | La nota de un curso sin tutoría |
| Vacuna contra la gripe | Muertes fuera de temporada, accidentes |
| Alumbrado contra robos en la calle | Fraudes por internet |
| Bono que empieza en marzo | Los ingresos de enero |

**Cómo se lee.** Si el testigo difiere, hay sesgo. Si no difiere, no se vio sesgo de esa clase, y conviene decirlo así. Restar el testigo da una idea del efecto **solo si el sesgo es del mismo tamaño en los dos**, que es mucho pedir.

## Un ejemplo resuelto
Los alumnos que fueron a tutoría de matemática sacan 12 puntos más que el resto. La tutoría era voluntaria. En comprensión lectora, donde no hubo tutoría, sacan 8 más. Cifras inventadas.
:::anota
$$\n{1}{12}-\n{2}{8}=4$$
1 arriba | matemática, con tutoría
2 abajo | lectura, sin tutoría
:::
Dos tercios de la ventaja aparecen donde la tutoría no podía influir. El efecto podría estar cerca de 4 puntos, si la motivación ayuda por igual en los dos cursos. Si ayuda más en matemática, es menor. Si la tutoría enseñó a estudiar, lectura también subió por ella y el testigo no sirve.

## Problemas
### Ventaja que queda
Los hogares de un programa de huertos comen 15 porciones de verdura más por semana que sus vecinos. También gastan 9 porciones más en frutas que no se siembran en el huerto. Si el sesgo es igual en ambos, ¿cuántas porciones de verdura quedan para el programa?
:::respuesta 6
Correcto, con ese supuesto.
:::
:::si 15
Es la diferencia completa. Una parte aparece también donde el huerto no podía ayudar.
:::
:::si 24
Se resta, no se suma.
:::
:::pista
¿Qué parte de la diferencia no puede venir del huerto?
:::
:::solución
$15-9=6$. Y se advierte que un hogar que ahorra en verdura puede comprar más fruta por eso mismo.
:::
### Con riesgos
En temporada, el riesgo de los vacunados es 0.45 veces el de los demás. Antes de la temporada era 0.60 veces. Los riesgos se comparan dividiendo. ¿Cuántas veces queda, descontado lo de antes?
:::respuesta 0.75
Correcto: una reducción de 25 %, no de 55 %.
:::
:::si 0.15
Restaste. Con riesgos que se comparan en veces, se divide.
:::
:::si 0.27
Multiplicaste. Hay que quitar lo de antes, no agregarlo.
:::
:::pista
$0.45/0.60$.
:::
:::solución
$0.45/0.60=0.75$.
:::
### Elección del testigo
Un taller voluntario enseña a buscar empleo. Temes que asistan los más activos. ¿Qué testigo eliges?
:::opciones
- Si tenían empleo seis meses antes del taller :: Correcto. El taller no pudo cambiarlo, y ser activo sí influye.
- Cuántas solicitudes enviaron después :: El taller busca justo eso. No es un testigo.
- La estatura :: El taller no la cambia, pero ser activo tampoco la afecta. Saldría igual aunque hubiera sesgo.
:::
:::pista
Debe notarse en él lo que te preocupa, y el taller no debe poder cambiarlo.
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Un testigo sin diferencia no absuelve.** Puede que el sesgo venga de otra cosa que ese testigo no recoge.
- **Un testigo elegido después de ver los datos** se puede acomodar. Se escribe en el [[plan-analisis|plan de análisis]], y se informan todos los que se probaron.
- **No dice de dónde viene el sesgo ni cuánto es.** Para eso hacen falta más supuestos.

## Para el informe
:::anota
"Los participantes aventajan a los demás en 12 puntos de matemática. {1:También aventajan en 8 puntos de lectura, que el programa no trata}. {2:Por eso no atribuimos los 12 puntos a la tutoría}. El efecto podría estar cerca de 4."
1 arriba | la prueba que hiciste a tu propio resultado
2 abajo | lo que cambia en la conclusión
:::

## Dónde leerlo
- Lipsitch, Tchetgen y Cohen, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3053408" target="_blank" rel="noreferrer">Negative controls</a>, en inglés. Explica qué debe cumplir un testigo.
- Jackson y coautores, 2006, <a href="https://pubmed.ncbi.nlm.nih.gov/16368725/" target="_blank" rel="noreferrer">estudio de la vacuna</a>, en inglés. Las cifras de esta ficha salen de su resumen.
