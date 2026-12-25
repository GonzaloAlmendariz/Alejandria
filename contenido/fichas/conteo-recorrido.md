---
en: distance sampling, line transect
simbolos: [n, w, L]
alias: [transecto, muestreo por distancia, conteo desde un recorrido, line transect, distance sampling, ancho efectivo, densidad por kilómetro cuadrado]
preguntas: ["¿Cómo cuento perros callejeros o ambulantes sin recorrer todo?", "¿Qué hago con los que no alcancé a ver?"]
respuesta: "Se recorre una línea y se anota a qué distancia está lo que se ve. Las distancias dicen qué ancho se cubrió y cuántos hay por kilómetro cuadrado."
formula: |
  $$\hat D=\frac{\n{1}{n}}{\n{2}{2\,w\,L}}$$
  1 arriba | los que se vieron
  2 abajo | terreno cubierto, a los dos lados
  lee | los que se vieron, divididos entre dos veces el ancho por el largo del recorrido.
figura: conteo-recorrido
confunde:
  - [captura, "**\"Los que no vi no se pueden contar.\"** Es falso: las distancias dicen cuántos se escaparon. En la otra ficha se marca y se vuelve a buscar. Aquí basta un recorrido, si se mide a qué distancia estaba cada uno."]
---
## La idea
Quieres saber cuántos perros callejeros hay en una ciudad, o cuántos puestos ambulantes. No hay lista y nadie contesta. **Se sortean líneas en el mapa y se recorren.**

**De cerca se ve todo. De lejos se escapan.** Si se vieron 20 a menos de 10 metros y 5 entre 40 y 50 metros, no es que los perros vivan pegados a tu camino: a los de lejos no los viste.

**Por eso se anota la distancia** desde la línea hasta cada uno, en ángulo recto. Con ellas se calcula el **ancho efectivo**, $w$: el ancho de una franja donde, si se hubiera visto todo, habrían salido los mismos.

Se suele usar una curva de campana para la caída. Con ella:
$$w=\sqrt{\frac{\pi}{2}\cdot\text{promedio de las distancias al cuadrado}}$$

**Tres cuidados:**
- Todo lo que está sobre la línea se ve.
- La distancia se mide donde estaba antes de moverse por tu culpa.
- Hacen falta unos 40 vistos, como mínimo.

## Un ejemplo resuelto
Son datos inventados. En 10 km de calles sorteadas se ven 30 perros. El promedio de las distancias al cuadrado es 1592 metros cuadrados:
:::anota
$$w=\sqrt{1.571\cdot\n{1}{1592}}=50\text{ m}$$
1 abajo | con las 30 distancias
:::
:::anota
$$\frac{30}{\n{1}{2}\cdot0.05\cdot10}=30\text{ por km}^2$$
1 abajo | un lado y el otro
:::
**Son 30 perros por kilómetro cuadrado.** En una zona de 12 km² serían 360. El terreno cubierto fue solo 1 km².

## Problemas
### Puestos por kilómetro cuadrado
En 6 km de recorrido se ven 24 puestos ambulantes. El ancho efectivo es 0.1 km a cada lado. ¿Cuántos hay por kilómetro cuadrado?
:::respuesta 20
Correcto.
:::
:::si 40
Contaste un solo lado del camino.
:::
:::si 4
Es por kilómetro de recorrido. Falta el ancho.
:::
:::pista
El terreno cubierto es $2\cdot0.1\cdot6$.
:::
:::solución
$$\frac{24}{2\cdot0.1\cdot6}=20$$
:::
### Recorrido por avenidas
Para ir más rápido, el equipo recorre solo avenidas. ¿Qué pasa?
:::opciones
- Describe lo que hay cerca de las avenidas :: Correcto. Los ambulantes se juntan ahí, y el resultado saldría alto para toda la ciudad.
- Nada, si anotan las distancias :: Las distancias corrigen lo que no se vio. No corrigen dónde se fue.
- Sale bajo, porque hay más ruido :: El problema está en el lugar.
:::
:::pista
¿Las avenidas se parecen al resto?
:::
:::solución
La primera. Las líneas se sortean, y se recorre lo que salga.
:::
### Perros que se acercan
Los perros oyen al equipo y se acercan antes de que los vean. ¿Hacia dónde se equivoca la cuenta?
:::opciones
- Sale más alta :: Correcto. Las distancias parecen cortas, el ancho efectivo queda chico y la división da más.
- Sale más baja :: Pasaría si huyeran sin ser vistos.
- No cambia :: El ancho sale de las distancias.
:::
:::pista
¿Qué le pasa a $w$ si todas las distancias se achican?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Van en grupos.** Se anota el grupo como uno y se multiplica por el tamaño promedio.
- **No se ve todo sobre la línea.** Alguien escondido debajo de un puente no sale nunca, y la cuenta queda baja.
- **Muy pocos vistos.** Con 10 distancias, el ancho cambia mucho de un día a otro.
- **La hora importa.** Los ambulantes de la mañana no son los de la noche. Se sortean también las horas.

## En R
```r
ancho <- function(dist2) sqrt(pi / 2 * dist2)
c(w = ancho(1592), D = 30 / (2 * ancho(1592) / 1000 * 10))     # 50 30
24 / (2 * .1 * 6)                                              # 20
# Con los datos: Distance::ds(datos, key = "hn")
```

## Para el informe
:::anota
"Se recorrieron {1:20 líneas sorteadas, 10 km en total}. {2:Se vieron 30 perros, con un ancho efectivo de 50 m por lado}. {3:La densidad es 30 por km², con un margen de 14}."
1 arriba | dónde se miró
2 abajo | cuánto se alcanzó a ver
3 abajo | con su error
:::

## Dónde leerlo
- <a href="https://online.stat.psu.edu/stat506/Lesson13" target="_blank" rel="noreferrer">Curso STAT 506 de Penn State, lección 13</a>, abierto y en inglés. Las fórmulas del ancho con varias curvas.
