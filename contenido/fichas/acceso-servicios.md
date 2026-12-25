---
en: spatial access to services, travel time, catchment
simbolos: []
alias: [accesibilidad, distancia a un servicio, tiempo de viaje, acceso geográfico, cobertura de un servicio, isócrona, área de influencia, travel time]
preguntas: ["¿Cuánta gente vive lejos de un centro de salud?", "¿Mido la distancia en línea recta o por el camino?"]
respuesta: "Se mide lo que tarda cada persona en llegar al servicio más cercano y se cuenta cuánta gente queda bajo un tiempo máximo. Se cuentan personas, no pueblos."
formula: |
  $$\text{cobertura}=\frac{\n{1}{\text{personas a menos de } t}}{\n{2}{\text{todas las personas}}}$$
  1 arriba | con el tiempo hasta el más cercano
  2 abajo | incluye a quienes no tienen camino
  lee | la cobertura es el número de personas a menos de t del servicio, entre todas las personas.
figura: acceso-servicios
confunde:
  - [mapas-coropletas, "Pintar cuántas postas hay por distrito no dice quién llega. Mucha gente se atiende en el distrito vecino, y dentro de uno grande hay quien vive a un día de camino."]
---
## La idea
Hay tres maneras de medir la distancia, de la más simple a la más exigente:
1. **Línea recta.** Solo pide coordenadas.
1. **Por el camino.** Pide un mapa de vías completo. En zona rural suele faltar.
1. **Tiempo de viaje.** Pide además saber si se va a pie o en carro, la pendiente y si el camino se corta con las lluvias.

**¿Vale la pena lo más difícil?** Un estudio en Ghana comparó seis medidas con más de 9000 nacimientos. En ese terreno plano, la línea recta señalaba el mismo establecimiento que las otras en 9 de cada 10 viviendas. Los autores la recomiendan ahí y advierten que en la montaña puede no servir. En la sierra del Perú, cinco kilómetros pueden ser una hora o cuatro.

**Un punto medio** es multiplicar la línea recta por un factor que se mide en campo con unos cuantos trayectos.

**Se cuenta gente.** Un mapa lleno de caseríos lejanos impresiona, y puede tener al 3 % de la población. El porcentaje de personas y el número de ellas van juntos.

## Un ejemplo resuelto
Tres caseríos inventados y una posta. En diez trayectos medidos, el camino fue 1.4 veces la línea recta, y se camina a 4 km por hora.

| Caserío | Personas | Línea recta | Camino | A pie |
|:--|--:|--:|--:|--:|
| Alto | 1200 | 2 km | 2.8 km | 42 min |
| Medio | 800 | 5 km | 7 km | 105 min |
| Bajo | 500 | 9 km | 12.6 km | 189 min |

**A menos de una hora** vive $1200/2500=48$ % de la gente. A menos de dos horas, $2000/2500=80$ %.

**¿Dónde poner otra posta?** Los caseríos están lejos entre sí. En Medio, la cobertura a una hora pasa a 80 %. En Bajo, a 68 %. Pero en Bajo están quienes hoy caminan más de tres horas. La cuenta no decide sola: hay que decir si se busca llegar a más personas o a las que están peor.

## Problemas
### Tiempo de caminata
Un caserío está a 8 km en línea recta. El camino es 1.5 veces más largo y se camina a 4 km por hora. ¿Cuántos minutos se tarda?
:::respuesta 180 minutos
Correcto.
:::
:::si 120
Usaste la línea recta. El camino tiene 12 km.
:::
:::pista
Primero el largo del camino, después el tiempo.
:::
:::solución
$8\cdot1.5=12$ km, y $12/4=3$ horas.
:::
### Cobertura en personas
Viven 900 personas a 20 minutos, 300 a 50 y 300 a 100. ¿Qué porcentaje está a menos de una hora?
:::respuesta 80 %
Correcto.
:::
:::si 66.7
Contaste pueblos: dos de tres. Se cuentan personas.
:::
:::si 60
Dejaste fuera a los que están a 50 minutos.
:::
:::pista
$(900+300)/1500$.
:::
:::solución
$1200/1500=0.80$.
:::
### Distancia y uso
Los hogares a menos de 2 km de una posta la usan el doble que los demás. ¿Acercar postas duplicaría el uso?
:::opciones
- No se sabe: los que viven cerca pueden ser distintos en otras cosas :: Correcto. Cerca de la posta hay también escuela, camino y más ingresos.
- Sí, la distancia es la causa :: Puede ser parte. Con estos datos no se separa de lo demás.
- No, la distancia no importa :: Tampoco se puede afirmar. Casi todos los estudios encuentran que sí importa.
:::
:::pista
¿Quiénes viven al lado de la posta?
:::
:::solución
Sirve comparar los mismos lugares antes y después de abrir una posta: [[did|diferencias en diferencias]].
:::

## Cuándo no vale
- **Llegar no es atenderse.** Puede no haber médico, medicinas o cupo. La distancia es una parte del acceso.
- **La gente no siempre va al más cercano.** Va al que es mejor, o al que queda junto al mercado.
- **El tiempo cambia con la época.** Se mide en seca y en lluvias.
- **Con el centro del distrito como origen,** todos quedan a la misma distancia. En distritos grandes eso no describe a nadie.

## En R
```r
d <- data.frame(gente = c(1200, 800, 500), km = c(2, 5, 9))
d$min <- d$km * 1.4 / 4 * 60; d$min                                      # 42 105 189
sapply(c(60, 120), function(t) sum(d$gente[d$min <= t]) / sum(d$gente))  # 0.48 0.80
```
Con muchos puntos, `sf::st_distance()` da la línea recta, y `osrm` o `dodgr`, el camino.

## Para el informe
"El 48 % de la población vive a menos de una hora a pie de un centro de salud: 1200 de 2500 personas. El tiempo se calculó con la distancia en línea recta por 1.4, factor medido en diez trayectos en época seca."

## Dónde leerlo
<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4086697" target="_blank" rel="noreferrer">Methods to measure potential spatial access to delivery care</a>, de Nesbitt y otros, en inglés: seis maneras de medir la distancia en Ghana y cuándo basta la más simple.
