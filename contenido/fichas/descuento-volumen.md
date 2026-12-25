---
en: break-even sales change
simbolos: ["g", "d"]
alias: [descuento, rebaja, volumen necesario, break-even sales change, subir el precio, margen y descuento, promoción de precio]
preguntas: ["¿Cuánto más tengo que vender para pagar un descuento?", "¿Cuántos clientes puedo perder si subo el precio?"]
respuesta: "Es cuánto tienen que crecer las ventas para que un descuento no haga perder. Con 30 % de margen, bajar el precio 10 % obliga a vender la mitad más."
formula: |
  $$\text{ventas de más}=\frac{\n{1}{d}}{\n{2}{g}-d}$$
  1 arriba | descuento, en puntos del precio
  2 abajo | margen: puntos del precio que son ganancia
  lee | las ventas de más son el descuento, dividido entre el margen menos el descuento.
figura: descuento-volumen
confunde:
  - [elasticidad-precio, "Esa dice cuánto subirán las ventas. Esta, cuánto tendrían que subir. Se comparan las dos."]
  - [factores-decision, "**\"Bajo 10 % el precio y vendo 10 % más, quedo igual.\"** Es falso. El descuento sale completo de la ganancia, que es solo una parte del precio."]
---
## La idea
Un producto cuesta 70 soles y se vende a 100. Quedan 30. Con un descuento de 10 % se vende a 90 y quedan 20. **El precio bajó una décima parte. La ganancia, un tercio.**

Para juntar lo mismo que antes hay que vender más unidades. Cuántas más depende de dos números:

- $d$ | **descuento** | parte del precio que se rebaja |
- $g$ | **margen** | parte del precio que es ganancia, antes del descuento |

| Margen | Descuento de 5 % | de 10 % | de 15 % |
|--:|--:|--:|--:|
| 20 % | 33 % | 100 % | 300 % |
| 30 % | 20 % | 50 % | 100 % |
| 40 % | 14 % | 33 % | 60 % |

**También sirve para subir el precio.** Si se sube 5 % con 20 % de margen, se pueden perder hasta 20 % de las ventas sin ganar menos.

## Un ejemplo resuelto
Con 30 % de margen y 10 % de descuento:
:::anota
$$\frac{\n{1}{10}}{\n{2}{30}-10}=0.50$$
1 arriba | puntos de descuento
2 abajo | puntos de margen
:::
Quien vendía 200 unidades tiene que vender 300 solo para ganar lo mismo: $200\cdot30=300\cdot20=6000$.

Si las ventas suben 25 %, que parece un éxito, se ganan 5000. La promoción costó 1000 soles.

## Problemas
### Volumen que paga el descuento
El margen es 40 % y el descuento, 10 %. ¿Cuánto por ciento tienen que subir las ventas para ganar lo mismo?
:::respuesta 33.3
Correcto.
:::
:::si 25
Dividiste entre 40. El margen que queda es 30.
:::
:::si 10
Supusiste que basta con vender lo mismo que se rebaja.
:::
:::pista
¿Cuánto margen queda después del descuento?
:::
:::solución
$10/(40-10)=0.333$.
:::
### Alza del precio
El margen es 20 % y el precio sube 5 %. ¿Qué porcentaje de las ventas se puede perder sin ganar menos?
:::respuesta 20
Correcto.
:::
:::si 33.3
Es lo que habría que ganar si el precio bajara. Al subir, el margen crece a 25.
:::
:::si 25
Dividiste entre 20. El margen nuevo es 25.
:::
:::pista
El margen nuevo es $20+5$.
:::
:::solución
$5/(20+5)=0.20$.
:::
### Semana de oferta
Durante la oferta se vendió 60 % más y hacía falta 50 %. ¿Se ganó?
:::opciones
- No se sabe hasta ver las semanas siguientes :: Correcto. Si los clientes de siempre se llenaron la despensa, después compran menos.
- Sí, por diez puntos :: Solo si esas ventas no se adelantaron.
- No, nunca se gana con un descuento :: Puede ganarse si llega gente nueva que se queda.
:::
:::pista
¿Quién compró, y cuándo habría comprado?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si vender más baja el costo** de cada unidad, hace falta menos volumen.
- **Si hay que vender o botar,** como fruta madura, cualquier precio sobre cero ayuda.
- **Si la competencia responde bajando,** nadie vende más y todos ganan menos.
- **Si la oferta se repite,** la gente aprende a esperarla y el precio normal deja de venderse.

## Para el informe
:::anota
"Con un margen de 30 %, {1:la rebaja de 10 % necesita 50 % más de ventas} para quedar igual. {2:En las tres últimas promociones subieron entre 20 y 35 %}."
1 arriba | lo que hace falta
2 abajo | lo que suele pasar
:::

## Dónde leerlo
- Gobierno de Victoria, Australia, <a href="https://business.vic.gov.au/money-profit-and-accounting/pricing/Discount-strategies" target="_blank" rel="noreferrer">estrategias de descuento</a>, en inglés. La tabla de ventas necesarias según el margen.
