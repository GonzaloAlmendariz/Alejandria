---
en: plot size and shape, quadrat
simbolos: []
alias: [parcela de muestreo, cuadrante, quadrat, tamaño de parcela, forma de parcela, número de parcelas, inventario de vegetación, efecto de borde, coeficiente de variación entre parcelas]
preguntas: ["¿Pocas parcelas grandes o muchas chicas?", "¿Parcelas cuadradas o alargadas?"]
respuesta: "Con la misma superficie, muchas parcelas chicas y repartidas suelen dar menos error que pocas grandes. Una parcela alargada cruza más ambientes, y tiene más borde donde equivocarse."
formula: |
  $$e=\frac{\n{1}{CV}}{\sqrt{\n{2}{q}}}$$
  1 arriba | cuánto difieren las parcelas, en porcentaje
  2 abajo | número de parcelas
  lee | el error, en porcentaje, es la variación entre parcelas dividida entre la raíz de cuántas son.
figura: forma-parcela
confunde:
  - [conglomerados, "**\"Medí una hectárea entera: tengo una muestra enorme.\"** Es falso. Los árboles de una parcela se parecen, igual que las casas de una manzana en la otra ficha. Lo que cuenta es el número de parcelas."]
---
## La idea
Un estudio de impacto ambiental tiene dinero para medir una hectárea de bosque. Puede ser una parcela de una hectárea o 25 de 20 por 20 metros. **La superficie es la misma y la información, no.** Una parcela muestra un lugar. Veinticinco muestran veinticinco.

**El tamaño tira para dos lados.** Las parcelas grandes se parecen más entre sí, porque cada una promedia claros y manchas. Las chicas varían más, pero caben muchas. Casi siempre ganan las chicas, hasta que caminar entre ellas cuesta más que medirlas.

**La forma también cuenta.** Las plantas crecen en manchas. Un cuadrado cae dentro de una o fuera. Una franja cruza varias y se parece más al promedio.

**El precio de la franja es el borde.** Cada planta en la línea obliga a decidir si entra, y quien cuenta tiende a incluirla. Una parcela de 400 m² tiene 80 metros de borde si es cuadrada y 100 si mide 10 por 40.

**Hay excepciones a todo esto.** El libro de Krebs compara dos estudios: en uno las franjas ganaron, y en otro, con árboles, las parcelas de 4 por 4 dieron la cuarta parte del error que las de 4 por 140. En el segundo caso, la misma superficie repartida en chicas daba muchas más parcelas.

## Un ejemplo resuelto
Son datos inventados. En una visita previa se midió cuánto varían las parcelas de cada tamaño. Con una hectárea en total:

| Parcela | Cuántas | Variación | Error estándar | Borde |
|---|--:|--:|--:|--:|
| 50 × 50 m | 4 | 25 % | 12.5 % | 800 m |
| 20 × 20 m | 25 | 45 % | 9 % | 2000 m |
| 10 × 10 m | 100 | 80 % | 8 % | 4000 m |

:::anota
$$\frac{\n{1}{45}}{\sqrt{\n{2}{25}}}=9\,\%$$
1 arriba | variación entre las de 20 × 20
2 abajo | 25 parcelas
:::
**La de 20 por 20 es la mejor compra.** La más chica baja el error un punto y duplica el borde y las caminatas.

**Para saber cuántas,** se despeja. La guía peruana de inventario de flora usa un error de 15 % y dos errores estándar. Con 45 % de variación:
$$\left(\frac{2\cdot45}{15}\right)^2=36\text{ parcelas}$$

## Problemas
### Error con más parcelas
Las parcelas varían 60 % entre sí y se miden 36. ¿Cuánto vale el error estándar, en porcentaje?
:::respuesta 10
Correcto.
:::
:::si 1.67
Dividiste entre 36. Va su raíz, 6.
:::
:::si 60
Esa es la variación entre parcelas. El promedio de 36 varía menos.
:::
:::pista
$60/\sqrt{36}$.
:::
:::solución
$$\frac{60}6=10\,\%$$
:::
### Número de parcelas
Las parcelas varían 30 % entre sí. Se quiere un margen de 15 %, con dos errores estándar. ¿Cuántas parcelas hacen falta?
:::respuesta 16
Correcto.
:::
:::si 4
Falta elevar al cuadrado.
:::
:::si 8
Elevaste solo 30 entre 15. El 2 también va al cuadrado.
:::
:::pista
$(2\cdot30/15)^2$.
:::
:::solución
$$4^2=16$$
:::
### Cuatro parcelas juntas
Un equipo mide cuatro parcelas de 0.25 hectáreas, pegadas una a otra, y las reporta como cuatro. ¿Qué objeción es la más fuerte?
:::opciones
- Las parcelas pegadas se parecen, y dicen casi lo mismo que una sola de una hectárea :: Correcto. El error calculado con ellas sale más bajo que el verdadero.
- Son muy chicas :: El tamaño puede estar bien. El problema es dónde están.
- Deberían ser redondas :: La forma redonda tiene menos borde, y no arregla que estén juntas.
:::
:::pista
¿Cuántos lugares distintos del bosque se vieron?
:::
:::solución
La primera. Se sortean lugares separados. La guía peruana pide 500 metros entre parcelas de bosque.
:::

## Cuándo no vale
- **La variación no se conoce.** Se saca de una visita previa o de un estudio de un sitio parecido.
- **Ambientes distintos.** Primero se separan en [[estratos|estratos]], como bosque de colina y pantano, y cada uno lleva sus parcelas.
- **Especies raras.** Repartir ayuda al promedio. Para encontrar lo raro hay que cubrir más terreno.
- **Exigencia legal.** Las guías oficiales fijan tamaños mínimos por tipo de vegetación. Se cumplen, aunque otra opción sea más precisa.

## En R
```r
variacion <- c(grande = 25, mediana = 45, chica = 80)
parcelas <- c(4, 25, 100)
variacion / sqrt(parcelas)                    # 12.5 9.0 8.0
ceiling((2 * c(30, 45, 60) / 15)^2)           # 16 36 64
```

## Para el informe
:::anota
"Se midieron {1:36 parcelas de 20 por 20 metros, sorteadas y separadas por 500 metros o más}. {2:El número se calculó con la variación de una visita previa, 45 %}, {3:para un margen de 15 %}."
1 arriba | tamaño, número y separación
2 abajo | de dónde salió
3 abajo | con dos errores estándar
:::

## Dónde leerlo
- <a href="https://www.zoology.ubc.ca/~krebs/downloads/krebs_chapter_04_2017.pdf" target="_blank" rel="noreferrer">Krebs, Ecological Methodology, capítulo 4</a>, abierto. Tamaño, forma y borde, con los dos estudios que se contradicen.
- <a href="https://sinia.minam.gob.pe/documentos/guia-inventario-flora-vegetacion" target="_blank" rel="noreferrer">Guía de inventario de la flora y vegetación, MINAM</a>, abierta. Tamaños por tipo de vegetación y cuántas parcelas.
- @lohr(5.2), si una parcela se mira como conglomerado.
