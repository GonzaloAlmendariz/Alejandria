---
en: process evaluation, implementation fidelity
alias: [evaluación de procesos, evaluación de implementación, fidelidad, alcance, dosis, cobertura efectiva, process evaluation, implementation fidelity, reach, dose]
preguntas: ["No hubo efecto, ¿falló la idea o falló la ejecución?", "¿El programa se entregó como estaba planeado?"]
respuesta: "Es comprobar si el programa se entregó como se diseñó: a cuántos llegó, cuánto recibieron y con qué calidad. Ayuda a entender por qué hubo efecto o no."
formula: |
  $$\n{1}{a}\cdot\n{2}{d}\cdot\n{3}{f}$$
  1 arriba | a cuántos llegó
  2 abajo | cuántos de ellos lo completaron
  3 arriba | de esos, cuántos lo recibieron como se diseñó
  lee | la parte de la gente que recibió el programa previsto es el alcance, por la parte que lo completó, por la parte que lo recibió como se diseñó.
figura: fidelidad
confunde:
  - [ofrecido, "**\"No hubo efecto, así que la idea no sirve.\"** Es falso si casi nadie recibió lo previsto. La otra ficha corrige el efecto por la participación. Esta averigua qué se entregó en realidad."]
  - [indicadores, "Un indicador de producto cuenta lo entregado, como talleres realizados. Aquí importa además si llegaron a quien debían y si se hicieron como se diseñaron."]
---
## La idea
Un programa de crianza tenía ocho talleres para 1000 familias. Un año después no se ve ningún efecto. Antes de concluir que los talleres no sirven, se revisa qué pasó:

- **Alcance** (*reach*). Llegó a 800 de las 1000 familias.
- **Dosis** (*dose*). De esas 800, solo 480 fueron a los ocho talleres.
- **Fidelidad** (*fidelity*). De esas 480, solo 360 tuvieron un facilitador que siguió la guía.

:::anota
$$\n{1}{0.80}\cdot\n{2}{0.60}\cdot\n{3}{0.75}=\n{4}{0.36}$$
1 arriba | llegó
2 abajo | completó
3 arriba | se hizo como se diseñó
4 abajo | recibió el programa previsto
:::

Casi dos de cada tres familias no recibieron lo que se quería evaluar. Eso es una **falla de implementación**. Si las 1000 lo hubieran recibido completo y aun así no hubiera efecto, sería una **falla de la teoría**: lo que se suponía que iba a ocurrir no ocurre.

A esta revisión se le llama **evaluación de procesos** (*process evaluation*). Mira también el **contexto**, es decir, lo que facilitó o dificultó la entrega en cada lugar.

## Un ejemplo resuelto
¿Qué conviene arreglar primero? Se prueba subir cada parte a 90 %, dejando igual las otras dos:

- Alcance: $0.90\cdot0.60\cdot0.75=0.405$.
- Dosis: $0.80\cdot0.90\cdot0.75=0.54$.
- Fidelidad: $0.80\cdot0.60\cdot0.90=0.432$.

Conviene empezar por la parte más baja. Aquí es lograr que las familias terminen los ocho talleres.

## Problemas
### Familias que recibieron lo previsto
Un programa llegó al 80 % de los colegios. La mitad de ellos completó las sesiones, y en la mitad de esos se siguió la guía. ¿Qué proporción de colegios recibió el programa previsto?
:::respuesta 0.2
Correcto. Uno de cada cinco.
:::
:::si 0.6
Ese es el promedio de las tres partes. Cada una se aplica sobre los que quedaron de la anterior.
:::
:::si 0.4
Falta la última parte.
:::
:::pista
$0.8\cdot0.5\cdot0.5$.
:::
:::solución
$0.8\cdot0.5\cdot0.5=0.2$.
:::
### Dos explicaciones para un efecto nulo
Dos programas no tuvieron efecto. En el primero, el 92 % recibió lo previsto. En el segundo, el 15 %. ¿Qué se puede decir?
:::opciones
- El primero da más razones para dudar de la idea :: Correcto. Se entregó bien y no cambió nada. Del segundo no se sabe, porque casi no se probó.
- Los dos muestran que la idea no funciona :: El segundo casi no llegó a aplicarse.
- El segundo muestra que la idea funciona si se aplica bien :: Tampoco. Dice que no se probó, y falta probarla.
:::
:::pista
¿En cuál se puso a prueba la idea?
:::
:::solución
La primera. Antes de concluir sobre el primero también hay que mirar el margen del efecto: un intervalo ancho no es lo mismo que un efecto cero.
:::
### Cambios hechos en el camino
En una zona rural los talleres pasaron de la noche al domingo. En otra se eliminó la práctica con los hijos, que es la parte que debía producir el cambio. ¿Cómo se registran?
:::opciones
- El primero es una adaptación; el segundo afecta la fidelidad :: Correcto. Cambiar el horario ayuda a que el mismo programa llegue. Quitar la práctica lo convierte en otro.
- Los dos son faltas de fidelidad :: No todo cambio la reduce. Importa si toca la parte que produce el efecto.
- Los dos son adaptaciones sin importancia :: El segundo quitó lo que debía funcionar.
:::
:::pista
Revisa qué dice la [[teoria-cambio|teoría del cambio]] sobre cada parte.
:::
:::solución
La primera. Para poder distinguirlos hay que escribir antes qué partes son indispensables.
:::

## Cuándo no vale
- **Medirla no alcanza si nadie decide.** Conviene escribir antes [[reunion-decidir|qué se hará según salga]].
- **El producto no es un efecto.** Dice cuántos recibieron lo previsto, no cuánto les sirvió. Alguien que fue a seis de ocho talleres pudo aprovecharlos.
- **Cada parte se mide sobre la anterior.** Si el 60 % es de las 1000 familias y no de las 800, multiplicar cuenta dos veces lo mismo.
- **Comparar a quienes completaron con quienes no** no mide el efecto. Completan los más motivados: ve [[sesgo-seleccion|sesgo de selección]].
- **Un registro no prueba calidad.** La lista de asistencia no dice si se siguió la guía. Hace falta observar algunas sesiones, elegidas al azar.
- **Dónde se pierde la gente** se busca siguiendo a algunas personas de punta a punta: ve [[camino-usuario|recorrido de un usuario]].

## Para el informe
:::anota
"{1:El 36 % de las familias recibió el programa como fue diseñado}. Por eso el resultado nulo {2:no permite descartar que los talleres funcionen}."
1 arriba | lo que se entregó
2 abajo | qué no se puede concluir
:::

## Dónde leerlo
- Moore y otros, 2015, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4366184" target="_blank" rel="noreferrer">Process evaluation of complex interventions</a>, *BMJ*, en inglés. Es la guía del consejo británico de investigación médica, que organiza la revisión en implementación, mecanismos y contexto. Multiplicar las tres partes es una simplificación de esta ficha.
