---
en: same-store sales, comparable sales, like-for-like
simbolos: ["B", "A"]
alias: [ventas en locales comparables, same-store sales, like-for-like, mismas tiendas, crecimiento orgánico, tiendas nuevas]
preguntas: ["¿La cadena crece porque vende más o porque abrió tiendas?", "¿Qué son las ventas en mismas tiendas?"]
respuesta: "Es cuánto crecieron las ventas de los locales que ya estaban abiertos el año anterior. Separa vender más de abrir más."
formula: |
  $$\text{crecimiento}=\frac{\n{1}{B}}{\n{2}{A}}-1$$
  1 arriba | ventas de este año, solo en los locales de antes
  2 abajo | ventas de esos mismos locales, el año pasado
  lee | el crecimiento son las ventas de este año entre las del año pasado, en los mismos locales, menos uno.
figura: locales-comparables
confunde:
  - [cambio-composicion, "Es el mismo problema en una encuesta: el promedio cambia porque cambió quién está adentro."]
  - [deflactar, "**\"Los mismos locales vendieron 3 % más, así que venden más productos.\"** Es falso si los precios subieron 3 %. Hay que quitar la inflación."]
---
## La idea
Una cadena anuncia que creció 26 %. También abrió tres tiendas. **El total mezcla dos cosas:** si las tiendas de siempre venden más, y cuánto traen las nuevas.

Se separan mirando solo los locales que estaban abiertos los dos años:

- $A$ | **año pasado** | ventas de los locales comparables |
- $B$ | **este año** | ventas de los mismos locales |

Un local recién abierto suele entrar a la cuenta cuando cumple un año. Antes no tiene con qué compararse.

**Vale para muchas cosas.** Colegios de una red, centros de salud de una región, oficinas de un banco. Siempre que entren y salgan unidades, el total y las unidades comparables pueden ir por caminos opuestos.

## Un ejemplo resuelto
Datos inventados, en millones. Diez tiendas vendieron 10.0 el año pasado y 10.2 este año. Tres tiendas nuevas vendieron 2.4:
:::anota
$$\frac{\n{1}{10.2}}{\n{2}{10.0}}-1=0.02$$
1 arriba | las diez de siempre, este año
2 abajo | las mismas diez, el año pasado
:::
La cadena creció 26 %, de 10.0 a 12.6. Las tiendas de siempre, 2 %. Con precios que subieron 3 %, venden menos productos que antes.

Cuando se acaben los lugares para abrir, quedará ese 2 %.

## Problemas
### Crecimiento comparable
Una cadena vendió 500 mil soles el año pasado y 600 mil este año. De ellos, 90 mil son de un local nuevo. ¿Cuánto por ciento crecieron los locales de antes?
:::respuesta 2
Correcto.
:::
:::si 20
Es el crecimiento del total.
:::
:::si 18
Dividiste las ventas del local nuevo entre las del año pasado.
:::
:::pista
Quita el local nuevo de este año.
:::
:::solución
$510/500-1=0.02$.
:::
### Locales cerrados
Veinte locales vendieron 800 mil soles. Cerraron dos, que habían vendido 40. Los otros 18 venden 798. ¿Cuánto por ciento crecieron los comparables?
:::respuesta 5
Correcto.
:::
:::si -0.25
Comparaste 18 locales de ahora con 20 de antes.
:::
:::si 10.8
Hiciste crecer el promedio por local. Los dos cerrados vendían menos que los demás y lo bajaban.
:::
:::pista
Quita también los cerrados del año pasado.
:::
:::solución
$798/760-1=0.05$.
:::
### Cierre de los peores
Una red de centros cierra cada año los que peor resultado tienen, y muestra que los comparables mejoran. ¿Qué se revisa?
:::opciones
- Si los que quedan mejoraron de verdad o solo se fueron los malos :: Correcto. Al quitar los que iban a bajar, el grupo que queda se ve mejor.
- Nada, los comparables son los mismos los dos años :: Se eligieron después de ver cómo les fue.
- Si se abrieron centros nuevos :: Esos ya están fuera de la cuenta.
:::
:::pista
¿Cuándo se decidió quiénes son comparables?
:::
:::solución
La primera. Se informa también qué pasó con los cerrados.
:::

## Cuándo no vale
- **Si una tienda nueva le quita clientes a otra de la cadena,** los comparables bajan sin que nada ande mal. Ve [[canibalizacion|canibalización]].
- **Cada empresa define comparable a su manera.** Unas cuentan la venta en línea y las remodeladas, y otras no.
- **Si el año tiene un día o una semana más,** todo sube.

## Para el informe
:::anota
"La cadena creció 26 %. {1:Los diez locales abiertos desde antes crecieron 2 %}, {2:menos que los precios}. El resto viene de tres aperturas."
1 arriba | siempre junto al total
2 abajo | descontada la inflación
:::

## Dónde leerlo
- Wikipedia, <a href="https://en.wikipedia.org/wiki/Same-store_sales" target="_blank" rel="noreferrer">Same-store sales</a>, en inglés. La definición y para qué se usa.
