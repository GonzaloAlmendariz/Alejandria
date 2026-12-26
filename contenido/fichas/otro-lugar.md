---
en: external validity
simbolos: []
alias: [validez externa, generalizar, escalar un programa, transportar un resultado, external validity, scaling up]
preguntas: ["Funcionó en otro país, ¿funcionará aquí?", "¿Puedo llevar el piloto a todo el país?"]
respuesta: "Un efecto medido en un lugar puede cambiar en otro por cuatro motivos: la gente, el programa, lo que se mide y el contexto."
formula: |
  $$\tau_{\text{nuevo}}=\sum_g\n{1}{P_{\text{nuevo}}(G=g)}\,\n{2}{\tau_g}$$
  1 arriba | cuánta gente de ese grupo hay allá
  2 abajo | el efecto que mediste en ese grupo
  lee | el efecto en cada grupo, multiplicado por su parte en el lugar nuevo, y todo sumado.
figura: otro-lugar
confunde:
  - [dos-sorteos, "**\"Si el experimento está bien hecho, el efecto será igual en otro lugar.\"** Es falso. Un buen experimento mide el efecto donde se hizo. La otra ficha dice qué garantiza cada sorteo. Esta, qué revisar cuando no hay ninguna garantía."]
---
## La idea
Un buen experimento dice qué pasó ahí. Para llevarlo a otro sitio hay que preguntar qué cambia:

1. **La gente.** Si ayuda más a los pobres y el lugar nuevo tiene menos, el promedio baja.
1. **El programa.** Un piloto con docentes elegidos no es el mismo programa con los que haya.
1. **Lo que se mide.** Vocabulario a los seis meses no es lo mismo que notas a los tres años.
1. **El contexto.** Un subsidio al transporte rinde poco donde no pasan buses.

Solo la primera se puede corregir con un cálculo, el de arriba. Si a los pobres les suma 6 soles y a los demás 1, en un lugar con 20 % de pobres queda:
:::anota
$$\n{1}{0.2}\cdot\n{2}{6}+0.8\cdot1=2$$
1 arriba | los pobres que hay en el lugar nuevo
2 abajo | lo que les sumó en el estudio
:::
Supone que dentro de cada grupo el efecto es el mismo en los dos lugares.

**Multa electoral en el Perú.** Tres estudios midieron si la multa por no votar mueve la participación. El que avisó a la gente cuánto había bajado la multa encontró un cambio varias veces mayor que los dos que miraron qué pasó cuando cambió la ley. La pregunta era la misma. La diferencia es que muchos no se enteran de que la ley cambió.

## Problemas
### Efecto en una región nueva
En el estudio, el efecto fue de 6 puntos en zonas rurales y de 2 en urbanas. En la región nueva, el 25 % es rural. ¿Qué efecto promedio esperarías, si dentro de cada zona no cambia?
:::respuesta 3 puntos
Correcto.
:::
:::si 4 sin-pesos
Ese es el promedio simple. Usa los pesos de la región nueva.
:::
:::si 5
Pusiste el 25 % en la zona urbana.
:::
:::pista
El efecto de cada zona se conserva. Lo que cambia es cuánto pesa cada una.
:::
:::pista
$0.25\cdot6+0.75\cdot2$.
:::
:::solución
$1.5+1.5=3$ puntos.
:::
### Extensión de un piloto
Un piloto de tutorías, con tutores muy bien preparados, subió las notas. El ministerio quiere llevarlo a todo el país con tutores contratados en dos meses. ¿Qué revisas primero?
:::opciones
- Si el programa seguirá siendo el mismo :: Correcto. Es el cambio más grande entre el piloto y el plan.
- Si la muestra del piloto era grande :: Una muestra grande da precisión sobre el piloto, y no sobre un programa distinto.
- Si el valor p era menor que 0.01 :: Dice que el piloto no fue casualidad. No dice nada del cambio de tutores.
:::
:::pista
¿Cuál de los cuatro motivos cambia más?
:::
:::solución
Cambia el programa, uno de los cuatro motivos. Antes de extenderlo convendría un estudio con los tutores que se van a contratar.
:::

## Cuándo no vale
- **Volver a ponderar no corrige lo que no mediste.** Si el efecto depende de algo que no preguntaste, no sabes cómo cambiar los pesos.
- **Si un grupo del lugar nuevo no estaba en el estudio,** no hay efecto que pesar.
- **El programa también cambia al crecer.** Otro personal y otros costos pueden dar otro efecto: ve [[escala|paso de un piloto a gran escala]].
- **La diferencia es de quiénes son.** Si se conoce el efecto en cada grupo, se puede recalcular: [[trasladar-efecto]].

## Dónde leerlo
- La evaluación de impacto en la práctica, capítulo 4, sobre validez externa.
- León, 2017, y Gonzales, León-Ciliotta y Martínez, 2022, sobre la multa electoral en el Perú.
