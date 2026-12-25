---
en: passive waste in procurement
simbolos: ["q", "p", "r"]
alias: [gasto de más en compras, passive waste, comparar precios entre entidades, sobreprecio, desperdicio en compras, ahorro posible]
preguntas: ["¿Cuánto pagamos de más por lo mismo?", "¿Cómo comparo mis precios de compra con los de otras entidades?"]
respuesta: "Es la cantidad comprada por lo que se pagó de más en cada unidad, frente a quien compra bien. Solo vale si el producto es el mismo."
formula: |
  $$\text{gasto de más}=\n{1}{q}\cdot(\n{2}{p}-\n{3}{r})$$
  1 abajo | unidades compradas
  2 arriba | precio pagado
  3 abajo | precio de referencia
  lee | el gasto de más es la cantidad por la diferencia entre el precio pagado y el de referencia.
figura: gasto-evitable
confunde:
  - [ahorro-compra, "Compara lo pagado con lo que la propia entidad pensaba gastar. Aquí se compara con lo que otros pagaron por lo mismo."]
---
## La idea
Dos hospitales compran el mismo guante. Uno paga 24 céntimos y el otro, 30. **La diferencia no compró nada.** Multiplicada por un millón de guantes son 60 mil soles.

$p$ es lo que pagó la entidad y $r$, el precio de quien compra bien. Como $r$ conviene usar **un precio que muchas entidades consiguen,** por ejemplo el que solo una de cada cuatro mejora. El más bajo de todos puede ser un remate.

**Pagar de más no significa que alguien robó.** Un estudio en Italia comparó compras de productos idénticos. De todo el gasto de más, calculó que 83 % no beneficiaba a nadie: era desorden, reglas difíciles o falta de tiempo para comparar.

## Un ejemplo resuelto
Compras de un hospital frente al precio de referencia. Datos inventados:

| Producto | Unidades | Pagado | Referencia | Gasto de más |
|---|---|---|---|---|
| Guante | 1 000 000 | 0.30 | 0.24 | 60 000 |
| Jeringa | 400 000 | 0.55 | 0.50 | 20 000 |
| Tensiómetro | 50 | 180 | 100 | 4000 |

En los guantes:
:::anota
$$\n{1}{1\,000\,000}\cdot(\n{2}{0.30}-0.24)=60\,000$$
1 abajo | unidades del año
2 arriba | seis céntimos de más
:::
El tensiómetro se pagó 80 % más caro y llama la atención. **Pero el dinero está en el guante.** Se empieza por ahí.

## Problemas
### Papel
Una oficina compra 5000 paquetes de papel a 14 soles. Otras entidades pagan 12 por el mismo. ¿Cuántos soles gasta de más?
:::respuesta 10000
Correcto.
:::
:::si 70000
Es todo lo que gastó. Se pide solo la diferencia.
:::
:::si 2
Es lo que paga de más por paquete.
:::
:::pista
La diferencia por paquete, por los paquetes.
:::
:::solución
$5000\cdot(14-12)=10\,000$.
:::
### El flete
Un centro de salud en la selva paga 9 soles por un suero. La referencia es 6 y el flete hasta allá cuesta 2 por unidad. Compró 3000. ¿Cuántos soles pagó de más?
:::respuesta 3000
Correcto.
:::
:::si 9000
No descontaste el flete. Llevarlo hasta ahí cuesta.
:::
:::pista
¿Cuánto le costaría a quien compra bien, puesto en ese lugar?
:::
:::solución
Referencia puesta en el lugar: $6+2=8$. Entonces $3000\cdot(9-8)=3000$.
:::
### Precio de contado
Una entidad paga a 90 días y otra, a 10. Compran la misma mascarilla y la primera paga 8 % más. ¿Qué se concluye?
:::opciones
- Que parte de la diferencia es por pagar tarde :: Correcto. El proveedor cobra la espera.
- Que negocia mal :: Puede ser. Antes hay que igualar el plazo de pago.
- Que hay corrupción :: Con la misma mascarilla y otro plazo, hay una explicación más simple.
:::
:::pista
¿Las dos compraron en las mismas condiciones?
:::
:::solución
La primera. Se comparan compras con igual plazo, cantidad y lugar de entrega. Y la mejora posible es pagar antes.
:::

## Cuándo no vale
- **Productos que no son iguales.** "Laptop" puede ser de 1500 o de 9000 soles. Sin la misma ficha técnica no hay comparación.
- **Cantidades muy distintas.** Quien compra un millón consigue mejor precio que quien compra cien.
- **Fechas distintas.** Con precios que suben, primero se pasan a [[deflactar|soles de una misma fecha]].

## Para el informe
:::anota
"El hospital pagó {1:84 mil soles más que si comprara al precio de referencia}. {2:El 71 % está en un solo producto, los guantes}."
1 arriba | contra qué se compara
2 abajo | por dónde empezar
:::

## Dónde leerlo
- Bandiera, Prat y Valletti (2009), <a href="https://researchonline.lse.ac.uk/id/eprint/5206" target="_blank" rel="noreferrer">Active and Passive Waste in Government Spending</a>, en inglés. El caso italiano. Se leyó el resumen.
