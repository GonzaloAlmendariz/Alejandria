---
en: hedonic pricing
simbolos: ["b_0", "b_1", "b_2", "m", "z"]
alias: [precios hedónicos, hedonic pricing, precio implícito, valor de un parque cercano, precio de una vivienda, valor del aire limpio]
preguntas: ["¿Cuánto suma un parque al precio de una casa?", "¿Cómo se valora el aire limpio o el ruido?"]
respuesta: "El precio de una vivienda reúne el de cada cosa que tiene. Al comparar casas parecidas con y sin un parque cerca, aparece cuánto paga la gente por el parque."
formula: |
  $$\text{precio}=\n{1}{b_0}+\n{2}{b_1\,m}+\n{3}{b_2\,z}$$
  1 abajo | precio de partida
  2 arriba | lo que suma cada metro, por los metros
  3 abajo | lo que suma tener cerca el parque
  lee | el precio es uno de partida, más lo que suma cada metro por los metros, más lo que suma el parque.
figura: precio-atributo
confunde:
  - [omitida, "**\"Las casas junto al parque cuestan 20 % más, así que el parque vale 20 %.\"** Es falso. Suelen ser más grandes y estar en mejores barrios. Se comparan casas iguales en lo demás."]
  - [conjunto, "Ahí se pregunta a las personas qué elegirían. Aquí se mira lo que de verdad pagaron."]
---
## La idea
El aire limpio, el silencio o un parque no se venden. **Pero se pagan al comprar una casa.** Si dos viviendas son iguales y una tiene un parque enfrente, la diferencia de precio dice cuánto vale el parque para quien compra.

Se hace con una regresión del precio sobre las características:

- $b_0$ | **precio de partida** | |
- $b_1,\;m$ | **soles por metro y metros** | |
- $b_2,\;z$ | **soles que suma el parque** | $z$ vale 1 si está cerca y 0 si no |

El coeficiente $b_2$ es el precio del atributo, con lo demás igual.

**Un caso conocido.** En Estados Unidos, en los años setenta, una ley obligó a limpiar el aire solo en los condados con más contaminación. Eso permitió separar el aire de todo lo demás. Por cada 1 % que bajaba el polvo en el aire, las casas subieron entre 0.20 y 0.35 %.

## Un ejemplo resuelto
Datos inventados. Una regresión con ventas de departamentos da 40 000 de partida, 2000 soles por metro y 15 000 por tener un parque a menos de cinco minutos. Para uno de 80 metros con parque:
:::anota
$$\n{1}{40\,000}+\n{2}{2000\cdot80}+\n{3}{15\,000}=215\,000$$
1 abajo | precio de partida
2 arriba | 80 metros a 2000 soles
3 abajo | tiene parque cerca
:::
Un parque nuevo que quede a cinco minutos de 500 viviendas les suma unos 7.5 millones de soles. Es una primera cifra para comparar con lo que cuesta el parque.

## Problemas
### Precio con parque
Los coeficientes son 30 000 de partida, 1500 por metro y 12 000 por parque. ¿Cuántos soles cuesta un departamento de 60 metros con parque cerca?
:::respuesta 132000
Correcto.
:::
:::si 120000
Falta sumar el parque.
:::
:::si 102000
Falta el precio de partida.
:::
:::pista
Son tres sumandos.
:::
:::solución
$30\,000+1500\cdot60+12\,000=132\,000$.
:::
### Aire más limpio
Por cada 1 % que baja la contaminación, el precio de las casas sube 0.25 %. La contaminación baja 12 %. ¿Cuánto por ciento suben los precios?
:::respuesta 3
Correcto.
:::
:::si 48
Dividiste. Es 0.25 % por cada uno de los 12 puntos.
:::
:::si 12
Supusiste que el precio sube lo mismo que baja la contaminación.
:::
:::pista
$12$ veces $0.25$.
:::
:::solución
$12\cdot0.25=3$.
:::
### Beneficio repetido
Un informe suma el aumento de precio de las casas cerca de una avenida y el tiempo de viaje que se ahorra. ¿Qué ocurre?
:::opciones
- Cuenta dos veces el mismo beneficio :: Correcto. Las casas suben porque desde ahí se viaja menos.
- Está bien, son cosas distintas :: El precio de la casa ya incluye el tiempo ahorrado.
- Falta sumar el costo de las casas :: Ese costo no lo causa la avenida.
:::
:::pista
¿Por qué paga más quien compra ahí?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si el barrio cambia junto con el parque,** la diferencia mezcla todo. Conviene mirar los precios antes y después, con [[did|diferencias en diferencias]].
- **Si quien compra no conoce el problema,** el precio no lo refleja. Un suelo contaminado que nadie midió no baja el precio.
- **Si suben los alquileres,** los inquilinos pagan la mejora. La ganancia es del dueño.
- **Donde casi no hay ventas registradas,** los precios que se publican no son los que se pagan.

## Para el informe
:::anota
"Entre departamentos {1:del mismo tamaño y distrito}, tener un parque a cinco minutos suma 15 000 soles. {2:Incluye solo lo que valoran quienes compran}."
1 arriba | qué se mantuvo igual
2 abajo | a quién no cuenta
:::

## Dónde leerlo
- Chay y Greenstone, 2005, <a href="https://epic.uchicago.edu/research/does-air-quality-matter-evidence-from-the-housing-market" target="_blank" rel="noreferrer">Does air quality matter?</a>, en inglés. El caso del aire limpio en Estados Unidos. Se leyó el resumen.
