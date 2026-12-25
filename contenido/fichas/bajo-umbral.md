---
en: bunching below a threshold
simbolos: ["B", "C"]
alias: [compras debajo del umbral, bunching, amontonamiento, contratos menores, 8 UIT, evitar la licitación, exceso debajo de un límite]
preguntas: ["¿Por qué hay tantas compras de casi 8 UIT?", "¿Cómo detecto compras hechas para no licitar?"]
respuesta: "Se cuentan las compras apenas por debajo del límite y se comparan con las que habría sin límite. Si sobran muchas, algunas se ajustaron para no pasar."
formula: |
  $$\text{exceso}=\frac{\n{1}{B}-\n{2}{C}}{C}$$
  1 arriba | compras en el tramo antes del límite
  2 arriba | las que se esperaban ahí
  lee | el exceso es la diferencia entre las compras contadas y las esperadas, entre las esperadas.
figura: bajo-umbral
confunde:
  - [trampas-meta, "Trata de cualquier meta que cambia la conducta. Aquí se mide cuánto cambia, con un límite en soles."]
  - [compras-partidas, "Busca varias compras chicas que juntas pasan el límite. Aquí cada compra se mira sola."]
---
## La idea
En el Perú, un contrato de hasta 8 UIT no necesita procedimiento de selección. Con la UIT de 2026 son 44 mil soles. **Un sol más y hay que convocar.** Eso da un motivo para quedar justo debajo.

Si nadie ajustara, la cantidad de compras bajaría de a poco: muchas de 20 mil, menos de 30, menos de 40, menos de 50. **Lo que delata el ajuste es un montón antes del límite y un hueco después.**

$B$ son las compras del tramo que termina en el límite. $C$ son las que habría ahí si el límite no existiera. $C$ no se ve: se estima con los tramos lejanos, siguiendo la curva.

## Un ejemplo resuelto
Compras de un año, por tramos de 4 mil soles. Datos inventados:

| Tramo, en miles | Compras |
|---|---|
| 32 a 36 | 52 |
| 36 a 40 | 48 |
| **40 a 44** | **110** |
| 44 a 48 | 14 |
| 48 a 52 | 36 |
| 52 a 56 | 32 |

Lejos del límite cada tramo baja cuatro. Siguiendo esa línea, entre 40 y 44 se esperaban 44:
:::anota
$$\frac{\n{1}{110}-\n{2}{44}}{44}=1.5$$
1 arriba | las que hubo
2 arriba | las que se esperaban
:::
Hay 150 % más de lo esperado: **66 compras de sobra.** Después del límite se esperaban 40 y hubo 14, así que faltan 26. Las otras 40 pudieron venir de compras más grandes o de partir una en dos.

En la República Checa, después de crear un límite así en 2006, un estudio calculó que se había ajustado 8.6 % de los contratos por debajo de él.

## Problemas
### Exceso
Antes del límite se esperaban 50 compras y hubo 80. ¿Cuál es el exceso, en porcentaje?
:::respuesta 60
Correcto.
:::
:::si 37.5
Dividiste entre las que hubo. Se compara con las esperadas.
:::
:::si 30
Son las compras de más. Falta dividir entre las esperadas.
:::
:::pista
La diferencia, entre las esperadas.
:::
:::solución
$(80-50)/50=60\,\%$.
:::
### Las esperadas
Los tramos lejanos tienen 90, 80 y 70 compras. Después viene el que termina en el límite, con 95. ¿Cuántas se esperaban en ese?
:::respuesta 60
Correcto.
:::
:::si 80
Es el promedio de los tres. La cantidad va bajando.
:::
:::si 70
Es el tramo anterior. Falta un paso más de la línea.
:::
:::pista
¿Cuánto baja cada tramo?
:::
:::solución
Baja 10 por tramo, así que tocaban 60. Sobran 35.
:::
### Un proveedor con precio de 43 900
Una oficina hizo una sola compra de 43 900 soles, cuando el límite era 44 000. ¿Qué se puede decir?
:::opciones
- Nada de esa compra sola :: Correcto. El exceso habla del conjunto.
- Que se ajustó para no convocar :: Puede ser su precio real. Una compra no forma un montón.
- Que está bien, porque no pasó el límite :: Tampoco se sabe. Se mira el expediente.
:::
:::pista
¿El método mira una compra o muchas?
:::
:::solución
La primera. Si esa oficina tiene veinte así, ya hay algo que explicar.
:::

## Cuándo no vale
- **Precios redondos.** Hay muchas compras de 40 mil porque la gente redondea. Conviene mirar si el montón se mueve cuando cambia el límite.
- **Pocas compras.** Con diez por tramo, un salto puede ser azar.
- **No dice quién ni por qué.** Quedar debajo del límite puede ser legal, por ejemplo si se compró menos.

## Para el informe
:::anota
"Entre 40 y 44 mil soles hubo 110 compras y {1:se esperaban unas 44, según los demás tramos}. {2:El exceso no prueba una falta en ninguna compra en particular}."
1 arriba | de dónde sale lo esperado
2 abajo | hasta dónde llega
:::

## Dónde leerlo
- Palguta y Pertold (2017), <a href="https://cerge-ei.cz/pdf/wp/Wp483.pdf" target="_blank" rel="noreferrer">Manipulation of Procurement Contracts</a>, en inglés. El caso checo. Se leyó la versión de trabajo.
- <a href="https://leyes.congreso.gob.pe/Documentos/2021_2026/ADLP/Texto_Consolidado/32069-TXM.pdf" target="_blank" rel="noreferrer">Ley 32069</a>, artículo 34: contratos menores. El límite cambia con la UIT de cada año.
