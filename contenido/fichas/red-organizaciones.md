---
en: interorganizational network, partnership evaluation
simbolos: ["k", "L"]
alias: [red de organizaciones, trabajo articulado, coordinación entre instituciones, mesa de concertación, alianzas, partnership evaluation, interorganizational network, collaboration]
preguntas: ["¿Cómo mido si las instituciones trabajan juntas?", "¿La mesa seguiría si se va quien la convoca?"]
respuesta: "Se pregunta a cada organización con quién hizo algo de verdad. Después se quita a la más conectada y se mira cuánto queda."
formula: |
  $$\text{dependencia}=\frac{\n{1}{k}}{\n{2}{L}}$$
  1 arriba | lazos de la más conectada
  2 abajo | todos los lazos
  lee | la dependencia es la parte de los lazos que pasa por una sola organización.
figura: red-organizaciones
confunde:
  - [densidad-red, "Esa dice qué parte de los vínculos posibles existe, en cualquier red. Esta usa la red para juzgar una mesa de trabajo: quién la sostiene y qué lazos faltan."]
  - [mapa-actores, "**\"Todas firmaron el acta, así que trabajan articuladas.\"** Es falso. El acta dice quién asistió. La otra ficha ubica a cada una según su poder y su posición."]
---
## La idea
Muchos programas prometen "articular" a las instituciones de un distrito. Al final se cuentan reuniones y actas. Eso dice quién asistió, no quién trabaja con quién.

Una pregunta lo mide. Se entrega a cada organización la lista completa de las demás y se le pide marcar con cuáles hizo algo en los últimos seis meses: un caso compartido, un dato enviado, una actividad. Cada pareja marcada es un **lazo**.

Con eso se responden tres preguntas:

1. **¿Quién la sostiene?** Se llama $k$ a los lazos de la más conectada y $L$ a todos. Si casi todos pasan por la municipalidad, la red puede quedar en nada cuando cambie el alcalde.
2. **¿Qué lazo falta?** Si la comisaría y el centro de emergencia no se hablan, ahí hay un problema, aunque lo demás esté bien.
3. **¿Quién está solo?** Aparece en la lista de asistencia y no trabaja con nadie.

Cuántos lazos hay entre los posibles se ve en [[densidad-red|densidad de una red]].

## Un ejemplo resuelto
Una mesa contra la violencia reúne a 8 instituciones de un distrito inventado. Hay 9 lazos, y 6 son con la municipalidad.
:::anota
$$\frac{\n{1}{6}}{\n{2}{9}}=0.67$$
1 arriba | con la municipalidad
2 abajo | todos los lazos
:::
Se quita la municipalidad y quedan 3 lazos entre siete instituciones. La mesa es, en la práctica, una oficina municipal con invitados. Además, el programa de salud mental no tiene ningún lazo.

**Un caso real.** El condado de Maricopa, en Estados Unidos, midió así su coalición de salud. Respondieron 41 de 53 organizaciones. La densidad fue 30 %, y usaron el mapa para decidir a quién buscar.

## Problemas
### Si se va el ministerio
Una red tiene 20 lazos, y 14 son con el ministerio que la financia. ¿Qué parte de los lazos depende de él?
:::respuesta 0.7
Correcto. Sin él quedan 6.
:::
:::si 0.3
Es la parte que quedaría sin el ministerio.
:::
:::si 2.33
Dividiste entre los otros lazos. Se divide entre todos.
:::
:::pista
$k/L$.
:::
:::solución
$14/20=0.7$.
:::
### Parejas que no se ven
Se encuesta a 10 organizaciones y 4 no responden. Un lazo se conoce si responde al menos una de las dos. ¿De cuántas parejas no se sabe nada?
:::respuesta 6
Correcto: las que forman entre sí las cuatro que faltaron.
:::
:::si 12
Contaste cada pareja dos veces.
:::
:::si 4
Son cuatro organizaciones. Se piden las parejas entre ellas.
:::
:::pista
¿Cuántas parejas forman 4 organizaciones?
:::
:::solución
$4\cdot3/2=6$.
:::
### Un informe con respuestas a medias
En una red de 20 organizaciones respondieron 8. El informe dice que la densidad es baja. ¿Qué respondes?
:::opciones
- Que muchos lazos no se ven, porque las parejas entre las 12 que no respondieron no aparecen :: Correcto. Son 66 de las 190 parejas. No se sabe si trabajan juntas.
- Que está bien, porque respondieron 8 :: En una encuesta de personas podría bastar. En una red, cada ausente esconde lazos.
- Que hay que calcular la densidad entre esas 8 y usarla para todas :: Las que responden suelen ser las más activas.
:::
:::pista
¿Quién podría informar un lazo entre dos que no respondieron?
:::
:::solución
La primera. $12\cdot11/2=66$.
:::

## Cuándo no vale
- **No dice si trabajar juntos sirvió.** Una red densa puede reunirse mucho y resolver poco. Se mira también el resultado, como el tiempo que tarda un caso.
- **"Trabajar juntos" significa algo distinto para cada quien.** Se pregunta por un hecho con fecha.
- **Las respuestas tienen nombre.** Decir "no trabajo con la comisaría" trae consecuencias. Se avisa antes quién verá el mapa.

## Para el informe
:::anota
"De 28 parejas posibles, {1:nueve trabajan juntas}. {2:Seis pasan por la municipalidad}. {3:Proponemos acuerdos directos entre la comisaría, la posta y el centro de emergencia}."
1 arriba | contadas, no "articulación media"
2 abajo | de quién depende
3 abajo | lazos concretos que faltan
:::

## Dónde leerlo
- RTI, <a href="https://www.rti.org/rti-press-publication/social-network-analysis-methods-international-development" target="_blank" rel="noreferrer">análisis de redes en proyectos de desarrollo</a>, en inglés. Con casos de El Salvador e Indonesia.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4944444/" target="_blank" rel="noreferrer">Estudio de la coalición de Maricopa</a>, en inglés.
