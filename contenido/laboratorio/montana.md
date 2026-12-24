---
orden: 2
titulo: La montaña de promedios
capitulo: 1
fichas: [error-estandar, intervalo]
linea: "Mil muestras de cien hogares y el ancho del tramo donde caen sus promedios."
apuesta:
  p: "¿De cuántos soles es el tramo donde caen 95 de cada 100 promedios?"
  unidad: soles
  rangos:
    - [20, 1000, "Ese es aproximadamente el ancho de los hogares. Aquí se cuentan promedios, y dentro de cada uno los valores altos y bajos ya se compensaron."]
    - [12.5, 14, "Coincide con multiplicar por cuatro el ancho de 100 hogares. Con cuatro veces menos hogares, el ancho se duplica.", n=25]
segunda:
  - [[0, null], "Ahora cada muestra tiene 25 hogares en lugar de 100."]
---
Se sortean 100 hogares de los 900 de La Ciudad y se anota su gasto promedio. Se repite mil veces, cada vez con otros hogares. Los promedios varían de una muestra a otra y se acumulan alrededor de un valor.

Escribe cuántos soles mide el tramo donde caen 95 de cada 100. También puedes dibujar la montaña que esperas, y el ancho sale del dibujo.

## Después
El tramo mide unas cuatro veces el [[error-estandar|error estándar]], dos hacia cada lado. Con 100 hogares son 3.3 soles. Con 25 son 7.0, algo más del doble. Con 400 son 1.3, porque ya se entrevistó a casi media ciudad.

Repetir más veces no reduce el ancho. Mil muestras de 100 y diez mil muestras de 100 dan la misma montaña, con un contorno más definido. El ancho depende de cuántos hogares hay en cada muestra.

## Señal de aprendizaje
Al cambiar el tamaño de la muestra, anticipas el ancho nuevo con un error menor que una cuarta parte.

## Gemelo
### Otra población
La población es enorme y la desviación estándar es 12. Tomas muestras de 36 personas. ¿A qué distancia del promedio real, como máximo, caen 95 de cada 100 promedios?
:::respuesta 3.92 0.1
Sí: el error estándar es 2, y 1.96 errores son 3.9. Con 144 personas habría sido la mitad.
:::
:::si 2
Ese es el error estándar. Falta multiplicarlo por 1.96.
:::
:::si 23.52
Ese es el tramo de las personas. Divide la desviación entre la raíz de 36.
:::
:::si 7.84
Ese es el ancho completo. Se pide la distancia hacia un lado.
:::
:::pista
Primero el error estándar: 12 entre la raíz de 36.
:::
:::solución
$12/\sqrt{36}=2$, y $1.96\times2=3.92$.
:::
