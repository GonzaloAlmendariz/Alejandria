---
en: price volume mix analysis
simbolos: ["V", "M", "P"]
alias: [price volume mix, PVM, análisis de precio y volumen, efecto mezcla, efecto precio, variación de ventas, puente de ventas]
preguntas: ["¿Las ventas cambiaron por precio o por cantidad?", "¿Por qué bajó el precio promedio si no bajé los precios?"]
respuesta: "Divide el cambio de las ventas en tres partes que suman el total: cuánto se vendió, qué se vendió y a qué precio."
formula: |
  $$\text{cambio}=\n{1}{V}+\n{2}{M}+\n{3}{P}$$
  1 abajo | por vender más o menos unidades
  2 arriba | por vender más del caro o del barato
  3 abajo | por cambiar los precios
  lee | el cambio de las ventas es la parte del volumen, más la de la mezcla, más la del precio.
figura: precio-volumen
confunde:
  - [kitagawa, "Hace lo mismo con una tasa: separa la composición de lo que pasa en cada grupo. Aquí se agrega la cantidad total."]
  - [variaciones, "Dice cuánto cambió. Aquí se explica de dónde viene el cambio."]
---
## La idea
"Las ventas bajaron 5 %" no dice qué hacer. Puede haber menos clientes, precios más bajos o gente que pasó al producto barato. **Cada causa pide otra respuesta.**

Se calcula en este orden, cambiando una cosa por vez:

- $V$ | **volumen** | unidades de más, al precio promedio de antes |
- $M$ | **mezcla** | lo de ahora con los precios de antes, menos lo que habría salido con la mezcla de antes |
- $P$ | **precio** | unidades de ahora por lo que cambió cada precio |

**Las tres suman el cambio exacto.** Si no suman, hay un error.

## Un ejemplo resuelto
Datos inventados. Una tienda vende un modelo básico y uno de lujo:

| | Antes | Ahora |
|:--|--:|--:|
| Básico | 500 a 10 soles | 900 a 11 |
| Lujo | 500 a 30 soles | 300 a 30 |
| Ventas | 20 000 | 18 900 |

Se vendieron 200 unidades más y entró menos dinero:
:::anota
$$\n{1}{4000}-\n{2}{6000}+\n{3}{900}=\n{4}{-1100}$$
1 arriba | 200 más, a 20 en promedio
2 abajo | 18 000 en lugar de 24 000
3 arriba | 900 básicos, a un sol más
4 abajo | justo lo que bajaron
:::
El problema no es la cantidad ni el precio. **Los clientes pasaron del modelo de lujo al básico.** Se investiga por qué.

## Problemas
### Parte del precio
Un solo producto. Antes, 200 unidades a 10 soles. Ahora, 250 a 9. ¿Cuánto del cambio se debe al precio?
:::respuesta -250
Correcto.
:::
:::si -200
Usaste la cantidad de antes. Así, volumen y precio no suman el cambio total.
:::
:::si 250
Es el cambio total de las ventas: 2250 menos 2000.
:::
:::pista
Un sol menos en cada unidad de ahora.
:::
:::solución
$250\cdot(9-10)=-250$. El volumen aporta 500, y juntos dan 250.
:::
### Mismas unidades, menos ventas
Antes se vendieron 100 básicos a 10 soles y 100 de lujo a 30. Ahora, 150 y 50, a los mismos precios. ¿Cuánto cambiaron las ventas por la mezcla?
:::respuesta -1000
Correcto.
:::
:::si 0
Las unidades y los precios son iguales. Lo que se vendió, no.
:::
:::pista
Calcula las ventas de cada momento.
:::
:::solución
$150\cdot10+50\cdot30=3000$, frente a 4000 antes.
:::
### Precio promedio que baja
El precio promedio bajó de 20 a 15 soles. ¿La tienda bajó sus precios?
:::opciones
- No necesariamente: puede estar vendiendo más del barato :: Correcto. Se mira el precio de cada producto.
- Sí, el promedio bajó 25 % :: El promedio cambia aunque ningún precio cambie.
- No, los subió :: Con ese dato no se sabe.
:::
:::pista
¿Qué pasa con el promedio si se vende más del básico?
:::
:::solución
La primera. Pasa con cualquier promedio de grupos que cambian de tamaño.
:::

## Cuándo no vale
- **Si se junta por grupos,** la mezcla de adentro aparece como precio. Se calcula con cada producto.
- **Productos nuevos o retirados** no tienen precio de antes o de ahora. Van aparte.
- **No dice la causa.** Muestra dónde está el cambio, y averiguar por qué es otro trabajo.

## Para el informe
:::anota
"Las ventas bajaron 1100 soles. {1:Vender más sumó 4000 y el precio, 900}. {2:El paso al modelo básico restó 6000}."
1 arriba | lo que ayudó
2 abajo | lo que explica la caída
:::

## Dónde leerlo
- FTI Consulting, <a href="https://www.fticonsulting.com/en/canada/insights/white-papers/quantifiable-approach-price-volume-mix-analysis" target="_blank" rel="noreferrer">A Quantifiable Approach to Price Volume Mix Analysis</a>, en inglés. Los tres efectos y por qué se calculan producto por producto.
