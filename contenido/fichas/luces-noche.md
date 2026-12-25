---
en: nighttime lights
simbolos: ["b", "x"]
alias: [luces nocturnas, VIIRS, DMSP, luz desde el espacio, actividad económica por distrito, PBI local]
preguntas: ["¿Se puede medir la economía de un distrito con luces?", "¿Sirven las luces de noche en el campo?"]
respuesta: "En ciudades, la luz de noche sigue bien el tamaño de la economía. En el campo casi no la sigue, y en ninguno muestra bien los cambios de cada año."
formula: |
  $$\text{economía}\approx\n{1}{b}\cdot\n{2}{x}$$
  1 abajo | por ciento de economía por cada 1 % de luz
  2 arriba | por ciento de luz de más
  lee | la diferencia de economía es cerca de la diferencia de luz, en por ciento, multiplicada por este número.
figura: luces-noche
confunde:
  - [satelite, "**\"El distrito se ve oscuro, así que ahí no se produce nada.\"** Es falso. El café, la papa y el ganado no encienden luces."]
---
## La idea
No hay una cifra oficial de producción para cada distrito del Perú. Un satélite, en cambio, fotografía la luz de todo el planeta cada noche, y los datos son gratis. ¿Sirven?

Un estudio en Indonesia tenía las dos cosas, luz y economía, para 497 lugares:

| Lugar | Economía de más por cada 1 % de luz |
|---|---|
| Ciudades | 0.94 % |
| Zonas sobre todo rurales | 0.09 %, y no se distingue de cero |

**En ciudades la luz sigue casi uno a uno a la economía.** En el campo no la sigue.

Tres cuidados más:

- **Niveles sí, cambios no tanto.** Distinguen un lugar grande de uno chico mejor que un año bueno de uno malo.
- **Hay dos satélites.** El antiguo (DMSP) termina en 2013, no distingue el centro de una ciudad de su borde y desplaza la luz unos 3 kilómetros. El nuevo (VIIRS) ve mucho mejor. No se pegan en una sola serie.
- **Hay luz que no es economía de vecinos.** Una mina, un gasoducto o un penal brillan mucho.

## Un ejemplo resuelto
Una ciudad tiene 20 % más de luz que otra:
:::anota
$$\n{1}{0.94}\cdot\n{2}{20}=\n{3}{18.8}$$
1 abajo | el número de las ciudades
2 arriba | por ciento de luz de más
3 abajo | por ciento de economía de más, aproximado
:::
Con dos provincias rurales la misma diferencia daría $0.09\cdot20=1.8$ y con mucha duda. **Ahí la luz no sirve para comparar.** Conviene usar encuestas agrarias, cosechas o el consumo de los hogares.

## Problemas
### Dos ciudades
Una ciudad tiene 50 % más luz que otra. Con 0.94, ¿qué porcentaje más grande sería su economía?
:::respuesta 47
Correcto.
:::
:::si 4.5
Usaste el número de las zonas rurales.
:::
:::pista
0.94 por la diferencia de luz.
:::
:::solución
$0.94\cdot50=47$.
:::
### Lo que no explica la luz
En ciudades, la luz explica 68 % de las diferencias de economía. ¿Qué porcentaje queda sin explicar?
:::respuesta 32
Correcto.
:::
:::si 68
Es lo que sí explica.
:::
:::pista
¿Cuánto falta para 100?
:::
:::solución
$100-68=32$. Es bastante: una ciudad sola puede quedar lejos de lo que dice su luz.
:::
### Programa de riego
Un programa mejoró el riego en 40 distritos rurales. El consultor mide el impacto con luces de noche y no ve nada. ¿Qué concluye?
:::opciones
- Que esa medida no puede ver ese efecto :: Correcto. Una cosecha mayor no enciende focos.
- Que el riego no sirvió :: No ver nada con un instrumento ciego no dice nada.
- Que hace falta un satélite mejor :: El nuevo tampoco ve la agricultura de noche.
:::
:::pista
¿Qué cambiaría de noche si la cosecha mejora?
:::
:::solución
La primera. Para cultivos hay imágenes de día, que muestran qué tan verde está el campo.
:::

## Cuándo no vale
- **Zonas rurales y agrícolas.** Es el caso más común en evaluaciones, y el peor para esta medida.
- **Un número de otro país.** El 0.94 viene de Indonesia. Aquí se comprueba primero con departamentos, que sí tienen producción medida.
- **Cambio de focos.** Pasar a luz LED cambia lo que ve el satélite sin que cambie la economía.

## Para el informe
:::anota
"Se usó la luz de noche {1:solo para las 30 ciudades}. {2:En distritos rurales esta medida casi no sigue a la economía}."
1 arriba | dónde se usa
2 abajo | por qué no en el resto
:::

## Dónde leerlo
- Gibson, <a href="https://blogs.worldbank.org/en/opendata/shedding-light-night-lights-data-dmsp-vs-viirs" target="_blank" rel="noreferrer">Shedding Light on Night Lights Data</a>, Banco Mundial, 2020, en inglés.
- <a href="https://mpra.ub.uni-muenchen.de/97582/1/MPRA_paper_97582.pdf" target="_blank" rel="noreferrer">Estudio con datos de Indonesia</a>, en inglés. De ahí salen los números de la tabla.
