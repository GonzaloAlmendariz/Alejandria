---
en: incrementality, incremental return on ad spend
simbolos: ["V_1", "V_0", "g", "G"]
alias: [efecto de la publicidad, incrementalidad, retorno de la publicidad, ROAS, return on ad spend, geo experiment, publicidad en buscadores]
preguntas: ["¿La publicidad trae ventas o solo las acompaña?", "¿Cómo mido si un anuncio se pagó solo?"]
respuesta: "Cuenta solo las ventas que no habrían ocurrido sin el anuncio, y las compara con el gasto. Para saberlo se apaga la publicidad en algunas zonas elegidas al azar."
formula: |
  $$\text{por sol gastado}=\frac{(\n{1}{V_1}-\n{2}{V_0})\cdot\n{3}{g}}{\n{4}{G}}$$
  1 arriba | ventas con el anuncio
  2 arriba | ventas que habría sin él
  3 abajo | parte de la venta que es ganancia
  4 abajo | gasto en publicidad
  lee | lo que vuelve por sol gastado son las ventas de más, por la ganancia, entre el gasto.
figura: publicidad-ventas
confunde:
  - [evaluar-campana, "Mide si la gente vio la campaña y cambió de idea. Aquí se mide si compró más."]
  - [sesgo-seleccion, "**\"El anuncio trajo a todos los que hicieron clic.\"** Es falso. Quien hace clic ya estaba buscando. Muchos habrían llegado igual."]
---
## La idea
El tablero de anuncios dice que por cada sol vuelven doce. **Está contando a todos los que hicieron clic y compraron.** Buena parte iba a comprar de todos modos: escribieron el nombre de la tienda en el buscador y el primer resultado era el anuncio.

La pregunta es qué pasaría sin él. Se responde apagándolo en unas ciudades elegidas al azar y dejándolo en las demás.

- $V_1,\;V_0$ | **ventas con y sin anuncio** | |
- $g$ | **margen** | de cada sol vendido, cuánto queda |
- $G$ | **gasto** | lo que costó el anuncio |

Si el resultado es mayor que 1, la publicidad se paga.

**El caso de eBay.** La empresa apagó sus anuncios en el buscador durante sesenta días en cerca de un tercio de las ciudades de Estados Unidos. Las ventas casi no se movieron. La cuenta habitual decía que por cada dólar se ganaban 42. El experimento mostró que se perdían 63 centavos de cada dólar, con un margen de 3 a 124.

A quien nunca había comprado, el anuncio sí lo atraía. Pero la mayor parte del gasto se iba en clientes frecuentes.

## Un ejemplo resuelto
Datos inventados. En las zonas con anuncio se vende por 520 000 soles. En las otras, del mismo tamaño, por 500 000. Queda 30 % de margen y el anuncio costó 10 000:
:::anota
$$\frac{(\n{1}{520\,000}-\n{2}{500\,000})\cdot\n{3}{0.30}}{\n{4}{10\,000}}=0.60$$
1 arriba | con anuncio
2 arriba | sin anuncio
3 abajo | margen
4 abajo | gasto
:::
Por cada sol vuelven 60 céntimos. El tablero atribuía al anuncio 120 000 soles en ventas, doce por cada sol. Casi todas habrían ocurrido igual.

## Problemas
### Retorno de una campaña
Con anuncios se vende por 240 000 soles y sin ellos por 200 000. El margen es 25 % y el gasto, 8000. ¿Cuánto vuelve por cada sol?
:::respuesta 1.25
Correcto. Se paga.
:::
:::si 5
Contaste la venta completa. Solo queda un cuarto.
:::
:::si 7.5
Usaste todas las ventas, no las de más.
:::
:::pista
Ventas de más, por margen, entre gasto.
:::
:::solución
$40\,000\cdot0.25/8000=1.25$.
:::
### Ventas que habrían ocurrido
El tablero atribuye 100 ventas a un anuncio. Una prueba muestra que 70 habrían ocurrido igual. Cada venta deja 20 soles y el anuncio costó 900. ¿Cuántos soles se ganan con él?
:::respuesta -300
Correcto. Se pierden 300.
:::
:::si 1100
Contaste las 100 ventas.
:::
:::si 500
Contaste las 70 que habrían ocurrido igual.
:::
:::pista
¿Cuántas ventas trajo de verdad?
:::
:::solución
$30\cdot20-900=-300$.
:::
### Margen ancho
La prueba da un retorno de 0.9, con un margen de 0.2 a 1.6. ¿Qué se informa?
:::opciones
- Que no se sabe si se paga, y cuánto más habría que medir :: Correcto. El margen incluye perder casi todo y ganar bastante.
- Que se pierde, porque 0.9 es menor que 1 :: El margen llega a 1.6.
- Que la publicidad no tiene efecto :: Sí parece vender más. No se sabe si alcanza para pagarla.
:::
:::pista
¿El 1 está dentro del margen?
:::
:::solución
La primera. Las ventas saltan mucho, y medir la publicidad pide muestras muy grandes.
:::

## Cuándo no vale
- **Si el efecto tarda.** Una prueba de un mes no ve la marca que se construye en años.
- **Si la competencia responde** y compra el espacio que quedó libre.
- **Si las zonas se tocan,** el anuncio se cuela a las que debían quedar sin él.
- **Una marca poco conocida no es eBay.** Ahí los anuncios llegan a quien no la buscaba.

## Para el informe
:::anota
"Por cada sol en anuncios {1:vuelven 60 céntimos de ganancia}, según una prueba {2:con zonas apagadas al azar}. El tablero dice doce soles porque cuenta a quien habría comprado igual."
1 arriba | ganancia, no ventas
2 abajo | cómo se sabe
:::

## Dónde leerlo
- Blake, Nosko y Tadelis, 2015, <a href="https://faculty.haas.berkeley.edu/stadelis/BNT_ECMA_rev.pdf" target="_blank" rel="noreferrer">Consumer heterogeneity and paid search effectiveness</a>, en inglés. El experimento de eBay, con sus cifras.
