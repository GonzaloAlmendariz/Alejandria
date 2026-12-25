---
en: what works, crop insurance
simbolos: ["q", "L"]
alias: [seguro agrícola, seguro contra sequía, seguro de cosecha, index insurance, prima]
preguntas: ["¿Compran seguro los agricultores?", "¿Cuánto debería costar un seguro contra sequía?"]
respuesta: "En Ghana, con seguro contra la sequía los agricultores invirtieron 13 % más. A precio de mercado lo compró menos de uno de cada cinco."
formula: |
  $$\text{precio justo}=\n{1}{q}\cdot\n{2}{L}$$
  1 arriba | veces que ocurre la sequía
  2 abajo | lo que paga el seguro
  lee | el precio justo de un seguro es la probabilidad de la sequía, por lo que se paga cuando ocurre.
figura: politica-seguro-campo
confunde:
  - [funciona-credito, "**\"No invierten porque les falta crédito.\"** Es falso a medias. En Ghana, asegurar la cosecha hizo que invirtieran más, también sin recibir dinero. Pesaba el miedo a perderlo todo."]
  - [funciona-prevencion, "Otro caso en que un precio pequeño aleja a mucha gente."]
---
## La idea
Quien siembra gasta en abono hoy y no sabe si lloverá. **Si pierde la cosecha pierde también lo invertido,** así que siembra a lo seguro.

En el norte de Ghana se sorteó entre agricultores un seguro que paga si llueve poco, dinero para insumos, las dos cosas o ninguna:

- Con seguro gastaron en el cultivo **13 % más**.
- Contrataron más mano de obra y compraron más insumos.
- **No está claro que ganaran más.** Depende de cuánto se valore el trabajo de la familia.

Después se sorteó el precio:

| Precio del seguro | Lo compró |
|:--|--:|
| Justo: lo que se espera pagar | entre 40 y 50 % |
| De mercado, con gastos y ganancia | menos de 20 % |

**El precio de mercado es más alto por una razón:** la aseguradora tiene que vender, medir la lluvia y ganar algo. Ese recargo es lo que un subsidio podría cubrir.

En la cuenta, $q$ es la probabilidad de la sequía y $L$ lo que paga el seguro.

## Un ejemplo resuelto
Hay sequía 1 de cada 5 años y el seguro paga 900 soles por hectárea. Son cifras inventadas.
:::anota
$$\n{1}{0.20}\cdot\n{2}{900}=\n{3}{180}$$
1 arriba | uno de cada cinco años
2 abajo | soles por hectárea
3 arriba | soles al año
:::
El precio justo es 180 soles. Si se vende a 270, el recargo es de 50 %.

**Un subsidio de 90 soles lo deja en el precio justo.** Con las cifras de Ghana, eso podría más que doblar a quienes lo compran.

## Problemas
### Precio justo
Hay helada fuerte 3 de cada 20 años y el seguro paga 2000 soles. ¿Cuál es el precio justo al año?
:::respuesta 300
Correcto.
:::
:::si 2000
Es lo que se paga cuando hay helada.
:::
:::si 600
Usaste 0.30. Tres de veinte es 0.15.
:::
:::pista
3 entre 20 es 0.15.
:::
:::solución
$0.15\cdot2000=300$.
:::
### Recargo
Un seguro cuesta 420 soles y su precio justo es 300. ¿Qué por ciento es el recargo?
:::respuesta 40
Correcto.
:::
:::si 28.57
Dividiste entre el precio de venta.
:::
:::si 120
Son los soles de recargo.
:::
:::pista
120 entre 300.
:::
:::solución
$100\cdot(420-300)/300=40$.
:::
### Poca venta
Un programa ofrece seguro agrícola a precio de mercado y lo compra el 12 %. ¿Qué concluyes?
:::opciones
- Que es lo que se vio en Ghana, y conviene probar otros precios por sorteo :: Correcto. Así se sabe cuánto subsidio hace falta.
- Que a los agricultores no les importa el riesgo :: Con un precio menor lo compraron muchos más.
- Que falta publicidad :: Quizá también, y el precio explica bastante.
:::
:::pista
¿Qué cambió en Ghana al bajar el precio?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **El seguro mide la lluvia en una estación, no en la chacra.** Se puede perder la cosecha y no cobrar.
- **Si no paga a tiempo una vez,** la gente deja de comprarlo.
- **Con sequías cada vez más seguidas,** la probabilidad del pasado se queda corta.

## Para el informe
:::anota
"{1:El precio justo es de 180 soles por hectárea}. {2:A 270 lo compraría una minoría}. {3:Proponemos sortear tres precios} antes de fijar el subsidio."
1 arriba | probabilidad por pago
2 abajo | lo visto en Ghana
3 abajo | cómo saberlo aquí
:::

## Dónde leerlo
- J-PAL, <a href="https://www.povertyactionlab.org/print/pdf/node/1546?lang=en" target="_blank" rel="noreferrer">resumen del estudio de seguro y crédito en Ghana</a>, en inglés, de Karlan, Osei, Osei-Akoto y Udry.
