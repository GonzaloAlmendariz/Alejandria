---
en: process mapping, value stream, flow efficiency
simbolos: []
alias: [mapa de procesos, recorrido del usuario, recorrido del paciente, flujograma, tiempo útil, tiempo muerto, simplificación de trámites, patient journey, value stream mapping, flow efficiency]
preguntas: ["¿Cómo dibujo un proceso?", "¿Por qué un trámite de diez minutos tarda tres semanas?", "¿Qué paso puedo eliminar?"]
respuesta: "Se sigue a una persona desde que llega hasta que resuelve lo que vino a hacer, con reloj. Casi siempre, la mayor parte del tiempo es espera."
formula: |
  $$\text{tiempo útil}=\frac{\n{1}{\text{minutos de atención}}}{\n{2}{\text{minutos en total}}}$$
  1 arriba | cuando alguien resuelve algo
  2 abajo | desde que llega hasta que termina
  lee | la parte útil es el tiempo de atención entre el tiempo total.
figura: camino-usuario
confunde:
  - [cuello-botella, "Allí se mira cuántos casos salen por hora. Aquí, cuánto tarda uno solo de principio a fin."]
  - [fidelidad, "**\"El proceso está en el reglamento, así que ya se conoce.\"** Es falso. El reglamento dice cómo debería ser. El recorrido muestra pasos que nadie escribió, y cuáles se saltan."]
---
## La idea
En un centro de salud rural de Malawi, un estudio siguió a 1189 pacientes durante una semana. Los adultos esperaron 108 minutos en promedio. **La consulta duró 2.3 minutos.** Quien solo mira al médico propone consultas más rápidas. Quien sigue al paciente ve que el problema es otro.

**Cómo se hace:**

1. **Se fija dónde empieza y dónde termina,** desde el punto de vista del usuario. Empieza al salir de su casa, no en la ventanilla.
1. **Se acompaña a varias personas,** con reloj, en días y horas distintos.
1. **Se anota cada paso:** quién lo hace, cuánto dura, cuánto se esperó antes y qué papel se pidió.
1. **Se dibuja en una fila,** con cada espera de un largo que se note.
1. **Se revisa con quienes trabajan ahí.** Saben qué pasa cuando algo sale mal.

**Las preguntas para cada paso:** ¿el usuario gana algo con él? ¿Se le pide un dato que ya dio? ¿Puede hacerse a la vez que otro? ¿Quién más podría hacerlo? ¿Qué pasaría si no existiera?

## Un ejemplo resuelto
Un permiso para poner un puesto en la feria. Cifras inventadas, en días.

| Paso | Espera | Trabajo |
|:--|--:|--:|
| Mesa de partes | 1 | 0.1 |
| Revisión de papeles | 6 | 0.2 |
| Inspección | 9 | 0.5 |
| Firma del jefe | 4 | 0.2 |

:::anota
$$\frac{\n{1}{0.1+0.2+0.5+0.2}}{\n{2}{20+1}}=\n{3}{0.048}$$
1 arriba | un día de trabajo
2 abajo | veintiún días en total
3 arriba | menos del 5 %
:::
Pedir que cada uno trabaje el doble de rápido ahorra medio día. La inspección podría hacerse mientras se revisan los papeles: eso ahorra 6 días sin que nadie corra.

## Problemas
### La parte útil
Una paciente pasa 200 minutos en un hospital. La atienden 5 minutos en admisión, 10 en consulta y 5 en farmacia. ¿Qué parte de su tiempo fue de atención?
:::respuesta 0.1
Correcto: 180 de los 200 minutos fueron de espera.
:::
:::si 0.1111
Dividiste entre la espera. Se divide entre el tiempo total.
:::
:::si 0.05
Contaste solo la consulta.
:::
:::pista
Suma los minutos en que alguien la atendió.
:::
:::solución
$(5+10+5)/200=0.1$.
:::
### Dónde se ahorra
Un trámite tarda 30 días. El trabajo suma 1 día y las esperas, 29. ¿Qué cambio puede acortarlo más?
:::opciones
- Quitar una firma que espera 10 días :: Correcto. Ahorra un tercio del total sin que nadie trabaje más rápido.
- Capacitar al personal para trabajar el doble de rápido :: Ahorraría medio día.
- Comprar computadoras nuevas :: Acelera el trabajo, que es una parte de treinta.
:::
:::pista
¿Cuánto del total se puede ahorrar en cada caso?
:::
:::solución
La primera.
:::
### El mapa hecho en la oficina
El equipo dibuja el proceso en una reunión, sin salir. ¿Cuál es el mayor problema?
:::opciones
- Sale el proceso como debería ser :: Correcto. Faltan las vueltas que da la gente cuando algo no sale: volver otro día, sacar una copia, preguntar.
- Sale con demasiado detalle :: Suele pasar lo contrario.
- No tendrá los símbolos oficiales :: Importa que se entienda.
:::
:::pista
¿Quién vive las vueltas de más?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **No toda espera sobra.** Hay plazos de la ley, análisis que tardan y decisiones que la persona quiere pensar.
- **Pocas personas seguidas** muestran qué pasa, no cada cuánto pasa. Para eso hace falta una muestra.
- **Acompañar cambia el trato.** Con alguien mirando, se atiende mejor. Un [[cliente-incognito|cliente incógnito]] ayuda a comparar.
- **Más rápido no siempre es mejor.** Una consulta de 2 minutos quizá deba durar más.
- **No dice cuánto le cuesta a todo el país.** Esa cuenta es la del [[costo-tramite|costo de un trámite]].

## Para el informe
:::anota
"El permiso tarda 21 días, {1:de los cuales uno es de trabajo}. {2:La espera por la inspección explica 9}. Hacerla mientras se revisan los papeles {3:lo acortaría a 15 días, sin personal nuevo}."
1 arriba | cuánto es espera
2 abajo | dónde está la mayor
3 abajo | el cambio y lo que ahorra
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8941316" target="_blank" rel="noreferrer">Estudio de esperas en un centro de salud de Malawi</a>, en inglés. De ahí salen los tiempos del inicio.
- NHS Lothian, <a href="https://static1.squarespace.com/static/56d4490107eaa0756af084ea/t/58dceae7579fb378e07bd9e7/1490873076275/Demand+And+Capacity+QIHC+version.pdf" target="_blank" rel="noreferrer">Demand and Capacity</a>, en inglés. Muestra mapas de procesos de salud.
