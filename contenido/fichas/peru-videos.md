---
en: what works, information on returns to education
simbolos: ["N", "d"]
alias: [Decidiendo para un Futuro Mejor, abandono escolar, deserción escolar, videos educativos, telenovela educativa, school dropout]
preguntas: ["¿Un video puede evitar que dejen la escuela?", "¿Sirve un efecto de medio punto?"]
respuesta: "En el Perú, unos videos sobre lo que cambia al seguir estudiando bajaron el abandono 1.8 puntos en dos años. Es poco por estudiante y mucho por sol gastado."
formula: |
  $$\text{siguen por el programa}=\n{1}{N}\cdot\n{2}{d}$$
  1 arriba | estudiantes que lo reciben
  2 abajo | puntos que baja el abandono
  lee | los estudiantes que siguen gracias al programa son los que lo reciben, por lo que baja el abandono.
figura: peru-videos
confunde:
  - [funciona-recordatorios, "**\"Un efecto de medio punto no sirve.\"** Es falso. Depende del costo y de a cuántos llega. Esa ficha trata mensajes que recuerdan algo. Aquí se da información que la familia no tenía."]
  - [presentar-efecto, "Bajar 1.8 puntos y bajar 18.8 % es lo mismo dicho de dos formas."]
---
## La idea
Muchos estudiantes creen que terminar la secundaria casi no cambia lo que se gana. **Si el motivo para dejar la escuela es un dato equivocado, corregirlo cuesta muy poco.**

El Ministerio de Educación y un grupo de investigadores hicieron una serie de videos, como una telenovela corta, sobre las decisiones de estudiar y trabajar. Se sortearon las escuelas:

- **En ciudades,** el abandono a dos años bajó **1.8 puntos**, un 18.8 % menos.
- El efecto vino sobre todo de los varones.
- El trabajo infantil en conjunto no bajó.

**En 2020 hubo otra versión.** Con las escuelas cerradas, se llamó a familias de 989 escuelas de ciudad, elegidas por sorteo, para invitarlas a ver los videos por televisión. Las llamadas costaron unos 1.5 dólares por estudiante. Al año siguiente el abandono era 0.6 puntos menor, de un total de 10.2.

En la cuenta, $N$ son los estudiantes que reciben el programa y $d$ lo que baja el abandono.

## Un ejemplo resuelto
Con las llamadas de 2020: 39 334 estudiantes y una baja de 0.59 puntos.
:::anota
$$\n{1}{39\,334}\cdot\n{2}{0.0059}=\n{3}{232}$$
1 arriba | estudiantes
2 abajo | 0.59 puntos
3 arriba | siguen por las llamadas
:::
Las llamadas costaron unos 60 000 dólares: **cerca de 260 por estudiante que sigue en la escuela.** El efecto es chico y el costo también.

**La duda es grande.** El margen va de 0.2 a 1.0 puntos. Con el extremo bajo, cada estudiante que sigue costaría más de 800 dólares.

## Problemas
### Estudiantes que siguen
Un programa llega a 5000 estudiantes y baja el abandono de 12 a 10 %. ¿Cuántos siguen gracias a él?
:::respuesta 100
Correcto.
:::
:::si 500
Es cuántos abandonan todavía.
:::
:::si 600
Es cuántos habrían abandonado sin el programa.
:::
:::pista
La baja es de 2 puntos.
:::
:::solución
$5000\cdot0.02=100$.
:::
### Costo por estudiante que sigue
Mandar información cuesta 4 soles por estudiante y baja el abandono 0.5 puntos. ¿Cuántos soles cuesta cada estudiante que sigue?
:::respuesta 800
Correcto.
:::
:::si 8
Usaste 0.5 en lugar de 0.005.
:::
:::si 200
Es a cuántos hay que llegar para que siga uno.
:::
:::pista
4 entre 0.005.
:::
:::solución
$4/0.005=800$.
:::
### Dónde no alcanzaría
¿En qué caso esperarías menos de un video sobre lo que cambia al estudiar?
:::opciones
- Donde se abandona porque no hay secundaria cerca :: Correcto. El problema no es lo que la familia cree.
- Donde las familias creen que estudiar no cambia el sueldo :: Es justo el error que el video corrige.
- Donde el abandono es alto :: Al revés: en 2020 el efecto fue mayor en esas escuelas.
:::
:::pista
¿Qué problema resuelve un dato?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si la familia ya conoce el dato,** repetirlo no cambia nada.
- **Si falta dinero, cupo o transporte,** la información no los reemplaza.
- **En 2020 no se midió quién vio los videos,** así que no se sabe si el cambio vino de verlos o de la llamada.

## Para el informe
:::anota
"{1:El abandono bajó 0.6 puntos}, con un costo de {2:unos 260 dólares por estudiante que sigue}. {3:El margen es amplio}, así que proponemos repetir la medición."
1 arriba | el efecto, en puntos
2 abajo | lo que lo hace interesante
3 abajo | la duda
:::

## Dónde leerlo
- J-PAL, <a href="https://www.povertyactionlab.org/es/print/pdf/node/2233" target="_blank" rel="noreferrer">resumen de la evaluación</a>.
- <a href="https://economia.uc.cl/wp-content/uploads/2026/08/1-s2.0-S0304387825000550-main.pdf" target="_blank" rel="noreferrer">Estudio de las llamadas de 2020</a>, en inglés.
