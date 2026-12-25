---
en: composite sampling
simbolos: []
alias: [muestra compuesta, mezclar muestras de suelo, submuestras, incrementos, composite sample, muestra integrada, dilución]
preguntas: ["¿Mezclo las muestras de suelo antes de mandarlas al laboratorio?", "¿Qué pierdo si mezclo?"]
respuesta: "Se juntan pedazos de varios sitios y se analiza la mezcla. Da el promedio con pocos análisis, y esconde si un solo sitio está mal."
formula: |
  $$V(\bar y)=\frac{\n{1}{\sigma_t^2}}{c\,k}+\frac{\n{2}{\sigma_a^2}}{c}$$
  1 arriba | lo que varía de un sitio a otro
  2 arriba | lo que varía el laboratorio
  lee | con c mezclas de k sitios, el terreno se divide entre todos los sitios y el laboratorio, entre las mezclas.
figura: muestras-compuestas
confunde:
  - [pruebas-grupo, "**\"La mezcla pasó la norma, así que todos los sitios están bien.\"** Es falso: tres sitios limpios diluyen a uno sucio. En la otra ficha se mezcla para una prueba de sí o no. Aquí se mide una cantidad, y la mezcla da su promedio."]
---
## La idea
Un análisis de metales cuesta cientos de soles. Tomar una cucharada de tierra cuesta casi nada. **Conviene tomar muchas cucharadas y analizar pocas mezclas.**

**Lo que se gana.** El suelo cambia mucho de un metro a otro. Una mezcla de diez sitios ya trae ese promedio hecho.

**Lo que no baja.** El error del laboratorio solo se reduce con más análisis. Por eso se mandan varias mezclas, y no una sola.

**Lo que se pierde:**
- **Dónde está el problema.** Hay que volver a los sitios de la mezcla que salió alta. Por eso se guarda un poco de cada uno.
- **Cuánto varía el terreno.** De las mezclas sale la variación entre mezclas.
- **Lo que se evapora.** Los solventes y combustibles se van al mezclar. Esos se analizan aparte.

**Comparar con la norma tiene truco.** Si la mezcla es de cuatro sitios y la norma es 100, basta con que uno tenga 100 y los otros nada para que la mezcla dé 25. La guía de Nueva Gales del Sur, en Australia, divide la norma entre el número de sitios, y no deja mezclar más de cuatro.

## Un ejemplo resuelto
Son datos inventados. De un sitio a otro la desviación estándar es 30. La del laboratorio, 10. Cada análisis cuesta 200 soles y cada toma, 10.

| Plan | Error estándar | Costo |
|:--|--:|--:|
| 4 sitios, 4 análisis | 15.8 | 840 |
| 4 mezclas de 10 sitios | 6.9 | 1200 |
| 40 sitios, 40 análisis | 5.0 | 8400 |

:::anota
$$\sqrt{\frac{\n{1}{900}}{40}+\frac{\n{2}{100}}{4}}=6.9$$
1 arriba | 40 sitios en total
2 arriba | solo 4 análisis
:::
**Con 360 soles más, el error baja a menos de la mitad.** El plan caro mejora poco y cuesta siete veces más.

## Problemas
### Error de dos mezclas
Se mandan 2 mezclas de 5 sitios cada una. La varianza entre sitios es 400 y la del laboratorio, 36. ¿Cuál es el error estándar del promedio?
:::respuesta 7.62 0.05
Correcto.
:::
:::si 6.32
Falta el error del laboratorio.
:::
:::si 14.8
Trataste cada mezcla como un solo sitio. Son 10 sitios en total.
:::
:::pista
$400/10+36/2$.
:::
:::solución
$$\sqrt{40+18}=7.62$$
:::
### Un sitio sucio
Una mezcla junta cuatro sitios por igual. Tres tienen 20 de plomo y uno, 240. ¿Cuánto marca la mezcla?
:::respuesta 75
Correcto. Con una norma de 100, la mezcla la cumple y un sitio la pasa por más del doble.
:::
:::si 130
Promediaste 20 y 240 como si fueran dos sitios. Son cuatro.
:::
:::si 240
Ese es el sitio sucio, antes de diluirse.
:::
:::pista
$(3\cdot20+240)/4$.
:::
:::solución
$$\frac{60+240}4=75$$
:::
### Terreno para un colegio
Se quiere saber si algún punto de un terreno es peligroso para los niños. ¿Conviene mezclar?
:::opciones
- No, o se compara con la norma dividida entre los sitios de cada mezcla :: Correcto. La pregunta es por el peor sitio y la mezcla da el promedio.
- Sí, porque cuesta menos :: Cuesta menos y puede esconder justo lo que se busca.
- Sí, si se mezclan muchos sitios :: Cuantos más se mezclan, más se diluye el que está mal.
:::
:::pista
¿Se pregunta por el promedio o por el peor?
:::
:::solución
La primera. Para buscar un foco se planea la [[foco-malla|distancia entre puntos]].
:::

## Cuándo no vale
- **Interesa el peor sitio.** La mezcla lo esconde.
- **Lo que se mide se evapora o cambia al mezclar.** Solventes, combustibles, acidez.
- **La mezcla quedó mal hecha.** Con arcilla no se logra una mezcla pareja, y el laboratorio toma solo un poco.
- **Se juntan suelos distintos.** Se mezcla lo parecido: la misma capa y el mismo uso.

## En R
```r
ee <- function(sitios, analisis, t = 900, a = 100) sqrt(t / sitios + a / analisis)
round(c(ee(4, 4), ee(40, 4), ee(40, 40)), 1)                   # 15.8 6.9 5.0
round(sqrt(400 / 10 + 36 / 2), 2); mean(c(20, 20, 20, 240))    # 7.62 75
```

## Para el informe
:::anota
"Se analizaron {1:cuatro mezclas de diez sitios}. {2:El promedio de plomo es 45, con un error estándar de 7}. {3:El método no permite descartar puntos aislados con valores altos}."
1 arriba | análisis y sitios
2 abajo | el promedio
3 abajo | lo que se esconde
:::

## Dónde leerlo
- <a href="https://archive.epa.gov/nheerl/arm/web/pdf/epaqag5s.pdf" target="_blank" rel="noreferrer">EPA, elección de un diseño de muestra ambiental</a>, abierto. Cuándo conviene mezclar. Se leyó en parte: no el capítulo con sus fórmulas.
- <a href="https://epa.nsw.gov.au/sites/default/files/22p3915-sampling-design-guidelines-part1.pdf" target="_blank" rel="noreferrer">Nueva Gales del Sur, guía de muestreo de suelos</a>, abierta. La norma dividida y qué no se mezcla.
