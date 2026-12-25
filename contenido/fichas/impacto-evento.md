---
en: economic impact of events
simbolos: ["V", "f", "g"]
alias: [impacto económico de un evento, festival, turismo, feria, fuga de gasto, multiplicador, gasto de visitantes]
preguntas: ["¿Cuánto deja un festival a la ciudad?", "¿Se cuenta lo que gastan los vecinos?"]
respuesta: "Solo cuenta el gasto de quienes vinieron de fuera por el evento. Lo que gastan los vecinos, o quienes ya iban a venir, se habría gastado igual."
formula: |
  $$\text{nuevo}=\n{1}{V}\cdot\n{2}{f}\cdot\n{3}{g}$$
  1 abajo | asistentes que son de fuera
  2 arriba | parte que vino por el evento
  3 abajo | gasto de cada uno en la ciudad
  lee | el dinero nuevo son los asistentes de fuera, por la parte que vino por el evento, por lo que gastó cada uno.
figura: impacto-evento
confunde:
  - [adicionalidad, "**\"Asistieron 100 mil y gastaron 300 soles: dejó 30 millones.\"** Es falso. El vecino que cenó en la feria no cenó en otro restaurante de la misma ciudad."]
---
## La idea
"El festival dejó 30 millones a la ciudad." Casi todos los estudios de este tipo salen grandes, y casi siempre por lo mismo: **cuentan dinero que ya estaba.**

Hay tres grupos que se quitan:

- **Los vecinos.** Su dinero cambió de lugar dentro de la ciudad.
- **Los que ya venían.** Movieron la fecha de un viaje que igual harían.
- **Los que ya estaban.** Vinieron a otra cosa y de paso entraron.

En una ciudad de Estados Unidos estudiada con cuidado, el mismo festival daba **137 millones** de dólares de ingreso contando a todos, 53 sin los vecinos y **16 sin los que habrían venido igual.** Ocho veces menos.

Queda un paso más. Parte de lo gastado se va: la cadena de hoteles, el artista, la cerveza que se fabrica en otro lado. Eso se llama **fuga.**

## Un ejemplo resuelto
Una feria con 100 000 asistentes que gastan 300 soles. El 60 % vive en la ciudad. Entre los de fuera, 30 % vino por la feria. Cifras inventadas.
:::anota
$$\n{1}{40\,000}\cdot\n{2}{0.3}\cdot300=\n{3}{3.6}\text{ millones}$$
1 arriba | sin los vecinos
2 abajo | sin los que venían igual
3 arriba | no 30
:::
**De 30 a 3.6 millones.** La feria puede valer la pena de todos modos. Los vecinos la disfrutan, y eso también es un beneficio, pero se mide de otra forma y no es "dinero que llega".

## Problemas
### Feria regional
Asisten 20 000 personas y 70 % vive en la ciudad. De los demás, la mitad vino por la feria. Cada uno gasta 400 soles. ¿Cuántos millones de soles son nuevos?
:::respuesta 1.2
Correcto.
:::
:::si 8
Contaste a todos los asistentes.
:::
:::si 2.4
Falta quitar a quienes habrían venido igual.
:::
:::pista
¿Cuántas personas vinieron por la feria?
:::
:::solución
$20\,000\cdot0.3\cdot0.5=3000$. Por 400 soles, 1.2 millones.
:::
### Lo que se queda
Un evento trae 1200 miles de soles nuevos y 40 % se va a empresas de otras ciudades. ¿Cuántos miles se quedan?
:::respuesta 720
Correcto.
:::
:::si 480
Es lo que se va.
:::
:::pista
¿Qué parte se queda?
:::
:::solución
$1200\cdot0.6=720$.
:::
### Hoteles llenos
Un congreso trae 2000 visitantes en julio, cuando los hoteles ya se llenan. ¿Qué se agrega a la cuenta?
:::opciones
- Los turistas que no encontraron cuarto :: Correcto. El congreso reemplaza parte del gasto que igual habría llegado.
- Nada, los 2000 son nuevos :: Son nuevos y ocupan camas que otros habrían pagado.
- El aumento de precio de los hoteles :: Puede haberlo, pero antes hay que ver a quién desplazaron.
:::
:::pista
¿Quién habría dormido en esos cuartos?
:::
:::solución
La primera. En temporada baja el mismo congreso valdría mucho más para la ciudad.
:::

## Cuándo no vale
- **Los multiplicadores de ventas.** Suman el mismo dinero varias veces al pasar de mano en mano. Si se usa uno, que sea de ingresos.
- **Costos que no aparecen.** Policía, limpieza y calles cerradas los paga la ciudad. Van en otra columna.
- **Encuestar solo a la salida del concierto.** Quien fue a varias actividades tiene más opciones de caer: ve [[estadia-visitantes|estadía y gasto de visitantes]].

## Para el informe
:::anota
"El evento trajo {1:3.6 millones de soles que no habrían llegado sin él}. {2:No se cuenta el gasto de los vecinos}, que habría ocurrido en la ciudad."
1 arriba | la definición, en la misma frase
2 abajo | por qué la cifra es menor que otras
:::

## Dónde leerlo
- Crompton y colegas, <a href="https://college.agrilife.org/rptsweb/wp-content/uploads/sites/21/2020/08/Measuring-the-Economic-Impact-of-Festivals-and-Events.pdf" target="_blank" rel="noreferrer">Measuring the Economic Impact of Festivals and Events</a>, en inglés. De ahí sale el caso de la ciudad.
