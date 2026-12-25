---
en: conversion funnel, conversion rate
simbolos: ["N", "a", "b", "c"]
alias: [embudo de ventas, conversion funnel, tasa de conversión, conversión, abandono del carrito, pasos de una compra]
preguntas: ["¿En qué paso se pierden las ventas?", "¿Qué paso de la compra conviene mejorar?"]
respuesta: "Sigue a las personas por cada paso hasta la compra. Las ventas son las que entran por la parte que pasa en cada paso, todo multiplicado."
formula: |
  $$\text{ventas}=\n{1}{N}\cdot\n{2}{a}\cdot\n{3}{b}\cdot\n{4}{c}$$
  1 arriba | personas que entran
  2 abajo | parte que elige un producto
  3 arriba | de esas, las que van a pagar
  4 abajo | de esas, las que pagan
  lee | las ventas son las personas que entran, por la parte que pasa cada paso.
figura: embudo-ventas
confunde:
  - [sesgo-publicacion, "Es otro embudo: el dibujo con que se buscan estudios sin publicar."]
  - [cuello-botella, "**\"Hay que arreglar el paso donde se pierde más gente.\"** Es falso como regla. Al primer paso llegan muchos que solo miran. Conviene el paso que más se pueda mejorar por lo que cuesta."]
---
## La idea
Diez mil personas entran a una tienda en línea y seiscientas compran. **Ese 6 % no dice dónde se fueron las demás.** Se cuenta cuántas llegan a cada paso:

- $N$ | **entran** | |
- $a$ | **eligen un producto** | parte de las que entran |
- $b$ | **van a pagar** | parte de las que eligieron |
- $c$ | **pagan** | parte de las que fueron a pagar |

Cada parte se calcula sobre el paso anterior, no sobre el total.

**Como todo se multiplica, el orden no importa.** Subir cualquier paso en una décima parte sube las ventas en una décima parte. La pregunta útil es cuál se puede subir más barato.

Sirve igual para un trámite, una beca o un programa social: se enteran, postulan, completan los papeles y reciben.

## Un ejemplo resuelto
Datos inventados. Entran 10 000 personas. El 30 % elige un producto, el 40 % de ellas va a pagar y el 50 % de esas paga:
:::anota
$$\n{1}{10\,000}\cdot\n{2}{0.3}\cdot\n{3}{0.4}\cdot\n{4}{0.5}=600$$
1 arriba | entran
2 abajo | 3000 eligen
3 arriba | 1200 van a pagar
4 abajo | 600 pagan
:::
El primer paso pierde a 7000 y el último a 600. Aun así, pasar de 50 a 60 % en el último da 120 ventas más. Muchas de las 7000 solo querían ver precios; quien ya sacó la tarjeta quería comprar, y ahí suele haber algo que arreglar.

## Problemas
### Ventas al final
Entran 2000 personas. El 25 % elige y el 40 % de ellas compra. ¿Cuántas compran?
:::respuesta 200
Correcto.
:::
:::si 800
Aplicaste el 40 % a todas. Es sobre las que eligieron.
:::
:::si 1300
Sumaste los porcentajes. Se multiplican.
:::
:::pista
Primero cuántas eligen.
:::
:::solución
$2000\cdot0.25\cdot0.40=200$.
:::
### Mejora del último paso
Al pago llegan 200 personas y pagan 120. Un cambio sube esa parte a 75 %. ¿Cuántas ventas más hay?
:::respuesta 30
Correcto.
:::
:::si 150
Es el total nuevo. Piden cuántas más.
:::
:::si 15
Son los puntos que subió, de 60 a 75.
:::
:::pista
75 % de 200, menos 120.
:::
:::solución
$200\cdot0.75-120=30$.
:::
### Total que baja y pasos que suben
Este mes mejoró cada paso, en celular y en computadora. Las ventas por visita bajaron. ¿Qué pudo pasar?
:::opciones
- Entró más gente por celular, donde se compra menos :: Correcto. Cambió la mezcla. Se mira cada grupo por separado.
- Hay un error, es imposible :: Es posible si cambia cuánta gente hay en cada grupo.
- El precio subió :: Bajaría algún paso, y todos subieron.
:::
:::pista
¿Qué cambió además de los pasos?
:::
:::solución
La primera. Es la [[promedio-grupo|paradoja de Simpson]].
:::

## Cuándo no vale
- **La gente no va en fila.** Mira en el celular, vuelve en la computadora y se cuenta dos veces.
- **El plazo cambia el resultado.** Quien compra a la semana no aparece si se mira un solo día.
- **Dice dónde se van y no por qué.** Para eso se pregunta o se observa.
- **Que un paso mejore después de un cambio no prueba que fue por él.** Eso lo dice una [[prueba-rapida|prueba con sorteo]].

## Para el informe
:::anota
"De cada 100 que entran, 12 llegan al pago y 6 compran. {1:La mitad se va con la tarjeta en la mano}. {2:Se contó cada persona una vez, en un plazo de siete días}."
1 arriba | el paso donde conviene mirar
2 abajo | cómo se contó
:::

## Dónde leerlo
- Amplitude, <a href="https://amplitude.com/guides/funnel-analysis.md" target="_blank" rel="noreferrer">guía de análisis de embudos</a>, en inglés. Qué se mide y por qué no dice la causa. Es de una empresa que vende el programa.
