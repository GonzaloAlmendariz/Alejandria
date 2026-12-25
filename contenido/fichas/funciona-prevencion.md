---
en: what works, pricing preventive health products
simbolos: ["F", "n", "c", "a"]
alias: [qué funciona en salud preventiva, cobrar o regalar, precio simbólico, copago, cuota de recuperación, mosquiteros, desparasitación, cloro, cost sharing, user fees, promotoras de salud]
preguntas: ["¿Conviene cobrar un precio simbólico?", "¿Si es gratis la gente no lo valora?", "¿Por qué sale más caro cobrar?"]
respuesta: "Un precio chico hace que mucha menos gente use el producto, y quienes lo reciben gratis lo usan igual. Con pocos usuarios, cada uno sale más caro."
formula: |
  $$\text{costo por persona}=\frac{\n{1}{F}}{\n{2}{n}}+\n{3}{c-a}$$
  1 arriba | lo que se gasta aunque venga poca gente
  2 abajo | los que aceptan
  3 abajo | el producto, menos lo que pagan
  lee | el costo fijo repartido entre los que aceptan, más el costo del producto menos lo que cada uno paga.
figura: funciona-prevencion
confunde:
  - [barreras-conducta, "Allí se busca en qué paso se pierde la gente. Aquí se mira una sola barrera, el precio, y lo que le hace al costo."]
  - [costo-efectividad, "**\"Cobrar algo ahorra dinero al programa.\"** Es falso casi siempre que el producto es barato y el reparto, caro. Lo que se recauda es poco, y el gasto fijo se divide entre menos gente."]
---
## La idea
Un programa duda entre regalar cloro para el agua o cobrar un sol. A favor de cobrar se dicen dos cosas: que ayuda a sostener el programa y que la gente cuida más lo que paga.

Más de una docena de experimentos en ocho países respondieron a las dos:

| Producto y país | Gratis o muy barato | Con precio |
|:--|--:|--:|
| Pastilla contra parásitos, Kenia | 75 % | 18 %, a 0.30 dólares |
| Mosquitero para embarazadas, Kenia | 99 % | 39 %, a 0.60 dólares |
| Cloro, Zambia | 76 %, a 0.09 dólares | 43 %, a 0.25 dólares |

**¿Lo usan menos si es gratis?** En general, no. Quienes recibieron el mosquitero gratis lo usaron tanto como quienes lo pagaron.

**¿Se ahorra?** Llevar las pastillas a la escuela cuesta casi lo mismo si las toman muchos o pocos.

- $F$ | **El gasto fijo:** transporte, personal, supervisión. |
- $n$ | **Las personas que aceptan.** |
- $c,\;a$ | **Lo que cuesta cada producto** y lo que paga cada persona. |

## Un ejemplo resuelto
Una escuela de 1000 niños. Ir y organizar cuesta 3000 soles, y cada pastilla, 1 sol. Gratis la toman 750. A un sol, 180. Los costos son inventados y las proporciones, las de Kenia.
:::anota
$$\text{gratis: }\frac{\n{1}{3000}}{\n{2}{750}}+1=\n{3}{5}$$
1 arriba | lo mismo en los dos casos
2 abajo | los que la toman
3 arriba | soles por niño
:::
:::anota
$$\text{a un sol: }\frac{3000}{\n{1}{180}}+\n{2}{1-1}=\n{3}{16.67}$$
1 abajo | cuatro veces menos niños
2 arriba | la pastilla se paga sola
3 abajo | más del triple
:::
Cobrando se recauda todo el costo de las pastillas, y cada niño protegido le cuesta al programa tres veces más. En el estudio de Kenia pasó lo mismo: 4.26 dólares por niño cobrando y 1.48 sin cobrar.

**Cuando el producto se desperdicia.** Hay otra manera de filtrar, sin cobrar: un cupón que hay que canjear. En Kenia dejó fuera al 88 % de los hogares que aceptaban el cloro gratis y no lo iban a usar.

### Quién lo lleva a la casa
En Uganda se sortearon 214 aldeas. En unas, vecinas capacitadas visitaban las casas, vendían productos de salud con un pequeño margen y recibían un pago por ver a embarazadas y recién nacidos. La mortalidad infantil bajó 27 %. El costo estimado fue de 65 dólares por año de vida.

## Problemas
### Costo por familia atendida
Llevar mosquiteros a un distrito cuesta 6000 soles, y cada mosquitero, 4. Gratis los aceptan 800 de 1000 familias. ¿Cuántos soles cuesta cada familia atendida?
:::respuesta 11.5
Correcto.
:::
:::si 7.5
Falta el costo del mosquitero.
:::
:::si 10
Dividiste entre las 1000 familias. Se divide entre las que aceptaron.
:::
:::pista
El gasto fijo se reparte entre las 800.
:::
:::solución
$6000/800+4=11.5$.
:::
### La misma visita, cobrando
Llevar mosquiteros a un distrito cuesta 6000 soles, y cada mosquitero, 4. Si se cobran 2 soles, los aceptan 300 familias. ¿Cuántos soles pone el programa por cada una?
:::respuesta 22
Correcto. Cobrar 2 soles subió mucho el gasto por familia.
:::
:::si 24
Olvidaste restar lo que paga cada familia.
:::
:::si 20
Falta el costo del mosquitero, menos lo que pagan.
:::
:::pista
$6000/300$, y después lo que cuesta el mosquitero menos lo que se cobra.
:::
:::solución
$20+4-2=22$.
:::
### Se llevan y no lo usan
Un programa regala filtros de agua en la plaza. La mitad queda guardada en su caja. ¿Qué pruebas primero?
:::opciones
- Dar un cupón para recogerlos en el centro de salud :: Correcto. Pide un esfuerzo chico, que filtra a quien no lo quiere sin dejar fuera a quien no tiene dinero.
- Cobrar la mitad de su precio :: También dejaría fuera a hogares que sí lo usarían y no pueden pagar.
- Dejar de repartirlos :: La otra mitad sí los usa.
:::
:::pista
¿Cómo se separa al que no lo quiere del que no puede pagarlo?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Con productos caros y poco gasto de reparto,** lo que se cobra sí pesa en la cuenta.
- **No es una regla para todo servicio.** Los experimentos son de prevención, donde la gente no siente la urgencia. Quien está enfermo decide de otra manera.
- **Regalar puede quitar ventas a una tienda** que ya lo ofrecía. Se mide aparte.
- **El uso se comprueba mirando,** no preguntando. Por [[complacencia|agradar]], muchos dicen que sí.

## Para el informe
:::anota
"Un cobro de 2 soles {1:reduciría las familias atendidas de 800 a 300} y subiría el gasto por familia {2:de 11.5 a 22 soles}. Lo recaudado, 600 soles, {3:no compensa el gasto fijo}. Recomendamos entregarlo gratis."
1 arriba | lo que se pierde
2 abajo | lo que cuesta
3 abajo | por qué no conviene
:::

## Dónde leerlo
- J-PAL, 2018, <a href="https://www.povertyactionlab.org/print/pdf/node/4533?lang=es" target="_blank" rel="noreferrer">The impact of price on take-up and use of preventive health products</a>, en inglés. Reúne los experimentos de la tabla.
- J-PAL, <a href="https://www.povertyactionlab.org/evaluation/entrepreneurial-model-community-health-delivery-uganda" target="_blank" rel="noreferrer">An Entrepreneurial Model of Community Health Delivery in Uganda</a>, en inglés. Es el resumen, no el artículo.
