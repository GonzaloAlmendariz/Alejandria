---
en: expected annual damage, average annual loss
simbolos: ["p", "D"]
alias: [pérdida anual esperada, daño anual esperado, daño evitado, defensa ribereña, muro contra inundaciones, beneficio de una obra de prevención, expected annual damage, average annual loss, AAL, EAD]
preguntas: ["¿Cuánto se pierde al año por inundaciones, en promedio?", "¿Cuánto vale una defensa contra crecidas?"]
respuesta: "Junta crecidas chicas y grandes en un promedio por año: el daño de cada tramo por su probabilidad. Lo que una obra baja ese promedio es su beneficio."
formula: |
  $$\sum(\n{1}{p_i-p_{i+1}})\cdot\n{2}{\frac{D_i+D_{i+1}}2}$$
  1 arriba | probabilidad de caer entre dos crecidas
  2 abajo | daño a medio camino entre las dos
  lee | la pérdida anual es la suma, en cada tramo, de su probabilidad por el promedio de los dos daños.
figura: perdida-anual
confunde:
  - [riesgo-lugar, "Allí se cuenta un solo evento. Aquí se juntan todos, de los frecuentes a los raros."]
  - [valor-esperado, "**\"Este año no hubo daño, el cálculo falló.\"** Es falso. Casi todos los años el daño es cero, y uno de ellos cuesta por veinte."]
---
## La idea
Un río se desborda un poco cada diez años y mucho cada cien. ¿Cuánto se pierde **por año?**

Se estima el daño de unas pocas crecidas, tres como mínimo y mejor cinco. Se dibujan con su probabilidad en el eje de abajo y se unen con rectas. **El área bajo la línea es la pérdida anual.**

Para una obra se dibuja otra línea, la de los daños con ella. **El área entre las dos líneas es su beneficio de cada año.**

Un muro no lo evita todo. Quita las crecidas hasta cierta altura y deja las que lo pasan. A veces esas dañan más que antes, porque detrás del muro se construyó confiando en él.

## Un ejemplo resuelto
Un pueblo inventado, con daños en millones de soles.

| Crecida | Probabilidad al año | Daño |
|:--|--:|--:|
| Cada 10 años | 0.10 | 0 |
| Cada 20 años | 0.05 | 4 |
| Cada 100 años | 0.01 | 20 |

:::anota
$$\n{1}{0.05\cdot2}+\n{2}{0.04\cdot12}+\n{3}{0.01\cdot20}=0.78$$
1 arriba | entre cada 10 y cada 20
2 abajo | entre cada 20 y cada 100
3 arriba | las aún más raras, con daño 20
:::
**Son 780 mil soles al año.** Con un muro que quite el daño de la de cada 20 años quedan 600 mil. Ahorra 180 mil, menos de la cuarta parte: lo caro está en las raras.

## Problemas
### Un tramo
La crecida de cada 25 años causa 6 millones de daño y la de cada 50, 10 millones. ¿Cuántos millones al año aporta ese tramo?
:::respuesta 0.16
Correcto.
:::
:::si 0.32
Usaste la suma de los daños, no su promedio.
:::
:::si 8
Es el daño promedio. Falta la probabilidad del tramo.
:::
:::pista
Las probabilidades son 0.04 y 0.02.
:::
:::solución
$(0.04-0.02)\cdot8=0.16$.
:::
### Beneficio de una obra
Sin obra se pierden 900 mil soles al año y con ella, 350 mil. La obra cuesta 400 mil al año, con su mantenimiento. ¿Cuántos miles de soles gana la sociedad cada año?
:::respuesta 150
Correcto.
:::
:::si 550
Falta restar lo que cuesta.
:::
:::si 500
El daño que queda también se pierde.
:::
:::pista
Lo evitado menos el costo.
:::
:::solución
$900-350-400=150$.
:::
### Un año sin crecidas
Se construyó una defensa y en cinco años no hubo crecida. Un periodista pregunta si se botó el dinero. ¿Qué se responde?
:::opciones
- Que el beneficio es un promedio de muchos años :: Correcto. Protegió de algo que podía pasar.
- Que sí, no evitó nada :: También se paga un seguro el año sin accidente.
- Que evitó cinco veces la pérdida anual :: En esos años no hubo daño que evitar.
:::
:::pista
¿Qué cuenta el promedio?
:::
:::solución
La primera. Se muestra la probabilidad de que en cinco años no pase nada: con una crecida cada 20 años es 77 %.
:::

## Cuándo no vale
- **Si cambian las lluvias.** Las probabilidades salen del pasado. Se prueba con crecidas más frecuentes.
- **Con pocos puntos.** Con dos crecidas, el promedio depende de la recta que las une.
- **Para una familia.** El promedio de 500 soles al año no dice que una noche puede perder la casa. Para eso está el seguro o mudarse.

## Para el informe
:::anota
"Las crecidas cuestan {1:780 mil soles al año en promedio}. {2:La mayor parte viene de las que ocurren menos de una vez cada 20 años}."
1 arriba | promedio de muchos años
2 abajo | contra qué debe servir la obra
:::

## Dónde leerlo
- Gobierno de Escocia, <a href="https://www.gov.scot/publications/guidance-support-sepa-responsible-authorities/pages/9/" target="_blank" rel="noreferrer">guía para evaluar defensas contra inundaciones</a>, en inglés.
