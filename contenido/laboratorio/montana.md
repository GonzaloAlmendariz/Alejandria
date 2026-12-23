---
orden: 1
titulo: La montaña antes de verla
capitulo: 1
fichas: [error-estandar, intervalo]
linea: "Mil muestras de cien hogares. ¿Qué tan ancho será el sitio donde caen los promedios?"
apuesta:
  p: "¿De cuántos soles es el tramo donde caen 95 de cada 100 promedios?"
  unidad: soles
  rangos:
    - [20, 1000, "Ese es más o menos el ancho de los hogares. Aquí se apilan promedios, y dentro de cada uno los altos y los bajos ya se compensaron."]
---
Vas a sortear 100 hogares de los 900 de La Ciudad y anotar su gasto promedio. Después lo repites mil veces, cada vez con otros hogares. Los promedios no salen iguales: se amontonan.

Escribe cuántos soles hay de punta a punta del tramo donde caen 95 de cada 100. Al escribirlo verás tus topes sobre la recta vacía.

## Después
El tramo mide unas cuatro veces el [[error-estandar|error estándar]], dos hacia cada lado. Con 100 hogares son 3.3 soles. Con 25 son 7.0, el doble y algo más. Con 400 son 1.3: ya entrevistaste a casi media ciudad, y queda poco al azar.

Repetir más veces no angosta nada. Mil muestras de 100 y diez mil muestras de 100 dan la misma montaña, solo que mejor dibujada. Lo que la angosta es cuánta gente hay en cada muestra.

## Se nota que lo aprendiste cuando
Cambias el tamaño de la muestra y dices el ancho nuevo antes de verlo, sin equivocarte ni en una cuarta parte.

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
