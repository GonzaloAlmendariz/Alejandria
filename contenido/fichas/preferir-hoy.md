---
en: present bias
simbolos: ["b", "B", "C"]
alias: [sesgo hacia el presente, preferencia por el presente, procrastinación, dejar para mañana, descuento hiperbólico, fertilizante en Kenia]
preguntas: ["¿Por qué la gente no hace lo que ella misma planeó?", "¿Cuándo conviene ofrecer un programa?"]
respuesta: "Lo que se paga hoy pesa más que lo que se gana después. Por eso se deja para mañana algo que conviene. Ofrecerlo cuando hay dinero ayuda mucho."
formula: |
  $$\text{lo hace hoy si}\quad\n{1}{b}\cdot\n{2}{B}>\n{3}{C}$$
  1 arriba | peso de lo que llega después
  2 abajo | beneficio futuro
  3 arriba | esfuerzo de hoy
  lee | lo hace hoy si el beneficio futuro, multiplicado por el peso que le da, es mayor que el esfuerzo de hoy.
figura: preferir-hoy
confunde:
  - [funciona-informar, "**\"No usan fertilizante porque no saben que conviene.\"** Es falso en muchos casos. Lo saben, piensan comprarlo, y cuando llega la siembra ya gastaron el dinero."]
---
## La idea
"El lunes empiezo." La persona no miente ni está mal informada. Al pensar en el lunes, el esfuerzo y el beneficio están los dos lejos. Cuando llega el lunes, **el esfuerzo es hoy y el beneficio sigue lejos.**

**Un caso que cambió cómo se diseñan programas.** En Kenia muchos agricultores decían que querían fertilizante y pocos lo compraban. Se les ofreció el mismo producto, al mismo precio, **justo después de la cosecha,** cuando tenían dinero, con entrega gratis más adelante.

| Qué se ofreció | Cuántos más usaron fertilizante |
|---|--:|
| Comprarlo tras la cosecha, sin rebaja | 14 y 18 puntos, en dos temporadas |
| A mitad de precio, meses después | 13 puntos |
| Entrega gratis, meses después | Sin efecto claro |

**Cambiar la fecha logró lo mismo que regalar la mitad.**

¿Cuánto pesa hoy? Con esfuerzo, lo que llega después vale cerca de 0.9 de lo que valdría. Con dinero casi no se nota: 0.98. *Es un promedio chico con mucha variación entre personas.*

## Un ejemplo resuelto
Ir a vacunar al niño cuesta una mañana, que vale 50 soles. La protección vale 54 para la madre. El futuro le pesa 0.9.
:::anota
$$\n{1}{0.9}\cdot\n{2}{54}=48.6<\n{3}{50}$$
1 abajo | hoy, el futuro pesa menos
2 arriba | lo que vale la protección
3 abajo | la mañana perdida
:::
**Hoy no va.** Si se le pregunta por el próximo mes, los dos lados están lejos: 54 contra 50, y dice que sí con sinceridad. Bastaría una feria de vacunación en el colegio, que baje el costo a 45.

## Problemas
### Peso del futuro
Un trámite da un beneficio de 200 soles el próximo año y hacerlo hoy cuesta el equivalente a 170. Si lo futuro pesa 0.8, ¿cuánto le falta de beneficio pesado para que lo haga hoy?
:::respuesta 10
Correcto.
:::
:::si 30
Restaste sin pesar el beneficio.
:::
:::pista
¿Cuánto vale hoy ese beneficio?
:::
:::solución
$0.8\cdot200=160$, y $170-160=10$.
:::
### Costo que se acepta
Un curso da un beneficio futuro de 300 soles y para una persona lo futuro pesa 0.9. ¿Cuál es el mayor costo de hoy que aceptaría?
:::respuesta 270
Correcto.
:::
:::si 300
Es lo que diría si planea para el próximo año.
:::
:::si 333.33
Dividiste. El beneficio pesa menos, no más.
:::
:::pista
Pesa el beneficio.
:::
:::solución
$0.9\cdot300=270$.
:::
### Matrícula en enero
Un instituto cobra la matrícula en enero, después de las fiestas. Pocos se inscriben. ¿Qué se prueba primero?
:::opciones
- Cobrarla en diciembre, cuando llega la gratificación :: Correcto. Es gratis y ataca el momento en que falta dinero.
- Más publicidad sobre los beneficios :: Muchos ya los conocen.
- Una rebaja en enero :: Puede servir y cuesta más.
:::
:::pista
¿En qué mes hay dinero en la casa?
:::
:::solución
La primera. Se prueba con la mitad de los postulantes, por sorteo.
:::

## Cuándo no vale
- **Cuando de verdad falta dinero.** Quien no compra porque no tiene no está postergando.
- **Cuando no conviene.** A veces la gente no lo hace porque el beneficio es menor de lo que dice el programa.
- **Un año bueno no asegura el siguiente.** Si se deja de ofrecer tras la cosecha, hay que ver si la compra se mantiene.

## Para el informe
:::anota
"El 60 % dijo que se inscribiría y lo hizo el 20 %. {1:La mitad de quienes no lo hicieron no tenía dinero en esa fecha}. {2:Se propone ofrecer la inscripción en el mes de la cosecha}."
1 arriba | la causa, averiguada
2 abajo | un cambio de fecha
:::

## Dónde leerlo
- J-PAL, <a href="https://www.povertyactionlab.org/evaluation/nudging-farmers-use-fertilizer-experimental-evidence-kenya?lang=en" target="_blank" rel="noreferrer">Nudging farmers to use fertilizer</a>, en inglés.
- Imai, Rutter y Camerer, <a href="https://www.ifo.de/DocDL/cesifo1_wp7934.pdf" target="_blank" rel="noreferrer">Meta-analysis of present-bias estimation</a>, 2019, en inglés.
