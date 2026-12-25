---
en: camera trap survey, relative abundance index
simbolos: []
alias: [cámara trampa, fototrampeo, tasa de captura fotográfica, índice de abundancia relativa, monitoreo de fauna, días-cámara, camera trap, trapping rate]
preguntas: ["¿Qué dicen las fotos de una cámara sobre cuántos animales hay?", "¿Cuántas cámaras pongo y por cuánto tiempo?"]
respuesta: "Es contar visitas de animales con cámaras que se activan solas. La cifra son visitas por cada 100 días de cámara, y depende de cuántos hay y de cuánto caminan."
formula: |
  $$T=100\,\frac{\n{1}{f}}{\n{2}{d}}$$
  1 arriba | visitas, sin repetir la misma
  2 abajo | días que funcionó cada cámara, sumados
  lee | la tasa es cien por las visitas, entre los días de cámara.
figura: camaras-trampa
confunde:
  - [conteo-recorrido, "**\"Hay el doble de fotos de zorro que de venado: hay el doble de zorros.\"** Es falso. El zorro camina más y pasa por más cámaras. En la otra ficha se mide la distancia y se llega a cuántos hay. Aquí se compara a una especie consigo misma."]
---
## La idea
Una cámara atada a un árbol toma una foto cuando algo pasa. Trabaja de noche, durante semanas, y no espanta a casi nadie. **Lo difícil es contar bien después.**

**Primero, qué es una visita.** Un venado que pasta frente a la cámara puede dejar 40 fotos. Antes de empezar se fija una regla: aquí, las fotos de la misma especie en la misma cámara a menos de 30 minutos cuentan como una visita.

**Después, el esfuerzo.** Se suman los días que cada cámara **funcionó**. A una se le acaba la batería, a otra se la llevan. Contar los días planeados hace ver menos animales.

**La tasa compara a una especie consigo misma:** este año contra el anterior, dentro del parque contra afuera. Entre especies distintas engaña, porque una visita depende de cuántos animales hay, de cuánto caminan y de si la cámara los detecta. Un ratón cruza sin activarla.

**El lugar decide mucho.** En un sendero salen más felinos. Un sitio elegido "porque ahí pasan" sirve para saber qué especies hay, y no para estimar cuánto. Los sitios se sortean, y dentro de cada uno se acomoda la cámara.

## Un ejemplo resuelto
Son datos inventados. Doce cámaras debían funcionar 30 días. Una falló a los 10. Hubo 17 visitas de venado:
:::anota
$$100\cdot\frac{\n{1}{17}}{\n{2}{11\cdot30+10}}=5$$
1 arriba | visitas con la regla de 30 minutos
2 abajo | 340 días de cámara, y no 360
:::
Son 5 visitas por cada 100 días de cámara.

**Cinco no son venados.** Pueden ser cinco animales o el mismo cinco veces.

**El margen sale de las cámaras,** y no de las fotos. Si una sola cámara junta 12 de las 17 visitas, la tasa depende de ese árbol.

**Cuántas y cuánto.** Una síntesis canadiense, que cita una guía de WWF, sugiere unos 30 días por sitio. Para la tasa pide 20 sitios como mínimo, y mejor más de 50.

## Problemas
### Tasa con cámaras que fallaron
Se ponen 20 cámaras por 30 días. Dos dejan de funcionar a los 10 días. Hay 28 visitas de zorro. ¿Cuántas visitas hubo por cada 100 días de cámara?
:::respuesta 5 0.05
Correcto. Fueron 560 días.
:::
:::si 4.67
Usaste 600 días, los planeados. Dos cámaras funcionaron solo 10.
:::
:::si 140
Dividiste entre las cámaras. Falta el tiempo.
:::
:::pista
$18\cdot30+2\cdot10=560$.
:::
:::solución
$$100\cdot\frac{28}{560}=5$$
:::
### Probabilidad de verlo
Un oso pasa frente a una cámara con probabilidad 4 % cada día. La cámara está 25 días. ¿Con qué probabilidad, en porcentaje, lo fotografía al menos una vez?
:::respuesta 64 0.2
Correcto. Una de cada tres veces el oso está y no sale.
:::
:::si 100
Multiplicaste 4 por 25. Los días en que pasa dos veces no cuentan doble.
:::
:::si 36
Esa es la de no fotografiarlo.
:::
:::pista
$1-0.96^{25}$.
:::
:::solución
$$1-0.36=64\,\%$$
:::
### Fotos dentro y fuera de una reserva
Dentro de la reserva se pusieron cámaras en senderos y afuera, en puntos sorteados. Adentro hay tres veces más visitas de puma. ¿Se concluye que la reserva funciona?
:::opciones
- No, porque los pumas usan los senderos, y la diferencia puede ser del lugar de la cámara :: Correcto. Se compara con cámaras puestas de la misma manera en los dos lados.
- Sí, tres veces es mucho :: El tamaño de la diferencia no dice de dónde viene.
- Sí, si las cámaras son del mismo modelo :: Ayuda, y no arregla que unas estén en senderos.
:::
:::pista
¿Qué más cambia entre adentro y afuera, aparte de la reserva?
:::
:::solución
La primera. Y aun con cámaras iguales, la reserva pudo crearse donde ya había más pumas.
:::

## Cuándo no vale
- **Cuántos animales hay.** Para eso hacen falta animales que se reconozcan, como un jaguar por sus manchas, y [[captura|captura y recaptura]].
- **Decir que una especie no está.** Puede no haber pasado. Se calcula la [[deteccion-visitas|probabilidad de verla]].
- **Cambio de cámara.** Un modelo más sensible da más fotos.
- **Zonas con gente.** Las cámaras también fotografían personas. Antes se avisa a la comunidad y se decide qué se hace con esas fotos.

## En R
```r
dias <- c(rep(30, 11), 10)
c(dias = sum(dias), tasa = 100 * 17 / sum(dias))     # 340 5
round(100 * (1 - (1 - 0.04)^c(25, 50, 100)))         # 64 87 98
```

## Para el informe
:::anota
"Hubo {1:5 visitas de venado por cada 100 días de cámara}. {2:Son 12 sitios sorteados y 340 días}. {3:Las fotos a menos de 30 minutos cuentan como una}. {4:La tasa no es el número de venados}."
1 arriba | la tasa
2 abajo | el esfuerzo real
3 abajo | la regla de la visita
4 abajo | lo que no se puede decir
:::

## Dónde leerlo
- <a href="https://wildcams.ca/site/assets/files/1390/wildcam_network_camera_trapping_best_practices_literature_synthesis.pdf" target="_blank" rel="noreferrer">WildCAM, síntesis de buenas prácticas</a>, abierta, en inglés. Dónde poner las cámaras, cuántas y por cuánto tiempo.
- <a href="https://sergiomassaro.com/wp-content/uploads/2020/09/CameraTraps-WWF-guidelines.pdf" target="_blank" rel="noreferrer">WWF, guía de cámaras trampa</a>, abierta, en inglés. Qué pregunta pide qué diseño. Se leyó solo la primera mitad.
