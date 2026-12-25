---
en: carry-over effect
simbolos: []
alias: [arrastre estadístico, efecto arrastre, carry-over, carry over effect, crecimiento heredado, promedio anual contra fin de año]
preguntas: ["Cada trimestre crecimos y el año salió negativo. ¿Es un error?", "¿Cuánto creceremos si nos quedamos como estamos?"]
respuesta: "El crecimiento de un año compara promedios. Si el año anterior terminó alto, el siguiente ya empieza con ventaja, aunque no crezca nada."
figura: arrastre
confunde:
  - [variaciones, "Allí se distinguen las formas de comparar un mes. Aquí se ve cuánto del año siguiente ya está decidido."]
  - [promedio-enganoso, "Otra cuenta en la que el promedio dice algo distinto de lo que se espera."]
---
## La idea
El crecimiento anual compara **el promedio de los cuatro trimestres** de un año con el promedio del anterior. Por eso depende de dos cosas: cómo terminó el año pasado y qué pasa en este.

**El arrastre** es lo que crecería el año si todos los trimestres se quedaran como el último:
:::anota
$$\frac{\n{1}{\text{último trimestre}}}{\n{2}{\text{promedio del año}}}-1$$
1 arriba | donde se empieza
2 abajo | con lo que se compara
:::

**Es una herencia, no un logro ni una culpa de este año.** Un gobierno o una gerente nueva puede recibir un arrastre de tres puntos, o de menos cinco.

**Sirve para revisar pronósticos.** Si el arrastre es 0.5 % y alguien anuncia 6 %, se puede calcular cuánto habría que crecer cada trimestre.

## Un ejemplo resuelto
Las ventas trimestrales de una empresa inventada: 100, 102, 104 y 106. El promedio es 103.
:::anota
$$\frac{\n{1}{106}}{103}-1=2.9\,\%$$
1 arriba | el último trimestre
:::

**Si no vende ni un sol más que ahora, el año siguiente dirá que creció 2.9 %.** Si crece 2 por trimestre como venía, dirá 7.8 %. Los 4.9 puntos de diferencia son de este año, y el resto viene del anterior.

## Problemas
### Arrastre del año
El promedio del año fue 200 y el último trimestre, 206. ¿De cuánto es el arrastre?
:::respuesta 3 0.01 %
Correcto.
:::
:::si 2.91
La división va al revés: se compara con el promedio.
:::
:::pista
$206/200-1$.
:::
:::solución
$3$ %. Es el piso si la actividad se mantiene.
:::
### Año negativo con trimestres en alza
El promedio del año pasado fue 100 y cerró en 95, después de una crisis. Este año los trimestres fueron 96, 97, 98 y 99. ¿Cuánto fue el crecimiento anual?
:::respuesta -2.5 0.01 %
Correcto. Creció en cada trimestre y el año sale negativo.
:::
:::si 4.21
Eso compara el último trimestre con el del año anterior. El anual usa promedios.
:::
:::pista
El promedio de este año es 97.5.
:::
:::solución
$97.5/100-1=-2.5$ %. El arrastre era de $-5$ %, y el año recuperó la mitad. Las dos frases son ciertas y conviene decir las dos.
:::
### Lectura de un anuncio
El arrastre para este año es de 4 % y la autoridad anuncia que se crecerá 3 %. ¿Qué está diciendo, sin decirlo?
:::opciones
- Que espera que la actividad baje durante el año :: Correcto. Si se quedara igual, el crecimiento sería 4 %.
- Que espera un año de crecimiento moderado :: Así suena. Pero 3 % es menos que lo heredado.
- Que su cifra es prudente y seguramente crecerá más :: No hay forma de saberlo. Lo que se sabe es el supuesto.
:::
:::pista
¿Qué daría quedarse como en el último trimestre?
:::
:::solución
Comparar cada pronóstico con el arrastre muestra lo que supone sobre el año.
:::

## Cuándo no vale
- **Con datos que cambian según la época del año,** se usa la serie sin estacionalidad. El cuarto trimestre siempre vende más en Navidad.
- **Si el último trimestre fue raro,** el arrastre hereda esa rareza.
- **Cuando se revisan las cifras,** el arrastre cambia aunque no haya pasado nada nuevo.

## En R
```r
x <- c(100, 102, 104, 106)
round(100 * (x[4] / mean(x) - 1), 1)                           # 2.9
round(100 * (mean(c(108, 110, 112, 114)) / mean(x) - 1), 1)    # 7.8
100 * (mean(96:99) / 100 - 1)                                  # -2.5
```

## Para el informe
"El año cerrará con una caída de 2.5 % en promedio. Las ventas crecieron en los cuatro trimestres, pero partieron 5 % por debajo del promedio del año anterior."

## Dónde leerlo
El Banco Central Europeo lo explica en <a href="https://www.ecb.europa.eu/pub/pdf/other/mb200503_focus08.en.pdf" target="_blank" rel="noreferrer">un recuadro de una página</a>. En inglés.
