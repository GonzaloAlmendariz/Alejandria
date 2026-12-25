---
en: growth incidence curve, pro-poor growth
simbolos: []
alias: [curva de incidencia, growth incidence curve, crecimiento pro pobre, crecimiento a favor de los pobres, a quién le llegó el crecimiento, tasa de crecimiento por quintil, GIC]
preguntas: ["¿A quiénes les llegó el crecimiento?", "El promedio subió. ¿Subió para los pobres?"]
respuesta: "Muestra cuánto creció el ingreso en cada parte de la población, de la más pobre a la más rica. El crecimiento del promedio esconde esas diferencias."
formula: |
  $$\frac{\n{1}{230}}{\n{2}{200}}-1=\n{3}{15\,\%}$$
  1 arriba | promedio del quintil pobre, después
  2 abajo | antes, en soles del mismo año
  3 arriba | lo que creció ese quintil
  lee | doscientos treinta entre doscientos, menos uno, da quince por ciento.
figura: incidencia-crecimiento
confunde:
  - [matriz-transicion, "La curva compara al quintil más pobre de un año con el de otro, y pueden ser personas distintas. La matriz sigue a las mismas personas."]
---
## La idea
Se tienen dos encuestas, una de antes y otra de después. En cada una se ordena a la gente por ingreso y se forman grupos iguales. Para cada grupo se calcula cuánto creció su ingreso promedio, y se dibuja.

- **Si la curva baja** de izquierda a derecha, los pobres crecieron más y la desigualdad se redujo.
- **Si sube,** los ricos crecieron más.
- **Si está toda por encima de cero,** todos los grupos mejoraron, aunque sea en distinta medida.

**Con un solo número:** el promedio de la curva entre los pobres. Ravallion y Chen lo llaman tasa de crecimiento a favor de los pobres. En China, entre 1990 y 1999, el ingreso promedio creció 6.2 % al año y esa tasa fue 3.9 %. Los pobres mejoraron, y menos que el resto.

## Un ejemplo resuelto
Ingreso promedio por quintil, en soles de 2024. Son datos inventados.

| Quintil | 2019 | 2024 | Creció |
|:--|--:|--:|--:|
| 1, el más pobre | 200 | 230 | 15 % |
| 2 | 400 | 448 | 12 % |
| 3 | 650 | 702 | 8 % |
| 4 | 1000 | 1030 | 3 % |
| 5, el más rico | 2250 | 2290 | 1.8 % |
| Promedio de todos | 900 | 940 | 4.4 % |

:::anota
$$\n{1}{\frac{940}{900}-1}=4.4\,\%\qquad\n{2}{\frac{15+12}{2}}=13.5\,\%$$
1 abajo | lo que creció el promedio
2 arriba | lo que crecieron los dos quintiles más pobres
:::

**Por qué 4.4 % se queda tan bajo.** En el promedio pesa quien tiene más soles. El quintil rico reúne la mitad del ingreso y casi no creció.

En porcentaje, el más pobre es quien más creció. En soles ganó 30, y el quintil del medio, 52. Conviene decir las dos cosas.

## Problemas
### Crecimiento sin la inflación
El quintil más pobre pasó de 320 a 376 soles por persona. En ese tiempo los precios subieron 10 %. ¿Cuánto creció su ingreso de verdad, en porcentaje?
:::respuesta 6.8 % 0.1
Correcto.
:::
:::si 17.5
Eso incluye la inflación. Con esos soles se compra menos que antes.
:::
:::si 7.5
Restaste los porcentajes. Se parece y no es igual: hay que dividir entre 1.10.
:::
:::pista
Pasa los 376 a soles de antes.
:::
:::solución
$376/1.10=341.8$, y $341.8/320=1.068$. Creció 6.8 %.
:::
### Tasa de los más pobres
Los cinco quintiles crecieron, de pobre a rico, 1, 2, 3, 5 y 9 %. El ingreso promedio creció 6.5 %. ¿Cuánto crecieron en promedio los dos quintiles más pobres, en porcentaje?
:::respuesta 1.5 %
Correcto.
:::
:::si 4
Ese es el promedio de los cinco. Solo van los dos primeros.
:::
:::si 6.5
Eso creció el ingreso promedio, donde pesan sobre todo los ricos.
:::
:::pista
Son los dos primeros valores.
:::
:::solución
$(1+2)/2=1.5$. Es menos de la cuarta parte de lo que creció el promedio.
:::
### Personas o puestos en la fila
El 10 % más pobre de 2024 gana 20 % más que el 10 % más pobre de 2019. ¿Qué se puede afirmar?
:::opciones
- Quien está al final de la fila en 2024 vive mejor que quien estaba ahí en 2019 :: Correcto. La curva compara lugares de la fila.
- Las familias más pobres de 2019 ganan 20 % más :: Algunas subieron de lugar y otras cayeron al último. Para saberlo hay que seguirlas en el tiempo.
- El programa social les subió 20 % :: La curva describe. No dice por qué pasó ni qué habría pasado sin el programa.
:::
:::pista
¿Las dos encuestas entrevistaron a las mismas familias?
:::
:::solución
Con dos encuestas distintas se comparan lugares, no familias. Para seguir familias se usa un panel y una [[matriz-transicion]].
:::

## Cuándo no vale
- **En los extremos** cada punto sale de pocos hogares, y el error es grande. Se muestra con su intervalo o se agrupa por quintiles.
- **Si cambió el cuestionario** o la forma de medir el ingreso, parte del crecimiento es del cambio.
- **Los montos van en soles de un mismo año:** [[deflactar]]. Y si los alimentos subieron más que lo demás, los pobres sufrieron más inflación que el promedio.

## En R
```r
antes <- c(200, 400, 650, 1000, 2250); despues <- c(230, 448, 702, 1030, 2290)
round(100 * (despues / antes - 1), 1)                # 15, 12, 8, 3 y 1.8
100 * (mean(despues) / mean(antes) - 1)              # 4.4
# Con microdatos: el mismo cociente entre los cuantiles ponderados de cada año
```

## Para el informe
"Entre 2019 y 2024 el ingreso promedio creció 4.4 %, sin contar la inflación. El del 40 % más pobre creció 13.5 %. Se comparan grupos y no las mismas familias."

## Dónde leerlo
El artículo que propuso la curva: <a href="https://documents1.worldbank.org/curated/en/358321468761705849/pdf/wps3242growth.pdf" target="_blank" rel="noreferrer">Measuring Pro-Poor Growth, de Ravallion y Chen</a>, con el caso de China. En inglés y corto.
