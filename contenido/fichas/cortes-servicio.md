---
en: SAIDI, service interruption index
simbolos: ["h", "u", "N"]
alias: [SAIDI, SAIFI, cortes de luz, interrupciones, continuidad del servicio, apagones, Osinergmin]
preguntas: ["¿Cómo se mide cuántas horas sin luz hubo?", "¿Qué es el SAIDI?"]
respuesta: "Se multiplica la duración de cada corte por los clientes que afectó, se suma y se divide entre todos los clientes. Da las horas sin servicio de un cliente promedio."
formula: |
  $$\text{SAIDI}=\frac{\n{1}{\sum h_i\cdot u_i}}{\n{2}{N}}$$
  1 arriba | horas de cada corte por clientes sin servicio
  2 abajo | todos los clientes de la empresa
  lee | el SAIDI es la suma de las horas de cada corte por sus clientes afectados, entre el total de clientes.
figura: cortes-servicio
confunde:
  - [promedio-enganoso, "**\"Hubo un corte de dos horas y otro de seis: en promedio, cuatro horas sin luz.\"** Es falso. Así no se sabe a cuánta gente le pasó cada uno."]
---
## La idea
Una empresa eléctrica tuvo tres cortes en el año. ¿Fue mucho? Depende de cuánto duraron y **a cuántos dejaron sin luz.** El índice que se usa en todo el mundo junta las dos cosas:

- **SAIDI:** horas sin servicio en el año, para un cliente promedio.
- **SAIFI:** cuántas veces se cortó, para un cliente promedio.

En el Perú los usa Osinergmin. Entre 2012 y 2024 el SAIDI bajó 22 % en Lima y 47 % en el resto del país.

La misma cuenta sirve para agua, internet, un ascensor o el sistema de una oficina pública.

**Su límite es el de todo promedio.** Un pueblo pequeño puede pasar dos días a oscuras y el índice de la empresa casi no se mueve.

## Un ejemplo resuelto
Una empresa inventada con 20 000 clientes:

| Corte | Horas | Clientes | Horas por clientes |
|---|--:|--:|--:|
| Poste caído | 2 | 5000 | 10 000 |
| Transformador | 6 | 1000 | 6000 |
| Mantenimiento | 1 | 10 000 | 10 000 |

:::anota
$$\frac{\n{1}{26\,000}}{\n{2}{20\,000}}=\n{3}{1.3}$$
1 arriba | la última columna, sumada
2 abajo | todos, no solo los afectados
3 abajo | horas en el año
:::
**El corte de una hora pesó más que el de seis,** porque afectó a diez veces más gente. Y nadie vivió "1.3 horas": unos no tuvieron ninguna y otros tuvieron seis.

## Problemas
### Dos cortes
Una empresa de 7000 clientes tuvo un corte de 4 horas para 3000 clientes y otro de 10 horas para 200. ¿Cuántas horas da el índice?
:::respuesta 2
Correcto.
:::
:::si 7
Promediaste las duraciones. Falta cuánta gente afectó cada corte.
:::
:::pista
Horas por clientes en cada corte, y se suman.
:::
:::solución
$(4\cdot3000+10\cdot200)/7000=14\,000/7000=2$.
:::
### Pueblo a oscuras
Un pueblo de 500 clientes estuvo 48 horas sin luz. La empresa tiene 100 000 clientes. ¿Cuántas horas suma ese corte al índice?
:::respuesta 0.24
Correcto.
:::
:::si 48
Son las horas del pueblo. El índice las reparte entre todos los clientes.
:::
:::pista
$48\cdot500$, entre todos.
:::
:::solución
$24\,000/100\,000=0.24$: unos 14 minutos.
:::
### Buen promedio, mal servicio
Una empresa cumple la meta del índice y tres pueblos reclaman cortes de varios días. ¿Qué se agrega al informe?
:::opciones
- Cuántos clientes pasaron más de 24 horas sin servicio :: Correcto. Muestra lo que el promedio esconde.
- Nada, la meta se cumplió :: La meta es un promedio, y esos pueblos también son clientes.
- Un promedio más preciso :: Más decimales no muestran a los pueblos.
:::
:::pista
¿Qué le pasa a un promedio con pocos casos muy malos?
:::
:::solución
La primera. Se informa el promedio y también la cola: cuántos la pasaron muy mal, y dónde.
:::

## Cuándo no vale
- **Cortes que no se registran.** Los muy breves suelen quedar fuera por regla.
- **Al comparar empresas.** Una empresa rural tiene líneas largas y expuestas. No parte del mismo lugar que una urbana.
- **Días de desastre.** Algunas cifras los excluyen. Hay que ver si están dentro antes de comparar años.

## Para el informe
:::anota
"Un cliente promedio estuvo {1:1.3 horas sin servicio en el año}. {2:Mil clientes pasaron 6 horas seguidas}."
1 arriba | el índice, dicho en horas
2 abajo | lo que el promedio esconde
:::

## Dónde leerlo
- <a href="https://en.wikipedia.org/wiki/SAIDI" target="_blank" rel="noreferrer">SAIDI</a>, en inglés.
- Osinergmin, <a href="https://www.congreso.gob.pe/Docs/comisiones2024/Transportes/files/presentaciones/19_mt_osinergmin_01.pdf" target="_blank" rel="noreferrer">presentación ante el Congreso</a>, 2025. De ahí sale cuánto bajó.
