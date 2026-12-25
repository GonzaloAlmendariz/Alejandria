---
en: modifiable areal unit problem, MAUP
simbolos: []
alias: [unidad espacial modificable, MAUP, efecto de las zonas, efecto de escala, trazado de zonas, cambio de escala, modifiable areal unit problem]
preguntas: ["¿Cambia el resultado si uso provincias en lugar de distritos?", "¿Quién decidió esos límites, y cuánto importa?"]
respuesta: "Los mismos hogares dan otros promedios, otra desigualdad y otra correlación si se agrupan con otros límites. Se informa la unidad que se usó y se prueba con otra."
formula: |
  $$\n{1}{V_{\text{total}}}=\n{2}{V_{\text{entre zonas}}}+\n{3}{V_{\text{dentro}}}$$
  1 abajo | no depende de los límites
  2 arriba | lo único que se ve en el mapa
  3 abajo | lo que cada zona esconde
  lee | la varianza total es la de entre zonas más la de dentro de las zonas.
figura: zonas-trazadas
confunde:
  - [entre-dentro, "Es la misma cuenta que separa la variación entre grupos y dentro de ellos. Aquí los grupos los dibujó alguien, y podrían ser otros."]
---
## La idea
Un mapa por distritos muestra promedios. Cada promedio esconde lo que pasa adentro. Si los límites se mueven, cambia lo que queda a la vista.

**Hay dos efectos:**

**La escala.** Al pasar de manzanas a distritos, y de distritos a regiones, las diferencias se van borrando. Las correlaciones suelen crecer, porque al promediar se pierde lo particular de cada hogar.

**El trazado.** Con el mismo número de zonas y del mismo tamaño, otros límites dan otro resultado. Una línea que pasa entre un barrio rico y uno pobre muestra desigualdad. Una que los junta la esconde.

**No hay un trazado correcto.** Hay uno que responde a la pregunta. Para repartir un presupuesto municipal, el distrito, porque ahí se decide. Para saber dónde faltan postas, la zona de donde viene la gente.

## Un ejemplo resuelto
Seis manzanas inventadas, con la misma gente y su porcentaje de hogares sin agua:

| | Oeste | Centro | Este |
|:--|--:|--:|--:|
| Norte | 10 | 10 | 10 |
| Sur | 50 | 50 | 50 |

- **Tres zonas de norte a sur:** cada una junta un 10 y un 50. Las tres tienen 30 %. No hay diferencias en el mapa.
- **Dos zonas, norte y sur:** 10 % y 50 %. La desigualdad es enorme.

El promedio de la ciudad es 30 en los dos casos. La varianza total también es la misma, 400. Con el primer trazado, todo queda dentro de las zonas; con el segundo, todo queda entre ellas.

## Problemas
### Diferencia que depende del trazado
Cuatro manzanas de igual población tienen 5, 15, 40 y 60 % de hogares sin agua. Si se juntan la primera con la cuarta y la segunda con la tercera, ¿cuántos puntos separan a las dos zonas?
:::respuesta 5 puntos
Correcto.
:::
:::si 40
Eso sale si juntas la primera con la segunda y la tercera con la cuarta.
:::
:::pista
Los promedios son $(5+60)/2$ y $(15+40)/2$.
:::
:::solución
$32.5-27.5=5$. Con el otro trazado, $50-10=40$.
:::
### Correlación entre regiones
Entre 25 regiones, ingreso y años de estudio tienen correlación 0.9. Entre personas, 0.4. ¿Por qué son tan distintas?
:::opciones
- Al promediar se borran las diferencias entre personas de una misma región :: Correcto. Queda solo la relación entre promedios, casi sin dispersión.
- Una de las dos está mal calculada :: Las dos pueden estar bien. Responden preguntas distintas.
- Porque 25 es una muestra chica :: Con mil distritos también sería mayor que entre personas.
:::
:::pista
¿Qué le pasa a la variación individual al promediar miles de personas?
:::
:::solución
Usar el 0.9 para hablar de personas es la [[falacia-ecologica|falacia ecológica]].
:::
### Límites elegidos al final
Un consultor prueba cinco maneras de agrupar distritos y presenta la única en que el programa muestra efecto. ¿Qué problema tiene?
:::opciones
- Eligió la agrupación mirando el resultado :: Correcto. Es como probar cinco hipótesis y contar una. La agrupación se fija antes, o se muestran las cinco.
- Ninguno, si explica cuál usó :: Tiene que decir también que probó otras cuatro.
- Debió usar los distritos sin agrupar :: Puede haber razones para agrupar. Lo malo es escoger por el resultado.
:::
:::pista
¿Cuántas oportunidades tuvo de encontrar algo por azar?
:::
:::solución
Ver [[muchas|comparaciones múltiples]].
:::

## Cuándo no vale
- **Con datos de personas** no hace falta agrupar. Se analizan las personas y se tiene en cuenta su zona con un [[multinivel|modelo multinivel]].
- **Si la zona es la que actúa,** como una municipalidad que decide un gasto, su límite no es arbitrario.
- **Cuando los límites cambian de un año a otro,** como al crearse un distrito, primero se juntan las partes para comparar lo mismo.
- **La gente no se queda en su zona.** Vive en una, trabaja en otra y se atiende en una tercera.

## En R
```r
agua <- c(10, 10, 10, 50, 50, 50)
columna <- c(1, 2, 3, 1, 2, 3); fila <- c(1, 1, 1, 2, 2, 2)
tapply(agua, columna, mean); tapply(agua, fila, mean)                    # 30 30 30; 10 50
mean((agua - mean(agua))^2)                                              # 400
```

## Para el informe
"Los resultados se presentan por distrito, que es donde se asigna el presupuesto. Con zonas de salud, la diferencia entre la mayor y la menor baja de 22 a 14 puntos. El orden de las tres primeras no cambia."

## Dónde leerlo
<a href="https://mgimond.github.io/Spatial/pitfalls-to-avoid.html" target="_blank" rel="noreferrer">Intro to GIS and Spatial Analysis, capítulo 6</a>, de Manuel Gimond, en inglés: con los mismos puntos y dos trazados obtiene dos correlaciones distintas.
