---
en: revealed comparative advantage, Balassa index
simbolos: ["x", "X", "w", "W"]
alias: [ventaja comparativa revelada, índice de Balassa, exportaciones, competitividad de un producto, VCR, oferta exportable]
preguntas: ["¿En qué productos es fuerte un país?", "¿Qué es la ventaja comparativa revelada?"]
respuesta: "Se divide el peso de un producto en las exportaciones del país entre su peso en las del mundo. Más de uno indica que vende más de lo común."
formula: |
  $$\text{índice}=\frac{\n{1}{x/X}}{\n{2}{w/W}}$$
  1 arriba | peso del producto en lo que vende el país
  2 abajo | peso del producto en lo que vende el mundo
  lee | el índice es la parte que tiene el producto en las exportaciones del país, entre la parte que tiene en las exportaciones del mundo.
figura: ventaja-revelada
confunde:
  - [especializacion-region, "**\"El índice es 5, así que somos los más baratos.\"** Es falso. Dice lo que se vende hoy. Un arancel, un subsidio o un tratado también lo suben."]
---
## La idea
¿En qué producto conviene promover exportaciones? No se pueden ver los costos de cada país. Lo que sí se ve es **qué termina vendiendo cada uno.** Por eso se llama ventaja *revelada*.

En 2010 la soya era 0.35 % de todo lo que se exportaba en el mundo. En Brasil era **7.9 %.** El índice da cerca de 23.

Es el mismo cálculo que el [[especializacion-region|cociente de una región]], con exportaciones en vez de empleos.

**Cómo leerlo.** Más de 1, el país está presente con fuerza. Menos de 1, no. Un índice de 20 no significa "diez veces mejor" que uno de 2: los países con pocos productos dan números enormes.

**Lo más útil es verlo en el tiempo.** Un producto que pasa de 0.3 a 0.9 todavía no aparece en la lista de los fuertes, y es el que hay que mirar.

## Un ejemplo resuelto
Un país inventado exporta 50 mil millones y 3 mil son de fruta fresca. En el mundo la fruta es 2 % del comercio.
:::anota
$$\frac{\n{1}{3/50}}{\n{2}{0.02}}=\n{3}{3}$$
1 arriba | 6 % de sus ventas al exterior
2 abajo | lo común en el mundo
3 abajo | tres veces lo común
:::
**Ahora duplica el precio del cobre,** que son 20 mil de esos 50. El total sube a 70 mil y el índice de la fruta baja a 2.1. *Nadie vendió menos fruta.*

## Problemas
### Café de un país
El café es 4 % de lo que exporta un país y 0.5 % de lo que exporta el mundo. ¿Cuánto da el índice?
:::respuesta 8
Correcto.
:::
:::si 3.5
Restaste. Se dividen los dos porcentajes.
:::
:::pista
¿Cuántas veces cabe 0.5 en 4?
:::
:::solución
$4/0.5=8$.
:::
### Peso en el mundo
Un producto es 6 % de las exportaciones de un país y su índice es 2. ¿Qué porcentaje del comercio mundial es ese producto?
:::respuesta 3
Correcto.
:::
:::si 12
Multiplicaste. El índice divide entre ese número.
:::
:::pista
¿Seis entre qué número da 2?
:::
:::solución
$6/2=3$.
:::
### Baja del índice
El índice de las uvas cayó de 9 a 6 en un año. ¿Qué se revisa primero?
:::opciones
- Si subió el precio de otro producto importante :: Correcto. Si el oro o el cobre valen más, los demás pesan menos.
- Qué hicieron mal los productores :: Quizá vendieron más que nunca.
- Nada: 6 sigue siendo mayor que 1 :: Es cierto, y conviene entender la caída.
:::
:::pista
¿Qué hay en el denominador del peso?
:::
:::solución
La primera. Se mira también lo vendido en toneladas y la parte del mercado mundial.
:::

## Cuándo no vale
- **No es la única señal.** Costos, distancia al comprador y requisitos sanitarios deciden igual.
- **Con ayudas del Estado.** Un producto subsidiado sale fuerte sin serlo.
- **Productos de paso.** Un puerto que reexporta parece especialista en algo que no produce.

## Para el informe
:::anota
"La fruta es {1:6 % de las exportaciones del país y 2 % de las mundiales}. {2:El índice pasó de 1.2 a 3 en diez años}."
1 arriba | los dos pesos
2 abajo | la trayectoria dice más que un año
:::

## Dónde leerlo
- <a href="https://en.wikipedia.org/wiki/Balassa_index" target="_blank" rel="noreferrer">Revealed comparative advantage</a>, en inglés. De ahí sale el caso de la soya. Las advertencias son razonamientos de esta ficha.
