---
en: passenger-kilometers, load
simbolos: []
alias: [pasajeros kilómetro, ocupación de un bus, subidas y bajadas, carga máxima, demanda de transporte público, distancia media de viaje, passenger miles, load profile, ascensos y descensos]
preguntas: ["¿Qué tan lleno va un bus?", "¿Cómo calculo cuánto viaja cada pasajero?"]
respuesta: "Se anota cuántos suben y bajan en cada paradero. La resta acumulada da la gente a bordo, y con la distancia entre paraderos salen los pasajeros por kilómetro."
formula: |
  $$\text{PK}=\sum_j\n{1}{C_j}\,\n{2}{\ell_j}\qquad C_j=C_{j-1}+\n{3}{s_j-b_j}$$
  1 abajo | gente a bordo en el tramo j
  2 abajo | kilómetros del tramo
  3 arriba | suben menos bajan
  lee | la gente a bordo en cada tramo, por lo que mide el tramo.
figura: pasajeros-km
confunde:
  - [viajes-dia, "**\"Subieron 60, así que el bus llevó 60.\"** Es falso: unos bajan antes de que otros suban. La otra ficha cuenta los viajes de una persona, con todos sus buses. Aquí se cuenta cada subida a un bus."]
---
## La idea
Una empresa de buses sabe cuántos boletos vende. No sabe si el bus va lleno ni en qué parte. Un observador se sienta cerca de la puerta y anota, en cada paradero, cuántos suben y cuántos bajan.

**Con eso salen cuatro números:**
- **La gente a bordo** en cada tramo.
- **El tramo más cargado.** Decide cuántos buses hacen falta.
- **Los pasajeros-kilómetro.** Un pasajero que viaja 5 km vale 5.
- **La distancia media** de un pasajero: los pasajeros-kilómetro entre las subidas.

**Qué se sortea son viajes del bus,** no pasajeros: a las 7 y a las 11, en día de trabajo y en domingo. Todos los pasajeros de un viaje entran juntos, y se parecen. El programa federal de Estados Unidos pide un error de 10 % con 95 % de confianza, y ofrece planes con unos 200 o 300 viajes de bus al año.

**El truco para medir menos.** Si ya se conocen todas las subidas, por los boletos, solo hace falta estimar la distancia media con la muestra. Varía mucho menos de un viaje a otro que el total: es el [[razon|estimador de razón]]. En esos planes, los trenes suburbanos bajan de 320 a 32 viajes.

**Cuidado al encuestar a bordo.** Quien viaja dos cuadras no alcanza a contestar, y en un bus lleno nadie saca un formulario. Los viajes cortos y la hora de más gente quedan con pocas respuestas. Se corrige con las subidas contadas.

## Un ejemplo resuelto
Son datos inventados. Un bus hace tres tramos de 2, 3 y 1 km.

| Paradero | Suben | Bajan | A bordo después | Tramo |
|:--|--:|--:|--:|--:|
| 1 | 20 | 0 | 20 | 2 km |
| 2 | 25 | 5 | 40 | 3 km |
| 3 | 5 | 30 | 15 | 1 km |
| 4 | 0 | 15 | 0 | |

:::anota
$$20\cdot2+40\cdot3+15\cdot1=\n{1}{175}\qquad\frac{175}{\n{2}{50}}=3.5\text{ km}$$
1 abajo | pasajeros-kilómetro
2 abajo | todos los que subieron
:::
**Subieron 50, y nunca hubo más de 40 a la vez.** Si el bus tiene 35 asientos, van 5 de pie en el segundo tramo, y sobran asientos en los otros.

## Problemas
### Gente a bordo
Un bus sale con 18 pasajeros. En el paradero siguiente suben 12 y bajan 7. ¿Cuántos van a bordo?
:::respuesta 23
Correcto.
:::
:::si 30
Faltó restar a los que bajaron.
:::
:::si 13
Sumaste los que bajan y restaste los que suben.
:::
:::pista
$18+12-7$.
:::
:::solución
$$18+12-7=23$$
:::
### Distancia media
En un viaje suben 80 pasajeros en total y se recorren 360 pasajeros-kilómetro. La empresa vende 5000 boletos al día. ¿Cuántos pasajeros-kilómetro hace al día, si todos los viajes se parecen?
:::respuesta 22500
Correcto. Son 4.5 km por pasajero.
:::
:::si 1800000
Multiplicaste los pasajeros-kilómetro del viaje por los boletos. Primero se divide entre 80.
:::
:::si 1111
Dividiste al revés: 80 entre 360.
:::
:::pista
$360/80=4.5$ km.
:::
:::solución
$$4.5\cdot5000=22\,500$$
:::
### Encuesta en el bus
En una encuesta a bordo, el viaje promedio es de 9 km. Con las subidas y bajadas salen 6 km. ¿Qué pasó?
:::opciones
- Los que viajan poco no alcanzaron a contestar :: Correcto. La encuesta tiene de más a los de viaje largo. Se corrige con pesos según el tramo.
- El conteo está mal :: El conteo incluye a todos los que suben. La encuesta, solo a quienes contestaron.
- La gente exagera la distancia :: Puede pasar algo, y no alcanza para explicar 3 km.
:::
:::pista
¿Quién tiene tiempo de contestar?
:::
:::solución
La primera. Es [[no-responde|falta de respuesta]] ligada a lo que se mide.
:::

## Cuándo no vale
- **La cuenta no cierra.** Si al final quedan pasajeros a bordo, hubo errores al anotar. Se corrige antes de sumar.
- **Bus muy lleno.** Con dos puertas y gente apretada hace falta un observador por puerta.
- **Para saber de dónde viene la gente.** Subidas y bajadas no dicen quién subió dónde: [[origen-destino|origen y destino]].
- **Un solo viaje.** El de las 7 y el de las 11 no se parecen.

## En R
```r
suben <- c(20, 25, 5, 0); bajan <- c(0, 5, 30, 15); km <- c(2, 3, 1)
bordo <- cumsum(suben - bajan); bordo                          # 20 40 15 0
pk <- sum(bordo[1:3] * km); c(pk = pk, media = pk / sum(suben), maxima = max(bordo))    # 175.0 3.5 40.0
360 / 80 * 5000                                                # 22500
```

## Para el informe
:::anota
"En el tramo más cargado van {1:40 pasajeros por bus}, {2:sobre 35 asientos}. {3:Se observaron 60 viajes sorteados en día de trabajo, entre las 6 y las 9 a. m.}"
1 arriba | el máximo, no el total
2 abajo | contra qué se compara
3 abajo | qué viajes y a qué hora
:::

## Dónde leerlo
- <a href="https://www.transit.dot.gov/sites/fta.dot.gov/files/docs/The_NTD_Sampling_Manual.pdf" target="_blank" rel="noreferrer">Manual de muestreo del transporte público de Estados Unidos</a>, abierto. Qué se sortea y planes con su tamaño de muestra. Se leyó la mayor parte.
- <a href="https://www.nap.edu/read/25428/chapter/4" target="_blank" rel="noreferrer">National Academies, encuestas a bordo</a>, abierto. Quién deja de contestar y cómo se corrige.
