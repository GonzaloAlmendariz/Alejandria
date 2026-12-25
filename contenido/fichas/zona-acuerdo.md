---
en: zone of possible agreement, BATNA
simbolos: ["M", "m"]
alias: [negociación, BATNA, ZOPA, MAAN, precio de reserva, negociar honorarios, mejor alternativa]
preguntas: ["¿Hasta cuánto puedo bajar mis honorarios?", "¿Cuándo no hay trato posible?"]
respuesta: "Cada parte tiene un límite que sale de lo que haría si no hay trato. Hay acuerdo posible si el máximo de quien paga supera el mínimo de quien cobra."
formula: |
  $$\text{zona}=\n{1}{M}-\n{2}{m}$$
  1 arriba | lo más que pagaría quien compra
  2 abajo | lo menos que aceptaría quien vende
  lee | el espacio para acordar es el máximo de quien paga menos el mínimo de quien cobra. Si da negativo, no hay trato.
figura: zona-acuerdo
confunde:
  - [punto-equilibrio, "**\"Mi mínimo es lo que me cuesta el estudio.\"** Es falso si hay otro cliente esperando. El mínimo cubre el costo y lo que se dejaría de ganar con el otro."]
---
## La idea
Un cliente pide un estudio y dice "¿y su mejor precio?". Antes de contestar hacen falta **dos números que no están en la mesa:**

- **Tu mínimo.** Sale de lo que harías si no hay trato. Si otro cliente te dejaría 8 mil soles libres, este tiene que dejar al menos eso.
- **Su máximo.** Sale de lo que haría esa persona sin ti: contratar a otra consultora, hacerlo en casa o no hacerlo.

Lo que cada quien haría sin acuerdo se llama **mejor alternativa** (*BATNA*). El espacio entre los dos límites es la **zona de acuerdo** (*ZOPA*).

**La alternativa decide más que la habilidad para hablar.** Quien tiene otro cliente en la puerta puede decir que no. Por eso lo más útil ocurre antes de la reunión: conseguir otra opción, y averiguar cuál tiene la otra parte.

## Un ejemplo resuelto
En miles de soles, inventados. El estudio te cuesta 50 y otro cliente te dejaría 8 libres. Tu cliente puede contratar a otra consultora por 80, y además tendría que supervisarla, que le cuesta 5.
:::anota
$$\n{1}{(80+5)}-\n{2}{(50+8)}=\n{3}{27}$$
1 arriba | su máximo: lo que gastaría sin ti
2 abajo | tu mínimo: costo y lo que dejas pasar
3 arriba | espacio para acordar
:::
**Cualquier precio entre 58 y 85 les conviene a los dos.** Pedir 90 rompe el trato. Aceptar 55 es peor que irse con el otro cliente, aunque cubra el costo.

Y no solo se negocia el precio. Un adelanto de 40 % o un informe menos pueden valer mucho para uno y costar poco al otro.

## Problemas
### Zona de un encargo
Un encargo te cuesta 40 mil soles y otro cliente te dejaría 12 mil. Este pagaría hasta 60 mil. ¿De cuántos miles es la zona de acuerdo?
:::respuesta 8
Correcto.
:::
:::si 20
Usaste solo el costo. Falta lo que dejas de ganar con el otro.
:::
:::pista
¿Cuál es tu mínimo de verdad?
:::
:::solución
Tu mínimo es $40+12=52$. La zona es $60-52=8$.
:::
### Sin trato posible
Tu mínimo es 55. El cliente puede hacerlo con su personal por 45, más 3 de equipos. ¿Cuánto da la zona?
:::respuesta -7
Correcto.
:::
:::si 7
Restaste al revés. Es negativa: no hay precio que sirva a los dos.
:::
:::si -10
Faltó sumar los 3 de equipos a su alternativa.
:::
:::pista
Primero, ¿cuánto gastaría sin ti?
:::
:::solución
Su máximo es $45+3=48$ y $48-55=-7$. Conviene cambiar el alcance o despedirse bien.
:::
### Antes de la reunión
Falta una semana para negociar un contrato grande. ¿Qué te ayuda más?
:::opciones
- Conseguir otra propuesta de trabajo seria :: Correcto. Sube tu mínimo y te deja decir que no.
- Practicar una cifra muy alta para empezar :: Puede servir, pero si no tienes otra salida igual terminas cediendo.
- Decidir que aceptarás lo que ofrezcan :: Es renunciar antes de sentarte.
:::
:::pista
¿Qué te permite levantarte de la mesa?
:::
:::solución
La primera. Mejorar la alternativa mueve tu límite. Lo demás solo mueve dónde caes dentro de la zona.
:::

## Cuándo no vale
- **Si el límite del otro es una suposición.** Se escribe como rango y se corrige con lo que diga.
- **Si la relación sigue.** Sacar hasta el último sol hoy puede costar los tres encargos siguientes.
- **En compras públicas.** El precio se fija por concurso y negociar por fuera puede ser delito.

## Para el informe
:::anota
"Nuestro límite es {1:58 mil soles: 50 de costo y 8 de otro encargo}. El cliente gastaría {2:cerca de 85 mil sin nosotros, según lo que sabemos}."
1 arriba | de dónde sale el mínimo
2 abajo | es una estimación y se dice
:::

## Dónde leerlo
- Program on Negotiation, Harvard, <a href="https://www.pon.harvard.edu/daily/business-negotiations/how-to-find-the-zopa-in-business-negotiations/?amp" target="_blank" rel="noreferrer">How to Find the ZOPA in Business Negotiations</a>, en inglés.
