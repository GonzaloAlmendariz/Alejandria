---
en: choropleth map, class intervals, normalisation
simbolos: []
alias: [mapa de colores, mapa coroplético, coropletas, mapa temático, intervalos de clase, cuantiles en un mapa, cortes naturales, Jenks, choropleth]
preguntas: ["¿Cómo elijo los cortes de color de un mapa?", "¿Por qué dos mapas de los mismos datos se ven tan distintos?"]
respuesta: "Se pinta una tasa y no una cantidad, con pocos colores y con cortes que se puedan explicar. Los mismos datos cambian de aspecto según dónde se corte."
formula: |
  $$\text{ancho}=\frac{\n{1}{\text{máximo}-\text{mínimo}}}{\n{2}{\text{número de colores}}}$$
  1 arriba | todo el recorrido de los datos
  2 abajo | de cuatro a seis suele bastar
  lee | con cortes iguales, el ancho de cada color es el máximo menos el mínimo, entre el número de colores.
figura: mapas-coropletas
confunde:
  - [distritos-chicos, "Un mapa de tasas pinta más fuerte a los distritos con poca gente, porque su tasa salta más. Los colores no lo dicen."]
---
## La idea
**Qué se pinta.** Una cantidad, como "número de pobres", dibuja dónde vive la gente: Lima siempre sale oscura. Se pinta una **tasa**, dividida entre la población que corresponde. Para el agua en el hogar, entre hogares; para el embarazo, entre mujeres en edad de tenerlo. Las cantidades van mejor con círculos.

**Dónde se corta.** Hay cuatro formas comunes:

| Cortes | Qué hace | Conviene | Cuidado |
|:--|:--|:--|:--|
| Iguales | cada color abarca lo mismo | datos parejos, o comparar años | un valor extremo deja todo lo demás de un color |
| Por cuantiles | igual número de distritos por color | mostrar el orden | separa distritos casi iguales |
| Naturales | corta donde hay saltos | datos en grupos | cambia con cada base y no se puede comparar |
| Con sentido propio | la meta, el promedio nacional, el doble | decidir | hay que justificar cada corte |

**El área engaña.** El ojo mide superficie. Loreto pesa más que Lima en el mapa y tiene una décima parte de su gente.

**Los colores.** Un solo tono, de claro a oscuro, para una tasa. Dos tonos con el centro claro solo si hay un centro que importe, como la meta. Un distrito sin datos lleva gris y aparece en la leyenda.

## Un ejemplo resuelto
Ocho distritos inventados tienen tasas de 2, 3, 4, 5, 6, 8, 12 y 50 %. Se quieren tres colores.
- **Iguales:** el ancho es $(50-2)/3=16$. Los cortes van en 18 y 34. Siete distritos quedan en el primer color, ninguno en el segundo y uno en el tercero.
- **Por cuantiles:** quedan 2, 3 y 4 en el primero, 5, 6 y 8 en el segundo, 12 y 50 en el tercero. El 12 y el 50 se ven iguales.
- **Con sentido propio:** si la meta es 5 % y el doble de la meta es una alerta, los cortes van en 5 y 10.

El primer mapa dice "hay un distrito terrible". El segundo dice "hay una zona mala y una buena". Los dos salen de los mismos ocho números.

## Problemas
### Ancho de cada color
Las tasas van de 4 a 64 % y se quieren 4 colores con cortes iguales. ¿Cuántos puntos abarca cada color?
:::respuesta 15 puntos
Correcto.
:::
:::si 16
Dividiste el máximo. Se reparte la distancia entre el mínimo y el máximo.
:::
:::pista
$(64-4)/4$.
:::
:::solución
$60/4=15$: cortes en 19, 34 y 49.
:::
### Mapa para repartir vacunas
Hay que decidir cuántas vacunas enviar a cada distrito. ¿Qué mapa sirve?
:::opciones
- Círculos según el número de niños sin vacunar :: Correcto. Para repartir dosis importa la cantidad.
- Colores según el porcentaje sin vacunar :: Sirve para ver dónde falla el servicio. Un distrito con 80 % puede tener solo 30 niños.
- Colores según el número de niños sin vacunar :: Es la cantidad correcta, pero pintada parece una tasa, y los distritos grandes resaltan por su superficie.
:::
:::pista
¿Se decide cuántas dosis o dónde hay un problema?
:::
:::solución
Los dos mapas juntos suelen ser la mejor respuesta: uno dice cuánto y el otro, dónde falla más.
:::
### Mapas de dos años
Un informe pone lado a lado los mapas de 2020 y 2025, cada uno con sus cuantiles. Se ven casi iguales, y la tasa bajó a la mitad en todo el país. ¿Por qué no se nota?
:::opciones
- Los cuantiles se calculan en cada año :: Correcto. Siempre hay un quinto de distritos en el color más oscuro, aunque todos mejoren.
- Bajó demasiado poco :: Bajó a la mitad.
- Los colores son muy parecidos :: Con otros colores pasaría lo mismo.
:::
:::pista
¿Cuántos distritos hay en el color más oscuro de cada mapa?
:::
:::solución
Para comparar años, los dos mapas usan los mismos cortes.
:::

## Cuándo no vale
- **Si la pregunta es el orden de los distritos,** un gráfico de barras o de puntos se lee mejor.
- **Con pocos distritos,** un cuadro ordenado dice más.
- **Con datos de una encuesta** que no fue hecha para ese nivel. Un distrito con 12 entrevistas no se pinta: [[publicable|criterios para publicar un dato]].
- **El color no muestra el margen.** Se marca con rayas lo poco preciso.

## En R
```r
x <- c(2, 3, 4, 5, 6, 8, 12, 50)
table(cut(x, seq(2, 50, length.out = 4), include.lowest = TRUE))         # 7 0 1
table(cut(x, quantile(x, 0:3 / 3), include.lowest = TRUE))               # 3 2 3
table(cut(x, c(0, 5, 10, 100)))                                          # 4 2 2
```
Con `sf` y `ggplot2`: `ggplot(mapa) + geom_sf(aes(fill = tasa_corte))`. Cada programa parte los empates de los cuantiles a su manera; se mira cuántos distritos quedaron en cada color.

## Para el informe
"Porcentaje de hogares sin agua, por distrito. Los cortes son la meta (5 %) y el doble (10 %), iguales en los dos años. En gris, los distritos con menos de 30 entrevistas."

## Dónde leerlo
<a href="https://gistbok-ltb.ucgis.org/current/concept/CV-03-005" target="_blank" rel="noreferrer">Statistical Mapping</a>, del compendio de la UCGIS, en inglés: por qué se divide entre la población y cuándo conviene cada forma de cortar.
