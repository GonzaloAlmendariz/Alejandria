---
en: sunk cost
simbolos: ["V", "f"]
alias: [costo hundido, sunk cost, costos irrecuperables, falacia del Concorde, ya invertimos mucho, abandonar un proyecto]
preguntas: ["Ya gastamos 80. ¿Terminamos?", "¿Cuándo conviene parar un proyecto?"]
respuesta: "Se compara lo que falta gastar con lo que se va a obtener. Lo ya gastado no vuelve en ningún caso, así que no entra en la decisión."
formula: |
  $$\text{seguir}=\n{1}{V}-\n{2}{f}$$
  1 arriba | lo que valdrá una vez terminado
  2 abajo | lo que falta gastar
  lee | seguir conviene si lo que se obtendrá supera lo que falta gastar.
figura: dinero-gastado
confunde:
  - [con-sin, "**\"Ya pusimos 80, sería un desperdicio parar.\"** Es falso. Los 80 se perdieron igual si se termina o si se para. Lo que se puede desperdiciar es lo que falta."]
---
## La idea
Una entidad lleva gastados 80 millones en un sistema que no funciona. Terminarlo cuesta 40 más. "No podemos parar ahora, con todo lo que pusimos."

**Los 80 aparecen en los dos caminos.** Si se sigue, se gastaron. Si se para, también. Lo único que cambia es lo que viene.

Es un error muy humano. Se preguntó a dos grupos si pondrían dinero en un avión que ya se sabía peor que el de la competencia:

- A uno se le dijo que ya habían invertido 10 millones. **41 de 48 siguieron.**
- Al otro, que aún no habían puesto nada. **10 de 60 aceptaron.**

El avión era el mismo de malo en los dos casos.

También pasa sin gerentes. En un teatro se vendieron abonos y a algunos se les hizo un descuento al azar. **Quienes pagaron completo fueron a más funciones** en la primera mitad de la temporada: 4.1 de cinco, contra 3.3. En la segunda mitad la diferencia ya no se distinguía.

## Un ejemplo resuelto
Terminado, el sistema valdrá 30 millones:
:::anota
$$\n{1}{30}-\n{2}{40}=\n{3}{-10}$$
1 arriba | lo que se obtiene
2 abajo | lo que falta poner
3 arriba | se pierden diez más al seguir
:::
**Conviene parar.** Y si faltaran solo 20, convendría terminar, *aunque el proyecto entero haya sido una mala idea.* Se gastan 100, se obtiene 30, y aun así seguir es mejor que parar: 10 a favor.

Por eso hay dos preguntas distintas y dos informes: **si se debe seguir** mira solo lo que falta. **Si fue un acierto** mira todo.

## Problemas
### Obra a medio hacer
Se gastaron 900 mil soles en un local. Faltan 200 mil y terminado valdrá 350 mil. ¿Cuántos miles se ganan al terminarlo, desde hoy?
:::respuesta 150
Correcto.
:::
:::si -750
Restaste también lo ya gastado. Eso no cambia con la decisión.
:::
:::pista
¿Qué dinero sigue en tus manos?
:::
:::solución
$350-200=150$. Conviene terminar.
:::
### Terminar o cambiar
Terminar el sistema propio cuesta 300 mil y dará 500 mil. Comprar uno hecho cuesta 120 mil y dará 400 mil. ¿Cuántos miles más deja comprarlo?
:::respuesta 80
Correcto.
:::
:::si 200
Es lo que deja terminar. Falta compararlo con la otra salida.
:::
:::si 280
Es lo que deja comprar. Falta restar lo que dejaría terminar.
:::
:::pista
Calcula las dos desde hoy.
:::
:::solución
Terminar deja 200 y comprar, 280. La diferencia es 80.
:::
### Frase de una reunión
"Hay que renovar el programa, porque ya formamos a 300 docentes." ¿Cuándo es una buena razón?
:::opciones
- Si esos docentes rinden más con la renovación :: Correcto. Entonces lo gastado sube lo que se obtiene desde hoy.
- Siempre, porque ya se gastó :: Haber gastado no es una razón.
- Nunca, porque es costo pasado :: Lo pasado puede haber dejado algo útil. Eso sí cuenta.
:::
:::pista
¿Qué gana el año que viene gracias a esos docentes?
:::
:::solución
La primera. Lo ya hecho cuenta por lo que permite ahora, no por lo que costó.
:::

## Cuándo no vale
- **Si parar también cuesta.** Penalidades, despidos y retirar lo construido entran en la cuenta de parar.
- **Si abandonar enseña algo malo a los demás.** Romper un contrato puede encarecer los siguientes. Es un costo futuro y sí cuenta.
- **Si el "falta 40" es optimista.** Los que faltaban 40 suelen pedir otros 40 después: ve [[casos-parecidos|estimación con casos parecidos]].

## Para el informe
:::anota
"Desde hoy, {1:terminar cuesta 40 millones y dejaría 30}. Se recomienda parar. {2:Los 80 ya gastados se explican en un informe aparte}."
1 arriba | solo lo que aún se decide
2 abajo | se rinde cuenta, sin mezclar
:::

## Dónde leerlo
- Arkes y Blumer (1985), <a href="https://cognition.aau.at/bg/BA/Arkes%20%26%20Blumer%201985.pdf" target="_blank" rel="noreferrer">The Psychology of Sunk Cost</a>, en inglés. De ahí salen el avión y el teatro.
