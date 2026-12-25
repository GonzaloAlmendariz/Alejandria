---
en: value chain, producer share of final price
simbolos: ["p", "q", "P"]
alias: [cadena de valor, eslabones, margen de comercialización, intermediarios, parte del productor, precio justo, café]
preguntas: ["¿Cuánto del precio final recibe el agricultor?", "¿El intermediario se queda con todo?"]
respuesta: "Se compara lo que recibe el productor por la cantidad necesaria para un kilo final con el precio de ese kilo. La diferencia incluye costos, no solo ganancia."
formula: |
  $$\text{parte}=\frac{\n{1}{p}\cdot\n{2}{q}}{\n{3}{P}}$$
  1 abajo | precio que recibe el productor
  2 arriba | kilos suyos para un kilo final
  3 abajo | precio del kilo final
  lee | la parte del productor es su precio, por los kilos que hacen falta para un kilo final, entre el precio final.
figura: reparto-precio
confunde:
  - [margen-unidad, "**\"Compra a 1 y vende a 1.50, así que gana 50 céntimos.\"** Es falso. De ahí salen el flete, la merma, el alquiler y lo que se malogra."]
---
## La idea
Un proyecto quiere que los caficultores ganen más. Primero dibuja la **cadena:** quién cultiva, quién acopia, quién tuesta, quién exporta y quién vende. Después anota el precio al que compra y vende cada uno.

Dos cuidados cambian la cuenta:

- **La merma.** Para un kilo de café tostado hacen falta cerca de 1.2 kilos de café verde. Comparar kilo con kilo achica la parte del productor.
- **Margen no es ganancia.** La diferencia entre comprar y vender paga transporte, almacén, impuestos y pérdidas.

En una taza de café servida en un país rico, al agricultor le toca entre **7 y 15 %.** Casi todo lo demás son alquiler, sueldos y leche del local.

**Una trampa conocida es pensar en una torta fija.** Si la parte del productor baja porque ahora se vende un café con más servicio, él puede estar ganando igual o más. *Lo que importa es cuánto gana, no qué porcentaje es.*

## Un ejemplo resuelto
Precios inventados, en soles. Al productor le pagan 12 por kilo de café verde. La bolsa de un kilo tostado se vende a 60.
:::anota
$$\frac{\n{1}{12}\cdot\n{2}{1.2}}{\n{3}{60}}=0.24$$
1 arriba | lo que le pagan por kilo
2 arriba | kilos verdes para uno tostado
3 abajo | precio en la tienda
:::
Recibe 24 % del precio, y no el 20 % que sale al olvidar la merma. **¿Y si le pagaran 2 soles más?** Sube a 28 % y la bolsa costaría apenas 2.40 más, si nadie más cambia su margen.

## Problemas
### Papa con merma
Al agricultor le pagan 0.80 soles por kilo. Para vender un kilo en el mercado hay que comprar 1.25, por lo que se malogra. En el mercado cuesta 2 soles. ¿Qué porcentaje recibe el agricultor?
:::respuesta 50
Correcto.
:::
:::si 40
Comparaste kilo con kilo. Falta lo que se malogra.
:::
:::pista
¿Cuánto cobra el agricultor por los kilos comprados?
:::
:::solución
$0.80\cdot1.25=1$. De 2 soles, es la mitad.
:::
### Ganancia del mayorista
Compra a 1 sol el kilo y vende a 1.50. Gasta 0.35 por kilo en flete, puesto y pérdidas. ¿Cuántos soles gana por kilo?
:::respuesta 0.15
Correcto.
:::
:::si 0.5
Es el margen. Falta quitar sus costos.
:::
:::pista
Del margen salen sus gastos.
:::
:::solución
$1.50-1-0.35=0.15$.
:::
### Saltarse al intermediario
Un proyecto propone que los productores vendan directo en la ciudad. ¿Qué hay que calcular primero?
:::opciones
- Cuánto les costará hacer lo que hacía el intermediario :: Correcto. Flete, tiempo, puesto y lo que no se venda siguen existiendo.
- Nada, se quedan con todo el margen :: Se quedan con el margen y con sus costos.
- El precio que pedirán :: Hace falta, pero no dice cuánto les queda.
:::
:::pista
¿Quién pagará el camión?
:::
:::solución
La primera. A veces conviene y a veces no. Suele depender de cuántos se junten para llenar un camión.
:::

## Cuándo no vale
- **Precios de un solo día.** En el campo cambian mucho en semanas. Se comparan precios de la misma época.
- **Calidades distintas.** El café de la bolsa cara no es el promedio de lo que vende la zona.
- **Si pocos compran.** Un solo acopiador puede fijar el precio. El margen solo no lo prueba: hay que ver sus costos y si hay otros.

## Para el informe
:::anota
"El productor recibe {1:24 % del precio final, contando la merma}. {2:El resto cubre costos y ganancias de cuatro eslabones}, que se detallan."
1 arriba | la cuenta completa
2 abajo | sin culpar a nadie antes de ver costos
:::

## Dónde leerlo
- FAO, <a href="https://www.fao.org/4/a1171e/a1171e.pdf" target="_blank" rel="noreferrer">estudios sobre cadenas y precios de productos agrícolas</a>, en inglés. Se leyó en parte. De ahí sale la advertencia sobre la torta fija.
- Universidad de Melbourne, <a href="https://pursuit.unimelb.edu.au/articles/how-much-of-your-$6-coffee-actually-reaches-the-farmer" target="_blank" rel="noreferrer">cuánto de un café llega al agricultor</a>, en inglés. El 1.2 de la merma es un valor aproximado.
