---
en: maternal mortality ratio, sisterhood method
simbolos: []
alias: [razón de muerte materna, mortalidad materna, método de las hermanas, muertes por embarazo, maternal mortality ratio, sisterhood method]
preguntas: ["¿Cómo se estima la mortalidad materna sin registros?", "¿Por qué se pregunta por las hermanas?"]
respuesta: "Son las muertes por embarazo, parto o posparto, por cada 100 000 nacidos vivos. Es rara: sin registros se pregunta por las hermanas, que son varias por persona."
formula: |
  $$M=1-(1-\n{1}{q})^{1/\n{2}{f}}$$
  1 abajo | hermanas que murieron por esa causa
  2 arriba | hijos por mujer
  lee | la razón es uno menos la probabilidad de sobrevivir a un solo nacimiento.
figura: muerte-materna
confunde:
  - [mortalidad-encuesta, "**\"Con mil hogares mido la mortalidad materna de la región.\"** Es falso: en mil hogares puede no haber ni una. La otra ficha mide todas las muertes. Esta mide una causa cien veces menos frecuente."]
---
## La idea
La mejor fuente es el registro de defunciones, revisado caso por caso. Donde falta, se piensa en una encuesta. **El problema es que una muerte materna es rara:** con 100 por cada 100 000 nacidos vivos, y un nacimiento al año cada diez hogares, harían falta 10 000 hogares para esperar **una** en el último año.

**La salida es preguntar por las hermanas.** Cada persona da noticia de varias mujeres adultas:

1. ¿Cuántas hermanas suyas, de la misma madre, llegaron a los 15 años?
1. ¿Cuántas viven?
1. ¿Cuántas murieron?
1. De ellas, ¿cuántas estando embarazadas, en el parto o en las seis semanas siguientes?

**Sale el riesgo de toda la vida,** $q$. Se convierte a riesgo por nacimiento con los hijos que tiene cada mujer. Sobrevivir a todos los embarazos es sobrevivir a uno, y a otro, y a otro.

**Dice cómo eran las cosas hace unos diez años.** Muchas de esas muertes son antiguas. No sirve para saber si el programa del año pasado funcionó.

**A las hermanas jóvenes les falta vida por delante.** Se cuentan por una parte: la de 20 años pesa menos que la de 45. Hay tablas para eso.

## Un ejemplo resuelto
Son datos inventados. Una encuesta reúne, ya ajustadas por edad, 1500 hermanas, y 6 murieron por esa causa. En la zona se tienen 2.5 hijos por mujer:

:::anota
$$q=\frac{6}{1500}=0.4\,\%\qquad 1-(\n{1}{0.996})^{1/\n{2}{2.5}}=0.00160$$
1 abajo | sobrevive a todos
2 arriba | hijos por mujer
:::
**Son 160 por cada 100 000 nacidos vivos.**

**Con seis muertes, la duda es enorme.** Un intervalo aproximado para el 6 va de 1 a 11: de 29 a 291 por cada 100 000. **No alcanza para decir que una región está mejor que otra.**

**Un caso real.** En Kayes, una zona rural de Malí, 429 de 2177 hermanas contadas así habían muerto por esa causa: 19.7 %. Con 6.9 hijos por mujer, eran unas 3130 por cada 100 000. Hablaba de 1999, ocho años antes de la encuesta.

## Problemas
### Riesgo de toda la vida
Se cuentan 2000 hermanas, ya ajustadas por edad, y 10 murieron por embarazo o parto. ¿Qué porcentaje es el riesgo de toda la vida?
:::respuesta 0.5
Correcto. Una de cada 200.
:::
:::si 5
Es la cifra por mil.
:::
:::si 200
Es una de cada 200. Falta pasarlo a porcentaje.
:::
:::pista
$10/2000$.
:::
:::solución
$$\frac{10}{2000}=0.5\,\%$$
:::
### Razón por cien mil
El riesgo de toda la vida es 1 % y se tienen 4 hijos por mujer. ¿Cuál es la razón por cada 100 000 nacidos vivos?
:::respuesta 251 2
Correcto. Con riesgos chicos es casi dividir entre los hijos.
:::
:::si 1000
Falta repartir el riesgo entre los cuatro nacimientos.
:::
:::si 4000
Multiplicaste por los hijos.
:::
:::pista
$1-0.99^{1/4}$.
:::
:::solución
$$1-0.99^{0.25}=0.00251$$
:::
### Dos rondas
Una encuesta de 2020 dio 180 por cada 100 000 y otra de 2025 dio 140, cada una con ocho muertes. Un ministro dice que bajó gracias a su programa de 2023. ¿Qué respondes?
:::opciones
- Con ocho muertes no se distingue, y además la cifra habla de años antes de 2023 :: Correcto. Son dos razones, y cada una basta.
- Que tiene razón, bajó 22 % :: Ocho muertes pueden ser tres o trece por azar.
- Que subió, porque las encuestas subestiman :: Pueden subestimar, y eso no dice en qué dirección cambió.
:::
:::pista
¿De qué años son las muertes que cuentan las hermanas?
:::
:::solución
La primera. Para el programa se miran partos atendidos, emergencias resueltas y las muertes del registro.
:::

## Cuándo no vale
- **Países con buen registro.** Se usa el registro y se revisan las muertes de mujeres en edad fértil.
- **Muertes ocultas.** Un aborto o una muerte temprana en el embarazo muchas veces no se cuenta.
- **Muertes por otra causa durante el embarazo.** Un accidente entra en la pregunta y no es una muerte materna. Por eso conviene decir "relacionadas con el embarazo".
- **Mucha migración o pocos hijos.** Hay hermanas de las que no se sabe nada, o muy pocas por persona.

## En R
```r
razon <- function(q, hijos) 1e5 * (1 - (1 - q)^(1 / hijos))
round(c(razon(6 / 1500, 2.5), razon(429 / 2177, 6.9), razon(0.01, 4)))       # 160 3131 251
m <- 6 + c(-2, 2) * sqrt(6); round(razon(m / 1500, 2.5))                       # 29 291
```

## Para el informe
:::anota
"La razón fue de {1:160 muertes relacionadas con el embarazo por cada 100 000 nacidos vivos}, {2:con seis muertes en la muestra y un intervalo aproximado de 29 a 291}. {3:Se refiere a unos diez años antes de la encuesta}."
1 arriba | la cifra y sus unidades
2 abajo | qué tan poco se sabe
3 abajo | la fecha verdadera
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3161002/" target="_blank" rel="noreferrer">Estudio con el método de las hermanas en Malí</a>, abierto, en inglés. Las preguntas, la cuenta y sus límites.
