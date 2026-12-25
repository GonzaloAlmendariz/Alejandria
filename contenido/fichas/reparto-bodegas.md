---
en: transportation problem
simbolos: []
alias: [problema de transporte, transportation problem, distribución desde almacenes, envío de materiales, logística, reparto desde almacenes, oferta y demanda por zona]
preguntas: ["¿Desde qué almacén envío a cada distrito?", "¿Por qué no conviene que cada zona use su almacén más barato?"]
respuesta: "Se elige cuánto va de cada almacén a cada zona para gastar lo menos posible. Si un almacén no alcanza, cede donde el cambio cuesta menos."
confunde:
  - [asignar-tareas, "Es el caso en que cada uno entrega uno y cada tarea pide uno."]
  - [pedido-optimo, "Allí se decide cuánto comprar cada vez. Aquí ya se tiene y se decide desde dónde sale."]
---
## La idea
Hay material en varios almacenes y varias zonas que lo piden. Mandar a cada zona desde el almacén más barato sería lo mejor, si alcanzara. Cuando un almacén no alcanza, alguna zona tiene que usar otro.

**La pregunta es a cuál le cuesta menos cambiar.** No importa cuál tiene el envío más caro, sino cuánto sube al pasar a la segunda opción:
:::anota
$$\n{1}{\text{costo desde el otro}}-\n{2}{\text{costo desde el barato}}$$
1 arriba | lo que se pagaría al ceder
2 abajo | lo que se paga ahora
:::

**Antes de calcular se compara lo que hay con lo que se pide.** Si sobra, se agrega un destino imaginario sin costo: lo que "va" ahí se queda en el almacén. Si falta, ningún reparto alcanza y hay que decidir a quién se le entrega menos.

Es un caso de [[reparto-lineal]]. Si las cantidades disponibles y pedidas son enteras, la solución también sale entera.

## Un ejemplo resuelto
Datos inventados: soles por paquete de materiales.

| Desde | Costa | Valle | Sierra | Hay |
|:--|--:|--:|--:|--:|
| Norte | 4 | 6 | 9 | 60 |
| Sur | 5 | 3 | 4 | 50 |
| **Pide** | 30 | 40 | 30 | |

El más barato para Valle y Sierra es Sur. Le pedirían 70 y tiene 50. Faltan 20.

| Zona que cede | Ahora | Desde Norte | Sube |
|:--|--:|--:|--:|
| **Valle** | 3 | 6 | **3** |
| Sierra | 4 | 9 | 5 |

Cede Valle con 20 paquetes:
:::anota
$$\n{1}{30\cdot4}+\n{2}{20\cdot6}+\n{3}{20\cdot3+30\cdot4}=420$$
1 abajo | Costa, desde Norte
2 arriba | Valle, desde Norte
3 abajo | Valle y Sierra, desde Sur
:::
Si cediera Sierra, costaría 460. **Un paquete más de espacio en Sur ahorraría 3 soles:** es su [[precio-sombra]].

## Problemas
### Zona que cede
Faltan 25 paquetes en el almacén de siempre. Al distrito A le subiría el envío de 7 a 9 soles si cambia de almacén, y al B, de 4 a 10. ¿Cuánto cuesta el cambio más barato, en soles?
:::respuesta 50 0.01 soles
Correcto. Cede A.
:::
:::si 150
Ese es el costo si cede B, que sube 6 soles por paquete.
:::
:::si 225
Usaste el costo completo del envío. Solo se paga de más la diferencia.
:::
:::pista
Compara cuánto sube cada uno.
:::
:::solución
$25\cdot(9-7)=50$.
:::
### Destino imaginario
Los almacenes tienen 300 cajas y las escuelas piden 260. ¿Cuántas cajas recibe el destino imaginario?
:::respuesta 40 0.01 cajas
Correcto. En la práctica, se quedan guardadas.
:::
:::si 560
Se restan. Es lo que sobra.
:::
:::pista
Lo que hay menos lo que se pide.
:::
:::solución
$300-260=40$.
:::
### Camino cerrado
Un huaico cierra el camino entre un almacén y un distrito. ¿Cómo se pone en el modelo?
:::opciones
- Con un costo altísimo para ese envío :: Correcto. El programa lo evitará si hay otra manera de cumplir.
- Con costo cero :: El programa mandaría todo por ahí.
- Se quita el distrito :: Dejaría de recibir, aunque se le puede enviar desde otro almacén.
:::
:::pista
Haz que ese envío nunca convenga.
:::
:::solución
Si aun así el resultado usa ese camino, no hay otra forma de cumplir con todos.
:::

## Cuándo no vale
- **El costo no es por paquete.** Un camión cuesta casi lo mismo lleno que vacío. Eso pide [[solucion-entera]].
- **Un vehículo visita varios lugares en un viaje:** [[ruta-corta]].
- **Falta para todos.** Minimizar el costo dejaría sin entrega a los más lejanos. Hay que fijar un mínimo por zona: [[reparto-justo]].

## En R
```r
library(lpSolve)
soles <- rbind(Norte = c(4, 6, 9), Sur = c(5, 3, 4))
r <- lp.transport(soles, "min", rep("<=", 2), c(60, 50), rep(">=", 3), c(30, 40, 30))
r$solution                                     # Norte 30, 20 y 0; Sur 0, 20 y 30
r$objval                                       # 420
```

## Para el informe
"El reparto de menor costo envía 20 paquetes a Valle desde el almacén Norte, porque Sur no alcanza para todos. Cuesta 420 soles. Si cediera Sierra, costaría 40 soles más."

## Dónde leerlo
Las <a href="https://archive.nptel.ac.in/content/storage2/courses/105108127/pdf/Module_4/M4L2_LN.pdf" target="_blank" rel="noreferrer">notas de un curso de NPTEL</a> plantean el problema y muestran cómo tratar el caso en que lo que hay y lo que se pide no coinciden. En inglés.
