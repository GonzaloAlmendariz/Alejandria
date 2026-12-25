---
en: what works, sugar-sweetened beverage taxes
simbolos: ["t", "p", "e"]
alias: [impuesto a las gaseosas, bebidas azucaradas, impuesto selectivo al consumo, ISC, soda tax, traslado de un impuesto]
preguntas: ["¿Sirve subir el impuesto a las gaseosas?", "¿Cuánto bajan las ventas si sube el precio?"]
respuesta: "Un impuesto a las bebidas azucaradas sube el precio y baja las ventas. No está probado que baje el peso. La cuenta tiene dos pasos: traslado y respuesta."
formula: |
  $$\text{baja de ventas}=\n{1}{t}\cdot\n{2}{p}\cdot\n{3}{e}$$
  1 arriba | impuesto, en por ciento
  2 abajo | parte que llega al precio
  3 arriba | respuesta de quien compra
  lee | las ventas bajan el impuesto, por la parte que pasa al precio, por cuánto responde quien compra a cada uno por ciento.
figura: politica-bebidas
confunde:
  - [resultado-sustituto, "**\"Se venden menos gaseosas, así que bajará la obesidad.\"** Es falso como conclusión. La venta es un paso. Falta ver qué se toma en su lugar y si cambia el peso."]
  - [log, "Para cambios grandes, multiplicar por ciento exagera."]
---
## La idea
Un impuesto no llega entero a quien compra. **La empresa puede absorber una parte.** Y quien compra puede cambiar de marca, de tamaño o de bebida.

Una revisión juntó 62 estudios de varios países:

| Resultado | Cifra |
|:--|--:|
| Parte del impuesto que pasó al precio | 82 % |
| Baja de ventas por cada 1 % que sube el precio | 1.59 % |
| Baja de las ventas en total | 15 % |
| Peso de las personas | sin prueba de cambio |

No se vio que la gente pasara a otras bebidas en cantidad apreciable. Lo que las personas dicen que toman también bajó, con un margen tan ancho que incluye cero.

**Qué se puede prometer.** Menos ventas y más recaudación. Sobre el peso, los estudios que hay son pocos, y casi todos de impuestos chicos.

En la cuenta, $t$ es el impuesto, $p$ la parte que pasa al precio y $e$ la respuesta de quien compra.

## Un ejemplo resuelto
Un impuesto equivale al 10 % del precio. Con las cifras de la revisión:
:::anota
$$\n{1}{10}\cdot\n{2}{0.82}\cdot\n{3}{1.59}=13$$
1 arriba | por ciento de impuesto
2 abajo | el precio sube 8.2 %
3 arriba | cada 1 % baja 1.59 % la venta
:::
Las ventas bajarían cerca de 13 %.

**La recaudación no sube en la misma proporción,** porque se vende menos. Si antes se vendían 100 millones de soles, ahora la base es de unos 87. Un proyecto que calcula 10 % sobre 100 cuenta dinero que no va a entrar.

## Problemas
### Baja de ventas
Un impuesto de 20 % pasa al precio en un 75 %. Por cada 1 % de alza, las ventas bajan 1.2 %. ¿Cuánto por ciento bajan?
:::respuesta 18
Correcto.
:::
:::si 24
Olvidaste que solo el 75 % pasa al precio.
:::
:::si 15
Es lo que sube el precio.
:::
:::pista
Primero cuánto sube el precio.
:::
:::solución
$20\cdot0.75\cdot1.2=18$.
:::
### Recaudación
Se venden 50 millones de soles. Un impuesto del 10 % bajaría la venta 12 %. ¿Cuántos millones se recaudan?
:::respuesta 4.4
Correcto.
:::
:::si 5
Usaste la venta de antes del impuesto.
:::
:::si 0.6
Es lo que se deja de recaudar por vender menos.
:::
:::pista
La venta queda en 44 millones.
:::
:::solución
$50\cdot0.88\cdot0.10=4.4$.
:::
### Meta del proyecto de ley
Un proyecto pone como meta que en un año baje la obesidad gracias al impuesto. ¿Qué meta propones?
:::opciones
- Que bajen las ventas de bebidas azucaradas y seguir aparte el peso :: Correcto. Lo primero tiene respaldo y se puede medir en un año.
- La misma, porque menos azúcar es menos peso :: Los estudios no lo han mostrado para estos impuestos.
- Que suba la recaudación lo más posible :: Un impuesto que no baja las ventas recauda más, y no era la idea.
:::
:::pista
¿Qué hallaron los estudios y qué no?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si se puede comprar cruzando a otra ciudad sin impuesto,** parte de la baja es un traslado.
- **Si el precio ya venía subiendo,** hay que separar el impuesto de esa tendencia.
- **Con aumentos grandes** la respuesta por cada 1 % puede ser otra.

## Para el informe
:::anota
"{1:Un impuesto de 10 % bajaría las ventas cerca de 13 %}. {2:No hay prueba de que baje el peso}, por eso {3:la meta es de ventas}."
1 arriba | lo que se espera
2 abajo | lo que no se sabe
3 arriba | lo que se compromete
:::

## Dónde leerlo
- Andreyeva y otros, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9161017/" target="_blank" rel="noreferrer">revisión de estudios sobre impuestos a bebidas azucaradas</a>, en inglés, abierto. Se leyó salvo el tramo final.
