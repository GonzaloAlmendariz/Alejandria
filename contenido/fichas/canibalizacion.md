---
en: cannibalization
simbolos: ["n", "a", "q", "b"]
alias: [canibalización, cannibalization, producto que quita ventas a otro, venta desplazada, segunda tienda cerca]
preguntas: ["¿Un producto nuevo suma o le quita ventas a los míos?", "¿Conviene abrir otra tienda cerca?"]
respuesta: "Es cuando un producto nuevo le quita ventas a otro de la misma empresa. Se gana lo que deja el nuevo menos lo que se pierde en el viejo."
formula: |
  $$\text{queda}=\n{1}{n}\cdot\n{2}{a}-\n{3}{q}\cdot\n{4}{b}$$
  1 arriba | unidades nuevas vendidas
  2 abajo | lo que deja cada una
  3 arriba | unidades que pierde el producto de siempre
  4 abajo | lo que dejaba cada una
  lee | lo que queda es lo que dejan las unidades nuevas menos lo que dejaban las que se perdieron.
figura: canibalizacion
confunde:
  - [adicionalidad, "Es la misma pregunta con otro nombre: cuánto es nuevo de verdad."]
  - [penetracion-marca, "**\"El producto nuevo vendió mil unidades, así que ganamos mil.\"** Es falso. Parte de esos compradores ya compraba otro producto de la misma empresa."]
---
## La idea
Una cafetería vende una bolsa de café de origen que deja 10 soles. Lanza una mezcla más barata que deja 6. Vende mil bolsas y todos celebran. **Falta saber quiénes las compraron.** Si eran clientes que ya llevaban la de 10, en cada una se pierden 4.

- $n,\;a$ | **lo nuevo** | cuántas se venden y cuánto deja cada una |
- $q,\;b$ | **lo desplazado** | cuántas deja de vender la de siempre y cuánto dejaba |

**Hasta dónde aguanta.** Se puede desplazar hasta $a/b$ de las ventas nuevas sin perder. Aquí, $6/10$: 60 de cada 100.

**Para saber cuántas se desplazan** no basta con mirar si la de siempre bajó, porque pudo bajar por otra cosa. Se lanza en unas tiendas y se comparan con otras parecidas.

## Un ejemplo resuelto
Datos inventados. Se venden 1000 bolsas nuevas y las de siempre bajan 500 frente a las tiendas sin mezcla:
:::anota
$$\n{1}{1000}\cdot\n{2}{6}-\n{3}{500}\cdot\n{4}{10}=1000$$
1 arriba | bolsas nuevas
2 abajo | soles por cada una
3 arriba | bolsas de siempre que se pierden
4 abajo | soles por cada una
:::
El informe de lanzamiento decía 6000 soles. Quedan 1000. Si la mezcla costó 2000 en publicidad, se perdió dinero.

## Problemas
### Ganancia de un lanzamiento
Se venden 400 unidades nuevas que dejan 5 soles, y se pierden 100 de otras que dejaban 8. ¿Cuántos soles quedan?
:::respuesta 1200
Correcto.
:::
:::si 2000
Falta restar lo que se dejó de ganar.
:::
:::si 1500
Restaste las unidades perdidas a 5 soles. Dejaban 8.
:::
:::pista
Cada producto con su propia ganancia.
:::
:::solución
$400\cdot5-100\cdot8=1200$.
:::
### Límite sin pérdida
El producto nuevo deja 3 soles y el de siempre, 12. ¿Hasta qué porcentaje de las ventas nuevas puede salir del de siempre sin perder?
:::respuesta 25
Correcto.
:::
:::si 400
Dividiste al revés.
:::
:::si 75
Es lo que tendría que ser de clientes nuevos.
:::
:::pista
$a/b$.
:::
:::solución
$3/12=0.25$. Es poco: un producto muy barato casi siempre desplaza más que eso.
:::
### Segunda tienda
Una cadena abre una tienda a seis cuadras de otra. La nueva vende bien. ¿Qué cifra falta?
:::opciones
- Cuánto bajó la tienda cercana frente a tiendas parecidas :: Correcto. Lo nuevo de verdad es la suma de las dos.
- Cuántas personas viven en la zona :: Ayuda a elegir el lugar. No dice cuánto es nuevo.
- Cuánto vendió la tienda nueva el segundo mes :: Sigue sin decir de dónde salen esas ventas.
:::
:::pista
¿Dónde compraban antes esos clientes?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si la competencia iba a sacar ese producto,** las ventas se perdían de todos modos. Mejor que las quite uno mismo.
- **Si el cliente vuelve después al producto caro,** la pérdida es de un tiempo.
- **Si hay costos fijos nuevos,** se restan aparte.

## Para el informe
:::anota
"La mezcla vendió 1000 bolsas. {1:La mitad salió del café de origen}, así que {2:la ganancia es de 1000 soles y no de 6000}."
1 arriba | medido contra tiendas sin la mezcla
2 abajo | lo que queda de verdad
:::

## Dónde leerlo
- PM Toolkit, <a href="https://pmtoolkit.ai/learn/strategy/break-even-cannibalization-rate" target="_blank" rel="noreferrer">Break-even cannibalization rate</a>, en inglés. El límite sin pérdida y cómo medir el desplazamiento con tiendas de comparación.
