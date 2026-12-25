---
en: gridded rainfall, anomalies
simbolos: ["x", "m", "d"]
alias: [CHIRPS, PISCO, SENAMHI, anomalía de lluvia, sequía, datos de precipitación, índice de lluvia]
preguntas: ["¿Cómo sé si llovió poco en un distrito?", "¿De dónde saco lluvia por distrito?"]
respuesta: "Se compara la lluvia del año con la de muchos años del mismo lugar y los mismos meses. Hay mapas de lluvia por cuadrícula, gratis y desde 1981."
formula: |
  $$\text{anomalía}=\frac{\n{1}{x}-\n{2}{m}}{\n{3}{d}}$$
  1 arriba | lluvia de este año, en milímetros
  2 abajo | promedio de muchos años en ese lugar
  3 abajo | cuánto varía de un año a otro
  lee | la anomalía dice a cuántas desviaciones de lo normal estuvo la lluvia de este año.
figura: lluvia-lugar
confunde:
  - [exposicion-choque, "**\"Aquí llovieron 200 milímetros y allá 900, así que aquí hubo sequía.\"** Es falso. En la costa 200 sería un diluvio. Se compara cada lugar consigo mismo."]
---
## La idea
Una evaluación agraria casi siempre necesita saber cómo llovió. Si en los distritos con programa llovió mejor, la cosecha subió por eso. Y pocas zonas tienen una estación cerca.

**Hay mapas ya hechos.** Juntan satélite y estaciones y dan una cifra por cuadrícula:

| Mapa | Cuadrícula | Desde |
|---|---|---|
| CHIRPS, para casi todo el mundo | 0.05 grados, unos 5.5 km | 1981 |
| PISCO, hecho para el Perú con el SENAMHI | 0.1 grados, unos 11 km | 1981 |

La lluvia sola no se compara entre lugares. Lo que daña es **que llueva distinto de lo que ahí se espera,** porque la gente siembra según lo normal. Por eso se calcula la anomalía: cuántas desviaciones se alejó.

Una regla útil: por debajo de −1 fue un año seco. Por debajo de −2, uno que ocurre rara vez.

## Un ejemplo resuelto
En un distrito, de octubre a marzo llueven 600 milímetros en promedio, con una desviación de 120. Este año llovieron 420. Son cifras inventadas.
:::anota
$$\frac{\n{1}{420-600}}{\n{2}{120}}=\n{3}{-1.5}$$
1 arriba | faltaron 180 milímetros
2 abajo | lo que suele variar
3 abajo | un año bastante seco
:::
**En otro distrito donde varía 300 de un año a otro, los mismos 180 darían −0.6.** Ahí la gente ya está acostumbrada y tiene con qué responder.

## Problemas
### Año muy lluvioso
El promedio es de 800 milímetros, con una desviación de 150. Este año llovieron 1100. ¿Cuál es la anomalía?
:::respuesta 2
Correcto.
:::
:::si 300
Son milímetros. Falta dividir entre la desviación.
:::
:::si -2
Restaste al revés. Llovió más de lo normal.
:::
:::pista
¿Cuánto más llovió? ¿Y cuánto suele variar?
:::
:::solución
$(1100-800)/150=2$.
:::
### Tamaño de una cuadrícula
Una cuadrícula mide 11 kilómetros de lado. ¿Cuántos kilómetros cuadrados cubre?
:::respuesta 121
Correcto.
:::
:::si 44
Es el contorno. Se pide la superficie.
:::
:::pista
Lado por lado.
:::
:::solución
$11\cdot11=121$. En la sierra, ahí caben un valle y una puna con lluvias muy distintas.
:::
### Meses que se suman
Se evalúa un programa de papa que se siembra en octubre y se cosecha en abril. ¿Qué lluvia se usa?
:::opciones
- La de octubre a marzo :: Correcto. Es la que recibe el cultivo.
- La del año calendario :: Mezcla el final de una campaña con el inicio de otra.
- La de abril :: A la cosecha, mucha lluvia incluso estorba.
:::
:::pista
¿Cuándo necesita agua la planta?
:::
:::solución
La primera. La lluvia se suma en los meses en que importa para lo que se mide.
:::

## Cuándo no vale
- **Montañas.** Pocas estaciones y mucho cambio en pocos kilómetros. Los autores de PISCO dicen que acierta mejor en la costa y la vertiente occidental.
- **Lluvia de un solo día.** Estos mapas sirven para meses y temporadas. Un diluvio de una tarde sale mal.
- **Tendencias largas.** Si con los años cambian las estaciones que alimentan el mapa, puede aparecer una tendencia que no existe.

## Para el informe
:::anota
"En la campaña 2025 a 2026 la lluvia estuvo {1:1.5 desviaciones por debajo de lo normal}, {2:comparada con 1991 a 2020 en el mismo distrito}."
1 arriba | la anomalía
2 abajo | qué se toma como normal
:::

## Dónde leerlo
- <a href="https://climatedataguide.ucar.edu/climate-data/chirps-climate-hazards-infrared-precipitation-station-data-version-3" target="_blank" rel="noreferrer">Guía de CHIRPS</a>, UCAR, en inglés.
- <a href="https://alicia.concytec.gob.pe/vufind/Record/SEAM_11e5e8dc080163d7eb1e309fb66baab3" target="_blank" rel="noreferrer">PISCO, lluvia por cuadrícula para el Perú</a>, en inglés. Se leyó el resumen.
