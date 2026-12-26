---
en: labeled cash transfer
simbolos: ["m", "v", "e"]
alias: [transferencia etiquetada, transferencia condicionada, dinero con nombre, Tayssir, bono escolar, condiciones de un bono, verificar condiciones]
preguntas: ["¿Hace falta exigir condiciones para dar un bono?", "¿Basta con decir que el dinero es para la escuela?"]
respuesta: "A veces basta con decir para qué es. En Marruecos, un dinero pequeño llamado apoyo a la escuela bajó el abandono 7.6 puntos. Exigir asistencia no mejoró el resultado."
formula: |
  $$\text{costo por logro}=\frac{\n{1}{m}+\n{2}{v}}{\n{3}{e}}$$
  1 arriba | dinero por niño al año
  2 arriba | costo de verificar
  3 abajo | puntos que baja el abandono
  lee | el costo de evitar un abandono es el dinero por niño más lo que cuesta verificar, entre lo que baja el abandono.
figura: etiqueta-dinero
confunde:
  - [funciona-transferencias, "**\"Sin condiciones, la gente se gasta el dinero en cualquier cosa.\"** Es falso en los estudios que lo midieron. Aquí, además, sin exigir nada volvieron más niños a la escuela."]
---
## La idea
Muchos bonos exigen algo: que el niño asista, que vaya al control. Exigir cuesta: planillas, inspectores, reclamos. **¿Hace falta?**

En 318 zonas escolares rurales de Marruecos se sorteó:

- **Dinero con nombre.** Se inscribían en la escuela y se les decía que era apoyo para la educación. Nadie lo verificaba.
- **Dinero con condición.** Lo mismo, con un máximo de cuatro faltas al mes.
- **Nada.**

Era poco, entre 8 y 13 dólares al mes por niño. En las zonas sin dinero abandonaba el **10 %.** Con dinero con nombre, **2.4 %.** Con condición salió algo peor que sin ella, y volvieron menos niños que ya habían dejado la escuela.

¿Por qué? El nombre decía a los padres que la escuela importaba. La condición asustaba a quienes más la necesitaban: *si mi hijo va a faltar igual, para qué me inscribo.*

## Un ejemplo resuelto
Dos versiones inventadas de un bono de 600 soles al año por niño. Verificar cuesta 100 más.
:::anota
$$\frac{\n{1}{600}}{\n{2}{0.07}}\approx8571\qquad\frac{600+\n{3}{100}}{0.07}=10\,000$$
1 arriba | sin verificar
2 abajo | baja el abandono 7 puntos
3 arriba | con verificación, mismo efecto
:::
**La condición tendría que ganar algo para pagarse.** Aquí debería bajar el abandono de 7 a 8.2 puntos menos: $700/8571\approx0.082$. Ese número se pone sobre la mesa antes de crear el sistema de control.

## Problemas
### Costo de un abandono evitado
Un bono cuesta 400 soles por niño y verificar, 50. El abandono baja 9 puntos. ¿Cuántos soles cuesta evitar un abandono?
:::respuesta 5000
Correcto.
:::
:::si 4444.44
Olvidaste lo que cuesta verificar.
:::
:::pista
Suma los costos y divide entre 0.09.
:::
:::solución
$450/0.09=5000$.
:::
### Niños que se quedan
En una zona con 2500 niños abandona el 10 %. Con el bono, 2.4 %. ¿Cuántos niños más se quedan?
:::respuesta 190
Correcto.
:::
:::si 60
Son los que abandonan con el bono.
:::
:::pista
¿Cuántos puntos bajó?
:::
:::solución
$2500\cdot0.076=190$.
:::
### Quitar la condición
Un programa verifica asistencia desde hace años. Alguien propone dejar de hacerlo, por el caso de Marruecos. ¿Qué se recomienda?
:::opciones
- Probarlo en algunas zonas sorteadas :: Correcto. Quitar lo que ya existe no es igual que no ponerlo.
- Quitarlo en todo el país :: El caso es de otro país, con primaria y un programa nuevo.
- No tocarlo :: Puede estarse gastando en controles que no logran nada.
:::
:::pista
¿Se probó esto mismo?
:::
:::solución
La primera. Se mide el abandono y también cuánto se ahorra en controles.
:::

## Cuándo no vale
- **Con otras metas.** Para adolescentes que ya trabajan, una condición puede pesar más.
- **Con apoyo político.** A veces la condición está ahí para que el programa sea aceptado. Es una razón válida, y se dice.
- **Ir no es aprender.** En Marruecos las pruebas de matemática no mejoraron de forma clara.

## Para el informe
:::anota
"El bono sin condiciones bajó el abandono {1:7.6 puntos, de 10 a 2.4 %}. {2:Verificar la asistencia no agregó nada y costaba más}."
1 arriba | con su punto de partida
2 abajo | la decisión que sigue
:::

## Dónde leerlo
- J-PAL, <a href="https://www.povertyactionlab.org/print/pdf/node/1490?lang=en" target="_blank" rel="noreferrer">Tayssir, transferencias con nombre en Marruecos</a>, en inglés.
