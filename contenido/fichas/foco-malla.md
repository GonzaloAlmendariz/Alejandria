---
en: hot spot detection
simbolos: []
alias: [foco de contaminación, malla de muestreo, cuadrícula, distancia entre puntos, hot spot, punto caliente en el suelo, muestreo en rejilla, sitio contaminado]
preguntas: ["¿Cada cuántos metros tomo una muestra de suelo?", "¿Qué tan probable es no encontrar un derrame?"]
respuesta: "Es una zona chica muy contaminada. Una malla la encuentra 95 % de las veces si su radio es 0.6 veces la distancia entre puntos."
formula: |
  $$P=\frac{\n{1}{\pi R^2}}{\n{2}{G^2}}$$
  1 arriba | área del foco
  2 abajo | área de un cuadro de la malla
  lee | la parte de cada cuadro que ocupa el foco, si su radio no pasa de la mitad del cuadro.
figura: foco-malla
confunde:
  - [zonas-calientes, "**\"Tomé 25 muestras y todas salieron limpias: no hay nada.\"** Es falso: un foco puede caber entre dos puntos. La otra ficha busca zonas altas con datos de todas partes. Aquí se planea dónde medir para no pasar de largo."]
---
## La idea
En un terreno hubo un taller mecánico. Puede haber quedado un derrame de aceite, y nadie sabe dónde. **Se toman muestras en una malla: un punto cada tantos metros, empezando en un lugar al azar.**

**La pregunta que se contesta antes de ir** es qué tamaño de derrame no se quiere dejar pasar. Con eso se elige la distancia.

- **Foco chico frente al cuadro.** La probabilidad es la parte del cuadro que ocupa.
- **Foco mediano.** Con un radio de 0.6 veces la distancia, 95 %.
- **Foco que no se escapa.** Con un radio de 0.71 veces la distancia, siempre toca algún punto.

La guía de Nueva Gales del Sur da una tabla: para una hectárea, 21 puntos cada 22 metros encuentran, con cerca de 95 %, un foco de 25.7 metros de lado a lado. **Uno de 10 metros de lado a lado se escapa más de cuatro de cada cinco veces.**

**La malla gana al azar.** Los puntos sorteados dejan huecos grandes y se amontonan en otros lados.

**Si se sabe algo, se usa.** Debajo del taller se toman más puntos. Eso no reemplaza a la malla en el resto.

## Un ejemplo resuelto
Son datos inventados. Un terreno de 100 por 100 metros, un punto cada 20 metros, y un derrame de 8 metros de radio:
:::anota
$$\frac{\pi\cdot8^2}{20^2}=\frac{\n{1}{201}}{\n{2}{400}}=50\,\%$$
1 arriba | metros cuadrados del derrame
2 abajo | de cada cuadro
:::
**Es como tirar una moneda.** Para 95 % con ese derrame hace falta un punto cada $8/0.6=13.3$ metros: más del doble de muestras. Con los mismos 25 puntos sorteados al azar, la probabilidad baja a 40 %.

## Problemas
### Probabilidad de encontrarlo
Se toma un punto cada 30 metros. ¿Qué porcentaje de las veces se encuentra un foco de 10 metros de radio?
:::respuesta 34.9 0.3
Correcto.
:::
:::si 11.1
Falta multiplicar por $\pi$: el foco es un círculo.
:::
:::si 33.3
Dividiste 10 entre 30. Se comparan áreas.
:::
:::pista
$\pi\cdot100/900$.
:::
:::solución
$$\frac{314}{900}=34.9\,\%$$
:::
### Puntos de una hectárea
Un terreno mide 100 por 100 metros. Se pone un punto en el centro de cada cuadro de 25 metros. ¿Cuántos puntos son?
:::respuesta 16
Correcto.
:::
:::si 4
Esos son los de una sola fila.
:::
:::si 400
Dividiste el área entre 25. Cada cuadro tiene 625 metros cuadrados.
:::
:::pista
Cuatro filas de cuatro.
:::
:::solución
$$\Bigl(\frac{100}{25}\Bigr)^2=16$$
:::
### Todas limpias
Un terreno se midió cada 40 metros y todas las muestras salieron limpias. El dueño pide que el informe diga "libre de contaminación". ¿Qué se escribe?
:::opciones
- Que no se encontró, y qué tamaño de foco pudo pasar sin verse :: Correcto. Con 40 metros, un derrame de 10 metros de radio se escapa cuatro de cada cinco veces.
- Que está libre, porque ninguna muestra salió mal :: Las muestras solo hablan de los puntos que se midieron.
- Que no se puede decir nada :: Sí se puede: un foco grande habría aparecido.
:::
:::pista
¿Qué tan grande tendría que ser para verlo?
:::
:::solución
La primera. $\pi\cdot100/1600=20\,\%$ de probabilidad de hallarlo.
:::

## Cuándo no vale
- **El foco es alargado.** Una zanja o un canal cruzan la malla de otra manera. Se ponen puntos a lo largo.
- **La fórmula pide un radio menor que medio cuadro.** Con focos más grandes, dos puntos caen en el mismo y la cuenta da de más.
- **Está enterrado.** La malla dice dónde, y no a qué profundidad.
- **Se mezclan los puntos.** El foco se diluye: [[muestras-compuestas|muestras compuestas]].

## En R
```r
P <- function(R, G) pi * R^2 / G^2
round(100 * c(P(8, 20), P(10, 30), P(10, 40)), 1)              # 50.3 34.9 19.6
round(100 * (1 - (1 - pi * 64 / 1e4)^25)); round(8 / 0.6, 1)   # 40 13.3
alto <- function(x) pmin(.5, sqrt(pmax(0, .6^2 - x^2)))       # foco de radio 0.6, malla de 1
round(4 * integrate(alto, 0, .5)$value, 2)                     # 0.95
```

## Para el informe
:::anota
"Se tomó {1:un punto cada 20 metros}. {2:Un foco de 12 metros de radio se habría encontrado con 95 % de probabilidad}. {3:Focos más chicos pudieron no detectarse}."
1 arriba | la distancia
2 abajo | qué se habría visto
3 abajo | qué no
:::

## Dónde leerlo
- <a href="https://epa.nsw.gov.au/sites/default/files/22p3915-sampling-design-guidelines-part1.pdf" target="_blank" rel="noreferrer">Nueva Gales del Sur, guía de muestreo de suelos</a>, abierta. La tabla de puntos por área y sus advertencias.
- <a href="https://archive.epa.gov/nheerl/arm/web/pdf/epaqag5s.pdf" target="_blank" rel="noreferrer">EPA, elección de un diseño de muestra ambiental</a>, abierto. Malla, azar y criterio de un experto.
