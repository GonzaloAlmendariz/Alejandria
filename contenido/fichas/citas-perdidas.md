---
en: no-shows and overbooking
simbolos: ["n", "a"]
alias: [citas perdidas, inasistencia a citas, ausentismo, sobrecupo, pacientes que no vienen, no-show, overbooking, sobreventa]
preguntas: ["Uno de cada cinco no viene a su cita, ¿a cuántos cito?", "¿Conviene dar más citas que cupos?", "¿Cómo reduzco las citas perdidas?"]
respuesta: "Para llenar los cupos se cita a más gente de la que cabe. Algunos días vendrán casi todos y habrá espera, así que primero conviene lograr que falten menos."
formula: |
  $$\text{vendrán}=\n{1}{n}\cdot(1-\n{2}{a})$$
  1 abajo | citas que se dan
  2 abajo | proporción que falta
  lee | los que vendrán en promedio son las citas, por uno menos la proporción que falta.
figura: citas-perdidas
confunde:
  - [tamano-campo, "Es la misma cuenta que se usa para saber cuántas viviendas visitar. Aquí, si vienen de más, hay que atenderlos."]
  - [binomial, "**\"Si faltan 2 de cada 10 y cito a 25, vendrán 20.\"** Es falso para un día cualquiera. Vendrán 20 en promedio, y algunos días 17 o 23."]
---
## La idea
Un consultorio tiene 20 cupos y falta el 20 %. Cuatro cupos se pierden cada día, y mientras tanto hay gente que espera semanas por una cita. Una salida es citar a más.

- $n$: **Las citas que se dan** para un turno.
- $a$: **La proporción que falta,** según el registro.

Para que vengan 20 en promedio, $n=20/(1-0.2)=25$. **El promedio engaña:** los días en que vienen más de 20, alguien se queda esperando o el turno se alarga.

**Primero, que falten menos.** En un registro de 1.3 millones de citas en Estados Unidos, faltaba el 4 % cuando la cita era para las dos semanas siguientes y cerca del 8 % cuando era para más de dos meses. Una cita lejana se olvida o deja de hacer falta. Ayuda dar citas más próximas, recordarlas y hacer fácil cancelar.

## Un ejemplo resuelto
Con 20 cupos y 20 % de faltas, dos opciones. Se supone que cada persona falta por su cuenta, como en la [[binomial|binomial]].

| Citas | Vienen en promedio | Días con más de 20 |
|--:|--:|--:|
| 20 | 16 | 0 % |
| 22 | 17.6 | 5 % |
| 25 | 20 | 42 % |

:::anota
$$\n{1}{22}\cdot\n{2}{0.8}=\n{3}{17.6}$$
1 arriba | citas
2 abajo | los que sí vienen
3 arriba | dos cupos menos perdidos
:::
Con 22 citas se recupera casi la mitad de lo perdido y solo un día de cada veinte sobra alguien. Con 25 no se pierde nada en promedio, y casi la mitad de los días se atiende fuera de hora.

Una simulación de un consultorio con 18 % de faltas lo muestra en dinero. Citar a 9 de más subió la espera de 7 a 21 minutos y las horas extra a más del doble. La ganancia quedó casi igual a la de un consultorio donde nadie falta.

## Problemas
### Cuántas citas
Un servicio tiene 30 cupos y falta el 25 % de los citados. ¿A cuántos hay que citar para que vengan 30 en promedio?
:::respuesta 40
Correcto. Casi la mitad de los días vendrán más de 30.
:::
:::si 37.5
Sumaste el 25 % a los cupos. El 25 % es de los citados.
:::
:::si 22.5
Es cuántos vendrían si citaras a 30.
:::
:::pista
¿Qué número, quitándole la cuarta parte, da 30?
:::
:::solución
$30/0.75=40$.
:::
### Que vengan todos
Un taller cita a 10 personas y cada una falta con probabilidad de 0.1, por su cuenta. ¿Qué probabilidad hay de que vengan las 10?
:::respuesta 0.3487
Correcto. Uno de cada tres talleres se llena por completo.
:::
:::si 0.9
Es la probabilidad de que venga una persona. Tienen que venir las diez.
:::
:::si 0
Multiplicaste $10\cdot0.1$ y se lo restaste a 1. Esa cuenta da cuántas faltan en promedio.
:::
:::pista
$0.9$ multiplicado por sí mismo diez veces.
:::
:::solución
$0.9^{10}=0.349$.
:::
### A quién sobrecitar
Un modelo señala a los pacientes con más probabilidad de faltar. Proponen citar a otra persona a la misma hora solo en esos casos. ¿Qué te preocupa?
:::opciones
- Que quienes viven lejos o ganan menos reciban siempre el peor turno :: Correcto. Son los que más faltan, y si vienen, esperarán más. Antes conviene averiguar por qué faltan.
- Que el modelo no acierte siempre :: Ninguno acierta siempre, y aun así puede servir. Falta ver a quién le toca el error.
- Nada, porque se aprovechan mejor los cupos :: Se aprovechan a costa de un grupo.
:::
:::pista
¿Quiénes son los que más faltan?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Las faltas no son independientes.** Un día de lluvia o de paro faltan muchos a la vez. Los días extremos son más frecuentes que en la tabla.
- **La proporción cambia** con la hora, el día y el tipo de cita. Se calcula aparte.
- **En servicios donde esperar hace daño** no se cita de más.
- **Si la gente aprende que siempre se espera,** falta más o llega tarde.

## Para el informe
:::anota
"Falta uno de cada cinco citados. {1:Dar 22 citas para 20 cupos recuperaría casi la mitad de lo perdido}, y {2:un día de cada veinte habría más gente que cupos}. {3:Recomendamos empezar por recordatorios y citas a menos de dos semanas}."
1 arriba | lo que se gana
2 abajo | lo que cuesta
3 abajo | lo primero que se prueba
:::

## Dónde leerlo
- <a href="https://link.springer.com/article/10.1186/s12913-023-09969-5" target="_blank" rel="noreferrer">Modelo para anticipar citas perdidas</a>, 2023, en inglés. Trae las faltas según los días hasta la cita.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4153419/table/T6" target="_blank" rel="noreferrer">Simulación de un consultorio con sobrecupo</a>, en inglés. Se leyó solo la tabla citada.
