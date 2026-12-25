---
en: surrogate outcome, surrogate index
simbolos: ["γ", "β"]
alias: [resultado sustituto, resultado intermedio, indicador adelantado, resultado de corto plazo, proxy, surrogate, surrogate index, efectos de largo plazo]
preguntas: ["¿Cómo sé si servirá en cinco años sin esperar cinco años?", "¿Puedo usar la asistencia en lugar de las notas?"]
respuesta: "Es un resultado que aparece pronto y se usa en lugar de otro que tarda. Solo sirve si todo el efecto pasa por él."
formula: |
  $$\n{1}{\hat\tau}=\n{2}{\gamma}\cdot\n{3}{\beta}$$
  1 abajo | el efecto previsto a largo plazo
  2 arriba | cuánto movió el programa lo que se ve pronto
  3 abajo | cuánto se mueve el final por cada unidad
  lee | el efecto previsto es lo que el programa movió el resultado temprano, por lo que cada unidad de ese resultado mueve el final.
figura: resultado-sustituto
confunde:
  - [mediacion, "Allí ya se midieron el paso intermedio y el final, y se pregunta cuánto pasó por cada camino. Aquí el final todavía no se conoce."]
  - [indicadores, "**\"Si dos resultados están muy correlacionados, uno sirve en lugar del otro.\"** Es falso. El programa puede mover el primero por un camino que no llega al segundo. Por eso no basta con que un indicador sea fácil de medir."]
---
## La idea
Un programa de asistencia escolar quiere saber si más jóvenes terminarán la secundaria. Faltan cinco años. La asistencia, en cambio, se conoce este trimestre.

Se puede prever el final en dos pasos:

- **Con el experimento:** cuánto subió la asistencia por el programa. Es $\gamma$.
- **Con datos de años anteriores:** cuánto más terminan quienes asisten más. Es $\beta$.

Se multiplican. En inglés, *surrogate*.

**Para creerle hacen falta dos cosas:**

1. **Todo el efecto pasa por ahí.** Si el programa también da desayuno, y el desayuno ayuda por otro camino, la cuenta se queda corta. Si el programa premia marcar asistencia y los alumnos se van después, se pasa.
1. **La relación sigue siendo la misma.** Lo que valía un día de clase en los datos viejos tiene que valer lo mismo para estos alumnos y con este programa.

La primera no se puede comprobar con los datos del experimento mientras el final no llegue.

**Conviene usar varios resultados tempranos y no uno.** Asistencia, notas y permanencia juntas dejan menos caminos fuera.

**Un caso donde funcionó.** Un programa de empleo de California se siguió durante nueve años. Los autores usaron solo el empleo de los primeros seis trimestres para prever el efecto promedio de todo el periodo. La previsión fue de 6.1 puntos porcentuales y lo que ocurrió, 6.4.

## Un ejemplo resuelto
El programa sube la asistencia 5 días al año. En datos anteriores, cada día más de asistencia va con 0.4 puntos porcentuales más de probabilidad de terminar.
:::anota
$$\hat\tau=\n{1}{5}\cdot\n{2}{0.4}=2\text{ puntos porcentuales}$$
1 arriba | del experimento
2 arriba | de los datos anteriores
:::
Cinco años después se mide el final y el efecto resulta de 3 puntos. El punto que faltaba vino por otro camino, o cada día valió más de lo previsto. La cuenta temprana sirvió para decidir si seguir, no para cerrar el tema.

## Problemas
### Efecto previsto
Un programa sube la asistencia 6 días. En años anteriores, cada día más de asistencia va con 0.5 puntos más en el examen. ¿Cuántos puntos se prevén?
:::respuesta 3
Correcto, si todo el efecto pasa por la asistencia.
:::
:::si 12
Dividiste. Cada día vale medio punto, no dos.
:::
:::si 6.5
Se multiplica, no se suma.
:::
:::pista
Son 6 días, a medio punto cada uno.
:::
:::solución
$6\cdot0.5=3$.
:::
### Lo que no pasó por ahí
Con la asistencia se había previsto un efecto de 3 puntos. Al medir el examen, el efecto fue de 5. Si la relación entre asistencia y examen no cambió, ¿qué parte del efecto llegó por otro camino?
:::respuesta 0.4
Correcto: 2 de los 5 puntos.
:::
:::si 0.6
Es la parte que sí pasó por la asistencia.
:::
:::si 0.6667
Dividiste entre lo previsto. La parte se calcula sobre el efecto total.
:::
:::pista
¿Cuántos puntos no se habían previsto?
:::
:::solución
$(5-3)/5=0.4$.
:::
### Un anuncio llamativo
Un anuncio con un titular engañoso duplica los clics. En años anteriores, más clics iban con más inscripciones. ¿Se puede prever que las inscripciones subirán en la misma proporción?
:::opciones
- No, porque estos clics vienen de gente que no buscaba inscribirse :: Correcto. La relación anterior se midió con otra clase de clics.
- Sí, si la correlación era alta :: Era alta con los anuncios de antes. Este cambió lo que significa un clic.
- Sí, si hay bastantes clics :: Más clics dan más precisión para una cuenta equivocada.
:::
:::pista
¿Qué significaba un clic antes y qué significa ahora?
:::
:::solución
La primera. Sumar otra señal, como el tiempo en la página, ayuda a notarlo.
:::

## Cuándo no vale
- **Cuando se premia el indicador.** Si el pago depende de la asistencia, la asistencia deja de significar lo que significaba.
- **Cuando un daño tarda en verse.** El resultado temprano puede mejorar y el final, empeorar.
- **Una relación entre personas no es un efecto.** Quienes asisten más también se diferencian en otras cosas, y $\beta$ puede estar [[omitida|exagerado]].
- **El intervalo se queda corto.** El error estándar recoge el azar, no la duda sobre los dos supuestos.

## Para el informe
:::anota
"El programa aumentó la asistencia 5 días. {1:Si la relación observada entre 2015 y 2020 se mantiene}, eso equivale a 2 puntos más de jóvenes que terminan. {2:Es una previsión, no un efecto medido}. Se propone {3:comprobarla con el registro de egresados de 2031}."
1 arriba | el supuesto, a la vista
2 abajo | qué clase de cifra es
3 abajo | cómo se sabrá
:::

## Dónde leerlo
- Athey, Chetty, Imbens y Kang, <a href="https://www.nber.org/papers/w26463" target="_blank" rel="noreferrer">The Surrogate Index</a>, en inglés. Explica los supuestos y trae el caso de California. Se leyó casi completo.
