---
en: travel time reliability
simbolos: ["t_95"]
alias: [tiempo de viaje, confiabilidad del tiempo de viaje, colchón de tiempo, índice de planificación, percentil 95 del tiempo, planning time index, buffer index, puntualidad]
preguntas: ["¿Con cuánta anticipación debo salir?", "¿Por qué el tiempo promedio no describe un viaje?"]
respuesta: "Es el tiempo que alcanza casi todos los días, no el del día promedio. Suele medirse con el que solo se supera uno de cada veinte días."
formula: |
  $$\text{colchón}=\frac{\n{1}{t_{95}}-\n{2}{\bar t}}{\bar t}$$
  1 arriba | solo un día de veinte tarda más
  2 arriba | tiempo promedio
  lee | cuánto más que el promedio hay que reservar, como parte del promedio.
figura: tiempo-confiable
confunde:
  - [cuantiles, "**\"Me demoro 40 minutos en promedio, así que salgo 40 minutos antes.\"** Es falso: llegarías tarde cerca de la mitad de los días. La otra ficha explica qué es un cuantil. Aquí se usa uno alto para no llegar tarde."]
---
## La idea
Nadie recuerda el viaje promedio. Se recuerda el día que tomó hora y media. **Quien tiene que llegar a las 8 no planifica con el promedio, sino con un día malo.**

Por eso se informa el **percentil 95:** el tiempo que solo se supera uno de cada veinte días, más o menos una vez al mes de trabajo.

**Dos maneras de contarlo:**
- **Colchón:** cuánto más que el promedio hay que reservar. Un viaje de 20 minutos con un colchón de 40 % pide 28.
- **Índice de planificación:** el percentil 95 dividido entre el tiempo con la pista vacía. Si vale 1.6 y sin tránsito son 15 minutos, se reservan 24.

**Una obra puede arreglar los días malos sin mover el promedio.** O al revés. En Minnesota se apagaron un tiempo los semáforos de las rampas de una autopista. El promedio empeoró 22 %. La confiabilidad, 91 %. Quien solo mire el promedio diría que no fue para tanto.

**Sirve también fuera del tránsito:** el tiempo de atención en una posta, el de entrega de un pedido o el de un trámite.

## Un ejemplo resuelto
Son datos inventados. Dos rutas al trabajo, en 20 días:

| Ruta | Promedio | Percentil 95 | Colchón |
|:--|--:|--:|--:|
| Avenida | 40 min | 66 min | 65 % |
| Vía larga | 45 min | 55 min | 22 % |

:::anota
$$\frac{\n{1}{66}-40}{40}=\n{2}{65\,\%}$$
1 arriba | un día malo por la avenida
2 abajo | lo que hay que agregar
:::
**La vía larga es más lenta en promedio y es la mejor para una cita.** Pide salir 55 minutos antes; la avenida, 66.

## Problemas
### Tiempo que se reserva
Un viaje dura 30 minutos en promedio y su colchón es de 50 %. ¿Cuántos minutos hay que reservar?
:::respuesta 45
Correcto.
:::
:::si 15
Ese es el tiempo que se agrega.
:::
:::si 80
Sumaste 50 minutos. El 50 % es del promedio.
:::
:::pista
$30\cdot1.5$.
:::
:::solución
$$30+0.5\cdot30=45$$
:::
### Índice de planificación
Con la pista vacía, un trayecto toma 20 minutos. El percentil 95 es 50. ¿Cuál es el índice?
:::respuesta 2.5
Correcto. Hay que reservar dos veces y media el tiempo sin tránsito.
:::
:::si 0.4
Dividiste al revés.
:::
:::si 30
Esa es la diferencia en minutos.
:::
:::pista
50 entre 20.
:::
:::solución
$$\frac{50}{20}=2.5$$
:::
### Atención en una posta
Una posta baja su espera promedio de 40 a 35 minutos. El percentil 95 sube de 80 a 120. ¿Qué se informa?
:::opciones
- Las dos cosas: la mayoría espera un poco menos y unos pocos esperan mucho más :: Correcto. El promedio solo escondería el problema.
- Que mejoró, porque el promedio bajó :: Uno de cada veinte pacientes espera ahora más de dos horas.
- Que empeoró en todo :: El promedio sí bajó.
:::
:::pista
¿Qué le pasó a quien más espera?
:::
:::solución
La primera. Después se busca quiénes son: quizá los que llegan sin cita.
:::

## Cuándo no vale
- **Con pocos días.** El percentil 95 de 20 días lo decide uno solo. Hacen falta cien o más, o decir que es aproximado.
- **Si mezclas horas.** Las 7 a. m. y las 11 a. m. son dos viajes distintos. Se calcula para una hora.
- **Los datos de una aplicación.** Son de quienes la llevan prendida: más autos y menos buses.
- **Sumar percentiles.** El percentil 95 de dos tramos seguidos suele ser menor que la suma de los dos, porque no siempre se atascan juntos.

## En R
```r
colchon <- function(p95, m) 100 * (p95 - m) / m
c(avenida = colchon(66, 40), larga = round(colchon(55, 45)))   # 65 22
c(30 * 1.5, 50 / 20)                                           # 45.0 2.5
# con los datos: quantile(minutos, 0.95)
```

## Para el informe
:::anota
"El viaje toma {1:40 minutos en promedio}. {2:Para llegar a tiempo 19 de cada 20 días hay que salir con 66}. {3:Datos de 120 días de trabajo, a las 7 a. m.}"
1 arriba | el dato conocido
2 abajo | el que sirve para decidir
3 abajo | cuántos días y a qué hora
:::

## Dónde leerlo
- <a href="https://ops.fhwa.dot.gov/publications/tt_reliability/brochure" target="_blank" rel="noreferrer">FHWA, confiabilidad del tiempo de viaje</a>, abierto y corto. Las dos medidas y el caso de Minnesota.
