---
en: null results, implementation failure, theory failure
simbolos: ["q", "e"]
alias: [programa sin efecto, resultado nulo, falla de implementación, falla de teoría, null result, theory failure, implementation failure]
preguntas: ["¿Qué le digo al cliente si el programa no tuvo efecto?", "¿Falló la idea o falló la entrega?"]
respuesta: "Un efecto cercano a cero tiene tres explicaciones: la muestra no alcanzaba, el programa no llegó o la idea no funciona. Cada una pide una decisión distinta."
formula: |
  $$\text{efecto medido}=\n{1}{q}\cdot\n{2}{e}$$
  1 arriba | parte que de verdad lo recibió
  2 abajo | efecto en quien lo recibió
  lee | el efecto medido entre todos es la parte que recibió el programa, por el efecto en quien lo recibió.
figura: resultado-nulo
confunde:
  - [no-es-no, "**\"No fue significativo, así que el programa no sirve.\"** Es falso. La otra ficha enseña a leer el intervalo. Esta, a buscar por qué salió así y a contarlo."]
  - [fidelidad, "Esa mide si se entregó lo planeado. Aquí ese dato se usa para explicar el resultado."]
---
## La idea
El efecto del programa es de 1 punto y el intervalo incluye el cero. El cliente pregunta si se cierra. **Antes de responder, hay que saber cuál de estas tres cosas pasó:**

| Qué pasó | Cómo se reconoce | Qué se decide |
|:--|:--|:--|
| No se podía ver | El intervalo es ancho e incluye efectos que importarían | Juntar más datos, o no concluir |
| No llegó | Pocos lo recibieron, o recibieron otra cosa | Arreglar la entrega y volver a medir |
| La idea no funciona | Llegó bien, y el intervalo descarta un efecto que importe | Cambiar la idea o cerrar |

**El orden importa.** Solo se puede decir que la idea no funciona después de descartar las otras dos.

**Se confunden seguido.** Se repitieron 15 estudios de laboratorio sobre cáncer que no habían hallado efecto. En 11, ni el original ni la repetición fueron significativos, y eso se contó como confirmación. Con una [[equivalencia|prueba de equivalencia]], solo 4 lo sostenían.

**La conversación se prepara antes.** Al empezar el estudio, pregunta al cliente: "Si saliera cero, ¿qué harían?". Con la respuesta escrita, el resultado sirve igual. Y nadie se entera en la presentación final.

En la cuenta, $q$ es la parte que recibió el programa y $e$ el efecto en ella.

## Un ejemplo resuelto
Una consejería para reducir la deserción se ofreció a 40 escuelas. Entre todos los alumnos el efecto es de 1 punto, con un intervalo de −3 a 5. Los registros muestran que solo el 25 % tuvo al menos una sesión. Las cifras son inventadas.

El efecto en quienes la recibieron va del cociente de los extremos:
:::anota
$$\frac{\n{1}{5}}{\n{2}{0.25}}=\n{3}{20}$$
1 arriba | lo más alto que admite el intervalo
2 abajo | uno de cada cuatro la tuvo
3 arriba | todavía posible
:::
La consejería podría bajar la deserción hasta 20 puntos en quien la recibe. **El estudio no dice que la idea falle.** Dice que, como se entregó, el conjunto de escuelas no cambió mucho.

La recomendación no es cerrar ni ampliar. Es averiguar por qué tres de cada cuatro alumnos no tuvieron sesión.

## Problemas
### Efecto que no se descarta
Entre todos los convocados, el intervalo llega como máximo a 3 puntos. Participó el 30 %. ¿Hasta cuántos puntos podría haber cambiado quien participó?
:::respuesta 10
Correcto.
:::
:::si 0.9
Multiplicaste. El efecto en quien participó es mayor que el del conjunto, no menor.
:::
:::si 3
Es el límite para todos los convocados.
:::
:::pista
3 puntos entre 0.30.
:::
:::solución
$3/0.30=10$.
:::
### Participación que hacía falta
El estudio podía detectar 4 puntos entre todos. Se espera que el curso suba 10 puntos a quien lo toma. ¿Qué porcentaje debía participar, como mínimo?
:::respuesta 40 0.1 %
Correcto. Con menos, ni un buen curso se habría visto.
:::
:::si 2.5
Es $10/4$. Va al revés.
:::
:::si 6
Los restaste.
:::
:::pista
$q\cdot10$ debe llegar a 4.
:::
:::solución
$4/10=0.40$.
:::
### Qué decirle al cliente
Participó el 92 %, se entregó como estaba previsto y el intervalo va de −0.5 a 0.8 puntos. Al empezar se acordó que menos de 3 puntos no importa. ¿Qué escribes?
:::opciones
- "El programa se entregó bien y su efecto, si lo hay, es menor que lo acordado como útil" :: Correcto. Aquí sí se descartan las otras dos explicaciones.
- "No hay evidencia suficiente para concluir" :: Hay bastante. El intervalo es angosto y no llega a 3.
- "Convendría entregarlo mejor antes de juzgarlo" :: Ya se entregó bien, al 92 %.
:::
:::pista
Pasa por las tres filas de la tabla, en orden.
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La división supone que la oferta no cambia nada en quien no participa.** Si hablan entre ellos, sí puede cambiar: ve [[ofrecido|efecto de ofrecer y de recibir]].
- **"No llegó" se demuestra con registros,** no se dice después de ver el resultado. Si no se midió la entrega, se reconoce.
- **Un efecto promedio de cero puede esconder** que ayuda a unos y perjudica a otros. Se mira solo en los grupos previstos.

## Para el informe
:::anota
"Entre todos los alumnos {1:no encontramos un cambio que se distinga de cero}. {2:Solo uno de cada cuatro tuvo una sesión}, por lo que {3:este resultado no permite decir si la consejería funciona cuando se recibe}."
1 arriba | el resultado
2 abajo | la explicación, con su dato
3 abajo | lo que no se debe concluir
:::

## Dónde leerlo
- J-PAL, <a href="https://www.povertyactionlab.org/blog/11-8-24/nurturing-null-preparing-null-results-bolster-evidence-use" target="_blank" rel="noreferrer">cómo prepararse para un resultado nulo</a>, en inglés.
- Pawel y otros, 2024, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11090505/" target="_blank" rel="noreferrer">Replication of null results: Absence of evidence or evidence of absence?</a>, en inglés. De ahí salen los 15 estudios.
