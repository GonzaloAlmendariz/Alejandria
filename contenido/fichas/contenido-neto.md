---
en: net content inspection of prepackages
simbolos: ["ē", k]
alias: [contenido neto, peso neto, productos envasados, control de peso, preenvases, metrología legal, net content, prepackages, OIML R87]
preguntas: ["¿Cómo se comprueba que una bolsa trae lo que dice?", "¿Cuánto le puede faltar a un producto envasado?"]
respuesta: "Se pesa una muestra del lote y se piden tres cosas: que el promedio llegue a lo rotulado, que a pocas les falte mucho y a ninguna demasiado."
formula: |
  $$\n{1}{\bar e}+\n{2}{k}\,s\ge0$$
  1 abajo | promedio de lo que sobra o falta
  2 abajo | margen por ser una muestra
  lee | el lote cumple en promedio si lo que falta, en promedio, es menor que el margen por el azar de la muestra.
figura: contenido-neto
confunde:
  - [t-no-z, "**\"Si el promedio de la muestra sale por debajo, el lote no cumple.\"** Es falso: puede faltar un poco por azar. El factor $k$ viene de la distribución t. En la otra ficha está de dónde sale."]
---
## La idea
Una bolsa dice 500 g. Ninguna máquina pone 500 exactos. **La norma no pide que todas lleguen. Pide tres cosas del lote entero:**

1. **El promedio** es al menos lo que dice la etiqueta.
1. **A lo más 2.5 % de las bolsas** tiene una falta mayor que la tolerada, $T$.
1. **A ninguna** le falta más del doble de $T$.

Para una bolsa de 500 g, $T$ es 15 g. Así, con menos de 485 g hay falta y con menos de 470 g el lote se rechaza.

**En el Perú** la norma metrológica NMP 002:2018 adopta la recomendación internacional OIML R 87. En lotes de 600 a 100 000 unidades pide pesar **98** y permite hasta **5** con falta mayor que la tolerada.

**Dos cuidados al pesar.** Se resta el envase, que se pesa vacío. Y se sortean unidades de todo el lote, no de la última caja.

**El promedio lleva un margen a favor de quien envasa.** Sin él, un lote que cumple justo saldría mal la mitad de las veces. Con él, casi nunca.

## Un ejemplo resuelto
Son datos inventados. De un lote de 1000 bolsas de arroz de 500 g se pesan 98. En promedio **faltan 1.2 g**. La desviación estándar es 5 g y el factor $k$ es 0.25.
:::anota
$$\n{1}{-1.2}+\n{2}{0.25\cdot5}=0.05\ge0$$
1 abajo | falta, por eso es negativo
2 abajo | 1.25 g de margen
:::
**Cumple en el promedio, por muy poco.** Falta ver las otras dos:

| Regla | En la muestra | Límite | Cumple |
|:--|--:|--:|:--|
| Promedio con margen | 0.05 g | 0 o más | Sí |
| Menos de 485 g | 2 bolsas | 5 | Sí |
| Menos de 470 g | 0 bolsas | 0 | Sí |

**El lote se acepta.** Si la desviación fuera 3 g en vez de 5, el margen sería 0.75 g y no pasaría: con bolsas tan parejas, 1.2 g de menos ya no se explica por azar.

## Problemas
### Promedio más bajo que se acepta
Se pesan 98 bolsas rotuladas con 500 g. La desviación estándar es 8 g y el factor $k$ es 0.25. ¿Cuál es el promedio más bajo, en gramos, con el que cumple la primera regla?
:::respuesta 498
Correcto.
:::
:::si 492
Restaste la desviación completa. Falta multiplicarla por 0.25.
:::
:::si 485
Ese es el límite para una bolsa, y no para el promedio.
:::
:::pista
$500-0.25\cdot8$.
:::
:::solución
$$500-2=498\text{ g}$$
:::
### Bolsas con falta en el lote
Un lote de 4000 bolsas cumple justo con el máximo de 2.5 % de bolsas con falta mayor que la tolerada. ¿Cuántas son?
:::respuesta 100
Correcto.
:::
:::si 204
Usaste 5 de 98, que es lo que se permite ver en la muestra. Es más, para no castigar por azar.
:::
:::si 1000
Usaste 25 %. Es 2.5 %.
:::
:::pista
$4000\cdot0.025$.
:::
:::solución
$$4000\cdot0.025=100$$
:::
### Cumple en promedio
Una panadería vende bolsas de 500 g. El promedio de la muestra es 503 g. De 98 bolsas, 14 pesan menos de 485 g. ¿Qué se concluye?
:::opciones
- No cumple: el promedio está bien y hay demasiadas bolsas con mucha falta :: Correcto. Unas llevan de más y otras de menos. El problema es que la máquina no es pareja.
- Cumple, porque regala 3 g en promedio :: A quien compra una bolsa de 480 g no le sirve que otra pese 520.
- No cumple, porque ninguna bolsa puede pesar menos de 500 g :: La norma acepta faltas pequeñas en algunas.
:::
:::pista
Son tres reglas, y se cumplen todas o no pasa.
:::
:::solución
La primera. Se permiten 5 de 98 y hubo 14. Para arreglarlo se mejora el llenado, sin subir el promedio.
:::

## Cuándo no vale
- **Productos que pierden peso.** El pan y el jabón se secan. Se fija cuándo se pesa.
- **Productos a granel** o pesados delante del cliente. Tienen otras reglas: ahí se comprueba la balanza.
- **El control diario de la fábrica.** La norma sirve para inspeccionar. Para vigilar el llenado se usa un [[grafico-control|gráfico de control]].
- **Una bolsa suelta que trajo un cliente.** Con una no se juzga un lote. Es un motivo para ir a pesar la muestra.

## En R
```r
factor_k <- function(n, N) qt(0.995, n - 1) * sqrt((N - n) / ((N - 1) * n))
round(factor_k(98, 1000), 2)                              # 0.25
cumple <- function(e, s, k) e + k * s
round(c(cumple(-1.2, 5, 0.25), cumple(-1.2, 3, 0.25)), 2)      # 0.05 -0.45
c(500 - 0.25 * 8, 4000 * 0.025)                           # 498 100
```

## Para el informe
:::anota
"Se pesaron {1:98 bolsas sorteadas de un lote de 1000}, sin el envase. {2:Faltan 1.2 g en promedio, dentro del margen de 1.25 g}. {3:Dos bolsas pesan menos de 485 g y ninguna menos de 470 g}."
1 arriba | la muestra que pide la norma
2 abajo | la primera regla
3 abajo | las otras dos
:::

## Dónde leerlo
- <a href="https://www.oiml.org/en/files/pdf_r/r087-e16.pdf" target="_blank" rel="noreferrer">OIML R 87, cantidad de producto en preenvases</a>, abierta. Las tres reglas y las tablas.
- <a href="https://www.inacal.gob.pe/repositorioaps/data/1/1/5/jer/normasmetrologicasperuanas/files/NMP-002-2018.pdf" target="_blank" rel="noreferrer">INACAL, norma metrológica NMP 002:2018</a>, abierta. La adopción en el Perú.
- <a href="https://www.aplmf.org/uploads/5/7/4/7/57472539/oiml-r87_statistics.pdf" target="_blank" rel="noreferrer">La estadística de la OIML R 87</a>, abierta. De dónde sale el factor $k$.
