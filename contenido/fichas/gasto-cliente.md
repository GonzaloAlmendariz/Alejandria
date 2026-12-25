---
en: share of wallet, wallet allocation rule
simbolos: []
alias: [cuota de cartera, share of wallet, regla de reparto de la cartera, gasto del cliente en mi marca, wallet allocation rule]
preguntas: ["¿Qué parte de lo que gasta el cliente se queda conmigo?", "¿Por qué suben mis notas y no mis ventas?"]
respuesta: "Es la parte de su gasto en un rubro que un cliente deja en tu marca. Se aproxima con tu lugar entre las marcas que usa y cuántas son."
formula: |
  $$g=\Bigl(1-\frac{\n{1}{r}}{\n{2}{M}+1}\Bigr)\cdot\frac{2}{M}$$
  1 arriba | lugar de tu marca: 1 es la preferida
  2 abajo | marcas que usa esa persona
  lee | la parte del gasto baja con el lugar que ocupas y con el número de marcas.
figura: gasto-cliente
confunde:
  - [nps, "**\"Si sube la satisfacción, sube el gasto.\"** Es falso si la competencia sube igual. La otra ficha mide cuánto te recomiendan. Aquí importa si te prefieren a las otras que también usa."]
---
## La idea
Alguien te pone un 9. ¿Cuánto te compra? Depende de qué nota les pone a las otras. Si a dos tiendas les pone 10, eres la tercera, y con un 9 vendes poco.

**La cuenta usa el lugar y no la nota.** Se hace persona por persona:

1. Se pregunta qué marcas usa, y una nota para cada una.
2. Las notas se cambian por lugares: 1, 2, 3. Si empatan, comparten el promedio.
3. Se calcula la parte de cada una, y se promedia entre todas las personas.

Los lugares siempre reparten todo el gasto:

| Marcas que usa | 1.ª | 2.ª | 3.ª | 4.ª |
|--:|--:|--:|--:|--:|
| 2 | 67 % | 33 % | | |
| 3 | 50 % | 33 % | 17 % | |
| 4 | 40 % | 30 % | 20 % | 10 % |

**¿Funciona?** Los autores de la regla la compararon con el gasto que declararon 79 543 personas de quince países, sobre más de 650 marcas. El lugar explicó entre 23 % y 30 % de las diferencias en el gasto. La nota sola, 5.7 %. **Es mucho mejor y sigue siendo una aproximación.**

## Un ejemplo resuelto
Son datos inventados. Una bodega pregunta a tres vecinos. Rosa usa dos bodegas y esta es su primera. Hugo usa tres y es la segunda. Luz usa cuatro y es la cuarta.
:::anota
$$\frac{0.667+0.333+\n{1}{0.10}}{3}=\n{2}{0.37}$$
1 arriba | la última de cuatro
2 abajo | la parte del gasto de los tres
:::
De cada 100 soles que gastan en bodegas, unos 37 entran aquí. **Pasar del segundo al primer lugar con Hugo vale 17 soles de cada 100.** Subirle la nota a Rosa, que ya la prefiere, no agrega nada.

## Problemas
### Segundo lugar entre cuatro
Una clienta usa cuatro farmacias y la tuya es la segunda. ¿Qué porcentaje de su gasto te toca, según la regla?
:::respuesta 30
Correcto.
:::
:::si 60
Falta multiplicar por $2/4$.
:::
:::si 25
Eso sería repartir por igual, sin mirar el lugar.
:::
:::pista
$(1-2/5)\cdot2/4$.
:::
:::solución
$$(1-0.4)\cdot0.5=30\,\%$$
:::
### Promedio de dos clientes
Un cliente solo usa tu marca. Otro usa dos y la tuya es la segunda. ¿Cuál es la parte promedio, en porcentaje? Redondea al entero.
:::respuesta 67 0.5
Correcto. El primero te da todo y el segundo, un tercio.
:::
:::si 75
Al segundo le pusiste la mitad. Como eres su segunda marca, te toca un tercio.
:::
:::si 33
Esa es la parte del segundo. Falta el que solo te compra a ti.
:::
:::pista
Con $M=1$ sale 100 %.
:::
:::solución
$$\frac{100+33.3}{2}=67\,\%$$
:::
### Mejor nota, mismas ventas
Tu satisfacción pasó de 8.0 a 8.6. La de tu competidor, entre las mismas personas, pasó de 8.2 a 9.1. ¿Qué se espera?
:::opciones
- Que el gasto en tu marca siga igual o baje :: Correcto. Mejoraste, y el otro mejoró más.
- Que suba, porque la nota subió :: Tus clientes reparten el gasto comparando.
- No se puede decir nada :: Las notas son de las mismas personas y se pueden comparar.
:::
:::pista
¿Cambió el orden?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La persona usa una sola marca.** La regla da siempre 100 %. No sirve para luz, agua o un seguro.
- **El gasto se puede medir.** Si hay boletas o un registro, se usan. La regla es para cuando no los hay.
- **El lugar depende de la distancia.** La tienda preferida puede quedar lejos y recibir poco.
- **Se lee como causa.** Quien gasta más en una tienda también termina prefiriéndola.

## En R
```r
parte <- function(lugar, marcas) (1 - lugar / (marcas + 1)) * 2 / marcas
sapply(2:4, function(M) sum(parte(1:M, M)))          # 1 1 1
v <- parte(c(1, 2, 4), c(2, 3, 4))
round(c(v, mean(v)), 3)                              # 0.667 0.333 0.100 0.367
round(c(parte(2, 4), mean(parte(c(1, 2), c(1, 2)))), 3)   # 0.300 0.667
rank(-c(tuya = 9, otra = 10, tercera = 9))           # 2.5 1.0 2.5
```

## Para el informe
:::anota
"Según el lugar que le dan sus clientes, {1:la bodega recibe cerca de 37 de cada 100 soles} que gastan en el rubro. {2:Es un cálculo a partir de preferencias, no de boletas}. {3:La mayor ganancia está en quienes la ponen segunda}."
1 arriba | la parte del gasto
2 abajo | de dónde sale
3 abajo | dónde actuar
:::

## Dónde leerlo
- <a href="https://cdn.vanderbilt.edu/vu-web/owen/files/publications/2011-HBR.pdf" target="_blank" rel="noreferrer">Keiningham y otros (2011)</a>, en inglés. La regla y su ejemplo.
- <a href="https://cdn.vanderbilt.edu/vu-web/owen/files/publications/2015_JOSM_Perceptions%20Are%20Relative.pdf" target="_blank" rel="noreferrer">Estudio con 79 543 personas (2015)</a>, en inglés. Compara la regla con otras y con la nota sola.
