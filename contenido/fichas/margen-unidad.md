---
en: contribution margin, markup
simbolos: ["p", "v"]
alias: [margen de contribución, margen bruto, markup, recargo, ganancia por unidad, contribución por unidad]
preguntas: ["¿Cuánto gano en cada venta?", "¿Qué precio pongo para ganar 30 %?", "¿Qué producto me conviene más?"]
respuesta: "Es la parte del precio que queda después de pagar lo que cuesta esa unidad. Con eso se cubren los gastos fijos y sale la ganancia."
formula: |
  $$\text{margen}=\frac{\n{1}{p}-\n{2}{v}}{\n{3}{p}}$$
  1 arriba | precio de venta
  2 arriba | lo que cuesta esa unidad
  3 abajo | se divide entre el precio
  lee | el margen es el precio menos el costo de la unidad, entre el precio.
figura: margen-unidad
confunde:
  - [punto-equilibrio, "**\"Para ganar 30 % le sumo 30 % al costo.\"** Es falso. Con costo 100 se vendería a 130, y 30 de 130 es 23 %. El margen se mide sobre el precio. El punto de equilibrio usa ese margen para saber cuántas unidades hay que vender."]
---
## La idea
Una organización tiene dos clases de gastos. Unos aparecen con cada venta, como la tela de una camisa. Otros se pagan igual, como el alquiler. **El margen de una venta mira solo los primeros.** Lo que queda paga el alquiler y, cuando ya está pagado, es ganancia.

$p$ es el precio y $v$, lo que cuesta producir y entregar una unidad más.

**Margen y recargo no son lo mismo.** El recargo divide entre el costo; el margen, entre el precio. Quien vende dice uno y quien compra puede entender el otro. En un informe se escribe sobre qué se calculó.

**Si algo escasea, manda eso.** Cuando faltan horas de taller, conviene el producto que deja más por hora, aunque deje menos por unidad.

## Un ejemplo resuelto
Datos inventados. Una camisa se vende a 50 soles. La tela, la costura y el envío cuestan 35:
:::anota
$$\frac{\n{1}{50}-\n{2}{35}}{\n{3}{50}}=0.30$$
1 arriba | precio
2 arriba | costo de una camisa más
3 abajo | el precio otra vez
:::
Quedan 15 soles, 30 % del precio. El recargo es $15/35=43\,\%$.

Con un alquiler de 6000 soles al mes hacen falta 400 camisas para cubrirlo. Desde ahí, cada una deja 15 de ganancia.

## Problemas
### Precio para un margen
Un taller cuesta 80 soles por persona. Se quiere que quede 20 % del precio. ¿Qué precio se pone?
:::respuesta 100
Correcto.
:::
:::si 96
Le sumaste 20 % al costo. De 96, quedan 16, que es 17 % del precio.
:::
:::si 64
Restaste 20 % del costo. Se vendería por debajo de lo que cuesta.
:::
:::pista
Los 80 son 80 % del precio.
:::
:::solución
$80/(1-0.20)=100$.
:::
### Horas que no alcanzan
Una imprenta tiene 120 horas al mes. El afiche deja 60 soles y ocupa 3 horas. El folleto deja 40 y ocupa 1. Se vende todo lo que se imprima. ¿Cuánto deja, como máximo, el mes?
:::respuesta 4800
Correcto.
:::
:::si 2400
Llenaste el mes con afiches. Dejan más por unidad y menos por hora.
:::
:::pista
¿Cuánto deja cada hora con cada producto?
:::
:::solución
El folleto deja 40 por hora y el afiche, 20. $120\cdot40=4800$.
:::
### Producto que "pierde"
Un producto deja 5 soles por unidad. El sistema le carga 8 soles de alquiler y administración, y lo muestra con 3 de pérdida. Sobra espacio. ¿Conviene retirarlo?
:::opciones
- No, porque se perderían los 5 y el alquiler seguiría igual :: Correcto. Los 8 son un reparto, no un gasto que desaparezca.
- Sí, pierde 3 en cada unidad :: Los 8 se pagan aunque se retire. Lo que cambia son los 5.
- Sí, si se vende poco :: Aunque se venda poco, cada unidad ayuda con 5 soles.
:::
:::pista
¿Qué gasto desaparece si se deja de vender?
:::
:::solución
La primera. Se retira si algo mejor puede usar ese espacio.
:::

## Cuándo no vale
- **A largo plazo todo se mueve.** En unos años el alquiler también se decide. Un precio que solo cubre el costo de la unidad no sostiene a nadie.
- **Si bajar el precio cambia las ventas** de otros productos, hay que sumar ese efecto: [[canibalizacion|canibalización]].
- **Si el costo por unidad cambia con la cantidad,** por descuentos en la tela, el margen de hoy no sirve para el doble.

## Para el informe
:::anota
"Cada camisa deja 15 soles, {1:30 % del precio}. {2:Hacen falta 400 al mes para pagar el alquiler}."
1 arriba | sobre qué se calculó
2 abajo | para qué alcanza
:::

## Dónde leerlo
- Lumen Learning, <a href="https://courses.lumenlearning.com/wm-managerialaccounting/chapter/operating-leverage/" target="_blank" rel="noreferrer">palanca operativa</a>, de Joseph Cooke, en inglés. Usa el margen de contribución en un caso completo.
