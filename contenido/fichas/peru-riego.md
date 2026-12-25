---
en: what works, irrigation projects
simbolos: ["h", "m"]
alias: [Mi Riego, Sierra Azul, canal de riego, agua para la agricultura, reservorios, irrigation]
preguntas: ["¿Un canal de riego sube el ingreso del productor?", "¿Por qué rinde más el campo y no sube el ingreso?"]
respuesta: "En la sierra, el fondo Mi Riego sumó poco terreno regado por productor. Subió el ingreso por animales y no se vio cambio en el de cultivos."
formula: |
  $$\text{ingreso de más}=\n{1}{h}\cdot\n{2}{m}$$
  1 arriba | hectáreas que pasan a tener riego
  2 abajo | lo que gana de más cada una
  lee | el ingreso de más es el terreno que pasa a tener riego, por lo que cada hectárea gana de más con agua.
figura: peru-riego
confunde:
  - [medir-parcela, "**\"Si rinde más por hectárea, el productor gana más.\"** Es falso. Falta saber cuántas hectáreas tiene, a qué precio vende y cuánto gastó. Esa ficha explica cómo se mide el rendimiento."]
  - [funciona-campo, "Trata de asesoría a productores. Aquí se construye una obra."]
---
## La idea
Un proyecto de riego se anuncia con hectáreas y soles invertidos. **El productor lo vive en su propia parcela,** que en la sierra suele ser chica.

El Ministerio de Economía y Finanzas evaluó los proyectos del fondo Mi Riego terminados en 2016. Comparó a 768 productores a menos de 3 kilómetros del sistema con 1145 que estaban a entre 5 y 7:

| Resultado por productor | Cambio |
|:--|--:|
| Terreno con riego | +0.16 hectáreas |
| Maíz por hectárea | +1.2 toneladas |
| Ingreso neto por animales | +638 soles, un 45 % |
| Ingreso por cultivos | sin cambio claro |

La papa y la avena rindieron menos. El informe no halló cambios en asistencia técnica ni en organización de productores.

**El agua llegó y buena parte fue a pasto y animales.** Quien solo mira cultivos diría que no sirvió.

**Una advertencia del propio informe.** De los 906 productores de la medición inicial solo se recuperó a 314. El resto se completó con otra encuesta, y se midió al poco tiempo de terminar las obras.

En la cuenta, $h$ es el terreno que pasa a tener riego y $m$ lo que gana de más cada hectárea.

## Un ejemplo resuelto
Una hectárea con riego deja 2500 soles más al año que una sin riego. El productor pasa a regar 0.16 hectáreas. La primera cifra es inventada.
:::anota
$$\n{1}{0.16}\cdot\n{2}{2500}=\n{3}{400}$$
1 arriba | hectáreas, dato del estudio
2 abajo | soles de más por hectárea
3 arriba | soles al año
:::
Son 400 soles al año. Si la obra costó 8000 soles por productor, se recupera en 20 años, sin contar mantenimiento.

**De ahí salen dos preguntas para el diseño:** cómo llegar a más terreno por familia y qué sembrar para ganar más con la misma agua.

## Problemas
### Ingreso de más
Un productor pasa a regar 0.5 hectáreas. Cada una deja 1800 soles más al año. ¿Cuántos soles más gana al año?
:::respuesta 900
Correcto.
:::
:::si 3600
Dividiste entre el terreno.
:::
:::si 1800
Es lo de una hectárea entera.
:::
:::pista
Media hectárea.
:::
:::solución
$0.5\cdot1800=900$.
:::
### Años para recuperar
Una obra cuesta 6000 soles por productor. Cada uno gana 750 soles más al año y paga 150 al año por mantenimiento. ¿En cuántos años se recupera?
:::respuesta 10
Correcto.
:::
:::si 8
Olvidaste el mantenimiento.
:::
:::si 6.67
Sumaste el mantenimiento a la ganancia.
:::
:::pista
Le quedan 600 al año.
:::
:::solución
$6000/(750-150)=10$.
:::
### Medición perdida
En una evaluación se midió a 906 productores al inicio y solo se encontró a 314 al final. ¿Qué revisas antes de dar el resultado?
:::opciones
- Si los que se encontraron se parecen a los que se perdieron :: Correcto. Si se fueron los más pobres, el resultado habla de otros.
- Nada, 314 es una muestra suficiente :: El problema es quiénes quedaron, no cuántos.
- Si el promedio de los 314 subió :: Puede subir solo porque se fueron los que tenían menos.
:::
:::pista
¿Quiénes faltan?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si el agua solo asegura la misma cosecha,** la ganancia está en los años secos y no aparece en un año bueno.
- **A dos o tres años de la obra** todavía no se ven frutales ni cambios de cultivo.
- **Si aguas abajo alguien recibe menos,** hay que restarlo.

## Para el informe
:::anota
"Con el riego, {1:el ingreso por animales subió 45 %} y {2:el de cultivos no cambió con claridad}. {3:Solo se recuperó a un tercio de la medición inicial}, así que el resultado se toma con cuidado."
1 arriba | lo que mejoró
2 abajo | lo que no
3 abajo | por qué hay dudas
:::

## Dónde leerlo
- MEF, <a href="https://www.mef.gob.pe/contenidos/archivos-descarga/Policy_brief_Fondo_Mi_Riego.pdf" target="_blank" rel="noreferrer">resumen de la evaluación del Fondo Mi Riego</a>, en español.
