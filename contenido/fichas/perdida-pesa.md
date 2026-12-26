---
en: loss aversion
simbolos: ["G", "P", "k"]
alias: [aversión a la pérdida, aversión a las pérdidas, teoría prospectiva, miedo a perder, pérdidas y ganancias, resistencia a un cambio]
preguntas: ["¿Por qué la gente rechaza un cambio que le conviene?", "¿Cuánto más pesa perder que ganar?"]
respuesta: "Perder cierta cantidad molesta cerca del doble de lo que gusta ganarla. Por eso quien pierde con un programa protesta más de lo que otros lo agradecen."
formula: |
  $$\text{valor}=\n{1}{\tfrac12 G}-\n{2}{\tfrac12\,k\,P}$$
  1 arriba | mitad de las veces se gana
  2 abajo | la pérdida pesa k veces
  lee | el valor de una apuesta es la mitad de la ganancia, menos la mitad de la pérdida multiplicada por lo que pesa perder.
figura: perdida-pesa
confunde:
  - [valor-esperado, "**\"Rechazó una apuesta que en promedio gana: no sabe calcular.\"** Es falso. Hizo la cuenta de otra forma. Para quien vive al día, perder 100 y ganar 100 no son lo mismo."]
---
## La idea
Un municipio reemplaza la canasta de alimentos por dinero. La mayoría queda mejor y las quejas llenan la plaza. Una razón conocida: **lo que se pierde pesa más que lo que se gana.**

Se han juntado 607 estimaciones de 150 artículos. En promedio, perder pesa **1.96 veces** lo que pesa ganar, y el valor está entre 1.82 y 2.10. De ahí la regla de "cerca del doble".

**En un encargo ayuda a prever tres cosas:**

- **Quién va a protestar.** No el que gana 50, sino el que pierde 30.
- **Cómo se siente un cobro.** Un recargo de 5 soles por pagar en efectivo molesta más que un descuento de 5 por pagar con tarjeta. Es el mismo precio.
- **Desde dónde se compara.** Si se anunció un bono de 200 y llegan 150, se siente como una pérdida de 50.

## Un ejemplo resuelto
Se ofrece a un agricultor una semilla nueva. La mitad de los años gana 300 soles más y la otra mitad pierde 200. Para él, perder pesa el doble.
:::anota
$$\n{1}{\tfrac12\cdot300}-\n{2}{\tfrac12\cdot2\cdot200}=\n{3}{-50}$$
1 arriba | años buenos
2 abajo | años malos, con doble peso
3 arriba | dice que no
:::
En soles, el promedio es **50 a favor.** Explicarle otra vez las ventajas no cambia la cuenta. Un [[politica-seguro-campo|seguro]] que cubra la mitad de la pérdida sí: el valor pasa a $150-100=50$.

## Problemas
### Ganancia mínima
Una persona puede perder 80 soles la mitad de las veces. Perder le pesa el doble. ¿Cuántos soles tiene que poder ganar la otra mitad para que le dé igual?
:::respuesta 160
Correcto.
:::
:::si 80
Eso valdría si perder y ganar pesaran lo mismo.
:::
:::si 40
Al revés: la ganancia tiene que ser mayor.
:::
:::pista
La ganancia debe igualar a la pérdida con su peso.
:::
:::solución
$G=2\cdot80=160$.
:::
### Peso de una pérdida
Alguien acepta una apuesta de cara o sello solo si gana al menos 150 cuando puede perder 100. ¿Cuánto le pesa perder?
:::respuesta 1.5
Correcto.
:::
:::si 50
Es la diferencia. El peso es un cociente.
:::
:::pista
¿Cuántas veces 100 es 150?
:::
:::solución
$k=150/100=1.5$.
:::
### Cambio de horario
Un centro de salud pasa sus citas de la mañana a la tarde. Gana el 70 % de los usuarios y pierde el 30 %. ¿Qué se espera?
:::opciones
- Más ruido de los que pierden :: Correcto. Conviene hablar antes con ellos y ofrecerles algo.
- Que la mayoría defienda el cambio :: Quien gana poco rara vez va a una reunión por eso.
- Que nadie se queje, porque el promedio mejora :: Nadie vive en el promedio.
:::
:::pista
¿Quién tiene más motivo para actuar?
:::
:::solución
La primera. Dejar algunas citas en la mañana cuesta poco y quita casi toda la pérdida.
:::

## Cuándo no vale
- **No es igual para todos.** El promedio es cerca de 2. Hay grupos con 1 y otros con 4.
- **Cantidades muy chicas.** Con un sol en juego, muchos no muestran esa diferencia.
- **Para llamar irracional a quien protesta.** A veces protesta porque la pérdida es real y nadie la contó.

## Para el informe
:::anota
"El cambio beneficia a 7 de cada 10 hogares. {1:Los otros 3 pierden en promedio 40 soles al mes}. {2:Se recomienda compensarlos durante seis meses}."
1 arriba | los que pierden, con su cifra
2 abajo | cuesta menos que un conflicto
:::

## Dónde leerlo
- Brown, Imai, Vieider y Camerer, <a href="https://econpapers.repec.org/RePEc:aea:jeclit:v:62:y:2024:i:2:p:485-516" target="_blank" rel="noreferrer">Meta-analysis of empirical estimates of loss aversion</a>, 2024, en inglés. Se leyó el resumen.
