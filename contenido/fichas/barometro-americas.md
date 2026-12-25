---
en: AmericasBarometer
simbolos: []
alias: [barómetro de las américas, lapop, latinobarómetro, encuesta de opinión regional, apoyo a la democracia, americasbarometer]
preguntas: ["¿Cómo comparo la opinión del Perú con la de otros países?", "¿Se puede creer el margen que publica una encuesta de opinión?"]
respuesta: "Es una encuesta de opinión con la misma pregunta en más de 20 países. Cada país suele pesar igual en el promedio regional, tenga la población que tenga."
formula: |
  $$\text{margen}=\n{1}{1.96}\sqrt{\n{2}{\text{deff}}\cdot\frac{\n{3}{0.25}}{n}}$$
  1 abajo | para una confianza de 95 %
  2 arriba | lo que se pierde por ir a pocos lugares
  3 arriba | el peor caso, un 50 %
  lee | el margen de una muestra simple, por la raíz del efecto de diseño.
figura: barometro-americas
confunde:
  - [ficha-tecnica, "**\"El promedio de la región es lo que opina la gente de la región.\"** Es falso si cada país pesa igual: Uruguay cuenta tanto como Brasil. La otra ficha enseña a leer una ficha técnica. Aquí se usa para comparar países."]
---
## La idea
El Barómetro de las Américas hace las mismas preguntas en la región cada dos o tres años. En 2023 fueron 26 países y 41 524 entrevistas. En el Perú, 1535 personas de 18 años a más, en persona, entre el 15 de marzo y el 28 de abril.

**El margen publicado.** La presentación del Perú dice ±2.5 puntos. Es lo que da una muestra simple de 1535:
$$1.96\sqrt{\frac{0.25}{1535}}=0.025$$
Pero la muestra fue por etapas, con varias personas en cada punto. **El margen real es mayor,** y para saberlo hace falta el [[deff|efecto de diseño]] de cada pregunta. Pasa con muchas encuestas de opinión.

**El promedio de la región.** Los informes ajustan los pesos para que cada país cuente igual. Responde a "¿cómo es un país típico?". No responde a "¿qué piensa la gente de la región?", porque Brasil tiene muchas veces la población de Uruguay. Las dos preguntas valen, y hay que decir cuál se contesta.

**Comparar años.** El Barómetro repite preguntas desde hace años, y eso es lo más valioso. Antes de comparar se mira si cambió el modo: en 2023, Haití y Nicaragua se hicieron por teléfono.

## Un ejemplo resuelto
Son datos inventados. En un país de 200 millones, el 60 % apoya algo. En otro de 10 millones, el 40 %.
:::anota
$$\frac{60+40}2=\n{1}{50\,\%}\qquad\frac{200\cdot60+10\cdot40}{210}=\n{2}{59\,\%}$$
1 abajo | cada país vale uno
2 abajo | cada persona vale una
:::

**El margen con diseño.** Con 1535 entrevistas y un efecto de diseño de 1.5, el margen pasa de 2.5 a $2.5\cdot\sqrt{1.5}=3.1$ puntos.

## Problemas
### Margen con efecto de diseño
Una encuesta de opinión tiene 1500 entrevistas y un efecto de diseño de 2. ¿Cuál es el margen, en puntos, para un porcentaje cercano a 50 %?
:::respuesta 3.58 0.03 puntos
Correcto. Sin el diseño se habría publicado 2.5.
:::
:::si 2.53
Ese es el de una muestra simple.
:::
:::si 5.06
Multiplicaste por 2. Va la raíz de 2.
:::
:::pista
$98\sqrt{2/1500}$, en puntos.
:::
:::solución
$$1.96\cdot50\sqrt{\frac2{1500}}=3.58$$
:::
### Promedio por personas
En un país de 50 millones, el 30 % confía en su congreso. En otro de 10 millones, el 60 %. ¿Qué porcentaje de la gente de los dos países confía?
:::respuesta 35
Correcto.
:::
:::si 45
Ese es el promedio de los dos países, sin contar cuánta gente tienen.
:::
:::si 55
Cruzaste los pesos: el país grande es el de 30 %.
:::
:::pista
$(50\cdot30+10\cdot60)/60$.
:::
:::solución
$$\frac{1500+600}{60}=35\,\%$$
:::
### Resultado para la selva
De las 1535 entrevistas del Perú, unas 200 son de la selva. Un cliente pide su resultado por departamento de la selva. ¿Qué se responde?
:::opciones
- Que no alcanza ni la muestra ni los puntos visitados :: Correcto. Serían unas 40 entrevistas por departamento, en dos o tres lugares.
- Que sí, con un margen más grande :: Con dos o tres lugares, ni el margen se puede calcular bien.
- Que se use el resultado del país :: Puede ser muy distinto.
:::
:::pista
¿En cuántos lugares se entrevistó?
:::
:::solución
La primera. Para la selva entera se puede dar un dato con cuidado, si el diseño la tiene como estrato.
:::

## Cuándo no vale
- **Para diferencias de 2 o 3 puntos entre países.** Caben dentro del error.
- **Para departamentos o distritos.** La muestra es nacional.
- **Si la pregunta se tradujo distinto.** Se compara el cuestionario de cada país: [[invarianza|comparación entre grupos]].
- **Si un año cayó en plena crisis.** En el Perú, el campo de 2023 vino justo después de las protestas del verano.

## En R
```r
margen <- function(n, deff = 1) 1.96 * 50 * sqrt(deff / n)
round(c(margen(1535), margen(1535, 1.5), margen(1500, 2)), 2)       # 2.50 3.06 3.58
c(paises = mean(c(60, 40)), personas = round(weighted.mean(c(60, 40), c(200, 10)), 1))      # 50 59
```

## Para el informe
:::anota
"Fuente: {1:Barómetro de las Américas 2023, LAPOP}. {2:El promedio regional da el mismo peso a cada país}. {3:El margen de 2.5 puntos es el de una muestra simple; el real es algo mayor}."
1 arriba | estudio y año
2 abajo | qué promedio es
3 abajo | sin exagerar la precisión
:::

## Dónde leerlo
- <a href="https://iep.org.pe/wp-content/uploads/2024/04/AB-2023-Peru.-Presentacion-23-de-abril-de-2024.pdf" target="_blank" rel="noreferrer">IEP, presentación del Barómetro 2023 en el Perú</a>, abierta. La ficha técnica.
- <a href="https://www.vanderbilt.edu/lapop/ab2023/AB2023-Pulso-de-la-democracia-final-20240219.pdf" target="_blank" rel="noreferrer">LAPOP, Pulso de la democracia 2023</a>, abierto. Cómo se pesan los países. Se leyó la mayor parte, no el anexo del método.
