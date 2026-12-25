---
en: belief updating by policymakers
simbolos: ["w", "a", "r"]
alias: [cambio de opinión de quien decide, actualización de creencias, expectativas del cliente, sesgo de buenas noticias, belief updating, asymmetric optimism, variance neglect]
preguntas: ["¿Por qué el cliente no cambia de opinión con el estudio?", "¿Conviene preguntar antes qué resultado esperan?"]
respuesta: "Quien decide mezcla lo que creía con lo que muestra el estudio. Suele moverse más con buenas noticias que con malas y fijarse poco en el intervalo."
formula: |
  $$\text{opinión nueva}=(1-w)\,\n{1}{a}+\n{2}{w}\,\n{3}{r}$$
  1 arriba | lo que creía antes
  2 abajo | cuánto pesa el estudio
  3 arriba | lo que salió en el estudio
  lee | la opinión nueva es lo que se creía antes y lo que salió en el estudio, cada uno con su peso.
figura: opinion-decisores
confunde:
  - [conjugados, "Allá se calcula cuánto debería moverse la opinión. Aquí se mira cuánto se mueve de verdad."]
  - [reunion-decidir, "**\"Si el informe está claro, van a cambiar de opinión.\"** Es falso muchas veces. La claridad ayuda, pero también cuenta lo que esperaban. La otra ficha organiza la reunión."]
---
## La idea
El director esperaba que el programa subiera la asistencia 8 puntos. El estudio dice 2. Un mes después habla de "un impacto importante, de 6 o 7 puntos". No miente: **mezcló lo que creía con lo que leyó.**

Eso no es irracional. Quien ya tenía buena información debe moverse poco. El problema es moverse poco por otra razón.

Dos investigadores lo estudiaron con cerca de **400 personas** de ministerios y organismos, en talleres del Banco Mundial y del BID. Primero les preguntaron qué efecto esperaban y después les mostraron resultados de estudios:

- **Se movían más con buenas noticias que con malas.** Un resultado mejor de lo esperado los convencía más que uno peor.
- **Casi no usaban el intervalo.** Un resultado preciso y uno impreciso pesaban parecido.
- **Entendían mejor el tamaño de la muestra** que el intervalo.

**Qué hacer con esto:**

1. Pregunta qué esperan **antes** de tener resultados, y guárdalo escrito.
1. En la presentación, pon lo esperado y lo encontrado en la misma lámina.
1. Junto al intervalo, di con cuánta gente se midió.
1. Si las noticias son malas, dales más tiempo y más detalle que a las buenas.

En la cuenta, $a$ es lo que se creía, $r$ el resultado y $w$ el peso que se le da, de 0 a 1.

## Un ejemplo resuelto
El director esperaba 8 puntos, y admite que podía equivocarse en unos 2. El estudio encontró 2, con error estándar de 1. **¿Cuánto debería pesar el estudio?** Cada uno pesa según lo preciso que es:
:::anota
$$w=\frac{\n{1}{1/1^2}}{\n{2}{1/1^2}+\n{3}{1/2^2}}=0.8$$
1 arriba | precisión del estudio
2 abajo | la misma
3 abajo | precisión de lo que creía
:::
Su opinión debería quedar en $0.2\cdot8+0.8\cdot2=3.2$ puntos. Si al salir de la reunión dice 5.6, le dio al estudio un peso de 0.4, la mitad.

No se trata de reclamárselo. Saberlo sirve para mostrar por qué el estudio pesa más que la impresión: con cuánta gente se midió, contra quiénes se comparó y qué otros estudios dan lo mismo.

## Problemas
### Opinión después del estudio
Una gerente esperaba 10 puntos y el estudio da 4. Si el estudio debe pesar 0.75, ¿en cuántos puntos queda su opinión?
:::respuesta 5.5
Correcto.
:::
:::si 8.5
Cambiaste los pesos. El 0.75 es del estudio.
:::
:::si 7
Es el promedio simple, con peso de 0.5.
:::
:::pista
$0.25\cdot10+0.75\cdot4$.
:::
:::solución
$2.5+3=5.5$.
:::
### Peso que le dio
Un jefe esperaba 12 puntos. El estudio dio 2 y ahora dice 9. ¿Qué peso le dio al estudio?
:::respuesta 0.3
Correcto: se movió 3 de los 10 puntos que había de distancia.
:::
:::si 0.7
Es el peso que le dejó a lo que creía.
:::
:::si 0.75
Dividiste 9 entre 12. Se compara lo que se movió con lo que podía moverse.
:::
:::pista
¿Cuánto se movió, de 12 a 9? ¿Cuánto había de 12 a 2?
:::
:::solución
$(12-9)/(12-2)=0.3$.
:::
### Preguntar antes
¿Para qué sirve preguntarle al cliente qué efecto espera, antes de medir?
:::opciones
- Para comparar después lo esperado con lo encontrado y saber qué resultado cambiaría su decisión :: Correcto. También evita que luego todos digan que ya lo sabían.
- Para ajustar el informe a lo que espera :: El resultado no cambia según a quién le guste.
- Para elegir el tamaño de la muestra con ese número :: Suele ser optimista. La muestra se elige con el efecto más chico que importaría.
:::
:::pista
Piensa en la reunión de resultados, dentro de un año.
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La mezcla es un modelo.** La gente también cambia lo que cuenta como éxito, o duda de los datos.
- **No moverse puede ser razonable.** Si hay diez estudios anteriores y uno nuevo dice lo contrario, uno no debe borrar a los diez.
- **El estudio citado es con personas en talleres,** con ejemplos y sin una decisión real en juego.

## Para el informe
:::anota
"Al comenzar, el equipo esperaba {1:una mejora de 8 puntos}. {2:Encontramos 2, con 1800 alumnos en 60 escuelas}. {3:Aun dando valor a la experiencia del equipo, la mejor estimación es cercana a 3}."
1 arriba | lo que se anotó antes
2 abajo | el resultado, con su muestra
3 abajo | las dos cosas juntas
:::

## Dónde leerlo
- Vivalt y Coville, <a href="https://evavivalt.com/wp-content/uploads/How-Do-Policymakers-Update.pdf" target="_blank" rel="noreferrer">How Do Policymakers Update Their Beliefs?</a>, en inglés.
