---
en: facility location, maximal covering
simbolos: []
alias: [ubicación de locales, localización de servicios, facility location, cobertura máxima, p-mediana, dónde poner un centro de salud, accesibilidad geográfica, isocronas]
preguntas: ["¿Dónde pongo el nuevo centro?", "¿Conviene acercarlo a la mayoría o al más lejano?"]
respuesta: "Depende de qué se busca: que muchos queden cerca, que el viaje promedio sea corto o que nadie quede muy lejos. Cada meta puede dar un lugar distinto."
figura: cubrir-zonas
confunde:
  - [cobertura, "Allí se mide a cuántos llegó un programa que ya existe. Aquí se elige el lugar para llegar a más."]
  - [zonas-calientes, "Busca dónde se juntan los casos. No dice dónde conviene atenderlos."]
---
## La idea
Se puede abrir un local y hay varios lugares posibles. **"El mejor lugar" no existe hasta decir para qué.** Hay tres metas usuales:

| Meta | Elige el lugar que |
|:--|:--|
| Cobertura | deja a más gente a menos de cierto tiempo |
| Viaje promedio | acorta el viaje sumado de todos |
| Peor caso | acorta el viaje de quien está más lejos |

:::anota
$$\text{viaje promedio}=\frac{\n{1}{\sum\text{personas}\cdot\text{minutos}}}{\n{2}{\text{personas}}}$$
1 arriba | cada pueblo pesa según su gente
2 abajo | la población de todos
:::

**Con varios locales no se elige uno por uno.** El mejor lugar para el primero puede no ser parte de la mejor pareja. Con pocos lugares se prueban todas las combinaciones.

## Un ejemplo resuelto
Cinco pueblos inventados sobre una carretera. Los minutos se cuentan desde el primero.

| Pueblo | A | B | C | D | E |
|:--|--:|--:|--:|--:|--:|
| Minuto | 0 | 20 | 45 | 60 | 80 |
| Habitantes (miles) | 10 | 4 | 6 | 3 | 8 |

**¿Dónde va un solo centro?**

| Lugar | Gente a menos de 30 min (miles) | Viaje promedio | Viaje más largo |
|:--|--:|--:|--:|
| A | 14 | 37.7 | 80 |
| **B** | **20** | 30.6 | 60 |
| **C** | 13 | **28.2** | **45** |
| D | 17 | 32.6 | 60 |
| E | 11 | 42.3 | 80 |

B deja cerca a más gente:
:::anota
$$\n{1}{10}+\n{2}{4}+\n{3}{6}=20$$
1 abajo | A, a 20 minutos
2 arriba | B
3 abajo | C, a 25 minutos
:::
C acorta más el viaje de todos y el del más lejano. **Las dos respuestas son correctas para preguntas distintas.** Con dos centros, uno en D y otro en A o en B, todos quedan a menos de 30 minutos.

## Problemas
### Población cubierta
Un centro deja a menos de 30 minutos a 18 mil de los 24 mil habitantes de una provincia. ¿Qué porcentaje cubre?
:::respuesta 75 0.01 %
Correcto.
:::
:::si 25
Es el porcentaje que queda fuera.
:::
:::pista
Cubiertos entre el total.
:::
:::solución
$18/24=0.75$.
:::
### Viaje promedio
Un centro queda a 10 minutos de un pueblo de 3000 personas y a 50 de otro de 1000. ¿Cuál es el viaje promedio por persona, en minutos?
:::respuesta 20 0.01 minutos
Correcto.
:::
:::si 30
Promediaste los pueblos. Uno tiene tres veces más gente.
:::
:::pista
Pesa cada viaje por la gente que lo hace.
:::
:::solución
$(3000\cdot10+1000\cdot50)/4000=20$.
:::
### Distancia en el mapa
Un consultor midió las distancias en línea recta. Entre dos de los pueblos hay un río sin puente. ¿Qué corrige?
:::opciones
- Medir el tiempo de viaje por los caminos que se usan :: Correcto. Dos lugares vecinos en el mapa pueden estar a horas.
- Agregar más pueblos :: No arregla la distancia entre esos dos.
- Usar kilómetros en vez de metros :: Es la misma línea recta en otra unidad.
:::
:::pista
¿Cómo llega la gente?
:::
:::solución
También conviene medir en época de lluvias y con el transporte que la gente tiene, no en auto propio.
:::

## Cuándo no vale
- **Estar cerca no es usarlo.** La gente también mira el horario, el trato y si hay medicinas.
- **El local no tiene cupo para todos** los que quedan cerca. Se agrega un límite por local.
- **La meta de cobertura olvida a los lejanos.** Un pueblo chico y apartado nunca la mejora mucho: [[reparto-justo]].
- **El corte de 30 minutos es una decisión.** Prueba si con 25 o 40 cambia el lugar.

## En R
```r
minuto <- c(A = 0, B = 20, C = 45, D = 60, E = 80); gente <- c(10, 4, 6, 3, 8)
viaje <- abs(outer(minuto, minuto, "-"))
cubre <- colSums(gente * (viaje <= 30)); prom <- colSums(gente * viaje) / sum(gente)
round(rbind(cubre, prom, peor = apply(viaje, 2, max)), 1)   # la tabla del ejemplo
pares <- combn(5, 2); cuanto <- apply(pares, 2, function(p) sum(gente * (apply(viaje[, p], 1, min) <= 30)))
names(minuto)[pares[, which.max(cuanto)]]                   # A y D cubren a los 31 mil; B y D también
```

## Para el informe
"En B, el centro quedaría a menos de 30 minutos de 20 mil de los 31 mil habitantes. En C, el viaje promedio sería menor, pero solo 13 mil quedarían dentro de ese tiempo. La elección depende de cuál de las dos metas se priorice."

## Dónde leerlo
Un <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8428763/" target="_blank" rel="noreferrer">estudio en una ciudad de Filipinas</a> comparó sus cinco centros de salud con cinco lugares elegidos por un modelo. Los actuales tenían a 311 mil personas a menos de 30 minutos y los elegidos, a 730 mil. Los autores aclaran que el modelo no sabe si hay terreno disponible. En inglés.
