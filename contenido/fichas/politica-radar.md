---
en: what works, speed cameras
simbolos: ["D", "C"]
alias: [cámaras de velocidad, fotopapeletas, radares, speed cameras, choques, seguridad vial]
preguntas: ["¿Las cámaras de velocidad salvan vidas?", "¿Cómo sé si bajaron los choques por la cámara?"]
respuesta: "En 28 estudios hubo menos choques después de poner cámaras. Cerca de ellas, los graves bajaron entre 11 y 44 %. La calidad de los estudios es media."
formula: |
  $$\text{baja}=1-\frac{\n{1}{D_1/D_0}}{\n{2}{C_1/C_0}}$$
  1 arriba | choques después entre antes, con cámara
  2 abajo | lo mismo en vías parecidas sin cámara
  lee | la baja es uno menos el cambio en las vías con cámara, entre el cambio en las vías sin cámara.
figura: politica-radar
confunde:
  - [regresion-media, "**\"Se puso donde hubo más choques y bajaron: funcionó.\"** Es falso como prueba. Un año muy malo suele ir seguido de uno mejor, con cámara o sin ella."]
---
## La idea
Una revisión juntó 35 estudios sobre cámaras de velocidad. En los 28 que contaron choques, **los 28 encontraron menos después de instalarlas.** Cerca de las cámaras, los choques con muertos o heridos graves bajaron entre 11 y 44 %.

El rango es ancho y los autores no dieron un promedio. Dicen que los estudios son, como mucho, de calidad media. **Ninguno se hizo en un país de bajos ingresos.**

La trampa más común está en dónde se ponen. **Las cámaras van a la esquina que tuvo más choques el año pasado.** Parte de esos choques fue mala suerte, y al año siguiente bajan solos. Por eso se comparan con vías igual de peligrosas donde no se puso cámara: $C_0$ antes y $C_1$ después.

## Un ejemplo resuelto
Datos inventados. En las vías con cámara los choques graves pasaron de 80 a 48. En vías parecidas sin cámara, de 100 a 80:
:::anota
$$1-\frac{\n{1}{48/80}}{\n{2}{80/100}}=0.25$$
1 arriba | quedó 60 % con cámara
2 abajo | y 80 % sin cámara
:::
**La baja es de 25 %, no de 40.** Los otros puntos habrían bajado igual, por mejores autos, por la lluvia o porque el año anterior fue muy malo.

## Problemas
### La cuenta completa
Con cámara: de 50 a 30 choques. Sin cámara: de 60 a 48. ¿Cuánto bajaron por la cámara, en porcentaje?
:::respuesta 25
Correcto.
:::
:::si 40
Es la baja con cámara. Sin cámara también bajaron.
:::
:::si 20
Restaste los porcentajes. Se dividen los cambios.
:::
:::pista
¿Qué parte quedó en cada grupo?
:::
:::solución
$1-0.60/0.80=25\,\%$.
:::
### Choques evitados
En una avenida hubo 40 choques graves en el año después de poner la cámara. Si la cámara los bajó 20 %, ¿cuántos evitó?
:::respuesta 10
Correcto.
:::
:::si 8
Tomaste 20 % de los que hubo. El 20 % es sobre los que habría habido.
:::
:::pista
¿Cuántos habría habido sin cámara?
:::
:::solución
$40/0.80=50$, así que evitó 10.
:::
### Dónde poner las próximas
Hay dinero para diez cámaras. ¿Qué forma de elegir permite medir después?
:::opciones
- De las treinta vías peores, sortear diez :: Correcto. Las otras veinte sirven de comparación y eran igual de peligrosas.
- Las diez peores :: Es razonable, y no deja con quién comparar.
- Las diez que pida cada distrito :: Elegirá quien más reclame, no quien más lo necesite.
:::
:::pista
¿Con qué se van a comparar?
:::
:::solución
La primera. Si hay que atender primero a las peores, se usan varios años de datos y no solo el último.
:::

## Cuándo no vale
- **Si la gente frena y luego acelera.** Los choques se pueden mudar unas cuadras. Hay que contar también las vías vecinas.
- **Si la multa no llega.** El efecto supone que alguien paga.
- **Países sin estudios.** En el Perú parte de las muertes son de peatones y de motos, y la mezcla de vías es otra.

## Para el informe
:::anota
"Con cámara, los choques graves bajaron 40 %. {1:En vías parecidas sin cámara bajaron 20 %}. {2:A la cámara se le atribuye una baja de 25 %}."
1 arriba | lo que habría pasado igual
2 abajo | el efecto, ya comparado
:::

## Dónde leerlo
- Wilson y otros (2010), <a href="https://www.cochrane.org/CD004607/INJ_do-speed-cameras-reduce-road-traffic-crashes-injuries-and-deaths" target="_blank" rel="noreferrer">revisión Cochrane sobre cámaras de velocidad</a>, en inglés. Se leyó el resumen.
