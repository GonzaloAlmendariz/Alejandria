---
en: geographic regression discontinuity, spatial autocorrelation
simbolos: []
alias: [mita, melissa dell, discontinuidad geográfica, frontera, geographic discontinuity, correlación espacial, autocorrelación espacial, conley, efectos persistentes, historia económica, potosí, huancavelica]
preguntas: ["¿Se puede usar una frontera como corte?", "¿Qué encontró Dell sobre la mita?"]
respuesta: "Una frontera antigua sirve de corte: compara pueblos a cada lado. Como los pueblos vecinos se parecen, el error es mayor."
figura: mita
confunde:
  - [agrupados, "**\"Cien pueblos junto a la frontera son cien datos independientes.\"** Es falso. Los pueblos vecinos se parecen, y el error es mayor que el de la fórmula común. En la otra ficha se sabe quién pertenece a cada grupo. Entre pueblos cercanos no hay un límite claro."]
  - [rd, "Allá la distancia al corte es un puntaje. Aquí es un mapa, con dos dimensiones y vecinos parecidos."]
---
## La idea
Entre 1573 y 1812, ciertas comunidades del sur andino tuvieron que mandar a parte de sus hombres a las minas de Potosí y Huancavelica. Otras, al otro lado de una línea, no. Melissa Dell (2010) comparó hoy a los hogares cerca de esa línea.

**Discontinuidad geográfica.** A pocos kilómetros, el clima, la altura y la lengua casi no cambian. La obligación, sí. Encontró dentro un consumo cerca de 25 % menor y más desnutrición crónica en niños, unos 6 puntos.

**Supuestos.** Hay que suponer que la línea no separaba lugares que ya eran distintos, y que la gente no se cambió de lado. Dell lo revisa con altura, pendiente e impuestos de la época.

**Discusión.** Los pueblos cercanos se parecen por muchas razones distintas de la mita. Cuando las observaciones vecinas se parecen, aportan menos información, igual que los alumnos de un aula. Conley y Kelly rehicieron 30 estudios de este tipo tomando eso en cuenta. En el de la mita, el valor p pasa de 0.001 a entre 0.06 y 0.19, según en cuántos grupos se divida el mapa. Un trabajo posterior, aún sin publicar cuando se leyó, encuentra efectos mayores.

Al citarlo conviene decir que la evidencia todavía se discute.

## Un ejemplo resuelto
Tienes 200 pueblos, 100 a cada lado, y una diferencia de 0.30 desviaciones en consumo.

**Como si fueran independientes,** el error es:
:::anota
$$\sqrt{\frac{\n{1}{2}}{\n{2}{100}}}=0.141$$
1 arriba | dos lados de la línea
2 abajo | pueblos en cada lado
:::

El cociente es 2.1, con p de 0.03.

**Si cada 10 pueblos vecinos se parecen** con correlación de 0.3, el error crece:
:::anota
$$\n{1}{\sqrt{\tfrac2{100}}}\cdot\sqrt{1+\n{2}{9}\cdot\n{3}{0.3}}=0.272$$
1 arriba | el de antes
2 abajo | los otros nueve de su grupo
3 arriba | cuánto se parecen
:::

El cociente baja a 1.1.

La diferencia de 0.30 no cambió. Los 200 pueblos equivalen a menos:
:::anota
$$\frac{\n{1}{200}}{\n{2}{3.7}}=54$$
1 arriba | los que encuestaste
2 abajo | $1+9\cdot0.3$, por ser vecinos
:::

## Problemas
### Error con correlación de 0.1
En el mismo caso, la correlación entre vecinos es 0.1. ¿Cuánto vale el error estándar?
:::respuesta 0.195 0.003
Correcto. El cociente queda en 1.5.
:::
:::si 0.141 vecinos
Ese es sin tomar en cuenta a los vecinos.
:::
:::pista
El factor de la varianza es $1+9\cdot0.1$.
:::
:::solución
:::anota
$$\sqrt{\tfrac2{100}}\cdot\sqrt{1+\n{1}{9}\cdot\n{2}{0.1}}=0.195$$
1 arriba | los otros nueve del grupo
2 abajo | se parecen menos que antes
:::
:::
### Límite entre dos regiones
Quieres comparar escuelas a los dos lados del límite entre dos regiones. ¿Qué objeción es más seria?
:::opciones
- En ese límite cambian muchas políticas a la vez :: Correcto. El salto sería la suma de todas.
- Hay pocas escuelas cerca del límite :: Es un problema de precisión, que se puede resolver con más ancho.
- Las regiones tienen tamaños distintos :: No afecta a quienes están cerca del límite.
:::
:::pista
¿Qué más cambia en ese límite?
:::
:::solución
La primera.
:::
### Error con pueblos vecinos
Un estudio compara pueblos a los dos lados de una frontera. Si fueran independientes, el error estándar sería 0.6. Los pueblos forman grupos de 5 vecinos con correlación de 0.2. ¿Cuánto vale el error estándar?
:::respuesta 0.805 0.005
Correcto. Es un tercio mayor.
:::
:::si 0.6
Falta el parecido entre los pueblos vecinos.
:::
:::si 1.08 sin-raiz
El efecto de diseño multiplica la varianza. El error estándar se multiplica por su raíz.
:::
:::pista
El efecto de diseño es $1+(5-1)\cdot0.2$.
:::
:::solución
El efecto de diseño es 1.8 y $0.6\sqrt{1.8}=0.805$.
:::

## Cuándo no vale
- **La distancia sola no basta.** Dos pueblos a 5 km de la línea pueden estar a 300 km entre sí. Se comparan los que están frente a frente.
- **La persistencia no explica el mecanismo.** Que haya una diferencia hoy no dice por qué camino llegó.
- **Un mapa con patrón suave** cruza cualquier línea que dibujes con alguna diferencia. Prueba con líneas falsas.

## En R
```r
library(fixest)                                     # errores que decaen con la distancia
feols(consumo ~ mita + altura + pendiente, data = base,
      vcov = conley(50, distance = "spherical"))

0.141 * sqrt(1 + 9 * c(0.1, 0.3))                   # 0.19 0.27
```

## Para el informe
:::anota
"Se comparó a comunidades {1:a menos de 50 km} de la frontera. Los errores estándar toman en cuenta la correlación entre comunidades cercanas, y se muestran {2:con tres distancias}."
1 arriba | la ventana, medida en el mapa
2 abajo | nadie sabe hasta dónde llega el parecido
:::

## Dónde leerlo
- Dell (2010), <a href="https://econometricsociety.org/publications/econometrica/2010/11/01/persistent-effects-perus-mining" target="_blank" rel="noreferrer">The Persistent Effects of Peru's Mining Mita</a>.
- Conley y Kelly, <a href="https://www.ucd.ie/economics/t4media/WP2024_17.pdf" target="_blank" rel="noreferrer">sobre los errores estándar de los estudios de persistencia</a>. Los dos en inglés.
