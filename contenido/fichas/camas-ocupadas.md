---
en: bed occupancy, length of stay
simbolos: ["D", "k", "d"]
alias: [ocupación de camas, pacientes día, días cama, estancia promedio, hospital, indicadores hospitalarios, UCI]
preguntas: ["¿Cómo se calcula la ocupación de un hospital?", "¿Es bueno que un hospital esté lleno?"]
respuesta: "Se suman los pacientes internados cada día y se divide entre las camas por los días. En hospitalización el Ministerio de Salud pide al menos 80 %."
formula: |
  $$\text{ocupación}=\frac{\n{1}{D}}{\n{2}{k}\cdot\n{3}{d}}$$
  1 arriba | suma de los pacientes de cada día
  2 abajo | camas en uso posible
  3 abajo | días del periodo
  lee | la ocupación es la suma de los pacientes de cada día entre las camas por los días.
figura: camas-ocupadas
confunde:
  - [estado-estable, "**\"La ocupación subió, así que hay más enfermos.\"** Es falso si cada uno se queda más días. Con los mismos ingresos y estancias más largas, el hospital se llena igual."]
---
## La idea
Un hospital pide 40 camas nuevas. Antes de aprobar se mira cómo usa las que tiene. La unidad que hace posible la cuenta es el **paciente-día:** una persona internada un día. Diez personas por tres días son treinta.

La ocupación depende de dos cosas muy distintas:

- **Cuántos ingresan.** Eso lo decide la enfermedad y la población.
- **Cuántos días se quedan.** Eso lo decide en parte el hospital: esperar un análisis, una firma o al cirujano ocupa una cama.

Bajar un día la estancia puede dar más camas que una obra.

**¿Cuánto es bueno?** La ficha del Ministerio de Salud pide 80 % o más en hospitalización y 90 % o más en cuidados intensivos. Muy abajo hay camas sin uso. Muy cerca de 100 %, **no queda lugar para una noche mala** y la gente espera en emergencia.

## Un ejemplo resuelto
Un hospital inventado con 100 camas. En los 30 días de junio sumó 2400 pacientes-día y dio 400 altas.
:::anota
$$\frac{\n{1}{2400}}{\n{2}{100\cdot30}}=\n{3}{0.80}$$
1 arriba | pacientes de cada día, sumados
2 abajo | tres mil días de cama posibles
3 abajo | en el límite que pide el Ministerio
:::
La estancia promedio es $2400/400=6$ días. Si bajara a 5, los mismos 400 pacientes usarían 2000 días, y la ocupación sería 67 %. **Quedarían 13 camas libres más cada día, sin construir ninguna.**

## Problemas
### Ocupación de un mes
Un servicio tiene 50 camas y sumó 1350 pacientes-día en 30 días. ¿Cuál es la ocupación, en porcentaje?
:::respuesta 90
Correcto.
:::
:::si 27
Son días de uso por cama. Falta compararlos con 30.
:::
:::pista
¿Cuántos días de cama había?
:::
:::solución
$1350/(50\cdot30)=0.9$.
:::
### Pacientes que caben
Un hospital tiene 60 camas y trabaja con 80 % de ocupación. Cada paciente se queda 6 días. ¿Cuántos puede atender en 30 días?
:::respuesta 240
Correcto.
:::
:::si 300
Usaste todas las camas. Trabaja con 80 %.
:::
:::si 1440
Son pacientes-día. Falta dividir entre los días de cada uno.
:::
:::pista
¿Cuántos pacientes-día caben?
:::
:::solución
$60\cdot30\cdot0.8=1440$ pacientes-día. Entre 6 días, 240 personas.
:::
### Hospital a 98 %
Un gerente celebra 98 % de ocupación. ¿Qué conviene mirar?
:::opciones
- Cuánto espera la gente por una cama :: Correcto. Casi lleno, cualquier día con más ingresos deja a alguien en un pasillo.
- Nada, es el uso máximo :: El uso es máximo. La atención puede ser la peor.
- Cómo llegar a 100 % :: Ahí no cabe nadie más.
:::
:::pista
¿Qué pasa la noche en que llegan ocho en vez de cuatro?
:::
:::solución
La primera. Como los ingresos varían, hace falta un margen de camas vacías.
:::

## Cuándo no vale
- **Camas que existen y no sirven.** Sin personal ni oxígeno, no son camas operativas. Contarlas baja la ocupación.
- **El promedio del hospital.** Medicina puede estar a 110 % y maternidad a 50 %.
- **Altas de viernes.** La ocupación cambia mucho entre un martes y un domingo.

## Para el informe
:::anota
"La ocupación fue de 80 %, {1:con estancias de 6 días en promedio}. {2:Reducir la estancia en un día liberaría unas 13 camas}."
1 arriba | de qué depende
2 abajo | la alternativa a construir
:::

## Dónde leerlo
- Ministerio de Salud, <a href="https://cdn.www.gob.pe/uploads/document/file/7833047/6607170-ficha-23-ocupacion-cama.pdf" target="_blank" rel="noreferrer">ficha del porcentaje de ocupación de cama</a>. Trae la fórmula, los umbrales y qué camas no se cuentan.
