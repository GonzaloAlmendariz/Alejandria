---
en: number of bidders and price
simbolos: ["n", "a", "b"]
alias: [número de postores, competencia y precio, subasta inversa, reverse auction, efecto de un postor más, puja]
preguntas: ["¿Cuánto baja el precio si se presenta una empresa más?", "¿Cuántos postores hacen falta?"]
respuesta: "En una subasta gana el de menor costo y cobra cerca del costo del segundo. Con más postores, ese segundo costo baja. El mayor cambio está en los primeros."
formula: |
  $$\text{precio}=\n{1}{a}+\frac{\n{2}{2\,(b-a)}}{\n{3}{n+1}}$$
  1 abajo | el menor costo posible
  2 arriba | dos veces lo que separa al más caro del más barato
  3 abajo | postores más uno
  lee | el precio esperado es el menor costo posible, más dos veces la distancia entre el mayor y el menor, entre los postores más uno.
figura: postores-precio
confunde:
  - [un-postor, "**\"Con dos empresas ya hay competencia.\"** Es falso que con eso baste. En este modelo, pasar de dos a cinco postores baja el precio tanto como pasar de cinco a muchísimos."]
---
## La idea
En una subasta inversa las empresas bajan su precio hasta que queda una. **La ganadora no baja hasta su propio costo.** Se detiene apenas por debajo del costo de la penúltima, porque ahí la otra se retira.

Entonces lo que se paga es, casi, **el segundo costo más bajo.** Mientras más empresas hay, más bajo es ese segundo.

Para ponerle número se supone que los costos se reparten parejo entre $a$ y $b$. Con $n$ postores, en promedio, dividen ese tramo en $n+1$ partes iguales. El más barato queda en la primera marca y el segundo, en la segunda. De ahí sale el 2 de la fórmula.

## Un ejemplo resuelto
Limpiar un local le cuesta a las empresas de la zona entre 60 y 100 mil soles, según cada una. Datos inventados. Se presentan tres:
:::anota
$$60+\frac{\n{1}{2\cdot40}}{\n{2}{3+1}}=80$$
1 arriba | dos veces la distancia entre 60 y 100
2 abajo | tres postores más uno
:::

| Postores | Precio esperado, en miles | Baja |
|---|---|---|
| 2 | 86.7 | |
| 3 | 80 | 6.7 |
| 4 | 76 | 4 |
| 7 | 70 | 6, entre tres postores más |

**El tercer postor vale 6700 soles.** Si llamar a más empresas cuesta menos que eso, conviene llamarlas. Bulow y Klemperer probaron algo parecido para la venta de una empresa: un comprador más vale más que saber negociar.

## Problemas
### Cuatro postores
Los costos van de 100 a 150 mil soles y se presentan cuatro empresas. ¿Qué precio se espera, en miles?
:::respuesta 120
Correcto.
:::
:::si 110
Es el costo del más barato. Él cobra cerca del costo del segundo.
:::
:::si 125
Dividiste entre cuatro. Cuatro costos forman cinco tramos.
:::
:::pista
¿En cuántos tramos dividen cuatro costos la distancia?
:::
:::solución
$100+2\cdot50/5=120$.
:::
### Uno más
Con los costos entre 100 y 150 mil, ¿cuántos miles de soles baja el precio al pasar de 4 a 9 postores?
:::respuesta 10
Correcto.
:::
:::si 0
El precio sí cambia: el segundo costo más bajo baja con cada postor.
:::
:::si 5
Restaste el costo del más barato. Se paga cerca del segundo.
:::
:::pista
Calcula el precio con nueve y resta.
:::
:::solución
Con nueve: $100+2\cdot50/10=110$. Con cuatro eran 120. Bajan 10.
:::
### Dos presupuestos
Una entidad gasta dos meses en negociar con una sola empresa. Otra gasta esos dos meses en conseguir tres empresas más. ¿Cuál suele pagar menos?
:::opciones
- La que consigue más empresas :: Correcto. Las otras ofertas negocian por ella.
- La que negocia, si es firme :: Sin otra oferta, la empresa sabe que no hay alternativa.
- Las dos pagan igual :: Solo si las nuevas tienen costos muy altos.
:::
:::pista
¿Qué obliga a bajar el precio?
:::
:::solución
La primera. La competencia baja el precio sin que la entidad tenga que adivinar el costo.
:::

## Cuándo no vale
- **Si los postores se ponen de acuerdo.** Siete ofertas coordinadas valen menos que dos independientes. Ver [[ofertas-parejas|dispersión de las ofertas]].
- **Si importa la calidad.** El precio baja y a veces también lo que se entrega.
- **Si todos adivinan el mismo costo.** Ahí un postor más trae otro problema, la [[ganador-optimista|maldición del ganador]].
- **Los costos reales no se reparten parejo.** Los números sirven de guía. El orden, primeros postores antes que los demás, se mantiene.

## Para el informe
:::anota
"Con los costos de la zona, {1:un tercer postor bajaría el precio en unos 6700 soles}. {2:Por eso se propone ampliar el plazo de presentación}."
1 arriba | cuánto vale la competencia
2 abajo | qué se hace con eso
:::

## Dónde leerlo
- Bulow y Klemperer (1996), <a href="https://www.nuffield.ox.ac.uk/economics/papers/abstracts/klempc.htm" target="_blank" rel="noreferrer">Auctions versus Negotiations</a>, en inglés. Se leyó el resumen.
- Banco Mundial, <a href="https://documents1.worldbank.org/curated/en/663441555954348673/pdf/Auction-Length-and-Prices-Evidence-from-Random-Auction-Closing-in-Brazil.pdf" target="_blank" rel="noreferrer">duración y precio en subastas de Brasil</a>, en inglés. Con más tiempo y más postores el precio bajó más.
