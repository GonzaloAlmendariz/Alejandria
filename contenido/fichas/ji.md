---
en: chi-squared test
simbolos: ["χ²", "X²"]
alias: [ji cuadrado, chi cuadrada, chi2, chi cuadrado, prueba de independencia, tabla cruzada, tabla de contingencia, chi-square, "chisq.test", asociación entre categorías]
preguntas: ["¿Dos preguntas de mi encuesta están relacionadas?", "¿Cómo pruebo un cruce de categorías?"]
respuesta: "Compara lo que contaste con lo que esperarías si las dos preguntas no tuvieran relación, y junta todas las distancias en un número."
formula: |
  $$\chi^2=\n{1}{\sum}\frac{{\n{2}{(O-E)^2}}}E$$
  1 abajo | suma todas las casillas
  2 arriba | lo que contaste menos lo que esperabas, al cuadrado
  lee | en cada casilla, eleva al cuadrado lo contado menos lo esperado y divide entre lo esperado. Después suma todo.
figura: ji
calculadora: ji
confunde:
  - [independencia, "**\"Un chi cuadrado grande indica una relación fuerte.\"** Es falso. También crece con la cantidad de casos: con el doble de gente y los mismos porcentajes, se duplica. La independencia es la hipótesis. Chi cuadrado mide qué tan lejos quedaron los datos."]
  - [rao-scott, "En una encuesta por manzanas o con pesos, el chi cuadrado común da demasiadas falsas alarmas."]
---
## La idea
Preguntaste a 200 mujeres y 200 hombres si apoyan una obra: 120 y 100 dicen que sí. ¿Hay relación con el sexo?

**Lo esperado.** En total dijo que sí el 55 %. Si el sexo no importara, cada grupo tendría 110 síes:
:::anota
$$\n{1}{0.55}\cdot\n{2}{200}=110$$
1 arriba | la parte de todos que dice sí
2 abajo | las mujeres, y también los hombres
:::
Es la regla de [[independencia|independencia]]: total de la fila por total de la columna, entre el total.

**La distancia.** Para cada casilla, resta, eleva al cuadrado y divide entre lo esperado. Se divide porque 10 personas de más pesan mucho donde esperabas 20 y casi nada donde esperabas 2000.

**El corte.** Si no hay relación, la suma sigue de cerca una curva conocida, la $\chi^2$, con (filas − 1) × (columnas − 1) grados de libertad. En una tabla de 2 por 2 hay uno solo: con los totales fijos, una casilla decide las demás. El corte al 5 % es $1.96^2=3.84$, porque en ese caso $\chi^2$ es exactamente el cuadrado del $z$ que compara los dos porcentajes, si usas la proporción conjunta en el error estándar.

## Un ejemplo resuelto
Con esos datos, las cuatro casillas se alejan 10 de lo esperado:
:::anota
$$\chi^2=\frac{{\n{1}{10^2}}}{\n{2}{110}}+\frac{10^2}{90}+\frac{10^2}{110}+\frac{10^2}{\n{3}{90}}=4.04$$
1 arriba | contaste 120 y esperabas 110
2 abajo | los síes que esperabas
3 abajo | los noes que esperabas
:::
El valor p es 0.044. Por el otro camino, $z=0.10/\sqrt{0.55\cdot0.45\,(2/200)}=2.01$, y $2.01^2=4.04$.

:::repite
- Personas en cada grupo | 200 | 100 | 150 | 300
- Dicen que sí en el grupo A | 120 | 60 | 90 | 160
- Dicen que sí en el grupo B | 100 | 40 | 70 | 120
- Los que esperabas en cada grupo :: el promedio de los dos | 110 | 50 | 80 | [140]
- Distancia :: los del grupo A menos los que esperabas | 10 | 10 | [10] | [20]
- Chi cuadrado :: la distancia al cuadrado entre lo esperado, sumada en las cuatro casillas | 4.04 | [8.00] | [5.36] | [10.71]
si Distancia | 20 | 20 | 20 | 40 | Esa es la distancia entre los dos grupos. Va la distancia hasta lo que esperabas.
si Chi cuadrado | 1.82 | 4.00 | 2.50 | 5.71 | Sumaste solo las casillas del sí. Faltan las dos del no.
:::

## Problemas
### Frecuencia esperada
De 300 encuestados, 120 son jóvenes y 90 usan el servicio. Si no hubiera relación, ¿cuántos jóvenes lo usarían?
:::respuesta 36
Correcto: 120 × 90/300.
:::
:::si 45 sin-pesos
Repartiste los 90 por mitades. Los jóvenes son el 40 %, no el 50.
:::
:::pista
¿Qué parte del total usa el servicio?
:::
:::solución
:::anota
$$\n{1}{0.30}\cdot\n{2}{120}=36$$
1 arriba | la parte de todos que lo usa
2 abajo | jóvenes
:::
:::
### Chi cuadrado con el doble de entrevistas
Repites la encuesta con el doble de gente y obtienes exactamente los mismos porcentajes. ¿Qué pasa con $\chi^2$?
:::opciones
- Se duplica :: Correcto. Cada distancia se duplica y al cuadrado da 4. Lo esperado también se duplica, y $4/2=2$.
- Queda igual, porque la relación es la misma :: La relación es la misma, pero hay más evidencia. $\chi^2$ mide evidencia, no fuerza.
- Se multiplica por 4 :: Falta dividir entre lo esperado, que también creció.
:::
:::pista
Mira qué le pasa a $(O-E)^2$ y qué le pasa a $E$.
:::
:::solución
Se duplica. Por eso, junto al $\chi^2$, reporta siempre los porcentajes.
:::
### Grados de libertad
Cruzas una pregunta de 4 respuestas con 3 regiones. ¿Cuántos grados de libertad tiene la prueba?
:::respuesta 6
Correcto: 3 × 2.
:::
:::si 12
Ese es el número de casillas. Los totales ya fijan varias.
:::
:::pista
(filas − 1) × (columnas − 1).
:::
:::solución
:::anota
$$(\n{1}{4-1})(\n{2}{3-1})=6$$
1 arriba | respuestas menos una
2 abajo | regiones menos una
:::
:::

## Cuándo no vale
- **Con casillas donde esperas menos de 5,** la aproximación no es buena. Junta categorías o baraja las etiquetas.
- **En una encuesta por manzanas o con pesos,** el estadístico sale demasiado grande. Se corrige con [[rao-scott|Rao-Scott]].
- **No dice cuál casilla es distinta** ni qué tan fuerte es la relación. Con una tabla grande ayuda un [[correspondencias|mapa de correspondencias]].
- **Para saber qué casilla se diferencia** están los [[residuos-ajustados]]. Para la fuerza de la relación, [[v-cramer]]. Si los grupos tienen orden, [[tendencia-proporcion]].

## En R
```r
t <- matrix(c(120, 100, 80, 100), 2)
chisq.test(t, correct = FALSE)     # X-squared = 4.04, p = 0.044
```

## Para el informe
"Apoya la obra el 60 % de las mujeres y el 50 % de los hombres (χ² = 4.04, 1 gl, p = 0.044)."

## Dónde leerlo
@lohr(10.1) repasa la prueba con muestras sorteadas y @lohr(10.2) muestra qué cambia en una encuesta compleja.
