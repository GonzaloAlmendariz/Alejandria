---
en: contribution to growth
simbolos: []
alias: [aporte al crecimiento, contribución al crecimiento, incidencia de un sector, puntos porcentuales de crecimiento, qué sector explica el crecimiento]
preguntas: ["La minería creció 10 %. ¿Cuánto del crecimiento total se debe a ella?", "¿Qué quiere decir que un sector aportó 1.2 puntos?"]
respuesta: "Es el peso del sector por lo que creció. Uno chico que crece mucho puede aportar menos que uno grande que crece poco."
confunde:
  - [kitagawa, "Allí se reparte la diferencia entre dos grupos. Aquí, el cambio de un total entre sus partes."]
  - [fuentes-crecimiento, "Aquí se reparte entre sectores. Allí, entre máquinas, trabajo y lo que no se explica."]
---
## La idea
El crecimiento de un total es el promedio del crecimiento de sus partes, cada una con su peso **del año anterior:**
:::anota
$$g=\sum\n{1}{w_i}\,\n{2}{g_i}$$
1 abajo | parte del total, el año pasado
2 arriba | cuánto creció
:::

Cada producto $w_ig_i$ es el **aporte** del sector. Se dice en **puntos porcentuales,** y los aportes suman el crecimiento total.

**Sirve para cualquier total con partes:** las ventas por tienda, el gasto por ministerio, el índice de precios por rubro.

**Cuidado con "explica el 42 % del crecimiento".** Si unas partes suben y otras bajan, los porcentajes pueden pasar de 100 y confunden. Es mejor dar los puntos.

## Un ejemplo resuelto
Una región inventada.

| Sector | Peso | Creció | Aporte |
|:--|--:|--:|--:|
| Servicios | 60 % | 3 % | 1.80 |
| Manufactura | 15 % | −2 % | −0.30 |
| Minería | 12 % | 10 % | 1.20 |
| Agricultura | 13 % | 1 % | 0.13 |
| **Total** | 100 % | **2.8 %** | 2.83 |

:::anota
$$\n{1}{0.12}\cdot\n{2}{10}=1.2\text{ puntos}$$
1 arriba | el peso
2 abajo | lo que creció
:::

**La minería es la que más creció. Los servicios son los que más aportaron,** porque son cinco veces más grandes.

## Problemas
### Aporte de un sector
La construcción es el 8 % de la economía y creció 15 %. ¿Cuántos puntos aportó al crecimiento total?
:::respuesta 1.2 0.005 puntos
Correcto.
:::
:::si 15
Ese es su crecimiento. Falta multiplicar por su peso.
:::
:::pista
$0.08\cdot15$.
:::
:::solución
$1.2$ puntos. Si nada más hubiera cambiado, la economía habría crecido 1.2 %.
:::
### Crecimiento a partir del aporte
Un producto es el 10 % de las ventas y aportó 1.5 puntos al crecimiento del año. ¿Cuánto crecieron sus ventas?
:::respuesta 15 0.05 %
Correcto.
:::
:::si 0.15
Para despejar se divide entre el peso.
:::
:::pista
$1.5/0.10$.
:::
:::solución
$15$ %.
:::
### Aportes de signo contrario
Las ventas totales subieron 1 %. Una tienda aportó 4 puntos y otra, −3. El informe dice que la primera "explica el 400 % del crecimiento". ¿Qué escribirías?
:::opciones
- "La primera aportó 4 puntos y la segunda restó 3" :: Correcto. Se entiende y cuadra con el total.
- "La primera explica todo el crecimiento" :: Esconde que otra tienda cayó mucho.
- "El 400 %, porque es la cuenta correcta" :: La división está bien y no ayuda a nadie.
:::
:::pista
¿Qué necesita saber quien decide?
:::
:::solución
Con signos mezclados, los puntos porcentuales se leen bien y los porcentajes del crecimiento no.
:::

## Cuándo no vale
- **El peso es el del periodo anterior.** Con el del año actual los aportes no suman el total.
- **Con cifras reales encadenadas,** los aportes no cuadran exactamente. La oficina de estadística publica los suyos.
- **Es una suma, no una causa.** Si la construcción creció por una obra minera, parte de su aporte viene de ahí.

## En R
```r
w <- c(.60, .15, .12, .13); g <- c(3, -2, 10, 1)
w * g; sum(w * g)             # 1.80, -0.30, 1.20, 0.13 y 2.83
```

## Para el informe
"La economía regional creció 2.8 %. Los servicios aportaron 1.8 puntos y la minería, 1.2. La manufactura restó 0.3."

## Dónde leerlo
La oficina de estadística económica de Estados Unidos lo resume en una <a href="https://bea.gov/help/faq/97" target="_blank" rel="noreferrer">pregunta frecuente</a> y advierte sobre las cifras encadenadas. En inglés.
