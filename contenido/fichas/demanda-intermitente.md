---
en: intermittent demand, Croston's method
simbolos: []
alias: [demanda intermitente, intermittent demand, método de Croston, Croston, pedidos esporádicos, stock de repuestos, abastecimiento de una posta]
preguntas: ["La posta pide un medicamento tres veces al año. ¿Cuánto guardo?", "¿Por qué el pronóstico de cero parece el mejor?"]
respuesta: "Cuando casi todos los meses son cero, se pronostica aparte cuánto se pide y cada cuánto. El promedio mensual no sirve para decidir cuánto guardar."
formula: |
  $$\frac{\n{1}{5}}{\n{2}{3}}=1.7$$
  1 arriba | frascos en un pedido promedio
  2 abajo | meses entre pedidos
  lee | cinco entre tres son uno punto siete frascos por mes.
figura: demanda-intermitente
confunde:
  - [suavizamiento, "Con ceros, el suavizado común sube justo después de un pedido, cuando menos falta hace. Aquí solo se actualiza cuando hay un pedido."]
  - [muchos-ceros, "Esa ficha explica por qué algunos tienen cero. Esta pronostica una serie donde el cero es lo habitual."]
---
## La idea
Un suero contra picaduras se usa pocas veces al año. La serie es 0, 0, 4, 0, 0, 0, 6, 0, 5, 0, 0, 0. El promedio, 1.25 por mes, no describe ningún mes.

**Se separan dos preguntas:** cuánto se pide cuando se pide, y cada cuánto.
:::anota
$$\text{ritmo}=\frac{\n{1}{\text{tamaño de un pedido}}}{\n{2}{\text{meses entre pedidos}}}$$
1 arriba | 4, 6 y 5: promedian 5
2 abajo | 3, 4 y 2: promedian 3
:::

El método de **Croston** suaviza cada parte por su lado, y solo la actualiza cuando llega un pedido. Sale algo alto: se corrige multiplicando por $1-\alpha/2$, con $\alpha$ el peso que se da a lo nuevo.

**Para decidir cuánto guardar no basta el ritmo.** Si se guardan 1.7 frascos, el día de la picadura faltan tres. Se guarda para un pedido completo.

## Un ejemplo resuelto
Dos pronósticos para la serie de arriba: siempre cero o siempre 1.25.

| Pronóstico | Error promedio, sin signo | Error al cuadrado promedio |
|:--|--:|--:|
| Siempre 0 | 1.25 | 6.42 |
| Siempre 1.25 | 1.88 | 4.85 |

:::anota
$$\frac{9\cdot\n{1}{1.25}+\n{2}{2.75+4.75+3.75}}{12}=1.88$$
1 arriba | falla en los nueve meses sin pedido
2 abajo | y en los tres con pedido
:::

**Por el error sin signo gana el cero,** que dejaría la posta vacía. Ese error premia acertar la mediana, y aquí la mediana es cero. La medida del error decide qué pronóstico parece bueno.

La pregunta de la posta es otra: ¿cuánto cuesta un frasco vencido y cuánto que falte uno? Con 6 frascos se cubren los tres pedidos del año.

## Problemas
### Ritmo mensual
Los pedidos promedian 8 cajas y llegan cada 4 meses en promedio. ¿Cuál es el ritmo mensual?
:::respuesta 2 0 cajas
Correcto.
:::
:::si 8
Ese es el tamaño de un pedido.
:::
:::pista
$8/4$.
:::
:::solución
$8/4=2$ cajas por mes. No es lo que se pide en ningún mes.
:::
### Actualización
El tamaño suavizado es 5 y el intervalo, 4 meses. Llega un pedido de 10 a los 2 meses del anterior. Con un peso de 0.2 para lo nuevo, ¿cuál es el nuevo ritmo?
:::respuesta 1.667 0.005
Correcto.
:::
:::si 1.25
Ese es el ritmo de antes del pedido.
:::
:::si 5
Usaste solo el pedido nuevo: 10 cada 2 meses.
:::
:::pista
Tamaño: $0.8\cdot5+0.2\cdot10$. Intervalo: $0.8\cdot4+0.2\cdot2$.
:::
:::solución
$6/3.6=1.67$ por mes.
:::
### Un producto que nadie pide
Un insumo se dejó de usar hace un año. Croston sigue pronosticando 1.7 por mes. ¿Por qué?
:::opciones
- Porque solo se actualiza cuando llega un pedido, y ya no llega ninguno :: Correcto. Hay una variante que actualiza cada mes la probabilidad de un pedido, y baja sola.
- Porque el promedio de tamaño está mal calculado :: El tamaño está bien. Lo que cambió es que ya no se pide.
- Porque hace falta esperar más :: Sin pedidos el número no se moverá nunca.
:::
:::pista
¿Qué pasa en el método durante un mes con cero?
:::
:::solución
Nada, y ese es el problema. Se revisa aparte la lista de insumos sin pedidos en mucho tiempo.
:::

## Cuándo no vale
- **Si hay pocos ceros,** un [[suavizamiento]] común sirve y es más simple.
- **Si los pedidos siguen una época,** como las picaduras en verano, el intervalo promedio esconde lo más útil.
- **Con tres o cuatro pedidos en total,** cualquier método adivina. Ayuda juntar postas parecidas.
- **Si faltó stock,** el cero no quiere decir que nadie lo pidió.

## En R
```r
y <- c(0, 0, 4, 0, 0, 0, 6, 0, 5, 0, 0, 0)
cuando <- which(y > 0)
c(mean(y[cuando]), mean(diff(c(0, cuando))))         # 5 frascos, cada 3 meses
error <- function(f) c(mean(abs(y - f)), mean((y - f)^2))
round(rbind(cero = error(0), promedio = error(1.25)), 2)   # 1.25 6.42 y 1.88 4.85
# metodo completo: forecast::croston(y, alpha = 0.1, type = "sba")
```

## Para el informe
"El suero se pide unas tres veces al año, en cantidades de 4 a 6 frascos. Se recomienda mantener 6, que cubren cualquiera de los pedidos observados."

## Dónde leerlo
Un <a href="https://arxiv.org/pdf/1307.6102" target="_blank" rel="noreferrer">artículo sobre demanda intermitente</a> resume Croston, su corrección y las variantes para productos que dejan de pedirse. En inglés.
