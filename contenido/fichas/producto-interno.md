---
en: gross domestic product
simbolos: []
alias: [PBI, PIB, producto bruto interno, producto interno bruto, valor agregado, PBI real, PBI per cápita, doble contabilidad]
preguntas: ["¿Qué mide el PBI?", "¿Por qué no se suman las ventas de todas las empresas?"]
respuesta: "Suma lo que cada empresa agrega, no lo que vende. Así el trigo no se cuenta otra vez en la harina y otra en el pan."
confunde:
  - [deflactar, "Allí se quita la inflación de un monto. Aquí se usa eso para pasar del PBI en soles corrientes al real."]
  - [pobreza, "El PBI por persona es un promedio de lo producido. No dice cuánto recibe un hogar."]
---
## La idea
El producto bruto interno (PBI) es lo que se produce dentro de un país en un periodo. Si se sumaran las ventas de todos, cada cosa se contaría varias veces. Por eso se suma el **valor agregado:** lo que una empresa vende menos lo que compró a otras para producirlo.

**Hay tres maneras de llegar al mismo número:** lo que agrega cada empresa, lo que se gasta en bienes finales, y lo que se paga en sueldos, ganancias e impuestos.

**Tres ajustes antes de comparar años:**
1. Quitar la inflación. Queda el PBI **real.**
1. Quitar el crecimiento de la población. Queda el PBI **por persona.**
1. Para comparar países, usar precios comparables: [[paridad-compra]].
:::anota
$$\frac{\n{1}{1+g}}{(1+\n{2}{\pi})(1+\n{3}{p})}-1$$
1 arriba | crecimiento en soles corrientes
2 abajo | inflación
3 arriba | aumento de la población
:::

**Lo que no cuenta:** el trabajo del hogar que no se paga, el tiempo libre, el daño al ambiente y cómo se reparte.

## Un ejemplo resuelto
Una economía inventada hace solo pan.

| Quién | Vende | Compra | Agrega |
|:--|--:|--:|--:|
| Agricultor | 20 | 0 | 20 |
| Molino | 50 | 20 | 30 |
| Panadería | 90 | 50 | 40 |
| **Total** | 160 | 70 | **90** |

El producto es 90, igual a lo que pagan los clientes por el pan. Las ventas suman 160 y cuentan el trigo tres veces.

Al año siguiente el total sube 8 % en soles, los precios suben 3 % y la población, 1 %:
:::anota
$$\frac{1.08}{\n{1}{1.03}\cdot\n{2}{1.01}}=1.038$$
1 abajo | precios
2 abajo | población
:::
De los 8 puntos, **3.8 son mayor producción por persona.**

## Problemas
### Valor agregado
Un taller vendió 500 mil soles y compró tela, hilo y electricidad por 320 mil. ¿Cuánto agregó al producto, en miles de soles?
:::respuesta 180 0.5 mil soles
Correcto. Con eso paga sueldos, impuestos y ganancias.
:::
:::si 820
Las compras se restan. Ya se contaron en quien vendió la tela.
:::
:::pista
Ventas menos compras a otras empresas.
:::
:::solución
$500-320=180$. Los sueldos no se restan: son parte de lo que el taller agregó.
:::
### Crecimiento por persona
El producto sube 10 % en soles corrientes, los precios suben 4 % y la población, 1.5 %. ¿Cuánto creció el producto real por persona?
:::respuesta 4.2 0.06 %
Correcto.
:::
:::si 4.5
Eso resta los porcentajes. Es una aproximación, y aquí se aleja tres décimas.
:::
:::pista
$1.10/(1.04\cdot1.015)$.
:::
:::solución
$1.10/1.0556=1.042$.
:::
### PBI y bienestar
El producto por persona de una región minera se duplicó en cinco años. ¿Qué se puede decir de sus hogares?
:::opciones
- Poco, porque lo producido puede irse en ganancias de empresas de otros lugares :: Correcto. Para los hogares se mira su ingreso o gasto en una encuesta.
- Que su ingreso también se duplicó :: El producto mide lo que se hizo allí, no lo que se quedó allí.
- Que la pobreza bajó a la mitad :: No hay una regla fija entre las dos cosas.
:::
:::pista
¿A quién le llega ese dinero?
:::
:::solución
En regiones con minería el producto por persona es alto y el ingreso de los hogares puede ser bajo.
:::

## Cuándo no vale
- **Una parte se estima.** Lo informal y lo que se produce para comer en casa no se registran, y se calculan con encuestas.
- **Un desastre puede subirlo,** porque reconstruir se cuenta y lo perdido no se resta.
- **No sirve para un distrito,** donde casi nunca hay cifras confiables.

## En R
```r
vende <- c(20, 50, 90); compra <- c(0, 20, 50)
sum(vende - compra)                       # 90
round(100 * (1.08 / (1.03 * 1.01) - 1), 1)   # 3.8
```

## Para el informe
"El producto por persona creció 3.8 % en términos reales. La cifra describe la producción de la región y no el ingreso de sus hogares."

## Dónde leerlo
El FMI lo explica en <a href="https://www.imf.org/en/Publications/fandd/issues/Series/Back-to-Basics/gross-domestic-product-GDP" target="_blank" rel="noreferrer">una página corta</a>, con lo que el producto no dice. En inglés.
