---
en: what works, tax compliance letters
simbolos: ["n", "Δ", "d", "c"]
alias: [qué funciona en recaudación, impuesto predial, cartas a morosos, cumplimiento tributario, recaudación municipal, tax compliance, property tax, deterrence letters]
preguntas: ["¿Cómo logra una municipalidad que más vecinos paguen el predial?", "¿Sirve mandar una carta a los que deben?"]
respuesta: "Una carta sube el pago unos puntos. En una prueba, contarle al vecino cuántos ya pagaron lo subió 5. Avisar de una sanción suele ayudar más que la moral."
formula: |
  $$\text{neto}=n\,(\n{1}{\Delta}\cdot\n{2}{d}-\n{3}{c})$$
  1 arriba | puntos que sube el pago
  2 abajo | lo que paga cada uno
  3 arriba | lo que cuesta cada carta
  lee | lo que queda es el número de cartas, por lo que trae cada una menos lo que cuesta.
figura: funciona-impuestos
confunde:
  - [funciona-recordatorios, "Esa trata de mensajes en general y de por qué las revistas exageran. Esta, de los que buscan cobrar."]
  - [trampas-meta, "**\"Pagó el 30 % de quienes recibieron la carta, así que la carta logró 30 %.\"** Es falso. La mayoría habría pagado igual. Se compara con vecinos a quienes no se envió."]
---
## La idea
En muchos distritos, menos de la mitad paga el impuesto predial a tiempo. Mandar un fiscalizador a cada casa cuesta demasiado. Una carta, no.

**En Lima se probó en 2013.** Antes del vencimiento, dos distritos enviaron cartas elegidas al azar. Fueron 22 318 casas en total. Frente a quienes no recibieron nada, pagaron más:

| Qué decía la carta | Puntos de más |
|:--|--:|
| Cuántos vecinos ya cumplen | +5.0 |
| Solo el recordatorio de la fecha | +3.0 |
| Cuántos morosos fueron a cobranza | +2.4, no se distingue de cero |

**Juntando 55 experimentos de todo el mundo** el orden cambia. Un recordatorio sube el pago 2.7 puntos. Agregar un mensaje moral suma 1.4 más. Agregar una advertencia de control o sanción suma 3.2.

Lima y el promedio no coinciden, y eso enseña algo: **el mensaje que gana depende del lugar**. Probar dos cartas cuesta casi lo mismo que enviar una.

La cuenta usa $n$ cartas, $\Delta$ de aumento en la parte que paga, $d$ soles por pago y $c$ soles por carta.

## Un ejemplo resuelto
Un distrito inventado envía 10 000 cartas. Cada una cuesta 3 soles y el predial es de 200. Con la mejora de 5 puntos:
:::anota
$$10\,000\cdot(\n{1}{0.05\cdot200}-\n{2}{3})=70\,000$$
1 arriba | cada carta trae 10 soles
2 abajo | y cuesta 3
:::
Quedan **70 000 soles**. Con 3 puntos quedarían 30 000. Con 1.5, nada: esa es la mejora mínima para que la carta se pague.

**A quién no enviarla.** Quien paga todos los años pagará igual. Si se dejan fuera, cada carta trae más.

## Problemas
### Lo que queda
Se envían 4000 cartas a 2.5 soles cada una. El pago sube 4 puntos y cada pago es de 150 soles. ¿Cuántos soles quedan?
:::respuesta 14000
Correcto.
:::
:::si 24000
Falta restar lo que costaron las cartas.
:::
:::si 590000
Usaste el pago de todos. Solo 4 de cada 100 pagan gracias a la carta.
:::
:::pista
Cada carta trae $0.04\cdot150$.
:::
:::solución
$4000\cdot(6-2.5)=14\,000$.
:::
### Mejora mínima
Una carta cuesta 4 soles y cada pago es de 160. ¿Cuántos puntos tiene que subir el pago para no perder dinero?
:::respuesta 2.5
Correcto.
:::
:::si 0.025
Es la proporción. En puntos, por 100.
:::
:::si 40
Dividiste 160 entre 4: son las cartas que alcanza a cubrir cada pago.
:::
:::pista
$c/d$, en puntos.
:::
:::solución
$4/160=0.025$, o 2.5 puntos.
:::
### Cuál carta enviar
Una municipalidad quiere enviar 20 000 cartas y duda entre un mensaje de vecinos y uno de sanción. ¿Qué propones?
:::opciones
- Sortear: 5000 de cada una, 5000 con recordatorio y 5000 sin carta, y el próximo año enviar la mejor :: Correcto. Cuesta menos que enviar todas y deja una respuesta para ese distrito.
- La de sanción, porque gana en el promedio mundial :: En Lima no ganó.
- La de vecinos, porque ganó en Lima :: Fueron dos distritos. Puede no repetirse.
:::
:::pista
¿Cómo saberlo aquí, y casi gratis?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **"La mayoría paga" solo sirve si es cierto.** Si paga el 30 %, decirlo da permiso para no pagar.
- **Una amenaza que no se cumple** pierde fuerza al segundo año.
- **No todos pueden.** Para quien no tiene con qué, ayuda un pago en partes.
- **Los experimentos publicados tienden a exagerar.** Los propios autores lo advierten.

## Para el informe
:::anota
"Con 10 000 cartas {1:esperamos que pague entre 3 y 5 de cada 100 vecinos más}. {2:Quedarían entre 30 000 y 70 000 soles}. {3:Proponemos probar dos mensajes y dejar un grupo sin carta}."
1 arriba | con lo visto en Lima
2 abajo | ya sin el costo
3 abajo | para saberlo en su distrito
:::

## Dónde leerlo
- Del Carpio, <a href="https://www.econ.ku.dk/Kalender/seminarer/18022014/Carpio.Are_the_neighbors_cheating_Nov12.pdf" target="_blank" rel="noreferrer">experimento con el impuesto predial en Lima</a>, en inglés. Es un borrador del estudio.
- Antinyan y Asatryan, <a href="https://ftp.zew.de/pub/zew-docs/dp/dp19055.pdf" target="_blank" rel="noreferrer">Nudging for tax compliance</a>, en inglés. Junta los experimentos.
