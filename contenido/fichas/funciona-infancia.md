---
en: what works, early childhood home visiting, dosage
simbolos: ["p", "v", "e"]
alias: [qué funciona en primera infancia, visitas domiciliarias, estimulación temprana, Cuna Más, home visiting, desarrollo infantil temprano, dosis, dosage, intensidad de un programa]
preguntas: ["¿Sirven las visitas a hogares con niños pequeños?", "¿Por qué un programa de visitas no dio resultado?", "¿Cuántas visitas hacen falta?"]
respuesta: "Visitar cada semana y enseñar a jugar y conversar con el niño mejora su desarrollo. Al crecer, el efecto depende de cuántas visitas llegan de verdad."
formula: |
  $$\text{efecto en todos}=\n{1}{p}\cdot\n{2}{v}\cdot\n{3}{e}$$
  1 abajo | parte que recibe visitas
  2 arriba | visitas a cada uno
  3 abajo | lo que aporta una visita
  lee | el efecto promedio es la proporción atendida, por las visitas que recibe cada uno, por el efecto de cada visita.
figura: funciona-infancia
confunde:
  - [ofrecido, "Allí se separa ofrecer de recibir. Aquí, además, se cuenta cuánto recibió cada uno."]
  - [fidelidad, "**\"Si el programa no dio resultado, la idea no sirve.\"** Es falso. Primero se mira cuántas visitas llegaron. Con pocas, no se puso a prueba la idea."]
---
## La idea
En Jamaica, entre 1986 y 1989, 127 niños pequeños con baja talla entraron a un estudio por sorteo. A una parte la visitaba cada semana una promotora, que enseñaba a la madre a jugar y conversar con el niño. Duró dos años. A los 22 años, los del grupo visitado **ganaban cerca de 25 % más**. A los 31, 37 % más. El suplemento de alimentos, sorteado aparte, no dejó una diferencia en la vida adulta.

El estudio convenció a muchos países. También tiene límites que hay que decir: es una muestra chica, a los 31 años se encontró a 95 de los 127, y el resultado de esa edad está en el borde de lo que se considera claro.

**Llevarlo a miles de niños** cambia tres cosas: a cuántos llega, cuántas visitas recibe cada uno y qué tan buena es cada visita.

- $p$ | **La proporción de niños que recibe visitas.** |
- $v$ | **Las visitas que recibe cada uno,** en promedio. |
- $e$ | **Lo que aporta una visita,** en desviaciones estándar. Junta la calidad de la visita. |

## Un ejemplo resuelto
En Fortaleza, Brasil, las visitas se encargaron a los agentes de salud, que ya tenían su trabajo. Solo el 11 % de los niños recibió alguna. Los que sí, tuvieron cerca de 16. Los autores estiman que cada visita mejoró 0.07 desviaciones el trato de los padres.
:::anota
$$\n{1}{0.11}\cdot\n{2}{16}\cdot\n{3}{0.07}=\n{4}{0.12}$$
1 arriba | uno de cada nueve
2 abajo | visitas recibidas
3 arriba | lo que aporta cada una
4 abajo | en el promedio de todos
:::
En el desarrollo de los niños no se vio un cambio. Con ese alcance, **una buena visita apenas se nota en el promedio**.

### Cuna Más, en el Perú
Se sortearon 180 distritos: 120 recibieron el programa y 60 esperaron. Los primeros resultados hablaron de 0.1 desviaciones en el desarrollo infantil. Una publicación posterior del mismo equipo da entre 0.14 y 0.17 en lo cognitivo y la comunicación. Costaba cerca de 300 dólares al año por niño y en 2015 llegaba a casi 100 000.

En una muestra de visitas filmadas, la calidad fue de 3.9 en una escala de 1 a 7. Lo más flojo fue lo que hacía la visitadora, y lo mejor, cómo participaba la familia.

## Problemas
### Lo que llega
Un programa visita al 60 % de los niños, con 20 visitas a cada uno. Cada visita aporta 0.01 desviaciones. ¿Qué efecto se verá en el promedio de todos los niños?
:::respuesta 0.12
Correcto.
:::
:::si 0.2
Es el efecto en los niños visitados. En el promedio entran también los demás.
:::
:::si 0.006
Falta multiplicar por las visitas de cada uno.
:::
:::pista
Se multiplican las tres cantidades.
:::
:::solución
$0.6\cdot20\cdot0.01=0.12$.
:::
### Dónde poner el siguiente sol
Un programa llega al 90 % de los niños, con 8 de las 40 visitas previstas. ¿Qué conviene mejorar primero?
:::opciones
- Que lleguen más visitas a los mismos niños :: Correcto. Llegar a todos subiría el efecto un 11 % como máximo. Pasar de 8 a 16 visitas podría duplicarlo.
- Llegar al 10 % que falta :: Se gana poco, porque a los demás ya casi no se les visita.
- Cambiar el contenido de la visita :: Con 8 visitas de 40 no se sabe si el contenido falla.
:::
:::pista
De los tres números de la fórmula, ¿cuál está más lejos de lo previsto?
:::
:::solución
La primera.
:::
### Lo que se promete
Un funcionario quiere escribir: "Este programa aumentará los ingresos de los niños en 25 %, como en Jamaica". ¿Qué le dices?
:::opciones
- Que son programas distintos y que aquel tuvo 127 niños :: Correcto. Allí hubo visitas semanales, supervisión cercana y niños con baja talla. Se puede usar como razón para probar, no como pronóstico.
- Que está bien, porque hubo sorteo :: El sorteo hace creíble el resultado de aquellos niños. No dice qué pasará en otro lugar.
- Que ponga 12 %, para ser prudente :: La mitad de un número que no corresponde tampoco corresponde.
:::
:::pista
¿Qué hizo aquel programa que este no hará?
:::
:::solución
La primera. Es un problema de [[otro-lugar|validez externa]].
:::

## Cuándo no vale
- **Las visitas no suman siempre igual.** La décima puede aportar más que la primera, porque ya hay confianza. La fórmula da un orden de magnitud.
- **Quienes reciben más visitas suelen ser distintos.** Compararlos con los que recibieron pocas no da el efecto de una visita.
- **Mejorar el trato de los padres no es mejorar el desarrollo.** Son dos medidas, y se informan las dos.
- **El desarrollo infantil se mide con pruebas largas,** aplicadas por gente entrenada. Las cortas ven menos.

## Para el informe
:::anota
"El programa llegó al 90 % de los niños, {1:con 8 de las 40 visitas previstas}. No se vio un cambio en su desarrollo. {2:Con esa cantidad de visitas no se puede concluir que la idea no funcione}. Recomendamos {3:asegurar las visitas antes de volver a evaluar}."
1 arriba | lo que se recibió de verdad
2 abajo | lo que no se puede decir
3 abajo | la decisión
:::

## Dónde leerlo
- Gertler y otros, 2021, <a href="https://documents1.worldbank.org/curated/en/105461633005046760/pdf/Effect-of-the-Jamaica-Early-Childhood-Stimulation-Intervention-on-Labor-Market-Outcomes-at-Age-31.pdf" target="_blank" rel="noreferrer">Jamaica a los 31 años</a>, en inglés.
- Araujo, <a href="https://www.minneapolisfed.org/~/media/files/community/2017-conference/papers-and-presentations/concurrent1/caridadaraujo_abstract_508.pdf?la=en" target="_blank" rel="noreferrer">resumen sobre Cuna Más</a>, y BID, <a href="https://webimages.iadb.org/publications/english/document/Quality-of-Parenting-Programs-and-Child-Development-Outcomes-The-Case-of-Peru-Cuna-Mas.pdf" target="_blank" rel="noreferrer">calidad de las visitas</a>, en inglés.
- López Boo, Ferro y Carneiro, 2024, <a href="https://docs.iza.org/dp17130.pdf" target="_blank" rel="noreferrer">el programa de Fortaleza</a>, en inglés.
