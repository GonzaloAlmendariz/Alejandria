---
en: coordinates, datum, map projection, UTM, great-circle distance
simbolos: []
alias: [coordenadas, latitud, longitud, GPS, UTM, WGS84, proyección cartográfica, datum, georreferenciar, distancia entre dos puntos, geocodificar]
preguntas: ["¿Cómo calculo la distancia entre dos puntos de GPS?", "¿Por qué mis encuestas aparecen en el mar?"]
respuesta: "Un grado de latitud mide siempre unos 111 kilómetros. Uno de longitud mide menos mientras más lejos de la línea ecuatorial, así que antes de medir se pasa a metros."
formula: |
  $$d\approx\sqrt{\n{1}{(111.2\,\Delta_{\text{lat}})^2}+\n{2}{(111.2\,\cos(\text{lat})\,\Delta_{\text{lon}})^2}}$$
  1 abajo | kilómetros de norte a sur
  2 abajo | de este a oeste, con grados más cortos
  lee | la distancia es la raíz de la suma de los kilómetros de norte a sur al cuadrado y los de este a oeste al cuadrado.
calculadora: coordenadas
confunde:
  - [punto, "La raíz de la suma de cuadrados es la misma del teorema de Pitágoras. Vale en un plano. Por eso primero se pasan los grados a kilómetros."]
---
## La idea
La tableta del encuestador guarda dos números: **latitud**, cuántos grados al norte o al sur de la línea ecuatorial, y **longitud**, cuántos al este o al oeste de Greenwich. En el Perú las dos son negativas: Lima está cerca de −12 y −77.

**Los grados no son una medida de distancia.** Las líneas de longitud se juntan en los polos. Un grado de longitud mide 111.2 km en el ecuador, 108.8 en Lima y 106.7 en Arequipa.

**Proyectar** es pasar los puntos de la Tierra a un plano en metros. Todo mapa plano deforma algo: la forma, el área o la dirección. Para trabajar en una región chica se usa **UTM**, que divide el mundo en franjas de 6 grados. Al Perú le tocan las zonas 17, 18 y 19 sur.

**El sistema de referencia** dice desde dónde se cuentan los grados. El GPS usa WGS84. Mapas peruanos antiguos usan PSAD56, y mezclarlos corre los puntos unos cientos de metros.

**Revisión de toda base con GPS:**
1. ¿Hay ceros o espacios en blanco? El punto (0, 0) cae en el mar, frente al África.
1. ¿La latitud y la longitud están en su columna? Cambiadas, el Perú aparece en la Antártida.
1. ¿Falta el signo menos?
1. ¿Cada punto cae dentro del distrito que dice la encuesta?
1. ¿Qué precisión anotó el aparato? Si es de 500 metros, no sirve para saber en qué manzana estaba.

## Un ejemplo resuelto
Una vivienda y un centro de salud de Lima se diferencian en 0.03 grados de latitud y 0.04 de longitud.
- **De norte a sur:** $111.2\cdot0.03=3.34$ km.
- **De este a oeste:** $111.2\cdot\cos(12°)\cdot0.04=108.8\cdot0.04=4.35$ km.
:::anota
$$\sqrt{\n{1}{3.34^2}+\n{2}{4.35^2}}=\n{3}{5.48}$$
1 arriba | norte a sur
2 abajo | este a oeste
3 arriba | kilómetros en línea recta
:::

Tratar los grados como si fueran una distancia daría 0.05, un número que no significa nada.

## Problemas
### Distancia de norte a sur
Dos puntos tienen la misma longitud y se diferencian en 0.05 grados de latitud. ¿Cuántos kilómetros los separan?
:::respuesta 5.56 0.01
Correcto.
:::
:::pista
Un grado son 111.2 km.
:::
:::solución
$111.2\cdot0.05=5.56$.
:::
### Distancia de este a oeste en Arequipa
Dos puntos cerca de Arequipa, a 16.4 grados sur, tienen la misma latitud y se diferencian en 0.1 grados de longitud. ¿Cuántos kilómetros los separan? El coseno de 16.4° es 0.9593.
:::respuesta 10.67 0.01
Correcto.
:::
:::si 11.12
Ese es el largo en el ecuador. En Arequipa el grado de longitud es 4 % más corto.
:::
:::pista
$111.2\cdot0.9593\cdot0.1$.
:::
:::solución
$106.7\cdot0.1=10.67$. En el Perú la diferencia es de 5 % como mucho. En Chile o la Argentina puede ser de 40 %.
:::
### Puntos fuera de lugar
Un mapa de 800 encuestas de Cusco muestra 40 puntos en la Antártida. ¿Qué pasó, lo más probable?
:::opciones
- La latitud y la longitud están cambiadas en esas filas :: Correcto. Cusco está cerca de −13.5 y −72. Al revés, queda a 72 grados sur.
- El GPS estaba apagado :: Entonces no habría número, o sería cero.
- El mapa usa otro sistema de referencia :: Eso corre los puntos unos cientos de metros, no miles de kilómetros.
:::
:::pista
¿Dónde queda un punto a 72 grados de latitud sur?
:::
:::solución
Se corrigen con una regla escrita: en el Perú la latitud va de 0 a −18.4 y la longitud, de −68.6 a −81.4. Si están invertidas, se cambian y se deja una marca.
:::

## Cuándo no vale
- **Para distancias de cientos de kilómetros,** la fórmula del plano falla. Se usa la distancia sobre la esfera, que da el programa.
- **La línea recta no es el camino.** En la sierra la diferencia es enorme: [[acceso-servicios|distancia a un servicio]].
- **Una coordenada exacta identifica a una familia.** No se entrega en la base. Se mueve al azar o se deja solo el distrito: [[anonimizar|anonimización de una base]].
- **Mapas unidos de dos fuentes** deben estar en el mismo sistema antes de cruzarlos.

## En R
```r
a <- c(-12.05, -77.04); b <- c(-12.08, -77.08)                           # latitud, longitud
km <- 111.195 * c(b[1] - a[1], cos(mean(c(a[1], b[1])) * pi / 180) * (b[2] - a[2]))
sqrt(sum(km^2))                                                          # 5.48
```
Con el paquete `sf`: `st_as_sf(d, coords = c("lon", "lat"), crs = 4326)`. La longitud va primero. `st_transform(x, 32718)` pasa a metros en la zona 18 sur, y `st_distance()` mide.

## Para el informe
"Las distancias se midieron en línea recta, con las coordenadas del GPS de la tableta (WGS84) pasadas a UTM 18 sur. Se excluyeron 12 puntos con una precisión peor que 100 metros."

## Dónde leerlo
<a href="https://r-spatial.org/book/02-Spaces.html" target="_blank" rel="noreferrer">Spatial Data Science, capítulo 2</a>, de Pebesma y Bivand, en inglés: qué son las coordenadas, el sistema de referencia y qué deforma cada proyección.
